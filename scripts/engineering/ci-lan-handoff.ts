import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  appendFileSync,
  createReadStream,
  createWriteStream,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
} from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SHA256_RE = /^[a-f0-9]{64}$/u;
const DEFAULT_SOCKET = '/ci-cache/build.sock';
const DEFAULT_TIMEOUT_MS = 120_000;
const ARCHIVE_BASENAME = '.tg-lan-handoff.tar';

const PRODUCT_EXACT_NAMES = new Set([
  'release.json',
  'SHA256SUMS',
  'web-build-handoff.json',
  'web-build.log',
  'web-seo.json',
  'web-build-acceptance.json',
]);
const PRODUCT_SUFFIXES = ['.tgz', '.tar.gz', '.sqlite', '.sqlite.json'] as const;

export function isSha256(value: string): boolean {
  return SHA256_RE.test(value);
}

export function selectProductEntries(sourceDir: string): string[] {
  return readdirSync(sourceDir)
    .filter(
      (name) =>
        PRODUCT_EXACT_NAMES.has(name) ||
        PRODUCT_SUFFIXES.some((suffix) => name.endsWith(suffix)),
    )
    .sort();
}

export function sha256File(filePath: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const hash = createHash('sha256');
    const stream = createReadStream(filePath);
    stream.on('data', (chunk) => hash.update(chunk));
    stream.on('end', () => resolve(hash.digest('hex')));
    stream.on('error', reject);
  });
}

export function packDirectoryToTar(
  sourceDir: string,
  tarPath: string,
  entries?: readonly string[],
): void {
  const absSource = path.resolve(sourceDir);
  const absTar = path.resolve(tarPath);
  const targets = entries && entries.length > 0 ? [...entries] : ['.'];
  const res = spawnSync('tar', ['-cf', absTar, ...targets], {
    cwd: absSource,
    encoding: 'utf8',
  });
  if (res.error !== undefined) throw res.error;
  if (res.status !== 0) {
    throw new Error(`tar create failed (${String(res.status)}): ${res.stderr.trim()}`);
  }
}

export function extractTarInDirectory(destDir: string, tarBasename: string): void {
  const absDest = path.resolve(destDir);
  const res = spawnSync('tar', ['-xf', tarBasename], {
    cwd: absDest,
    encoding: 'utf8',
  });
  if (res.error !== undefined) throw res.error;
  if (res.status !== 0) {
    throw new Error(`tar extract failed (${String(res.status)}): ${res.stderr.trim()}`);
  }
}

export function putBlobToUnixSocket(
  socketPath: string,
  digest: string,
  filePath: string,
  timeoutMs: number = DEFAULT_TIMEOUT_MS,
): Promise<boolean> {
  if (!isSha256(digest) || !existsSync(socketPath)) return Promise.resolve(false);
  const size = statSync(filePath).size;
  return new Promise((resolve) => {
    const req = http.request(
      {
        socketPath,
        method: 'PUT',
        path: `/${digest}`,
        headers: { 'Content-Length': String(size) },
        timeout: timeoutMs,
      },
      (res) => {
        res.resume();
        const code = res.statusCode ?? 0;
        resolve(code === 200 || code === 201 || code === 204);
      },
    );
    req.on('timeout', () => {
      req.destroy();
      resolve(false);
    });
    req.on('error', () => resolve(false));
    const src = createReadStream(filePath);
    src.on('error', () => {
      req.destroy();
      resolve(false);
    });
    src.pipe(req);
  });
}

function streamVerifiedResponse(
  res: http.IncomingMessage,
  expectedSha: string,
  destPath: string,
): Promise<boolean> {
  if (res.statusCode !== 200) {
    res.resume();
    return Promise.resolve(false);
  }
  return new Promise((resolve) => {
    const hash = createHash('sha256');
    const out = createWriteStream(destPath);
    let settled = false;
    const finish = (ok: boolean): void => {
      if (settled) return;
      settled = true;
      if (!ok) rmSync(destPath, { force: true });
      resolve(ok);
    };
    res.on('data', (chunk: Buffer) => {
      hash.update(chunk);
    });
    res.on('error', () => {
      out.destroy();
      finish(false);
    });
    out.on('error', () => {
      res.destroy();
      finish(false);
    });
    out.on('finish', () => {
      const actual = hash.digest('hex');
      finish(actual === expectedSha);
    });
    res.pipe(out);
  });
}

export function fetchBlobFromUnixSocket(
  socketPath: string,
  expectedSha: string,
  destPath: string,
  timeoutMs: number = DEFAULT_TIMEOUT_MS,
): Promise<boolean> {
  if (!isSha256(expectedSha) || !existsSync(socketPath)) return Promise.resolve(false);
  return new Promise((resolve) => {
    const req = http.request(
      {
        socketPath,
        method: 'GET',
        path: `/${expectedSha}`,
        timeout: timeoutMs,
      },
      (res) => {
        void streamVerifiedResponse(res, expectedSha, destPath).then(resolve);
      },
    );
    req.on('timeout', () => {
      req.destroy();
      rmSync(destPath, { force: true });
      resolve(false);
    });
    req.on('error', () => {
      rmSync(destPath, { force: true });
      resolve(false);
    });
    req.end();
  });
}

