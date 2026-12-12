# Follow-up to the review of fork PR 61

The [December 12 protocol and evidence review](protocol-recheck/README.md) records the subsequent corrections. Links below point to the latest reviews.

The independent scan reproduced 48 invalid collection-protocol owners and 179 referencing inventory rows. The revised corpus has 985 rows, 646 protocols and zero dangling process, collection protocol or source references. The same procedure checked protocol IDs used as calculation inputs.

The [shared-protocol audit](shared-protocol-audit.json) records all 32 originally valid shared protocols and their 102 cross-process references. Thirty-one protocols retain 101 justified references. The SSD retirement recorded under CPC 96123 now has a finishing-stage protocol.

| CPC | Original invalid owners | Current follow-up | Factual review |
| --- | ---: | --- | --- |
| 96112 | 5 | Separated event, meter, media and asset records for the live concert. Retired recorder and separately removed battery use net kg, actual units, life-driver share and accepted services. | [F01–F07](protocol-recheck/96112.json) · pass |
| 96113 | 4 | Separated project electricity, carriers, equipment and services. All three electricity rows use the verified bilingual flow names and existing UUID. | [F01–F07](protocol-recheck/96113.json) · pass |
| 96121 | 0 | Separated the procurement scope, delivery variants and secure handoff from the PCR-defined later-of-handoff-and-client-acceptance cutoff. | [F01–F07](follow-up/96121.json) · pass |
| 96123 | 0 | Moved the retired SSD from the generator fuel/CO₂ ledger to finishing, with its own weighed waste handoff. | [F01–F07](follow-up/96123.json) · pass |
| 96131 | 3 | Separated editing electricity, data transfers and logistics across actual processes; included retirement measurement for the SSD. | [F01–F07](protocol-recheck/96131.json) · pass |
| 96134 | 4 | Separated digital keying job, electricity, data and asset records by process and isolated the acceptance count. | [F01–F07](protocol-recheck/96134.json) · pass |
| 96136 | 3 | Separated caption ordering, power, transfers and delivery evidence; kept the accepted output at delivery. | [F01–F07](protocol-recheck/96136.json) · pass |
| 96140 | 3 | Separated authorization, dispatched files/keys and attributable support. Retransmission is recorded as activity under the original booking. | [F01–F07](follow-up/96140.json) · pass |
| 96220 | 3 | Separated show acceptance from setup and strike handbacks, phased stage power and asset or discarded covering records. | [F01–F07](protocol-recheck/96220.json) · pass |
| 96310 | 3 | Separated contractual preparation and performed recital, rehearsal electricity, tuning and resident-piano lifetime allocation. | [F01–F07](protocol-recheck/96310.json) · pass |
| 96412 | 2 | Separated timed admission and completed visit from maintenance and disjoint lift or site energy. | [F01–F07](protocol-recheck/96412.json) · pass |
| 96422 | 0 | Re-reviewed the unchanged trail method, including tread area-time, overlapping footprints, completed visits and local pressure indicators. | [F01–F07](follow-up/96422.json) · pass |
| 96511 | 4 | Separated preparation, live operation and closeout for physical/digital records. Corrected the 2013 issuing body to the Singapore Sports Council. | [F01–F07](protocol-recheck/96511.json) · pass |
| 96590 | 3 | Separated excursion, gas and equipment records; kept cylinder water capacity, free-air quantity and gear mass distinct. | [F01–F07](protocol-recheck/96590.json) · pass |
| 96930 | 1 | Separated cabinet credit/outcome records from cash-collection transport. | [F01–F07](protocol-recheck/96930.json) · pass |
| 97120 | 0 | Linked the publisher abstract and retained all 54 unresolved flow records under the current key. | [F01–F07](protocol-recheck/97120.json) · pass |
| 97130 | 5 | Separated custody, plant, water, chemicals and route measurements. Added retired washer net kg, evidenced mass, asset duty and positive accepted dry-kg normalization, and checked the exported retirement formula. | [F01–F07](protocol-recheck/97130.json) · pass |
| 97220 | 0 | Specified three coating types in sequence. Actual application passes and consumed quantities come from service records. | [F01–F07](follow-up/97220.json) · pass |
| 97230 | 1 | Separated support-stage shower water/heat inputs from care-stage wastewater. | [F01–F07](protocol-recheck/97230.json) · pass |
| 97290 | 0 | Re-reviewed the unchanged warm soft-wax and separate-strip service, including used wax/strip flows and service acceptance. | [F01–F07](follow-up/97290.json) · pass |
| 97320 | 1 | Separated funeral ceremony and subsequent care or cleaning collections. | [F01–F07](protocol-recheck/97320.json) · pass |
| 97990 | 0 | Distinguished the 2 December 2022 meeting from approval of its minutes on 16 December. Re-reviewed paired wastewater flow and load calculations. | [F01–F07](follow-up/97990.json) · pass |
| 98000 | 3 | Separated domestic laundry electricity, water and supplies by process while preserving the directly employed household boundary. | [F01–F07](protocol-recheck/98000.json) · pass |

## Verification and open evidence

All 53 current records passed their individual checks, bilingual comparison and public resolution. Two successive Builder syncs reproduced all 16 updated records. The other 37 retained their earlier bytes. All 212 delivered file digests and all 212 author-file references matched. The selected records retain 628 quantity-range warnings. Of 985 inventory rows, 972 have no selected flow UUID. These counts identify data needs and do not imply a universal absence of suitable Tiangong records. [Checks and counts](follow-up-checks.json)

The authenticated recheck resolved the three 96113 electricity bindings against the published flow (01.01.003), its energy property and the reference unit group. Prep, capture and finish use the published bilingual name for grid-average supply delivered to Chinese users below 1 kV. The unit group confirms MJ and 3.6 MJ/kWh. The published subsection headings and their 43 anchors per language are retained. The official names appear in the selected-flow fields. The strict UUID and materials gate and all seven independent dimensions passed on the same four files. [Published-flow evidence](protocol-recheck/96113-published-flow.json) · [Historical pending review](follow-up/96113.json)

The [public original-source index](source-evidence-index.json) covers all 422 section 11 citations. It records publicly checkable URLs, registered original digests, fragment locations, supported claims and limits. The ISO committee page and the sample cover and scope are two representations of the same standard. The purchased full text was outside the review.

The [99000 restoration decision](../../adr/2026-12-10-restore-cpc-99000-original-identity.md) and [mapping decision](../../adr/batch-cpc99000-restoration-20261210-cpc-99000.md) remain separate. The original ID and semantic directory now resolve to a narrower consular service. Other retired IDs retain the registry contract and 92200 still exercises known-unmapped resolution. Upstream maintainers must confirm the change to their historical 99000 pilot before upstream integration. The verified 96330 boundary and title are unchanged.

The [reviewed-head CI digest record](reviewed-head-ci.json) preserves the historical qualification evidence. The PR body carries the GitHub qualification revisions, artifact digests and stable result summaries. Expiring artifact downloads remain linked there.
