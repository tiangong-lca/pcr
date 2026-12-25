/** Build one complete candidate. No registry, tag, pointer or deployment writes. */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { readProductIdentity, readProductVersion } from "./product-identity.ts";
import { validateProductManifest, verifyProductArtifacts, verifyProductWebTree } from "./product-release.ts";
import { runProductSeo } from "./product-seo.ts";
import { assertSuccessfulSeo } from "./product-web-build-artifact.ts";
import { copySourceTree, filesystemFacts, scratchEnvironment, selectScratchWorkspace } from "../../packages/pcr-docs/scripts/build-storage.ts";

const hash = (file: string) => createHash("sha256").update(readFileSync(file)).digest("hex");

export function assertCandidateSource(actual: string, expected: string | undefined) {
  if (expected?.length !== 40 || !/^[a-f0-9]{40}$/.test(expected) || expected !== actual)
    throw new Error("A candidate requires a matching approved commit.");
}

// The pin must come from a separate trusted build record, never the received bundle.
export function checkCandidateReceipt(directory: string, pin: string | undefined) {
  if (pin?.length !== 64 || !/^[a-f0-9]{64}$/.test(pin)) throw new Error("Missing trusted receipt digest.");
  if (!lstatSync(directory).isDirectory()) throw new Error("Expected a candidate directory.");
  for (const name of readdirSync(directory)) {
    const stat = lstatSync(path.join(directory, name));
    if (!stat.isFile() || stat.nlink !== 1) throw new Error("Expected independent regular files.");
  }
  const receipt = path.join(directory, "candidate.json");
  if (lstatSync(receipt).size > 4096 || hash(receipt) !== pin) throw new Error("Candidate receipt mismatch.");
  const metadata = JSON.parse(readFileSync(receipt, "utf8"));
  const release = path.join(directory, "release.json");
  const seo = path.join(directory, "web-seo.json");
  if (metadata?.schema !== 1 || lstatSync(release).size > 1024 ** 2 || lstatSync(seo).size > 64 * 1024 ** 2 ||
      metadata.manifestSha256 !== hash(release) || metadata.seoSha256 !== hash(seo))
    throw new Error("Candidate evidence mismatch.");
  assertSuccessfulSeo(seo);
  return { identity: metadata.identity, release: JSON.parse(readFileSync(release, "utf8")) };
}

export async function verifyCandidate(root: string, expected: string | undefined, directory: string, pin: string | undefined) {
  const identity = readProductIdentity(root);
  assertCandidateSource(identity.sourceCommit, expected);
  const evidence = checkCandidateReceipt(directory, pin);
  const manifest = validateProductManifest(evidence.release, { identity, toolchain: readProductVersion(root) });
  if (JSON.stringify(evidence.identity) !== JSON.stringify(identity)) throw new Error("Unexpected receipt identity.");
  const files = ["candidate.json", "release.json", "SHA256SUMS", "web-seo.json", ...manifest.artifacts.map(a => a.filename)];
  if (JSON.stringify(readdirSync(directory).sort()) !== JSON.stringify(files.sort())) throw new Error("Unexpected candidate files.");
  await verifyProductArtifacts(directory, { expectedIdentity: identity });
}

export async function buildCandidate(root: string, expected: string | undefined, output: string) {
  const identity = readProductIdentity(root);
  assertCandidateSource(identity.sourceCommit, expected);
  const version = readProductVersion(root);
  if (process.platform !== "linux" || process.arch !== "x64" || process.versions.node !== version.node ||
      execFileSync("npm", ["--version"], { encoding: "utf8" }).trim() !== version.npm)
    throw new Error("Use the locked EdgeOne Linux toolchain.");
  if (existsSync(output) || existsSync(output + ".partial")) throw new Error("Candidate output exists.");
  const scratch = selectScratchWorkspace({
    repoRoot: root, constraint: filesystemFacts(root), requiredBytes: 18 * 1024 ** 3,
  });
  const work = path.join(scratch.scratchRoot, "repo");
  const started = performance.now();
  function checkpoint(stage: string) {
    console.log(JSON.stringify({ event: "edgeone-candidate", stage, seconds: Math.round((performance.now() - started) / 1000) }));
  }
  try {
    const { gitEnvironment } = copySourceTree({ from: root, to: work });
    const env = scratchEnvironment({
      PATH: process.env.PATH, HOME: scratch.scratchRoot, CI: "true",
      PCR_DOCS_GENERATE_WORKERS: "3", PCR_SOURCE_VERIFY_WORKERS: "4",
      PCR_GOOGLE_SITE_VERIFICATION: process.env.PCR_GOOGLE_SITE_VERIFICATION,
      PCR_BAIDU_SITE_VERIFICATION: process.env.PCR_BAIDU_SITE_VERIFICATION,
      npm_config_offline: "true", npm_config_update_notifier: "false",
    }, gitEnvironment);
    const npm = (...args: string[]) => execFileSync("npm", args, { cwd: work, env, stdio: "inherit" });
    const web = path.join(work, "packages/pcr-docs/out");
    const stage = output + ".partial";
    const seo = path.join(scratch.scratchRoot, "seo.json");
    const checker = path.join(work, "scripts/vendor/workspace-seo/check.py");
    checkpoint("source");
    npm("run", "docs:build");
    checkpoint("export");
    await runProductSeo({ root: work, webDirectory: web, seoReport: seo, checker, env });
    assertSuccessfulSeo(seo);
    checkpoint("seo");
    mkdirSync(path.dirname(output), { recursive: true });
    npm("run", "product:build", "--", identity.tag, stage, web);
    checkpoint("sealed");
    const manifest = path.join(stage, "release.json");
    await verifyProductWebTree(web, JSON.parse(readFileSync(manifest, "utf8")));
    assertCandidateSource(readProductIdentity(root).sourceCommit, expected);
    writeFileSync(path.join(stage, "web-seo.json"), readFileSync(seo), { flag: "wx" });
    writeFileSync(path.join(stage, "candidate.json"), JSON.stringify({
      schema: 1, identity, manifestSha256: hash(manifest), seoSha256: hash(seo),
    }) + "\n", { flag: "wx" });
    const receiptSha256 = hash(path.join(stage, "candidate.json"));
    await verifyCandidate(root, expected, stage, receiptSha256);
    if (existsSync(output)) throw new Error("Candidate output changed.");
    renameSync(stage, output);
    console.log(JSON.stringify({ event: "edgeone-receipt", sourceCommit: identity.sourceCommit, receiptSha256 }));
    checkpoint("verified");
  } finally {
    rmSync(scratch.scratchRoot, { recursive: true, force: true, maxRetries: 3 });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const directory = path.resolve("dist/edgeone-product");
  const [command = "build", ...extra] = process.argv.slice(2);
  if (extra.length || !["build", "verify"].includes(command)) throw new Error("Expected build or verify.");
  if (command === "verify")
    await verifyCandidate(process.cwd(), process.env.PCR_CANDIDATE_SHA, directory, process.env.PCR_RECEIPT_SHA256);
  else await buildCandidate(process.cwd(), process.env.PCR_CANDIDATE_SHA, directory);
}