export function fetchBlobViaHttpProxy(
  proxyUrl: string,
  expectedSha: string,
  destPath: string,
  timeoutMs: number = DEFAULT_TIMEOUT_MS,
): Promise<boolean> {
  if (!isSha256(expectedSha) || !proxyUrl) return Promise.resolve(false);
  let parsed: URL;
  try {
    parsed = new URL(proxyUrl);
  } catch {
    return Promise.resolve(false);
  }
  if (parsed.protocol !== 'http:' || !parsed.hostname) return Promise.resolve(false);
  const port = parsed.port ? Number(parsed.port) : 80;
  return new Promise((resolve) => {
    const req = http.request(
      {
        host: parsed.hostname,
        port,
        method: 'GET',
        path: `http://tg-buildcache.local/blobs/${expectedSha}`,
        headers: { Host: 'tg-buildcache.local', Connection: 'close' },
        timeout: timeoutMs,
      },
      (res) => {
        void streamVerifiedResponse(res, expectedSha, destPath).then(resolve);
      },
    );
    req.on('timeout', () => {
      req.destroy();
      rmSync(destPath, { force: true });
      resolve(false);
    });
    req.on('error', () => {
      rmSync(destPath, { force: true });
      resolve(false);
    });
    req.end();
  });
}

export async function publishLanHandoff(options: {
  sourceDir: string;
  stageDir: string;
  socketPath?: string;
  productOnly?: boolean;
}): Promise<{ published: boolean; sha256: string }> {
  const sock = options.socketPath ?? DEFAULT_SOCKET;
  if (!existsSync(sock)) return { published: false, sha256: '' };
  mkdirSync(options.stageDir, { recursive: true });
  const tarPath = path.join(options.stageDir, ARCHIVE_BASENAME);
  try {
    const entries = options.productOnly ? selectProductEntries(options.sourceDir) : undefined;
    if (options.productOnly && (!entries || entries.length === 0)) {
      return { published: false, sha256: '' };
    }
    packDirectoryToTar(options.sourceDir, tarPath, entries);
    const digest = await sha256File(tarPath);
    const ok = await putBlobToUnixSocket(sock, digest, tarPath);
    return { published: ok, sha256: ok ? digest : '' };
  } catch {
    return { published: false, sha256: '' };
  } finally {
    rmSync(tarPath, { force: true });
  }
}

export async function restoreLanHandoff(options: {
  sha256: string;
  destDir: string;
  socketPath?: string;
  proxyUrl?: string;
}): Promise<{ hit: boolean; transport: 'unix' | 'proxy' | 'none' }> {
  if (!isSha256(options.sha256)) return { hit: false, transport: 'none' };
  mkdirSync(options.destDir, { recursive: true });
  const tarPath = path.join(options.destDir, ARCHIVE_BASENAME);
  try {
    let transport: 'unix' | 'proxy' | 'none' = 'none';
    const sock = options.socketPath ?? '';
    if (sock && existsSync(sock)) {
      const ok = await fetchBlobFromUnixSocket(sock, options.sha256, tarPath);
      if (ok) transport = 'unix';
    }
    if (transport === 'none' && options.proxyUrl) {
      const ok = await fetchBlobViaHttpProxy(options.proxyUrl, options.sha256, tarPath);
      if (ok) transport = 'proxy';
    }
    if (transport === 'none') return { hit: false, transport: 'none' };
    extractTarInDirectory(options.destDir, ARCHIVE_BASENAME);
    return { hit: true, transport };
  } catch {
    return { hit: false, transport: 'none' };
  } finally {
    rmSync(tarPath, { force: true });
  }
}

function writeGithubOutput(lines: readonly string[], outputFile?: string): void {
  const target = outputFile ?? process.env['GITHUB_OUTPUT'];
  if (!target) return;
  appendFileSync(target, `${lines.join('\n')}\n`, 'utf8');
}

export async function runCli(
  argv: readonly string[],
  env: Readonly<Record<string, string | undefined>> = process.env,
): Promise<number> {
  const cmd = argv[0];
  let dir = '';
  let sha = '';
  let socketPath = env['TG_BUILDCACHE_SOCK'] || DEFAULT_SOCKET;
  let proxyUrl = env['HTTP_PROXY'] || env['http_proxy'] || '';
  let outputName = 'blob_sha256';
  let productOnly = false;
  for (let i = 1; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dir') dir = argv[++i] ?? '';
    else if (arg === '--sha') sha = argv[++i] ?? '';
    else if (arg === '--socket') socketPath = argv[++i] ?? '';
    else if (arg === '--proxy') proxyUrl = argv[++i] ?? '';
    else if (arg === '--output-name') outputName = argv[++i] ?? outputName;
    else if (arg === '--product-only') productOnly = true;
  }

  if (cmd === 'put' && dir) {
    const stageDir = path.join(env['RUNNER_TEMP'] || path.dirname(path.resolve(dir)), 'lan-handoff-stage');
    const res = await publishLanHandoff({ sourceDir: dir, stageDir, socketPath, productOnly });
    writeGithubOutput([`${outputName}=${res.sha256}`], env['GITHUB_OUTPUT']);
    process.stdout.write(`${JSON.stringify(res)}\n`);
    return 0;
  }
  if (cmd === 'get' && dir) {
    const res = await restoreLanHandoff({ sha256: sha, destDir: dir, socketPath, proxyUrl });
    writeGithubOutput([`hit=${String(res.hit)}`, `transport=${res.transport}`], env['GITHUB_OUTPUT']);
    process.stdout.write(`${JSON.stringify(res)}\n`);
    return 0;
  }
  return 2;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  void runCli(process.argv.slice(2)).then((code) => {
    process.exitCode = code;
  });
}
