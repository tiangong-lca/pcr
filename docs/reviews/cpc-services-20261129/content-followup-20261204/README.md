---
title: CPC service inventory content follow-up
docType: report
scope: repo
status: current
authoritative: false
owner: tiangong-lca-pcr
language: en
---

# Inventory and method amendments, 2026-12-04

The baseline is `16942b792c661e1c7c41e3dbb8e5fba366438569`. Nine existing PCRs retain their original IDs and directories, with aligned English, Chinese, manifest and normally generated structured projections. All remain candidate / authored_methodology; aligned translation is not independent translation approval.

The frozen scope remains 213 codes, 210 retained candidate methods and 209 accepted mappings. CPC 88720, 88767 and 88825 lack same-order evidence; 88909 remains classification-held. No new mapping is accepted. CPC 88430 further narrows its existing boundary, as recorded in its [mapping decision](../../../adr/2026-12-01-cpc-services-part-2-accepted-mappings.md#cpc-88430).

## CPC 94321

Stabilization materials were missing from the inventory. Conditional cards now cover cement kiln dust (mutually exclusive product/waste identities), Portland cement, ferrous sulfate, calcium polysulfide and sodium hypochlorite. Actual formulation determines applicability; these are not a universal recipe. Water already in purchased formulations is not counted again. The service denominator remains original accepted feed, not the heavier treated residue.

## CPC 88430

The generic principal input is replaced by identified customer-owned acetaminophen granulate for direct compression of uncoated, single-active immediate-release bulk tablets through first bulk release. Conditional, named excipients, cleaning media, bulk packaging, dust, rejects and cleaning waste streams now have collection and calculation rules. Physical manufacturing evidence does not establish same-order ownership, fees or qualification; those gaps remain explicit.

## CPC 94322

Conditional greenhouse-gas and air-pollutant cards now cover actual on-site diesel combustion. Methods distinguish nonroad and stationary equipment, supply from use, and actual burned fuel from unburned losses. Concentration measurements and applicable activity/factor paths retain units, source and equipment requirements.

## CPC 88424

Material-specific identity, lot, unit, stock, issue, return and loss records now connect customer custody to the service cohort. Customer-product upstream burdens and converter-service burdens have explicit ownership and unique joins. Conditional service consumables and releases are named without duplicating the customer's material supply burdens.

## CPC 87157

Road-vehicle emissions use the actual vehicle, model year and duty. Failed visits, starts, idling and fuel losses remain attributable; complete transport services and their internal fuel or emissions must not both be counted.

## CPC 94900

Conditional gasoline emissions distinguish running, starting and idling activities. Blend volume fractions do not establish carbon fractions or biogenic origin. Unburned losses carry supply burdens without becoming combustion activity.

## CPC 86112

Nonroad equipment combustion is covered by conditional cards. Seed-processing dust remains distinct from exhaust particles; overlapping particle-size fractions cannot be summed.

## CPC 88535

On-site combustion and grinding dust are accounted separately. Upstream clinker calcination emissions are not added again to this grinding service.

## CPC 88711

Actual equipment combustion and on-site unburned methane have conditional cards. Gas reference conditions, heating-value basis and supply-process boundaries are explicit; upstream pipeline leakage factors are not transferred to the fabrication site.

## Independent review and limitations

Review distinguished gross stock issues, unused returns, net issues, pre-issue losses and post-issue fates. Loss already included in net issue is not added again; attributable pre-issue loss still carries supply burdens. Unconsumed stock, other orders and rework are separate. Fuel supply covers burned fuel plus attributable unburned losses, while combustion uses only burned fuel. Background processes containing use-stage emissions require exchange-level deduplication.

Conditional cards do not prescribe every material or device at every site. Actual formulation, specification, lot, equipment, controls and supplier boundaries require evidence. Unknown applicability or quantities are not zero.

[Amendments](amendments.json) bind baseline, author and independent controller review to exact four-file SHA-256 digests, author commits and repair counts. New author commits are retained as ancestors through serial controller merges; historical author availability limitations are unchanged. The nine `*-pcr-check.json` files contain the controller's actual successful reruns, including remaining warnings. Small algebra cases are synthetic checks of dimensions and double counting, not site data, factors or ranges.

[Targeted screening](targeted-screening.json) records the 210-method baseline inventory and fuel/emission signals. CPC 87340 uses a complete diesel-van transport service, so a fuel-name match alone does not justify adding tailpipe exchanges. Screening and these nine detailed reviews do not establish independent scientific approval of all 210 methods.

Public sources support physical routes, possible materials and accounting methods, not actual orders, recipes, contracts, site measurements or native Flow identity. Unverified native Flow UUIDs remain unresolved where authenticated lookup was unavailable; a measurement-property UUID is not a Flow binding. No empirical ranges were invented or single-site values copied into artificial bounds. Important-flow range gaps retain requirements for compatible boundaries, units and applicability evidence.

## Reproducible old and amended versions

Original decisions, historical batches and previous final hash lists retain their bytes. [Final verification](final-verification.json) separates the baseline and amended hashes: nine methods changed and 201 are unchanged, covering 210 methods / 840 files. From the repository root:

```sh
shasum -a 256 -c docs/reviews/cpc-services-20261129/content-followup-20261204/part-1-final-file-sha256.txt
shasum -a 256 -c docs/reviews/cpc-services-20261129/content-followup-20261204/part-2-final-file-sha256.txt
```

[The qualified 16942b7 snapshot](../upstream-evidence/upstream-16942b7/README.md) is retained as historical evidence. It does not qualify these amendments. Combined local validation and fresh source-bound full CI remain separate gates. The PR binds the final head, same-tree merge commit, run/attempt and artifacts without a self-referential report hash. Candidate acceptance, engineering qualification, maintainer review, scientific/translation approval and publication remain distinct.

[The first amended-source qualification attempt](qualification-740f009/README.md) retains successful local validation and 24 CI jobs, plus the WebKit download/deadline failure and failed aggregate. It is explicitly incomplete and cannot substitute for a fresh complete passing qualification.
