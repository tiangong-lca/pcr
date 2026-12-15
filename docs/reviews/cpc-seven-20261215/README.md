# Fork PR #66 verification record

On 2026-12-15 the controller applied the review of the [initial fork snapshot](https://github.com/Candywangx/tiangong-lca-pcr/commit/4c68bd6d4330a47abc6f35c227c7d2e86758cfd8) to seven unpublished candidates. That review preserved the candidate identities, accepted relations and release states at the time. The [shared 44720/44730 proxy](../../adr/2026-12-15-archive-shared-44720-44730-candidate.md) is archived. The detached canopy remains on hold. The 92590 decision selects a method for an independently classified supply. A school record alone cannot assign the code.

## Current 88909 identity

The [restoration decision](../../adr/2026-12-15-restore-cpc-88909-original-identity.md) binds the complete umbrella service to `other-manufacturing-services-n-e-c`.
The [new machine receipt](88909-restoration/machine.json) and [independent review](88909-restoration/factual.json) cover the restored files.
The detached canopy remains outside the accepted scope. The table and snapshot manifest below document the historical [fork PR #66](https://github.com/Candywangx/tiangong-lca-pcr/pull/66) submission.

## Files and independent review

The [snapshot manifest](snapshots.json) gives the previous and revised four-file SHA-256 digests and retrieval links. The seven linked author commits are ancestors of the documentation commit in [fork PR #66](https://github.com/Candywangx/tiangong-lca-pcr/pull/66). All 28 revised files were checked against the [combined content commit](https://github.com/Candywangx/tiangong-lca-pcr/commit/ccc148fecde68b6c42d7b3317517696baf89c109). To verify either version, hash each file directly from Git with `git show <commit>:<pcr_path>/<filename> | shasum -a 256`. The previous bytes for all seven are available at `snapshot_commit` even when a local author commit is absent on GitHub.

The controller authored the corrections in separate checkouts. Three separate AI reviewers examined the final bytes against the source records, grouping 44720 with 44730, 88767 with 88909, and 88720 with 88825 and 92590. The decisions link or embed the machine and F01–F07 reports. The author rounds count the content commits per task in this repair. Historical task and turn identifiers were unavailable in the original handoff. The original 44730 files came from working files without a dedicated author commit. Historical author labels and local hashes describe provenance only. No private workspace or order records are required to verify these snapshots.

| CPC | Decision and receipts at fork #66 | Author commit | Rows | Unbound | Variable range needs | Measurement checks |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| 44720 | [Review](../../adr/cpc44720-lot-acceptance-20261212.md) | [239dcb3515](https://github.com/Candywangx/tiangong-lca-pcr/commit/239dcb351568e0bc3df97a7b5d917cd497ebaade) | 7 | 6 | 4 | 38 |
| 44730 | [Review](../../adr/2026-12-12-accept-44730-plant-production-mix.md) | [77d9e4348f](https://github.com/Candywangx/tiangong-lca-pcr/commit/77d9e4348fc3e08826ca7ed39193d1d298ea4137) | 9 | 0 | 8 | 48 |
| 88720 | [Review](../../adr/2026-12-12-cpc-88720-service-account.md) | [4a9b36a23a](https://github.com/Candywangx/tiangong-lca-pcr/commit/4a9b36a23aa1894b8ae0eb21a33169408888eee2) | 5 | 3 | 4 | 28 |
| 88767 | [Review](../../adr/cpc88-88767-20261212.md) | [ccc148fecd](https://github.com/Candywangx/tiangong-lca-pcr/commit/ccc148fecde68b6c42d7b3317517696baf89c109) | 18 | 11 | 6 | 93 |
| 88825 | [Review](../../adr/2026-12-14-cpc-88825-service-account.md) | [5d1f8cc5be](https://github.com/Candywangx/tiangong-lca-pcr/commit/5d1f8cc5be9f5a36790d77c1bff568fecf5aaaa6) | 5 | 4 | 4 | 28 |
| 88909 | [Review](../../adr/2026-12-14-cpc-88909-manual-rain-umbrella-service.md) | [68a891627f](https://github.com/Candywangx/tiangong-lca-pcr/commit/68a891627f54add9ed21d574d5f8908c1642b1ad) | 11 | 9 | 4 | 58 |
| 92590 | [Review](../../adr/2026-12-14-cpc-92590-shared-tertiary-instruction.md) | [c837cafedf](https://github.com/Candywangx/tiangong-lca-pcr/commit/c837cafedfdc2f91a4de792c92fe0d21f0b4b139) | 7 | 6 | 5 | 38 |
| Total | | | 62 | 39 | 35 | 331 |

The 41 range warnings include six fixed reference outputs. The remaining 35 variables have individual collection needs in `review_metadata.unresolved_quantity_ranges`. No empirical bounds follow from a single observation. The 39 unbound rows include six reference flows and have distinct evidence requirements under `review_metadata.unresolved.inventory_flow_uuids`. Confirm identity, state, basis and applicable route before binding. None of these checks grants scientific approval, translation approval or publication.

## Regression cases

The following synthetic inputs check the rule text and arithmetic. They are neither observations nor suggested ranges. The CLI returns guidance. It does not compute these scenarios.

| Rules | Input and expected result |
| --- | --- |
| 44720 carton_balance, 92590 paper_check | From 10 kg on hand, return 4 kg internally and count it in closing stock, or return 4 kg outside and close at zero. Both give 6 kg. |
| 44730 period_match | Opening 20 plus current 110 including unfinished 30, less closing 30, gives 100. An already matched 100 stays 100. Include packaging of unsold releases. |
| 44730 split_first, 88909 power_share | A total of 100 with dedicated readings 60 and 50 fails. With 60 and 40 keep both amounts without division. With 30 and 20 and drivers 3 and 2, allocate to 60 and 40. Reject positive residuals without valid drivers. |
| 88720 service_gate and admissibility | Reject settled partial work and any break in continuous ownership. A complete qualifying period is one output. Dedicated 20 plus a quarter of residual 60 gives 35. |
| 88720 complete_register, 88825 coverage | Require the service. Keep supported absence separate from measured zero and missing data. Add other actual flows separately. Two periods of 10 and 5 kWh close once at 54 MJ for the 88825 lot. |
| 88767 configuration and cp_release | Wet cleaning fails the dry scope. Check both board movements against the same tested reflow route. With 100 distinct accepted handbacks of 8 kg in total, service is 1 item and physical output is 0.08 kg per item. |
| 88909 denominator and offcuts | Count ten unique accepted handbacks once even with a duplicate. Five kg gives 0.5 kg per item. Confirm single-polymer cutting waste and receiver compatibility. Chemical depolymerization can qualify. A generic recyclability claim cannot. |
| 92590 decision, scope_check and joint_hours | Require a written determination for this supply with reasons against the specific classes and prior approval of both credit pathways. Count 120 joint minutes once across duplicate records. At 10 kWh this gives 5 kWh per hour. Zero duration or zero accepted units blocks normalization. |
| 92590 cp_sewer | Prefer metering. A derived discharge requires measured components and separate corroboration. Reusing the defining equation alone cannot demonstrate closure. |

## Combined upstream delivery

The [51 candidates from fork PR #62](../cpc-91-92-20261203/README.md) and the seven in [the fork #66 snapshot](https://github.com/Candywangx/tiangong-lca-pcr/tree/893210efca56949920d6b427be8c7efc6bdfd454/docs/reviews/cpc-seven-20261215) add 58 narrower mappings to upstream main at `e11e3f8e3`. Coverage rises from 1,946 to 2,004 of 2,877 leaves. All 58 use their original IDs. For 53 methods all 212 files match the merged fork snapshots byte for byte. The [PR #247 review corrections](../cpc-91-92-20261203/pr247-corrections.json) update the bilingual texts and projections for 91137, 92120, 92200 and 92310. These four have new machine and independent factual receipts. Seven other methods have evidence corrections only. The four 88909 files match the restoration receipts above. The [92590 decision](../../adr/2026-12-14-cpc-92590-shared-tertiary-instruction.md) applies only after a written classification of the specific supply. These mappings grant no scientific approval or publication.

## Earlier seven-method portability check

An isolated reconstruction on [upstream main at e11e3f8e3](https://github.com/tiangong-lca/pcr/commit/e11e3f8e34657d6475df67395930d154b14d4f92) inserted only these seven decisions and mappings with the selected methods. Regenerating aliases and the catalog moved coverage from 1,946 to 1,953 of 2,877 and preserved existing mapping bytes. The initial fork comparison moved from 2,819 to 2,826. After [PR #62](https://github.com/Candywangx/tiangong-lca-pcr/pull/62) merged, the fork baseline at `06758e8da` had 2,870 mapped entries. Adding these seven edges brings the total to 2,877 of 2,877. The regenerated registry has zero retired aliases. Coverage does not confer publication or scientific approval. For a different target, repeat insertion and regeneration against its current sources and rerun qualification. The rehearsal changes no upstream branch.
