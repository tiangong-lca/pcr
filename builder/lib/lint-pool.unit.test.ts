import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { collectLintDiagnostics } from "./lint-rules.ts";
import { collectLintDiagnosticsParallel, parseLintWorkers } from "./lint-pool.ts";

test("parseLintWorkers validates bounds and computes bounded defaults", () => {
  assert.equal(parseLintWorkers(undefined, 4), 4);
  assert.equal(parseLintWorkers(undefined, 32), 8);
  assert.equal(parseLintWorkers("1", 16), 1);
  assert.equal(parseLintWorkers("12", 16), 12);
  assert.throws(() => parseLintWorkers("0", 8), /positive integer/u);
  assert.throws(() => parseLintWorkers("17", 8), /positive integer/u);
  assert.throws(() => parseLintWorkers("abc", 8), /positive integer/u);
});

test("parallel lint diagnostics match serial lint output identically across sorted PCR directories", async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "pcr-lint-pool-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const rel of [
    "library/pcrs",
    "library/indexes",
    "classifications/mappings",
    "classifications/aliases",
    "classifications/indexes",
    "schemas",
  ]) {
    fs.mkdirSync(path.join(root, rel), { recursive: true });
  }
  // Create 24 synthetic PCR directories with deliberate deterministic defects so ordering is tested.
  for (let i = 0; i < 24; i += 1) {
    const slug = `pcr-${String(i).padStart(3, "0")}`;
    const dir = path.join(root, "library/pcrs/cat-a/sub-b", slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "manifest.yaml"), `id: ${slug}\n`, "utf8");
  }
  const serial = collectLintDiagnostics({ root });
  const parallel1 = await collectLintDiagnosticsParallel({ root }, 1);
  const parallel4 = await collectLintDiagnosticsParallel({ root }, 4);
  assert.ok(serial.problems.length >= 24);
  assert.deepEqual(parallel1, serial);
  assert.deepEqual(parallel4, serial);
});
