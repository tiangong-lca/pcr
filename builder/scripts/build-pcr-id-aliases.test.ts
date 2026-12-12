import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import {
  CPC_3_ACCEPTED_MAPPING_PATH,
  CPC_3_LEAF_SLUGS_PATH,
  PCR_ID_ALIASES_PATH,
  PCR_ID_RESTORATIONS_PATH,
  buildOrCheckPcrIdAliases,
  createPcrIdAliasRegistry,
} from "./build-pcr-id-aliases.ts";
import {
  assertManagedRealPathContained,
  readManagedUtf8File,
} from "../../packages/pcr-core/src/managed-file-read.ts";
import { renderYaml } from "../../packages/pcr-core/src/yaml-lite.ts";

function leaf(code: string, slug: string) {
  return {
    code,
    title: `Leaf ${code}`,
    pcr_dir: `library/pcrs/domain/subdomain/${slug}`,
    pcr_id: `pcr.domain.subdomain.${slug}`,
  };
}

function inventory(leaves: ReturnType<typeof leaf>[]) {
  return {
    schema_version: 1,
    classification_system: "CPC",
    classification_version: "3.0",
    status: "scaffold",
    leaves,
  };
}

function acceptedEdge(sourceLeaf: ReturnType<typeof leaf>, pcrId = sourceLeaf.pcr_id) {
  return {
    code: sourceLeaf.code,
    label: sourceLeaf.title,
    pcr_id: pcrId,
    mapping_type: "exact",
    confidence: "reviewed",
    acceptance: {
      status: "accepted",
      decided_by: "maintainers",
      decided_at_utc: "2026-07-14T14:44:36Z",
      decision_ref: "docs/adr/decision.md",
    },
  };
}

function mapping(mappings: ReturnType<typeof acceptedEdge>[]) {
  return {
    schema_version: 2,
    classification_system: "CPC",
    classification_version: "3.0",
    status: "current",
    mappings,
  };
}

