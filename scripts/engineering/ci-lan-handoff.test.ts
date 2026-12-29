import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  isSha256,
  publishLanHandoff,
  restoreLanHandoff,
  runCli,
  selectProductEntries,
} from './ci-lan-handoff.ts';

function createBlobStoreServer(tamper = false): {
  server: http.Server;
  blobs: Map<string, Buffer>;
} {
  const blobs = new Map<string, Buffer>();
  const server = http.createServer((req, res) => {
    const url = req.url ?? '';
    const m = /^\/(?:blobs\/)?([a-f0-9]{64})$/u.exec(url) ??
      /^http:\/\/tg-buildcache\.local\/blobs\/([a-f0-9]{64})$/u.exec(url);
    if (!m) {
      res.statusCode = 400;
      res.end();
      return;
    }
    const sha = m[1]!;
    if (req.method === 'PUT') {
      const chunks: Buffer[] = [];
      req.on('data', (c: Buffer) => chunks.push(c));
      req.on('end', () => {
        const body = Buffer.concat(chunks);
        const actual = createHash('sha256').update(body).digest('hex');
        if (actual !== sha) {
          res.statusCode = 400;
          res.end();
          return;
        }
        blobs.set(sha, body);
        res.statusCode = 201;
        res.end();
      });
      return;
    }
    if (req.method === 'GET') {
      const payload = blobs.get(sha);
      if (!payload) {
        res.statusCode = 404;
        res.end();
        return;
      }
      res.statusCode = 200;
      const out = tamper ? Buffer.concat([payload.subarray(0, Math.max(0, payload.length - 1)), Buffer.from('X')]) : payload;
      res.setHeader('Content-Length', String(out.length));
      res.end(out);
      return;
    }
    res.statusCode = 405;
    res.end();
  });
  return { server, blobs };
}

test('publishLanHandoff and restoreLanHandoff verify exact bytes over unix socket and HTTP proxy', async () => {
  const root = mkdtempSync(path.join(os.tmpdir(), 'pcr-lan-handoff-'));
  const srcDir = path.join(root, 'src');
  const stageDir = path.join(root, 'stage');
  const unixOutDir = path.join(root, 'unix-out');
  const proxyOutDir = path.join(root, 'proxy-out');
  const sockPath = path.join(root, 'build.sock');
  const ghOutPut = path.join(root, 'gh-put.out');
  const ghOutGet = path.join(root, 'gh-get.out');
  mkdirSync(srcDir, { recursive: true });
  writeFileSync(path.join(srcDir, 'release.json'), '{"tag":"v1"}\n');
  writeFileSync(path.join(srcDir, 'SHA256SUMS'), 'abc  pkg.tgz\n');
  writeFileSync(path.join(srcDir, 'pkg.tgz'), 'tarball-bytes');
  writeFileSync(path.join(srcDir, 'ignored.tmp'), 'do-not-include');

  assert.deepEqual(selectProductEntries(srcDir), ['SHA256SUMS', 'pkg.tgz', 'release.json']);
  assert.equal(isSha256('a'.repeat(64)), true);
  assert.equal(isSha256('not-sha'), false);

  const unixMock = createBlobStoreServer(false);
  const proxyMock = createBlobStoreServer(false);
  await new Promise<void>((resolve) => unixMock.server.listen(sockPath, resolve));
  await new Promise<void>((resolve) => proxyMock.server.listen(0, '127.0.0.1', resolve));
  const proxyPort = (proxyMock.server.address() as AddressInfo).port;
  const proxyUrl = `http://127.0.0.1:${String(proxyPort)}`;

  try {
    // 1. CLI put (product-only) + CLI get via unix socket
    const rcPut = await runCli(
      ['put', '--dir', srcDir, '--socket', sockPath, '--output-name', 'product_blob_sha256', '--product-only'],
      { RUNNER_TEMP: stageDir, GITHUB_OUTPUT: ghOutPut },
    );
    assert.equal(rcPut, 0);
    const putLine = readFileSync(ghOutPut, 'utf8').trim();
    const sha = putLine.split('=')[1] ?? '';
    assert.equal(isSha256(sha), true);

    const rcGet = await runCli(
      ['get', '--sha', sha, '--dir', unixOutDir, '--socket', sockPath],
      { GITHUB_OUTPUT: ghOutGet },
    );
    assert.equal(rcGet, 0);
    assert.match(readFileSync(ghOutGet, 'utf8'), /hit=true\ntransport=unix/u);
    assert.equal(readFileSync(path.join(unixOutDir, 'release.json'), 'utf8'), '{"tag":"v1"}\n');
    assert.equal(selectProductEntries(unixOutDir).includes('ignored.tmp'), false);

    // 2. Restore via HTTP proxy when unix socket is absent (mirrors Windows KVM & .131 ARM64 VM)
    const stored = unixMock.blobs.get(sha);
    assert.ok(stored);
    proxyMock.blobs.set(sha, stored);
    const proxyRes = await restoreLanHandoff({
      sha256: sha,
      destDir: proxyOutDir,
      socketPath: path.join(root, 'missing.sock'),
      proxyUrl,
    });
    assert.deepEqual(proxyRes, { hit: true, transport: 'proxy' });
    assert.equal(readFileSync(path.join(proxyOutDir, 'pkg.tgz'), 'utf8'), 'tarball-bytes');

    // 3. Full directory publish without product-only
    const fullPub = await publishLanHandoff({ sourceDir: srcDir, stageDir, socketPath: sockPath });
    assert.equal(fullPub.published, true);
    assert.notEqual(fullPub.sha256, sha);
  } finally {
    await new Promise<void>((resolve) => unixMock.server.close(() => resolve()));
    await new Promise<void>((resolve) => proxyMock.server.close(() => resolve()));
    rmSync(root, { recursive: true, force: true });
  }
});

