---
title: Upstream review of 53 candidate PCRs for CPC 96–99
docType: review
scope: repo
status: draft
authoritative: false
owner: tiangong-lca-pcr
language: en
lastReviewedAt: 2026-12-12
lastReviewedCommit: e11e3f8e34657d6475df67395930d154b14d4f92
---

# Upstream review of CPC 96–99

This change brings 53 candidate methods from [fork PR 61](https://github.com/Candywangx/tiangong-lca-pcr/pull/61) to upstream base `e11e3f8e34657d6475df67395930d154b14d4f92`. Fork merge `d16a973d38f68c4073461a1efd78ed9034482dee` has the same tree as reviewed head `efac646177a6c7c520afd9ac5f41c39597ab1f93`. The [fork run](https://github.com/Candywangx/tiangong-lca-pcr/actions/runs/48924158774/attempts/1) and archived fork reports describe that tree. Upstream CI qualifies this separate integration.

The [delivery manifest](../cpc-96-99-20261211/manifest.json) identifies each original directory and binds 212 delivered files and 212 author file references. All 212 delivered files and 123 decision and review files match the fork bytes. The [protocol review](../cpc-96-99-20261211/protocol-recheck/README.md) identifies 23 current paired machine and factual reviews. The other 30 retain historical evidence. The [source index](../cpc-96-99-20261211/source-evidence-index.json) distinguishes the public ISO abstract from the full standard. The [96113 published flow record](../cpc-96-99-20261211/protocol-recheck/96113-published-flow.json) covers the three electricity inputs.

## Mapping and identity decisions

The original 1,946 upstream mapping blocks remain byte-for-byte in order, including the exact decisions for 96113 and 96330. Appending 51 narrower decisions gives 1,997 mapped and 880 unmapped CPC codes. Upstream generation yields 2,008 material PCRs and 961 aliases. The fork totals in the historical evidence apply only to the fork.

Maintainers should review the [99000 identity restoration](../../adr/2026-12-10-restore-cpc-99000-original-identity.md) separately from the [consular service mapping](../../adr/batch-cpc99000-restoration-20261210-cpc-99000.md). The former pilot ID now resolves to its original directory. CPC 92200 exercises the known-unmapped case. Other retired identities retain their existing behavior.

The fork audit records 972 inventory rows without a UUID binding and 628 amount-range warnings. No missing value was inferred. All 53 methods remain candidates pending scientific review. This intake grants no translation approval or publication.
