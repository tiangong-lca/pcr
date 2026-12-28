import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

export interface QualificationReceipt {
  readonly schema: 1;
  readonly kind: "pcr-full-qualification-receipt";
  readonly repository: string;
  readonly repositoryId: string;
  readonly sourceCommit: string;
  readonly sourceTree: string;
  readonly productTag: string;
  readonly productArtifactId: string;
  readonly validateRunId: string;
  readonly validateRunAttempt: string;
}

const SHA40 = /^[a-f0-9]{40}$/u;
const NUMERIC = /^[1-9]\d{0,19}$/u;
const EXPECTED_REPO = "tiangong-lca/pcr";
const EXPECTED_REPO_ID = "1277836444";

export function validateQualificationReceipt(
  value: unknown,
  expected: {
    readonly sourceCommit: string;
    readonly sourceTree: string;
    readonly productTag: string;
    readonly repository?: string;
    readonly repositoryId?: string;
  },
): QualificationReceipt {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Qualification receipt must be a JSON object.");
  }
  const r = value as Record<string, unknown>;
  const repo = expected.repository ?? EXPECTED_REPO;
  const repoId = expected.repositoryId ?? EXPECTED_REPO_ID;
  if (
    r.schema !== 1 ||
    r.kind !== "pcr-full-qualification-receipt" ||
    r.repository !== repo ||
    r.repositoryId !== repoId ||
    typeof r.sourceCommit !== "string" ||
    !SHA40.test(r.sourceCommit) ||
    r.sourceCommit !== expected.sourceCommit ||
    typeof r.sourceTree !== "string" ||
    !SHA40.test(r.sourceTree) ||
    r.sourceTree !== expected.sourceTree ||
    typeof r.productTag !== "string" ||
    r.productTag !== expected.productTag ||
    typeof r.productArtifactId !== "string" ||
    !NUMERIC.test(r.productArtifactId) ||
    typeof r.validateRunId !== "string" ||
    !NUMERIC.test(r.validateRunId) ||
    typeof r.validateRunAttempt !== "string" ||
    !NUMERIC.test(r.validateRunAttempt)
  ) {
    throw new Error("Qualification receipt does not match exact source commit, tree, repository, or product tag.");
  }
  return r as unknown as QualificationReceipt;
}

export function createQualificationReceipt(options: {
  readonly root: string;
  readonly outputPath: string;
  readonly repository: string;
  readonly repositoryId: string;
  readonly sourceCommit: string;
  readonly productTag: string;
  readonly productArtifactId: string;
  readonly validateRunId: string;
  readonly validateRunAttempt: string;
}): QualificationReceipt {
  const head = execFileSync("git", ["rev-parse", "HEAD"], { cwd: options.root, encoding: "utf8" }).trim();
  const tree = execFileSync("git", ["rev-parse", "HEAD^{tree}"], { cwd: options.root, encoding: "utf8" }).trim();
  if (head !== options.sourceCommit) {
    throw new Error("Qualification receipt sourceCommit does not match checked-out HEAD.");
  }
  const receipt: QualificationReceipt = validateQualificationReceipt(
    {
      schema: 1,
      kind: "pcr-full-qualification-receipt",
      repository: options.repository,
      repositoryId: options.repositoryId,
      sourceCommit: head,
      sourceTree: tree,
      productTag: options.productTag,
      productArtifactId: options.productArtifactId,
      validateRunId: options.validateRunId,
      validateRunAttempt: options.validateRunAttempt,
    },
    {
      sourceCommit: head,
      sourceTree: tree,
      productTag: options.productTag,
      repository: options.repository,
      repositoryId: options.repositoryId,
    },
  );
  fs.mkdirSync(path.dirname(path.resolve(options.outputPath)), { recursive: true });
  fs.writeFileSync(options.outputPath, `${JSON.stringify(receipt, null, 2)}\n`, "utf8");
  return receipt;
}