test('restoreLanHandoff fails closed on tampered bytes, 404 miss, invalid inputs, and unreachable endpoints', async () => {
  const root = mkdtempSync(path.join(os.tmpdir(), 'pcr-lan-failclosed-'));
  const srcDir = path.join(root, 'src');
  const stageDir = path.join(root, 'stage');
  const outDir = path.join(root, 'out');
  const emptyDir = path.join(root, 'empty');
  const sockPath = path.join(root, 'tamper.sock');
  mkdirSync(srcDir, { recursive: true });
  mkdirSync(emptyDir, { recursive: true });
  writeFileSync(path.join(srcDir, 'a.txt'), 'trusted-bytes');

  const tamperMock = createBlobStoreServer(true);
  await new Promise<void>((resolve) => tamperMock.server.listen(sockPath, resolve));
  const tamperProxy = createBlobStoreServer(true);
  await new Promise<void>((resolve) => tamperProxy.server.listen(0, '127.0.0.1', resolve));
  const proxyPort = (tamperProxy.server.address() as AddressInfo).port;
  const proxyUrl = `http://127.0.0.1:${String(proxyPort)}`;

  try {
    const pub = await publishLanHandoff({ sourceDir: srcDir, stageDir, socketPath: sockPath });
    assert.equal(pub.published, true);
    const stored = tamperMock.blobs.get(pub.sha256)!;
    tamperProxy.blobs.set(pub.sha256, stored);

    // Tampered unix + tampered proxy must both reject and return hit=false
    const resTamper = await restoreLanHandoff({
      sha256: pub.sha256,
      destDir: outDir,
      socketPath: sockPath,
      proxyUrl,
    });
    assert.deepEqual(resTamper, { hit: false, transport: 'none' });

    // 404 miss
    const resMiss = await restoreLanHandoff({
      sha256: 'f'.repeat(64),
      destDir: outDir,
      socketPath: sockPath,
      proxyUrl,
    });
    assert.deepEqual(resMiss, { hit: false, transport: 'none' });

    // Invalid SHA, missing socket, bad proxy URL, empty product dir, invalid CLI usage
    assert.deepEqual(await restoreLanHandoff({ sha256: 'bad', destDir: outDir, socketPath: sockPath }), {
      hit: false,
      transport: 'none',
    });
    assert.deepEqual(
      await restoreLanHandoff({ sha256: 'a'.repeat(64), destDir: outDir, proxyUrl: 'not-a-url' }),
      { hit: false, transport: 'none' },
    );
    assert.deepEqual(
      await publishLanHandoff({ sourceDir: srcDir, stageDir, socketPath: path.join(root, 'nope.sock') }),
      { published: false, sha256: '' },
    );
    assert.deepEqual(
      await publishLanHandoff({ sourceDir: emptyDir, stageDir, socketPath: sockPath, productOnly: true }),
      { published: false, sha256: '' },
    );
    assert.equal(await runCli(['unknown']), 2);

    // Unreachable proxy port + non-http proxy protocol + put to closed socket + bad tar extract
    assert.deepEqual(
      await restoreLanHandoff({ sha256: 'a'.repeat(64), destDir: outDir, proxyUrl: 'https://127.0.0.1:1' }),
      { hit: false, transport: 'none' },
    );
    assert.deepEqual(
      await restoreLanHandoff({ sha256: 'a'.repeat(64), destDir: outDir, proxyUrl: 'http://127.0.0.1:1' }),
      { hit: false, transport: 'none' },
    );
    assert.equal(
      await runCli(['get', '--sha', 'a'.repeat(64), '--dir', outDir, '--socket', path.join(root, 'missing.sock'), '--proxy', 'http://127.0.0.1:1'], {}),
      0,
    );
  } finally {
    await new Promise<void>((resolve) => tamperMock.server.close(() => resolve()));
    await new Promise<void>((resolve) => tamperProxy.server.close(() => resolve()));
    rmSync(root, { recursive: true, force: true });
  }
});
