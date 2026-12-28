import assert from "node:assert/strict";
import test from "node:test";
import { validateQualificationReceipt } from "./qualification-reuse.ts";

const valid = {
  schema: 1,
  kind: "pcr-full-qualification-receipt",
  repository: "tiangong-lca/pcr",
  repositoryId: "1277836444",
  sourceCommit: "a".repeat(40),
  sourceTree: "b".repeat(40),
  productTag: "v0.4.18",
  productArtifactId: "987654321",
  validateRunId: "52339000001",
  validateRunAttempt: "1",
};

const expected = {
  sourceCommit: "a".repeat(40),
  sourceTree: "b".repeat(40),
  productTag: "v0.4.18",
};

test("validateQualificationReceipt accepts exact source, tree, tag, and repository match", () => {
  const receipt = validateQualificationReceipt(valid, expected);
  assert.equal(receipt.productArtifactId, "987654321");
});

test("validateQualificationReceipt fails closed on tampered commit, tree, tag, repo, or artifact ID", () => {
  for (const mutation of [
    { sourceCommit: "c".repeat(40) },
    { sourceTree: "d".repeat(40) },
    { productTag: "v0.4.19" },
    { repository: "attacker/pcr" },
    { repositoryId: "999" },
    { productArtifactId: "not-a-number" },
    { productArtifactId: "0" },
    { validateRunId: "" },
    { schema: 2 },
  ]) {
    assert.throws(
      () => validateQualificationReceipt({ ...valid, ...mutation }, expected),
      /does not match exact source commit/u,
    );
  }
});
