import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { linkSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { assertCandidateSource, checkCandidateReceipt } from "./edgeone-candidate.ts";

const digest = (value: string) => createHash("sha256").update(value).digest("hex");

test("only the full approved source SHA is accepted", () => {
  const commit = "a".repeat(40);
  assertCandidateSource(commit, commit);
  for (const value of [undefined, "main", commit.slice(0, 8), "b".repeat(40), commit + "\n"])
    assert.throws(() => assertCandidateSource(commit, value), /approved commit/);
});

test("an independent pin binds both the manifest and complete SEO evidence", t => {
  const root = mkdtempSync(path.join(tmpdir(), "pcr-candidate-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const file = (name: string) => path.join(root, name);
  const report = { schema: 1, origin: "https://pcr.tiangong.earth", mode: "artifact", complete: true, counts: {}, findings: [] };
  const manifest = "{}";
  const update = () => {
    const seo = JSON.stringify(report);
    const receipt = JSON.stringify({ schema: 1, manifestSha256: digest(manifest), seoSha256: digest(seo) });
    writeFileSync(file("web-seo.json"), seo);
    writeFileSync(file("candidate.json"), receipt);
    return digest(receipt);
  };
  writeFileSync(file("release.json"), manifest);
  const pin = update();
  assert.deepEqual(checkCandidateReceipt(root, pin).release, {});
  assert.throws(() => checkCandidateReceipt(root, undefined), /trusted receipt/);
  assert.throws(() => checkCandidateReceipt(root, digest("other")), /receipt mismatch/);
  writeFileSync(file("release.json"), "[]");
  assert.throws(() => checkCandidateReceipt(root, pin), /evidence mismatch/);
  writeFileSync(file("release.json"), manifest);
  writeFileSync(file("web-seo.json"), "{}");
  assert.throws(() => checkCandidateReceipt(root, pin), /evidence mismatch/);
  report.complete = false;
  const incomplete = update();
  assert.throws(() => checkCandidateReceipt(root, incomplete), /complete verification/);
  linkSync(file("candidate.json"), file("extra"));
  assert.throws(() => checkCandidateReceipt(root, incomplete), /independent regular files/);
});
