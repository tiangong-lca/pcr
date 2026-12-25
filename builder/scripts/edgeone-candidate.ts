/** Build one complete candidate. No registry, tag, pointer or deployment writes. */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { readProductIdentity, readProductVersion } from "./product-identity.ts";
import { verifyProductArtifacts, verifyProductWebTree } from "./product-release.ts";
import { runProductSeo } from "./product-seo.ts";
import { assertSuccessfulSeo } from "./product-web-build-artifact.ts";
import { copySourceTree, filesystemFacts, scratchEnvironment, selectScratchWorkspace } from "../../packages/pcr-docs/scripts/build-storage.ts";

const hash = (file: string) => createHash("sha256").update(readFileSync(file)).digest("hex");

export function assertCandidateSource(actual: string, expected: string | undefined) {
  if (!expected || !/^[a-f0-9]{40}$/.test(expected) || expected !== actual)
    throw new Error("A candidate requires a matching approved commit.");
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
    const snapshot = JSON.parse(readFileSync(path.join(path.dirname(checker), "manifest.json"), "utf8"));
    if (snapshot.source_repository !== "tiangong-lca/workspace" || snapshot.source_path !== "scripts/seo/check.py" ||
        snapshot.schema !== 1 || snapshot.generated !== true || !/^[a-f0-9]{40}$/.test(snapshot.source_commit) ||
        snapshot.sha256 !== hash(checker)) throw new Error("Unexpected SEO snapshot.");
    checkpoint("source");
    npm("run", "docs:build");
    checkpoint("export");
    await runProductSeo({ root: work, webDirectory: web, seoReport: seo, checker, env });
    assertSuccessfulSeo(seo);
    checkpoint("seo");
    mkdirSync(path.dirname(output), { recursive: true });
    npm("run", "product:build", "--", identity.tag, stage, web);
    checkpoint("sealed");
    await verifyProductArtifacts(stage, { expectedIdentity: identity });
    const manifest = path.join(stage, "release.json");
    await verifyProductWebTree(web, JSON.parse(readFileSync(manifest, "utf8")));
    assertCandidateSource(readProductIdentity(root).sourceCommit, expected);
    writeFileSync(path.join(stage, "web-seo.json"), readFileSync(seo), { flag: "wx" });
    writeFileSync(path.join(stage, "candidate.json"), JSON.stringify({
      schema: 1, identity, manifestSha256: hash(manifest), seoSha256: hash(seo),
    }) + "\n", { flag: "wx" });
    if (existsSync(output)) throw new Error("Candidate output changed.");
    renameSync(stage, output);
    checkpoint("verified");
  } finally {
    rmSync(scratch.scratchRoot, { recursive: true, force: true, maxRetries: 3 });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await buildCandidate(process.cwd(), process.env.PCR_CANDIDATE_SHA, path.resolve("dist/edgeone-product"));
}
