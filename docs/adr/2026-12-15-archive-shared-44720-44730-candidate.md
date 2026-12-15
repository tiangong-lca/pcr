---
title: Archive the shared CPC 44720 and 44730 candidate
docType: decision
scope: repo
status: accepted
authoritative: true
owner: tiangong-lca-pcr
language: en
lastReviewedAt: "2026-12-15"
---

# Archive the shared candidate for CPC 44720 and 44730

[PR #92](https://github.com/tiangong-lca/pcr/pull/92) introduced one candidate with two
`proxy` references. The [November review](../reviews/pcr149-original-ids-20261127/44720-44730.json)
held both references. The candidate had no accepted mapping or release history, but its
four files still made it discoverable through the material catalog and direct ID lookup.

Remove `pcr.metal-products-machinery-and-equipment.special-purpose-machinery.non-energetic-weapon-environmental-manufacturing` from the active library and regenerate the material index.
The hold still applies to that historical draft. Do not redirect its ID to either
independent method. An old reference alone cannot establish which method applies.

| CPC 3.0 | Current decision | Verification |
| --- | --- | --- |
| 44720 | [Retained original ID, narrower](cpc44720-lot-acceptance-20261212.md) | [Machine](../reviews/cpc-seven-20261215/44720/machine.json) · [Factual](../reviews/cpc-seven-20261215/44720/factual.json) |
| 44730 | [Retained original ID, narrower](2026-12-12-accept-44730-plant-production-mix.md) | [Machine](../reviews/cpc-seven-20261215/44730/machine.json) · [Factual](../reviews/cpc-seven-20261215/44730/factual.json) |

The two independent candidates retain all eight reviewed files. Their acceptance
decisions, mapping bytes, coverage entries and alias registry remain unchanged.
Neither method gains publication or scientific approval.

## Historical evidence

The [four-file snapshot from PR #92](https://github.com/tiangong-lca/pcr/tree/2d8f3f99f95763ff5e7470932f20380ed8e6f530/library/pcrs/metal-products-machinery-and-equipment/special-purpose-machinery/non-energetic-weapon-environmental-manufacturing) is pinned at `2d8f3f99f95763ff5e7470932f20380ed8e6f530`.
Its file hashes match the four `source_draft.files` entries in the November review.
Use that snapshot to reproduce a historical study. Reassess applicability before
choosing a current method for a new study.
