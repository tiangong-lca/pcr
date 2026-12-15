---
title: TianGong LCA PCR Library Agent Guide
docType: contract
scope: repo
status: draft
authoritative: true
owner: tiangong-lca-pcr
language: en
whenToUse:
  - when working in the PCR library repository
  - when changing PCR identity, classification mapping, builder, or validation contracts
whenToUpdate:
  - when PCR directory contracts change
  - when classification mapping or builder CLI behavior changes
  - when public PCR consumption CLI, skill, or feedback intake behavior changes
  - when repository validation expectations change
checkPaths:
  - AGENTS.md
  - README.md
  - .docpact/config.yaml
  - package.json
  - product-release.json
  - builder/**
  - packages/**
  - middleware.ts
  - skills/**
  - .github/workflows/**
  - .github/ISSUE_TEMPLATE/**
  - classifications/**
  - library/modules/**
  - docs/**
lastReviewedAt: "2026-12-15"
lastReviewedCommit: "e11e3f8e34657d6475df67395930d154b14d4f92"
lastReviewedNote: "Reviewed archival of the shared 44720/44730 candidate and retention of both independent records. Reviewed restoration of the original 88909 ID for the complete umbrella service. The held canopy remains outside the accepted mapping. Reviewed 58 original scaffold promotions from Candywangx/tiangong-lca-pcr #62 and #66. Existing identities, the 99000 redirect and publication gates are preserved. PCR #209 reviewed actual Main #213 integration: accepted-CPC intent titles, summary boundaries, static sibling/contextual links, Organization JSON-LD and mobile metadata coexist with source-backed inspector and the user-directed real Makers Blob raw-file scope, canonical source/release manifest and derived bindings, preserved original URLs/media/bytes/SHA and offline consumers, source-pinned Cloud/HEAD closure and SDK pin. Unpublished v5 transport was withdrawn; shipped v4 navigation and all candidate identities remain unchanged. Full source/Blob/CI/native qualification, production authorization, publication and exact root completion remain separate. PCR #209 reviewed explicit split-job packaging: same-source CI invocation, complete successful build/tree and raw cardinality proof replace an unavailable producer-private report only through the authenticated handoff. Legacy and ordinary report checks, source-byte integrity, publication and root gates remain unchanged. PCR #211 reviewed the source-only single-host last-mile kernel: exact canonical coverage URL, trusted source binding, complete cold origin GET and SHA/length checks, real native HEAD representation, HTTP ranges/validators and explicit Zone/Route transport ownership. No new public hostname, deployment/DNS mutation, navigation change, source-data change or native acceptance waiver is introduced. Actual provider permissions, production cold/framing tests, stable publication and workspace integration remain separate gates. PCR #211 reviewed the optional exact-path Cloudflare Worker assembler: current/candidate release.json and canonical raw-row proofs, bounded transitional pins with candidate-only stable acceptance, same-host authoritative origin transport, real representations and signed64-bit range compatibility. Proxying the existing record is a separate approval affecting the hostname; no second public host, source data/package change, provider mutation, credential transfer or native acceptance waiver is authorized. PCR #209/#211 reviewed the explicit 2026-11-30 user-authorized direct-EdgeOne exception only for canonical CPC JSON negotiated br/gzip HEAD versus verified identity GET. Positive origin/path/actual-AE scoping, optional declared coded HEAD length, exact identity length and all other framing/headers/GET decoding/SHA/Range gates are retained. Structured release proof validation, source/offline/navigation/108 identity contracts and fresh exact-source CI remain required. No CF proxy, vendor wait or new Preview gates this accepted case; normal expected-head merge is authorized, publication/root verification remain separate. PCR #215 reviewed the 0.4.16 forward recovery from immutable 0.4.15/d8: Node transport host is not authority, fixed protected GitHub OIDC claims remain, native Request transfer preserves one bounded raw stream despite the legacy body getter, and diagnostics retain only safe HTTP status/phase. Recovery is closed to the exact old source and unchanged four-field original table with a fresh schema2 full-reuse signature; post-flip real OIDC verification remains mandatory before stable channels. Canonical108/432, raw originals, offline dependency closure, v4 navigation and the sole accepted CPC HEAD policy are unchanged; no old tag/package overwrite or manual promotion. PCR #237 reviewed explicit inert-evidence registration, exact-source mode/reference guards and full-decision diagnostics; retained complete source/product gates. Exploratory performance evidence does not qualify a source or publication. Scientific/publication status and root integration remain separate. PCR #238: reviewed aged site-tool/type maintenance and bounded failed-search diagnostics; primary failures, exact source/seal identities, original acceptance deadlines, complete required qualification, raw originals and methodology/publication authority remain unchanged."
---

# AGENTS.md - TianGong LCA PCR Library

This repository owns canonical PCR and modelling methodology assets for TianGong LCA data authoring.

The canonical GitHub repository is `tiangong-lca/pcr`. When the consuming workspace delivery profile includes this repository, use its controller and `pcr` label for tracked delivery. Keep repository changes in this repository, target `main`, and hand off the exact eligible commit for workspace integration. Physical submodule presence alone does not establish delivery-controller support.

## Boundaries

- PCR files are classification-independent methodology records.
- Classification systems map to PCR records through `classifications/mappings/`.
- Do not duplicate PCR records only because a new classification system is added.
- A classification leaf is coverage input, not a request to create canonical PCR identity. Create a PCR only when a
  reviewed semantic product boundary and material methodology need a canonical record.
- Keep reusable method rules in `library/modules/` and category-specific rules in `library/pcrs/`.
- Builder scripts must not depend on private workspace state.
- Keep PCR production and PCR consumption separate: `builder/` owns library maintenance, while `packages/` and `skills/` expose reviewed PCR guidance to agents and humans.

## PCR Directory Contract

Canonical PCR identity is directory-based. Each PCR record must use one directory with shared metadata, structured rules, and bilingual Markdown:

```text
library/pcrs/<domain>/<subdomain>/<pcr-slug>/
  manifest.yaml
  pcr.en-US.md
  pcr.zh-CN.md
  structured.yaml
```

After first publication the same leaf also owns its audited release lineage, and may own one explicit open revision:

```text
  release-history.yaml
  revision/
    revision.yaml
    manifest.next.yaml
    pcr.en-US.md
    pcr.zh-CN.md
    structured.yaml
  releases/<semver>/
    release.yaml
    manifest.snapshot.yaml
    pcr.en-US.md
    pcr.zh-CN.md
    structured.yaml
```

Rules:

- `manifest.yaml` owns language-independent PCR identity, title map, lifecycle status, content maturity, target entities, module references, and available languages.
- `pcr.en-US.md` and `pcr.zh-CN.md` are two language renderings of the same PCR record, not separate PCR records.
- `structured.yaml` is the machine-oriented projection of the canonical Markdown PCR. It carries reference flow definitions, measurement rules, process inventories, validation-facing fields, external data sources, and deterministic projection metadata without authoring trace logs.
- Material projections must satisfy `packages/pcr-core/schemas/structured-projection.schema.json` and carry a current canonical-Markdown/content SHA-256 fingerprint. Missing, malformed, stale, or unsupported projections are unavailable to guidance and validation.
- Do not create parallel `pcrs/en/` and `pcrs/zh-CN/` directory trees.
- Do not use CPC, HS, ISIC, NAICS, or another external classification system as the canonical PCR directory tree.
- Do not include external classification codes in PCR directory names. Use semantic PCR slugs such as `wheat-seed`; keep CPC, HS, ISIC, NAICS, and similar codes in mappings and `classification_refs`.
- If a classification leaf maps to an existing PCR, update the mapping file instead of duplicating the PCR.
- The frozen 115 CPC section 3 methods retain the original IDs and directories from baseline
  `7d0a48078779e09b3ca6aadf1b0bd619505303a4` and upgrade those records in place. Preserve narrower
  product and process boundaries in methodology and mappings; do not create replacement IDs for them.
  See `docs/adr/2026-11-27-restore-cpc3-original-pcr-identities.md` for the audited identity restoration.
- The 149 existing methods reviewed for PR #167 reuse their retained original IDs and directories where
  classification acceptance is supported. The 139 accepted restorations, ten held drafts (eleven codes),
  source snapshots and item decisions are recorded in
  `docs/reviews/pcr149-original-ids-20261127/README.md`. Do not recreate the removed candidate IDs or
  count a held `classification_refs` entry as an accepted mapping. Website URL compatibility is separate
  from PCR identity and cannot turn a retired candidate URL into another canonical PCR.
- The [shared 44720/44730 draft](docs/adr/2026-12-15-archive-shared-44720-44730-candidate.md) is archived. Keep the two original IDs separate.
  Do not restore or automatically redirect the shared proxy.
- Keep the [restored CPC 88909 identity](docs/adr/2026-12-15-restore-cpc-88909-original-identity.md) for the complete umbrella service.
  Its detached-canopy predecessor remains a historical hold.
- After publication, the top-level four files are the current consumer-facing release. Open later work with
  `pcr:revise` and operate explicitly on `--workspace revision`; never edit, sync, or bump published/deprecated current
  content in place.
- `releases/<semver>/` is immutable and `release-history.yaml` is append-only. Do not create or edit them manually;
  publication maintains them through a recoverable whole-directory transaction.
- A published current record may move only to `deprecated/deprecated_methodology`. A deprecated PCR cannot be
  reopened by lifecycle or revision commands.

Reusable modules may use the same localized directory pattern:

```text
library/modules/<group>/<module-slug>/
  manifest.yaml
  module.en-US.md
  module.zh-CN.md
  structured.yaml
```

Legacy single-file module stubs under `library/modules/core/*.md` are scaffold placeholders and should be migrated to the directory pattern when their content becomes material.

## Classification Mapping Contract

Classification data and mappings live outside canonical PCR records:

```text
classifications/systems/<system>/<version>/
classifications/mappings/<system>-<version>-to-pcr.yaml
classifications/aliases/pcr-id-aliases.yaml
classifications/indexes/<system>-<version>-coverage.json
```

Mapping files are the authoritative link from external classification codes to canonical PCR ids. Current
`schema_version: 2` / `status: current` mappings contain accepted positive edges only. Each edge must point to a
material PCR, use `exact`, `broader`, `narrower`, or `proxy`, and carry an `acceptance` decision with status,
decision-maker, UTC time, and durable decision reference. Candidate and `manual_review` evidence belongs in coverage
assessment, not in the positive mapping.

`pcr:import:cpc -- --source <csv>` is classification-only by default. Every invocation requires an explicit source;
the command writes raw source, source metadata, and normalized classification artifacts, creates zero PCR records,
creates a zero-edge mapping only when the mapping is absent, and validates then preserves the exact bytes of any
existing mapping. A retained raw artifact name is immutable: importing different bytes under the same name fails
closed. A non-3.0 import requires a registered coverage descriptor.

The `scaffold-cpc` compatibility alias must fail unless `--legacy-scaffolds` is explicit. That mode exists only for
migration reproduction and tests, never for a new classification import. It may operate only on a legacy v1/scaffold
mapping. A current v2 mapping makes the compatibility mode fail before mutation, so it cannot inject an unaccepted
edge or rehydrate a retired leaf-derived PCR directory. For retained v1 fixtures, a missing target may be created as
one complete four-file legacy scaffold; an existing target must already be complete and byte-for-byte equal to the
expected legacy template. It must never repair partial directories, replace an accepted edge, or overwrite PCR
content.

CPC import mutations are protected by one lock per classification coordinate, no-follow reads, a baseline
compare-and-swap check, and staged writes. The mapping is the final committed artifact, so a failed import cannot
publish an edge whose identity or PCR target was not installed.

Only an explicitly accepted edge to a material PCR is a positive mapping. Read the current accepted set and count
from `classifications/mappings/<system>-<version>-to-pcr.yaml` and its durable ADR references; this guide does not
maintain a second inventory.
Classification coverage is a derived read model under `classifications/indexes/`; it combines normalized leaves,
mapping input, target PCR state, and coverage assessment for bounded CLI and viewer reads. Each checked-in index must
record exact-byte SHA-256 fingerprints for its normalized-leaf and mapping sources, and consumers must reject a stale
or substituted source. A mapped entry projects its acceptance evidence and runtime resolution rechecks it against the
canonical mapping. The index is not authoring truth and must be regenerated from those sources. Read current leaf
and status counts from `classifications/indexes/<system>-<version>-coverage.json` or the CLI's `coverage summary`.

Retired CPC leaf-derived PCR ids are recorded in the deterministic registry at
`classifications/aliases/pcr-id-aliases.yaml`. Its entries are terminal locators to classification coverage;
they are checked before catalog lookup, cannot chain or cycle, and must not be silently followed into a PCR.
`resolve --pcr` returns the locator and a copyable next command, while content commands fail with
`PCR_LEGACY_ID_REDIRECT`. One physical pilot has removed CPC `99000`; it is known-unmapped and its old id redirects.
Remaining legacy directories are compatibility artifacts. Inventory them from canonical manifests under
`library/pcrs/`; `library/indexes/pcr-index.yaml` separately enumerates material records. The legacy inventory and the alias
registry can each be empty. Check both independently of classification coverage.

## Builder CLI and Authoring Docs

The builder CLI lives under `builder/cli/`.

Agent-facing PCR production guidance lives under `builder/`. Use `builder/AGENTS.md` for task routing and hard rules, then use `builder/docs/index.md` to choose the smallest relevant workflow, contract, tool note, method note, or prompt.

CLI commands and command meanings are documented in `builder/README.md`. Keep detailed CLI usage there instead of duplicating it in this repo-level contract.

Material PCRs must have a deterministic, schema-valid `structured.yaml` projection whose source and generated-content
fingerprints match canonical Markdown and the projection bytes. Lifecycle state, content maturity, and translation
state are one validated contract. Publication must pass the builder preflight before either the manifest or structured
projection is replaced.

First publication uses the current workspace and creates the initial immutable release snapshot and history. Later
publication requires a `pcr:revise` workspace whose target SemVer is fixed at open time. Builder sync, bump,
lifecycle, revise, and publish mutations use per-PCR lock/journal/stage/backup state under
`library/.pcr-builder-state/`; recover interrupted state with `pcr:recover`, and use `--force-stale-lock` only after
confirming no writer is active.

Local batch production may use a native Codex workflow or goal with a durable controller ledger. Use visible,
recoverable authors and one independent worktree per PCR. Record the CPC coordinate, source baseline, worktree,
author task and turn, and exact author commit. Bind the four author files and independent review to exact-byte
SHA-256 digests. For review handoff, provide reachable author commits or downloadable four-file snapshots with a
manifest linking each original commit and file digest. For retained historical records, identify the available
retained bytes and any unavailable original author snapshots explicitly.

The controller independently verifies each candidate, integrates serially, and records the exact integration commit,
final file hashes, and qualification run and artifacts. Only the controller updates shared mappings, aliases,
indexes, catalog, coverage, viewer derivatives and accepted-mapping decisions. Recheck the integration baseline
and shared files before advancing delivery. Preserve worktrees and evidence on interruption.

The existing `goal:*` Harness remains available for explicitly selected Harness runs. Its state lives under
`library/.pcr-builder-state/goals/<goal-id>/`. Synthetic dirty baselines may include only configured repository
roots and exact untracked allowlists without changing the user's real index or branch. Author commits are limited
to one PCR's four canonical files. `goal:stop` preserves worktrees and results.

Builder measurement inspection reuses canonical reference, inventory, collection and calculation rules in both languages.
General lint is report-only for measurement findings. `pcr:check` enforces a complete, finite measurement check on
one explicitly selected current/revision workspace; unresolved relationships require review. Symbolic machine mass M
is valid with a collection method, scope and conversion; PCR methodology never invents a per-machine weight.
New untouched Harness Goal tasks pin authoring contract 2 at dispatch. Finalized UUID receipts are hash-bound in Goal events;
`goal:prepare-report` preserves the author's draft, assembles only uniquely derivable receipt fields, performs actual
PCR/sync/evidence checks and returns a report reference. Intake verifies the reference before independent acceptance.
Existing authors without that contract, released PCRs, quarantined results and exhausted repair budgets retain their
previous behavior. Roll out through one naturally free author slot after branch validation; never reset old tasks to
make them eligible. Detailed commands and field ownership live in `builder/README.md` and the Harness tool note.

Stable machine tokens are authored only in `builder/vocab/*.yaml`. Do not hand-edit the generated runtime constants
or controlled-vocabulary Schema under `packages/pcr-core/`; run `npm run vocab:generate`, and keep token validity
separate from lifecycle, readiness, evidence, and other cross-field policy.

Build or check the deterministic legacy-id registry with `npm run aliases:build` and `npm run aliases:check`.
The catalog binds the registry's canonical path, exact-byte SHA-256, and entry count; a missing or mismatched binding
must fail closed at runtime. Catalog publication replaces the catalog, material index, and coverage indexes as one
journaled, recoverable artifact set. If publication is interrupted, use `npm run catalog:recover`; use its
`--force-stale-lock` option only after confirming no writer is active. Do not hand-edit catalog transaction state
under `library/.pcr-builder-state/catalog/`.

Generated PCR leaf scaffolds under `library/pcrs/**` are intentionally excluded from docpact coverage. The builder, classification sources, mappings, schemas, modules, and project documents remain governed.

## Public PCR Consumption CLI and Skill

Offline packaging is governed by `docs/offline-distribution.md`. Build the tool and
English-only SQLite content package as separate artifacts of one product version; never promote methodology status
or alter source language declarations merely to package content.

The bundled thin Skill uses Tiangong CLI to prepare and verify an immutable task
snapshot, then delegates to this repository's offline reader. Tiangong CLI owns
online discovery/cache/task locks. Reader/content compatibility follows declared
capabilities rather than equal versions; continuing tasks retain their original
pins. Explicit standalone/repository consumption remains supported.

The public Agent-facing CLI lives under `packages/tiangong-pcr-cli/` and uses shared logic from `packages/pcr-core/`.

Use this CLI for general LCA authoring, optional TIDAS process authoring, and Agent-led review of native TIDAS
process/model inputs. Foreground data packages are optional working artifacts. See `docs/agentic-consumption.md`.

```bash
npm --silent run tiangong-pcr -- tree --format markdown
npm --silent run tiangong-pcr -- list --scope material --format json
npm --silent run tiangong-pcr -- list --path-prefix <domain/subdomain> --format json
npm --silent run tiangong-pcr -- list --scope legacy --page 1 --page-size 10 --format json
npm --silent run tiangong-pcr -- list --page 2 --page-size 10
npm --silent run tiangong-pcr -- coverage summary --classification cpc:3.0 --format json
npm --silent run tiangong-pcr -- coverage list --classification cpc:3.0 --page 1 --page-size 10 --format json
npm --silent run tiangong-pcr -- resolve --classification cpc:3.0:01111 --format json
npm --silent run tiangong-pcr -- resolve --pcr <pcr-id> --format json
npm --silent run tiangong-pcr -- guidance --pcr <pcr-id> --format json
npm --silent run tiangong-pcr -- feedback draft --pcr <pcr-id> --type <feedback-type>
```

Rules:

- `tree` and `list` are explicit catalog-browsing tools, not fuzzy search. They default to material PCRs; use
  `--scope material|legacy|all` when the requested record scope must be explicit.
- `tree` defaults to the bounded material domain/subdomain view at depth 2. Use paginated `list --path-prefix` to drill down; request depth 3 only when the complete selected-scope hierarchy is required.
- `list` is paginated by default with 10 records per page. Output must expose active filters, pagination completeness, and copyable next/previous commands.
- `coverage summary|list --classification <system>:<version>` exposes classification coverage separately from the
  methodology catalog. `coverage list` is paginated and candidate/manual-review evidence must never be auto-selected.
- `resolve` requires exactly one of `--classification` or `--pcr`. Classification resolution uses deterministic
  accepted mappings and the derived coverage index; a missing coverage index fails closed and must never fall back to
  selecting directly from a mapping file. A known but unmapped leaf is a successful resolution with `mapping: null`
  and `pcr: null`. A retired PCR id returns a terminal alias locator and copyable next command without auto-following
  it. Neither result implies usable methodology.
- Catalog, resolve, and guidance results must expose PCR readiness. Empty scaffolds are excluded from default material
  browsing, remain available through explicit legacy/all compatibility scope, and must be rejected by guidance and validation.
- `guidance` and validation must re-check the target projection's Schema and fingerprint at runtime, present Agent-facing boundary, allocation, inventory, production, and validation rules, and never mutate PCR content.
- Validation output must distinguish status from coverage by reporting accepted input, checks performed, checks skipped, findings, and completeness. Error findings and inconclusive validation fail the CLI by default; report-only exit behavior must be explicitly requested.
- `feedback draft` creates issue-ready candidate evidence; it does not update PCR truth.
- `--help` must work globally and for each public command. Command help should include purpose, options, output shape where relevant, and Agent next-step guidance.
- Output formats are command-specific contracts. JSON-only commands must never silently emit another representation, and JSON-requested failures must keep stdout empty while returning a stable error code and details on stderr.
- The Agent owns applicability and methodological interpretation. CLI inspection exposes original fields and local references; calculations require explicit bases. Reuse TIDAS-owned format tooling rather than copying its schemas or claiming schema validation from inspection.
- Selected guidance preserves verified projection hashes, JSON Pointers and existing rule IDs. Agent review envelopes bind input/PCR evidence while keeping reasoning free. `review check` never establishes methodology approval; uncertainty and unreviewed scope remain explicit.
- Legacy `validate-model` checks qualifier text presence and `validate-dataset` checks collection protocol ID presence. Preserve their report/exit compatibility and do not advertise them as semantic or TIDAS validation.
- Agent skill guidance lives under `skills/tiangong-pcr/` and must remain thin. It should point agents to CLI commands and library contracts instead of duplicating PCR rules.
- GitHub feedback intake surfaces live under `.github/ISSUE_TEMPLATE/`.

Public `guidance batch` uses an owned synchronous read session for one verified source. Preserve complete units, input order and duplicate IDs; fail the complete operation when an item is unavailable. Context freshness also applies to metadata-only pages and shallow trees. See `docs/agentic-consumption.md` for source identity and lifetime boundaries.

## Generated Public Documentation

`packages/pcr-docs/` owns the public Fumadocs site. Read
`docs/pcr-documentation-site-contract.md` before changing its exporter, language
policy, source mapping, SEO or EdgeOne deployment. It consumes complete core
bundles and the shared Builder history verifier; it cannot mutate canonical PCR
content or promote methodology/translation status. English and Chinese remain
required; declared optional language artifacts are verified and preserved.

Published chapter aliases use the exact source-owned root `middleware.ts` profile. The sealed
`generated/provider-runtime.json` binds its import closure and routes; export checks preserve published
anchors and the importer rechecks actual source bytes before atomic handoff. Provider profile 2
adds bounded, content-addressed Next tree packs and a verified compilation binding; the source-owned
handler restores original navigation URLs and bytes. When the physical file budget requires it, the
[bounded page-prefetch exception](docs/pcr-documentation-site-contract.md) also permits packing up to
600 eligible `__PAGE__.txt` responses under `/en/docs/` and `/zh/docs/`, preserving their original URLs
and bytes. Other navigation files and all source downloads retain their physical contracts. Native history normalization
and provider compilation do not authorize deployment or promote methodology states.

New website search generation uses query-scoped manifest v15: preserve existing tokenization,
logical bucket candidates, complete records and ranking while loading bounded term/record shards.
Use the shared search budget and source/hash bindings; total static search bytes are monitored
separately from query limits. Historical v1–12 whole-language limits do not gate v15 generation.
See the [website contract](docs/pcr-documentation-site-contract.md#query-scoped-inverted-shards-v15).

Generated `.generated/`, `public/generated/`, `.next/` and `out/` are derivatives,
not authoring sources. Use `npm run docs:build` for the complete static publication
gate. Production uses the existing EdgeOne Git project and the `release/production` deployment
pointer advanced only to qualified product tags on `main`; preview remains disabled. The provider
imports the sealed web artifact instead of rebuilding it. This pointer is not another development trunk. Root owns exact workspace gitlink integration after child merge.

## Context Routing

Read only the context needed for the current task.

- For repo structure, PCR identity, classification mapping, or governance changes, use `AGENTS.md`, `README.md`, `docs/architecture.md`, and the target files.
- For PCR content authoring, use `docs/authoring-guide.md`, then route through `builder/AGENTS.md`.
- For builder CLI, schema, script, template, or vocab changes, use `builder/README.md`, then inspect only the affected implementation files.
- For public PCR consumption CLI, Agent skill, or feedback issue template changes, inspect `packages/**`, `skills/tiangong-pcr/**`, `.github/ISSUE_TEMPLATE/**`, `README.md`, and `docs/architecture.md`.
- For create, update, translate, review, or publish PCR workflows, start at `builder/AGENTS.md` and `builder/docs/index.md`.

## Normative source context

Follow `docs/semantic-projection-contract.md` for projection v2, complete unit/ancestor context, legacy v1 enrichment and distinct citation identities. Flat rules alone do not establish applicability. Preserve published bytes and scientific/translation gates; regenerate unpublished projections through the normal transaction.

## TypeScript engineering

New first-party implementation, tests and scripts use TypeScript/TSX under the
strict [engineering contract](docs/typescript-engineering.md). Existing authored
JavaScript is an explicit shrinking migration inventory, not permission to add
new JavaScript. Generated runtime artifacts and the approved manifest-bound Python
SEO checker remain classified separately. Native Node execution does not replace
`tsc` checking. Preserve complete semantic context; reproducible old projections
are not semantic goldens for the known conditions/actions defect.

## Validation

Run the local validation entry point before handoff when files in this repo change:

```bash
npm run validate
```

Canonical lint retains full diagnostics in `.reports/pcr-lint.json` and prints a bounded summary.
Warnings retain their existing severity; report-write failures fail validation. See `builder/README.md`.

CI requires both the instrumented `web-build` producer and the separate
`documentation` product sealer in full and data lanes. Their complete archive/tree
handoff binds the actual source, current run/attempt and applicable qualification
plan, preserving original web bytes and build/SEO evidence without raising budgets.
The public reusable product artifact output and downstream sealed checks remain.

CI uses the stable `validate` aggregate gate under
[the engineering qualification contract](docs/typescript-engineering.md#ci-qualification-lanes).
Full mode requires all eight fresh source-bound shard receipts, independent
full-corpus reproducibility and authenticated coverage measurements. A proven
current-PCR-only data lane retains whole-library contracts, changed-record
semantic/projection checks and complete fresh sealed-product acceptance; full
code coverage is explicitly unmeasured. Pull-request-only `docs-only` and
`pr-code` lanes run fail-closed reduced gates (contracts or contracts plus all
eight test shards without web/product sealing) when changes stay strictly inside
non-web, non-release documentation or builder/CLI/viewer/skill/test surfaces;
unknown/shared/web/release changes, `ci:full`, every `main` push and every
reusable release invocation select full mode, including empty product tags.
Explicitly registered inert review evidence may accompany PR lanes after exact-source
registry, source-reference and regular-Git-blob checks. Registry edits themselves select
full mode; review evidence used as a code/build/test input must remain unregistered.
See the engineering contract for the bounded file types and verification boundary.
Do not satisfy a failed qualification with prior-attempt shard artifacts or
report compact portable tests as complete corpus qualification.

Bounded npm/Actions monitoring follows `docs/dependency-maintenance.md` and
reuses that full qualification. The root/core Ajv declarations remain
coordinated; discovery never grants reader/snapshot adoption, product release
or methodology authority.

Product releases use one version source (`product-release.json`), immutable `v<version>` tags,
main-bound qualification and coordinated npm/website publication with verified retry receipts. See the [offline distribution contract](docs/offline-distribution.md#npm-release-automation)
for setup, first publication and retries. Npm release does not approve PCR methodology.

Material reusable modules follow [the source/package contract](docs/method-module-contract.md).
Use `module:sync`, `module:check` and `module:export` for their generated projection
and portable source package; PCR lifecycle/publication commands do not apply.
Independent document-review records, scientific approval and study qualification
remain separate, and consumers independently pin eligible Main provenance.
