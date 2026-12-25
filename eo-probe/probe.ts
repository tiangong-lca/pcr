/** Standalone, one-shot source build with an encrypted test handoff. */
import { exportCandidate } from "./export.ts";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, realpathSync, rmSync, statfsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.dirname(here);
const git = (...args: string[]) => execFileSync("git", args, { cwd: repo, encoding: "utf8" }).trim();
const sha = git("rev-parse", "HEAD");
if (realpathSync(process.cwd()) !== realpathSync(here) || existsSync("status") ||
    !/^[0-9a-f]{40}$/.test(sha) ||
    git("rev-parse", "HEAD:library") !== "3fc1256c133a9d2fbe28a54e78343968a8b01148")
  throw Error("Unexpected source or working directory.");
const parent = ["/var/tmp", "/tmp"].find(dir => {
  if (!existsSync(dir)) return false;
  const f = statfsSync(dir);
  console.log(JSON.stringify({ event: "probe-disk", dir, free: f.bavail * f.bsize, type: f.type }));
  return ![0x01021994, 0x858458f6].includes(f.type) && f.bavail * f.bsize >= 7 * 1024 ** 3;
});
if (!parent) throw Error("Insufficient disk scratch for source build.");
const dir = mkdtempSync(path.join(parent, "pcr-rehearsal-"));
const src = path.join(dir, "src");
const start = Date.now();
try {
  const env = { PATH: process.env.PATH, HOME: dir, TMPDIR: dir, CI: "true", PCR_CANDIDATE_SHA: sha,
    PCR_BUILD_SCRATCH_DIR: dir, npm_config_update_notifier: "false" };
  execFileSync("git", ["clone", "-q", "--shared", "--no-checkout", repo, src], { env });
  const run = (cmd: string, ...args: string[]) => execFileSync(cmd, args, { cwd: src, env, stdio: "inherit" });
  run("git", "checkout", "-q", "--detach", sha);
  const revision = (arg: string) => execFileSync("git", ["rev-parse", arg], { cwd: src, env, encoding: "utf8" }).trim();
  if (revision("--is-shallow-repository") === "true") {
    run("git", "remote", "set-url", "origin", "https://github.com/tiangong-lca/pcr.git");
    run("git", "fetch", "--quiet", "--unshallow", "--no-tags", "--filter=blob:none", "origin", sha);
  }
  if (revision("--is-shallow-repository") !== "false" || revision("HEAD") !== sha) throw Error("Expected complete pinned history.");
  console.log(JSON.stringify({ event: "probe-history", ms: Date.now() - start }));
  const install = (prefix: string) => run("npm", "ci", "--prefix", prefix, "--ignore-scripts", "--include=dev", "--no-audit", "--no-fund");
  install(path.join(repo,"builder/edgeone"));
  env.PATH = path.join(repo, "builder/edgeone/node_modules/.bin") + ":" + env.PATH;
  install(".");
  install("packages/pcr-docs");
  rmSync(path.join(dir,".npm"), { recursive: true, force: true });
  console.log(JSON.stringify({ event: "probe-installed", sha, ms: Date.now() - start }));
  run("node", "builder/scripts/edgeone-candidate.ts", "build");
  if (git("rev-parse", "HEAD") !== sha) throw Error("Source changed.");
  mkdirSync("status");
  exportCandidate(path.join(src, "dist/edgeone-product"), "status", sha);
  writeFileSync("status/index.html", "<!doctype html><title>Build check</title>Verified", { flag: "wx" });
  console.log(JSON.stringify({ event: "probe-complete", sha, ms: Date.now() - start }));
} finally {
  rmSync(dir, { recursive: true, force: true, maxRetries: 3 });
}