export function resolveVerifiedReuse(options: {
  readonly root: string;
  readonly sourceCommit: string;
  readonly productTag: string;
  readonly repository?: string;
  readonly repositoryId?: string;
}): { readonly reused: boolean; readonly productArtifactId: string; readonly validateRunId: string; readonly reason: string } {
  const repo = options.repository ?? EXPECTED_REPO;
  const repoId = options.repositoryId ?? EXPECTED_REPO_ID;
  const tree = execFileSync("git", ["rev-parse", `${options.sourceCommit}^{tree}`], {
    cwd: options.root,
    encoding: "utf8",
  }).trim();
  if (!SHA40.test(options.sourceCommit) || !SHA40.test(tree)) {
    return { reused: false, productArtifactId: "", validateRunId: "", reason: "invalid-source-identity" };
  }
  const runsRaw = spawnSync(
    "gh",
    [
      "api",
      `/repos/${repo}/actions/workflows/validate.yml/runs?head_sha=${options.sourceCommit}&status=completed&per_page=10`,
    ],
    { cwd: options.root, encoding: "utf8" },
  );
  if (runsRaw.status !== 0) {
    return { reused: false, productArtifactId: "", validateRunId: "", reason: "runs-query-failed" };
  }
  const runs = ((JSON.parse(runsRaw.stdout) as { workflow_runs?: Array<Record<string, unknown>> }).workflow_runs ?? [])
    .filter((run) => run.conclusion === "success" && run.head_sha === options.sourceCommit);

  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "pcr-reuse-"));
  try {
    for (const run of runs) {
      const runId = String(run.id ?? "");
      if (!NUMERIC.test(runId)) continue;
      const artRaw = spawnSync("gh", ["api", `/repos/${repo}/actions/runs/${runId}/artifacts?per_page=100`], {
        cwd: options.root,
        encoding: "utf8",
      });
      if (artRaw.status !== 0) continue;
      const artifacts = ((JSON.parse(artRaw.stdout) as { artifacts?: Array<Record<string, unknown>> }).artifacts ?? []);
      const receiptArt = artifacts.find(
        (a) => a.name === `pcr-qualification-receipt-${options.sourceCommit}` && a.expired === false,
      );
      if (!receiptArt) continue;
      const dir = path.join(scratch, runId);
      fs.mkdirSync(dir, { recursive: true });
      const dl = spawnSync(
        "gh",
        ["run", "download", runId, "--repo", repo, "--name", `pcr-qualification-receipt-${options.sourceCommit}`, "--dir", dir],
        { cwd: options.root, encoding: "utf8" },
      );
      if (dl.status !== 0) continue;
      const receiptPath = path.join(dir, `pcr-qualification-receipt-${options.sourceCommit}.json`);
      if (!fs.existsSync(receiptPath)) continue;
      const attest = spawnSync(
        "gh",
        [
          "attestation",
          "verify",
          receiptPath,
          "--repo",
          repo,
          "--signer-workflow",
          `${repo}/.github/workflows/validate.yml`,
        ],
        { cwd: options.root, encoding: "utf8" },
      );
      if (attest.status !== 0) continue;
      let parsed: QualificationReceipt;
      try {
        parsed = validateQualificationReceipt(JSON.parse(fs.readFileSync(receiptPath, "utf8")), {
          sourceCommit: options.sourceCommit,
          sourceTree: tree,
          productTag: options.productTag,
          repository: repo,
          repositoryId: repoId,
        });
      } catch {
        continue;
      }
      if (parsed.validateRunId !== runId) continue;
      const productArt = artifacts.find(
        (a) => String(a.id ?? "") === parsed.productArtifactId && a.expired === false,
      );
      if (!productArt) continue;
      return {
        reused: true,
        productArtifactId: parsed.productArtifactId,
        validateRunId: runId,
        reason: "verified-exact-sha-attestation",
      };
    }
    return { reused: false, productArtifactId: "", validateRunId: "", reason: "no-verified-receipt" };
  } finally {
    fs.rmSync(scratch, { recursive: true, force: true });
  }
}

function main(argv: readonly string[]): void {
  const [command] = argv;
  if (command === "create") {
    const out = argv[1];
    if (!out) throw new Error("Usage: qualification-reuse.ts create <output-json>");
    const receipt = createQualificationReceipt({
      root: process.cwd(),
      outputPath: out,
      repository: process.env.GITHUB_REPOSITORY ?? "",
      repositoryId: process.env.GITHUB_REPOSITORY_ID ?? "",
      sourceCommit: process.env.GITHUB_SHA ?? "",
      productTag: process.env.PCR_PRODUCT_TAG ?? "",
      productArtifactId: process.env.PCR_PRODUCT_ARTIFACT_ID ?? "",
      validateRunId: process.env.GITHUB_RUN_ID ?? "",
      validateRunAttempt: process.env.GITHUB_RUN_ATTEMPT ?? "",
    });
    process.stdout.write(`${JSON.stringify(receipt)}\n`);
    return;
  }
  if (command === "resolve") {
    const productTag = argv[1] ?? process.env.PCR_PRODUCT_TAG ?? "";
    const force = process.env.PCR_FORCE_REVALIDATE === "true";
    const result = force
      ? { reused: false, productArtifactId: "", validateRunId: "", reason: "forced-revalidation" }
      : resolveVerifiedReuse({
          root: process.cwd(),
          sourceCommit: process.env.GITHUB_SHA ?? "",
          productTag,
          repository: process.env.GITHUB_REPOSITORY ?? EXPECTED_REPO,
          repositoryId: process.env.GITHUB_REPOSITORY_ID ?? EXPECTED_REPO_ID,
        });
    const ghOut = process.env.GITHUB_OUTPUT;
    if (ghOut) {
      fs.appendFileSync(
        ghOut,
        `reuse_verified=${result.reused}\nreused_product_artifact_id=${result.productArtifactId}\nreused_validate_run_id=${result.validateRunId}\nreuse_reason=${result.reason}\n`,
        "utf8",
      );
    }
    process.stdout.write(`${JSON.stringify(result)}\n`);
    return;
  }
  throw new Error("Usage: qualification-reuse.ts create <output-json> | resolve <product-tag>");
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  }
}