test("explicit restorations survive regeneration and invalid inputs leave installed bytes intact", (t) => {
  const root = mkdtempSync(path.join(tmpdir(), "tiangong-pcr-restoration-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const write = (relative: string, value: string) => {
    mkdirSync(path.dirname(path.join(root, relative)), { recursive: true });
    writeFileSync(path.join(root, relative), value);
  };
  write(CPC_3_LEAF_SLUGS_PATH, JSON.stringify(inventory([])));
  write(CPC_3_ACCEPTED_MAPPING_PATH, renderYaml(mapping([])));
  write("docs/adr/restoration.md", "# Explicit terminal identity restoration\n");
  write("library/pcrs/domain/subdomain/current/manifest.yaml", renderYaml({
    schema_version: 1, id: "pcr.domain.subdomain.current", title: { "en-US": "Current", "zh-CN": null },
    pcr_kind: "product_category_rule", status: "candidate", content_maturity: "authored_methodology",
  }));
  const alias = {
    source_pcr_id: "pcr.domain.subdomain.former", source_pcr_path: "library/pcrs/domain/subdomain/former",
    target: { kind: "canonical_pcr", pcr_id: "pcr.domain.subdomain.current" },
    reason: "canonical_pcr_replacement", decision_ref: "docs/adr/restoration.md",
  };
  const document = { schema_version: 1, registry_kind: "legacy-pcr-id-aliases", status: "current", aliases: [alias] };
  write(PCR_ID_RESTORATIONS_PATH, JSON.stringify(document));
  const built = buildOrCheckPcrIdAliases(root);
  assert.deepEqual(built.registry.aliases, [alias]);
  assert.doesNotThrow(() => buildOrCheckPcrIdAliases(root, { checkOnly: true }));
  const installed = readFileSync(path.join(root, PCR_ID_ALIASES_PATH), "utf8");
  for (const aliases of [
    [alias, alias],
    [{ ...alias, target: { kind: "canonical_pcr", pcr_id: "pcr.domain.subdomain.absent" } }],
    [{ ...alias, target: { kind: "canonical_pcr", pcr_id: alias.source_pcr_id } }],
    [{ ...alias, decision_ref: "docs/adr/absent.md" }],
    [{ ...alias, reason: "empty_scaffold_migration", target: { kind: "classification_coverage", classification_system: "cpc", classification_version: "3.0", code: "100" } }],
    [alias, { ...alias, source_pcr_id: "pcr.domain.subdomain.current", source_pcr_path: "library/pcrs/domain/subdomain/current" }],
  ]) {
    write(PCR_ID_RESTORATIONS_PATH, JSON.stringify({ ...document, aliases }));
    assert.throws(() => buildOrCheckPcrIdAliases(root));
    assert.equal(readFileSync(path.join(root, PCR_ID_ALIASES_PATH), "utf8"), installed);
  }
  for (const invalid of ["{", JSON.stringify({ ...document, status: "draft" })]) {
    write(PCR_ID_RESTORATIONS_PATH, invalid);
    assert.throws(() => buildOrCheckPcrIdAliases(root));
    assert.equal(readFileSync(path.join(root, PCR_ID_ALIASES_PATH), "utf8"), installed);
  }
  rmSync(path.join(root, PCR_ID_RESTORATIONS_PATH));
  write("outside.json", JSON.stringify(document));
  symlinkSync(path.join(root, "outside.json"), path.join(root, PCR_ID_RESTORATIONS_PATH));
  assert.throws(() => buildOrCheckPcrIdAliases(root), /symbolic link/u);
  assert.equal(readFileSync(path.join(root, PCR_ID_ALIASES_PATH), "utf8"), installed);
});

test("alias registry omits canonical leaf ids and routes unmapped leaves to coverage", () => {
  const canonical = leaf("100", "canonical");
  const unmapped = leaf("200", "unmapped");
  const registry = createPcrIdAliasRegistry({
    leafSlugs: inventory([canonical, unmapped]),
    mapping: mapping([acceptedEdge(canonical)]),
  });

  assert.equal(registry.aliases.length, 1);
  assert.deepEqual(registry.aliases[0]!.target, {
    kind: "classification_coverage",
    classification_system: "cpc",
    classification_version: "3.0",
    code: "200",
  });
  assert.equal(registry.aliases[0]!.source_pcr_id, unmapped.pcr_id);
});

test("a mapping to a different semantic PCR preserves the old id's coverage locator", () => {
  const source = leaf("100", "old-name");
  const registry = createPcrIdAliasRegistry({
    leafSlugs: inventory([source]),
    mapping: mapping([acceptedEdge(source, "pcr.domain.subdomain.reviewed-name")]),
  });

  assert.deepEqual(registry.aliases[0]!.target, {
    kind: "classification_coverage",
    classification_system: "cpc",
    classification_version: "3.0",
    code: "100",
  });
  assert.equal(registry.aliases[0]!.reason, "empty_scaffold_migration");
});

test("alias registry rejects duplicate leaf-derived identities", () => {
  const first = leaf("100", "duplicate");
  const second = { ...leaf("200", "other"), pcr_id: first.pcr_id };
  assert.throws(
    () => createPcrIdAliasRegistry({
      leafSlugs: inventory([first, second]),
      mapping: mapping([]),
    }),
    /leaf-derived PCR id .* occurs more than once/u,
  );
});

test("build and check preserve unmapped material identities while retaining legacy locators", (t) => {
  const root = mkdtempSync(path.join(tmpdir(), "tiangong-pcr-alias-build-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const sourceLeaf = leaf("100", "unmapped");
  for (const relativePath of [CPC_3_LEAF_SLUGS_PATH, CPC_3_ACCEPTED_MAPPING_PATH]) {
    mkdirSync(path.dirname(path.join(root, relativePath)), { recursive: true });
  }
  writeFileSync(
    path.join(root, CPC_3_LEAF_SLUGS_PATH),
    `${JSON.stringify(inventory([sourceLeaf]), null, 2)}\n`,
  );
  writeFileSync(path.join(root, CPC_3_ACCEPTED_MAPPING_PATH), renderYaml(mapping([])));
  const normalizedLeavesPath = path.join(
    root,
    "classifications/systems/cpc/3.0/normalized/leaves.json",
  );
  writeFileSync(
    normalizedLeavesPath,
    `${JSON.stringify({
      classification_system: "CPC",
      classification_version: "3.0",
      leaves: [{ code: sourceLeaf.code }],
    }, null, 2)}\n`,
  );
  const decisionPath = path.join(
    root,
    "docs/adr/0003-retire-cpc-leaf-derived-pcr-identities.md",
  );
  mkdirSync(path.dirname(decisionPath), { recursive: true });
  writeFileSync(decisionPath, "# Fixture alias decision\n");
  mkdirSync(path.join(root, "library/pcrs"), { recursive: true });

  const built = buildOrCheckPcrIdAliases(root);
  assert.equal(built.registry.aliases.length, 1);
  assert.equal(
    readFileSync(path.join(root, PCR_ID_ALIASES_PATH), "utf8"),
    built.content,
  );
  assert.doesNotThrow(() => buildOrCheckPcrIdAliases(root, { checkOnly: true }));

  const manifestPath = path.join(root, sourceLeaf.pcr_dir, "manifest.yaml");
  mkdirSync(path.dirname(manifestPath), { recursive: true });
  const candidate = {
    schema_version: 1, id: sourceLeaf.pcr_id,
    title: { "en-US": "Retained method", "zh-CN": null },
    pcr_kind: "product_category_rule", status: "candidate", content_maturity: "authored_methodology",
  };
  writeFileSync(manifestPath, renderYaml(candidate));
  const retained = buildOrCheckPcrIdAliases(root);
  assert.equal(retained.registry.aliases.length, 0);
  assert.doesNotThrow(() => buildOrCheckPcrIdAliases(root, { checkOnly: true }));
  const retainedBytes = readFileSync(path.join(root, PCR_ID_ALIASES_PATH), "utf8");
  for (const invalid of [{ ...candidate, id: "pcr.domain.subdomain.other" }, { ...candidate, status: "scaffold" }]) {
    writeFileSync(manifestPath, renderYaml(invalid));
    assert.throws(() => buildOrCheckPcrIdAliases(root));
    assert.equal(readFileSync(path.join(root, PCR_ID_ALIASES_PATH), "utf8"), retainedBytes);
  }
  rmSync(manifestPath);
  const outsideManifest = path.join(root, "outside-manifest.yaml");
  writeFileSync(outsideManifest, renderYaml(candidate));
  symlinkSync(outsideManifest, manifestPath);
  assert.throws(() => buildOrCheckPcrIdAliases(root), /symbolic link/);
  assert.equal(readFileSync(path.join(root, PCR_ID_ALIASES_PATH), "utf8"), retainedBytes);
  rmSync(manifestPath);
  writeFileSync(manifestPath, renderYaml({ ...candidate, status: "scaffold", content_maturity: "empty_scaffold" }));
  assert.equal(buildOrCheckPcrIdAliases(root).registry.aliases.length, 1);

  writeFileSync(path.join(root, PCR_ID_ALIASES_PATH), "schema_version: 1\n");
  assert.throws(
    () => buildOrCheckPcrIdAliases(root, { checkOnly: true }),
    /is stale; run npm run aliases:build/u,
  );
});

test("alias build/check and shared managed file reader enforce realpath root boundaries and reject symlinks", { skip: process.platform === "win32" ? "Creating symbolic links requires host privileges" : false }, (t) => {
  const root = mkdtempSync(path.join(tmpdir(), "tiangong-pcr-alias-safe-read-"));
  const outside = mkdtempSync(path.join(tmpdir(), "tiangong-pcr-alias-outside-"));
  t.after(() => {
    rmSync(root, { recursive: true, force: true });
    rmSync(outside, { recursive: true, force: true });
  });

  const outsideFile = path.join(outside, "leaf-slugs.json");
  writeFileSync(outsideFile, `${JSON.stringify(inventory([leaf("100", "unmapped")]), null, 2)}\n`);
  mkdirSync(path.dirname(path.join(root, CPC_3_LEAF_SLUGS_PATH)), { recursive: true });
  symlinkSync(outsideFile, path.join(root, CPC_3_LEAF_SLUGS_PATH));

  assert.throws(
    () => buildOrCheckPcrIdAliases(root),
    /could not safely read .*symbolic link/u,
  );

  // Direct managed-file-read boundary checks
  assert.throws(
    () => readManagedUtf8File({ root, filePath: outsideFile, label: "outside fixture" }),
    /escapes the repository root/u,
  );
  assert.throws(
    () => readManagedUtf8File({ root, filePath: path.join(root, "missing.yaml"), label: "missing fixture" }),
    /Missing missing fixture/u,
  );
  const dirAsFile = path.join(root, "dir-as-file");
  mkdirSync(dirAsFile);
  assert.throws(
    () => readManagedUtf8File({ root, filePath: dirAsFile, label: "dir fixture" }),
    /must be a regular file/u,
  );
  const fileAsParent = path.join(root, "file-parent");
  writeFileSync(fileAsParent, "not-a-dir");
  assert.throws(
    () => readManagedUtf8File({ root, filePath: path.join(fileAsParent, "child.yaml"), label: "child fixture" }),
    /parent must be a directory/u,
  );
  const badUtf8 = path.join(root, "invalid-utf8.txt");
  writeFileSync(badUtf8, Buffer.from([0xff, 0xfe]));
  assert.throws(
    () => readManagedUtf8File({ root, filePath: badUtf8, label: "utf8 fixture" }),
    /must contain valid UTF-8/u,
  );

  // Direct realpath boundary containment checks
  assert.doesNotThrow(() =>
    assertManagedRealPathContained({
      resolvedRoot: root,
      resolvedFilePath: badUtf8,
      displayPath: "invalid-utf8.txt",
      label: "inside fixture",
    }),
  );
  assert.throws(
    () =>
      assertManagedRealPathContained({
        resolvedRoot: root,
        resolvedFilePath: outsideFile,
        displayPath: "../leaf-slugs.json",
        label: "escaped fixture",
      }),
    /real path escapes the repository root/u,
  );
  assert.throws(
    () =>
      assertManagedRealPathContained({
        resolvedRoot: root,
        resolvedFilePath: root,
        displayPath: ".",
        label: "root-self fixture",
      }),
    /real path escapes the repository root/u,
  );

  // Write-side realpath/symlink containment on alias registry output directory
  const writeRoot = mkdtempSync(path.join(tmpdir(), "tiangong-pcr-alias-write-safe-"));
  t.after(() => rmSync(writeRoot, { recursive: true, force: true }));
  const sourceLeaf = leaf("100", "unmapped");
  for (const relativePath of [CPC_3_LEAF_SLUGS_PATH, CPC_3_ACCEPTED_MAPPING_PATH]) {
    mkdirSync(path.dirname(path.join(writeRoot, relativePath)), { recursive: true });
  }
  writeFileSync(
    path.join(writeRoot, CPC_3_LEAF_SLUGS_PATH),
    `${JSON.stringify(inventory([sourceLeaf]), null, 2)}\n`,
  );
  writeFileSync(path.join(writeRoot, CPC_3_ACCEPTED_MAPPING_PATH), renderYaml(mapping([])));
  writeFileSync(
    path.join(writeRoot, "classifications/systems/cpc/3.0/normalized/leaves.json"),
    `${JSON.stringify({
      classification_system: "CPC",
      classification_version: "3.0",
      leaves: [{ code: sourceLeaf.code }],
    }, null, 2)}\n`,
  );
  const decisionPath = path.join(
    writeRoot,
    "docs/adr/0003-retire-cpc-leaf-derived-pcr-identities.md",
  );
  mkdirSync(path.dirname(decisionPath), { recursive: true });
  writeFileSync(decisionPath, "# Fixture alias decision\n");
  mkdirSync(path.join(writeRoot, "library/pcrs"), { recursive: true });
  symlinkSync(outside, path.join(writeRoot, "classifications/aliases"));
  assert.throws(
    () => buildOrCheckPcrIdAliases(writeRoot),
    /managed output parent is not a canonical directory/u,
  );
});
