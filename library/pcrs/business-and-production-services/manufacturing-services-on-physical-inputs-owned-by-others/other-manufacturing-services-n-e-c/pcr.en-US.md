---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-manufacturing-services-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll fabrication of detached woven sun-parasol replacement canopies

## 1. Scope and Applicability

Apply this method to a workshop paid to cut and sew a newly finished, detached woven replacement canopy for a conventional outdoor sun parasol. The incoming main canopy fabric is unused, finished woven outdoor fabric owned by the customer. The workshop works to the customer's identified frame pattern and releases the new canopy as an independently orderable finished parasol part. The actual order must establish continued customer title to the main fabric and new canopy through first acceptance and release, and a separately identifiable manufacturing fee. The workshop can supply ancillary sewing inputs. Record their source and ownership separately. An old detached canopy may identify the pattern but cannot supply material for the new part. The service ends at the workshop gate when the new part is first accepted and released to the customer or an authorized recipient (`unsd-cpc3-parasol-service-2025`, `treasure-garden-replacement-canopy-2021`, `plia-parasols-faq`).

Use the Division 88 criteria for ownership of inputs and output and the manufacturing fee to establish the toll transaction. A retail price, a fabric handling surcharge, or customer fabric alone does not establish it (`unsd-cpc3-parasol-service-2025`).

Require separate classification review for the service that produces the detached textile canopy. In the earlier CPC 2.1 correspondence, the umbrella-parts goods subclass 38922 is linked to HS heading 66.03. HS 2022 Chapter 66 Note 2 excludes textile parts and covers from that heading and requires separate classification when they are presented unfitted with the complete articles. Frame compatibility, the general CPC 3.0 umbrella-parts title and the ISIC Rev. 4 class 3290 association are insufficient to assign the detached canopy to CPC 3.0 38922 or the fabrication service to 88909. Consider the made-up textile article manufacturing service 88215 in the service review. An HS goods determination alone cannot settle that review (`unsd-cpc3-parasol-parts`, `unsd-cpc21-parasol-parts-isic`, `wco-hs2022-chapter66-note2`, `unsd-cpc3-made-up-textile-services`).

Exclude complete parasol manufacture, own-account canopy sales, frames, ribs or bases supplied or repaired as separate products, any repair or modification of an existing canopy, canopy attachment, installation and onsite work. Also exclude woven fabric manufacturing, coating or printing, generic sewn covers and weatherproof storage covers, tent fabric, awnings, fixed shade structures, offsite transport, and use and end of life of the new canopy or old canopy and frame. Classify any separately contracted activities on their own scope.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-manufacturing-services-n-e-c |
| classification_refs | CPC 3.0 `88909`, reference coordinate for separate service classification review |
| covered_products | Toll cutting and sewing of customer-owned woven outdoor fabric to make a new, detached replacement canopy made for a specified sun-parasol frame |
| excluded_products | Own-account goods, complete parasols, existing-cover repair, frames and their repair, attachment or installation, printing, generic covers, tents, awnings and fixed shade structures |
| representative_product | Fabrication service for a finished, independently accepted replacement canopy made to the customer's existing parasol frame pattern |
| production_route | Fabric lot receipt and custody, order-specific layout and cutting, sewing and finishing, dimensional and workmanship checks, first accepted detached release |
| market_state | Fee-based service complete at first documented workshop-gate acceptance and release of the detached part |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed toll fabrication service for a new detached woven sun-parasol replacement canopy |
| How much | Service for 1 accepted and released finished canopy |
| How well | Meet the order's identified frame pattern or revision, shape, dimensions and tolerances, panel count, vents and sewn interface details where specified, and the specified fabric lot, workmanship and visual acceptance. Record the measured or observed release results. |
| How long or cycle | One closed job or traceable sublot from accepted fabric intake through first accepted physical release. Reconcile attributable setup, recuts, pre-release rework, failures and residual destinations. |
| reference_flow_link | `completed_canopy_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll fabrication service for an accepted detached woven sun-parasol replacement canopy |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | site and job or sublot; contract and fee record; retained title to main textile and finished canopy; fabric lot with fibre and weave plus finish; frame model or documented pattern and revision; agreed geometry and panel configuration with vents and sewn interfaces where specified plus tolerances and workmanship criteria; actual scope and production dates with cohort cutoff; unique canopy ID with first accepted release date and receiver plus supporting record; reconciliation of intake and stock with residuals |

Keep a countable service record and a separate customer-owned physical canopy record for each accepted ID. For the operator service inventory, treat cloth receipts, returns and the accepted canopy as physical custody observations. In the integrated product assessment, link cloth production only for the attributable net use. Keep returned usable cloth in the custody reconciliation without a second resource charge or substitution credit. Hold finished stock pending release inside the gate. Report distinct cohorts when fabric construction, frame pattern, canopy specification or workflow differs materially.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_first_accepted_canopies` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count unique new canopies with one linked passed final inspection and one first documented physical release in the cohort. Void duplicate or superseded records. Pending or rejected units, cut panels, recuts and rework events add no reference items. |
| `reconcile_net_textile_mass` | main cloth, accepted cloth and residues | Mass | kg | Weigh fabric net of core, wrapping and other tare in a consistent recorded condition. Weigh the cut main-cloth pieces or use traceable measured evidence that isolates main-cloth mass from thread and trim. Weigh net accepted physical assemblies separately. If mass is derived from area, use measured area and measured lot-specific mass per area under the same condition. Record method, sampling, instrument and uncertainty. Keep stock and residue masses on the same main-cloth basis. |
| `match_energy_intervals` | in-scope equipment and shared shop power | Energy | kWh, MJ | Match actual site electricity to the work and interval included in the cohort. Preserve metered kWh and convert by 1 kWh = 3.6 MJ when the linked dataset requires MJ. Reconcile the metering hierarchy and separate unmetered estimates with their basis and uncertainty. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Unused, finished woven outdoor canopy fabric received into the workshop with the customer's title and lot identified, against an approved frame-pattern specification and fee order |
| starting_condition_role | Customer-owned physical input from a separately accounted textile supply chain |
| product_classification_scope | Fee-based cutting and sewing of a newly finished detached sun-parasol canopy, separately orderable and independently accepted. Determine the service subclass separately under section 1. |
| recursive_input_rule | Trace cut work, same-job rework and recuts as internal work in progress. Keep unused feedstock and usable returned pieces on the original lot ledger. An existing canopy used as a pattern has no material contribution to the new canopy. |
| upstream_dataset_requirement | Link actual operator supplies, energy and its waste treatment once. In the combined assessment link the matching customer textile supply once for the mass used or lost, and link each waste treatment at the party responsible for it. Carry usable customer stock separately. |
| disclosure | Declare fee and title evidence, site and cohort, pattern and accepted canopy IDs, inventory coverage and burden-link nodes, measured and estimated flows, cloth balance, shared-load drivers, and confirmed custody and treatment destinations. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `require_eligible_order` | service order | Match the fee agreement, bill or commercial record, identified incoming fabric and release records. Confirm that the fabric was customer property at intake and the newly finished canopy belonged to that customer through release. Evidence of fabric receipt or a published price alone is insufficient. | `unsd-cpc3-parasol-service-2025`; `treasure-garden-replacement-canopy-2021`; `plia-parasols-faq` |
| `bound_workshop_operations` | workshop gate | Include in-scope receipt and inspection, custody, staging, pattern layout, cutting, sewing, finishing, fit verification against the given pattern, final inspection, first detached release, and attributable internal handling, cleanup, recuts, rework and sorting of residues. Separate unrelated workshop activities and excluded stages, including post-release shipping preparation, transport, fitting and service-life impacts. | `treasure-garden-replacement-canopy-2021`; `plia-parasols-faq`; `plia-bespoke-parasol` |
| `separate_source_and_treatment_links` | physical exchanges and own-account controls | Preserve both gross custody and net cloth usage. Reconcile after-lot adjustments, including authorized transfers and stock still held. Link incoming customer cloth production and final waste treatment once each at their declared nodes. Use contract and work records to separate manufacturing services from sales of seller-owned canopies and complete parasols. | `unsd-cpc3-parasol-service-2025`; `treasure-garden-replacement-canopy-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `canopy_workshop_fabrication` | Workshop custody, cutting, sewing, inspection and first release | required | Eligible fee job with retained customer title and accepted detached canopy | Foreground service and distinct physical custody movements, with reconciled operation-level records | 1 item of the eligible fabrication service |

Separate each additional input, output or direct release actually crossing the gate by material, energy supply or substance. Distinguish observed absence from data or identity gaps. Do not infer onsite combustion, coating emissions, wastewater, packaging exchanges or use of a trim or cap from a catalogue. Record fabric and waste streams by applicable composition and specification. Formal product and inventory flow links require verified native identities. The protocols in section 8 define independent worksite evidence.

### Process: Workshop custody, cutting, sewing, inspection and first release (`canopy_workshop_fabrication`)

#### Inputs

##### Product flows

###### Customer-owned woven outdoor canopy fabric (`woven_canopy_fabric_in`)

Record the cloth by identified roll, fibre, weave, finish and lot. Reconcile gross custody including opening stock, receipts, uncut returns and measured closing stock. Use the customer cloth charged to fabrication including cloth lost in rejected work and discarded offcuts, with usable returns or transfers separately reconciled.

- Selected flow: Finished woven outdoor canopy fabric
- Flow property / unit: Mass / kg
- Amount rule: Net attributable cloth use divided by the first accepted release count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `treasure-garden-replacement-canopy-2021`; `plia-bespoke-parasol`

###### Polyester sewing thread (`polyester_sewing_thread_in`)

Use this card only when documented polyester thread is issued to the cohort. Reconcile net spool use, including attributable rework, to the site issue record. Record a different actual thread as a distinct exchange.

- Selected flow: Polyester sewing thread
- Flow property / unit: Mass / kg
- Amount rule: Net attributable thread use divided by the first accepted release count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `plia-bespoke-parasol`

###### Grid electricity (`grid_electricity_in`)

Where bought from the grid, record region, voltage and attributable load of cutting and sewing equipment and in-scope supporting activities. Include documented setup, idle and rework fractions. Reconcile equipment meters to the allocated part of any shop meter.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable electricity divided by the first accepted release count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)

#### Outputs

##### Product flows

###### First accepted canopy fabrication service (`completed_canopy_service`)

Link each distinct new detached canopy's first accepted physical release to the eligible fee order. This row represents the manufacture billed as a service.

- Selected flow: Toll fabrication service for an accepted detached woven sun-parasol replacement canopy
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-parasol-service-2025`; `treasure-garden-replacement-canopy-2021`

###### Accepted new canopy handed over (`accepted_canopy_custody_out`)

Record physical custody handover and net canopy mass, including sewn-in ancillary inputs and excluding dispatch packaging. Trace main-cloth content separately. Link the same canopy ID to the service output and physical handover.

- Selected flow: Finished detached woven sun-parasol replacement canopy
- Flow property / unit: Mass / kg
- Amount rule: Sum accepted net canopy mass divided by the first accepted release count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `treasure-garden-replacement-canopy-2021`; `plia-parasols-faq`

###### Uncut cloth returned for continued stock use (`unused_woven_cloth_return`)

Record actual custody return or authorized usable stock transfer by lot, net mass and recipient. Retain untransferred usable stock in the closing balance.

- Selected flow: Unused finished woven outdoor canopy fabric
- Flow property / unit: Mass / kg
- Amount rule: Confirmed net uncut stock returned or transferred divided by the first accepted release count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `treasure-garden-replacement-canopy-2021`

###### Usable measured cut remnant transferred (`usable_woven_remnant_out`)

Record cut cloth knowingly accepted by the owner or another authorized party for a documented use. Store dimensions, composition, mass, recipient and actual destination separately from discarded pieces and main-cloth content of accepted canopies.

- Selected flow: Reusable cut woven outdoor canopy fabric
- Flow property / unit: Mass / kg
- Amount rule: Net usable cut cloth transferred divided by the first accepted release count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)

##### Waste flows

###### Woven canopy cloth offcut waste (`woven_canopy_offcut_waste_out`)

Weigh sorted edge trim and other discarded cut pieces of the declared cloth, including those made in failed attempts. Record who took custody for treatment and the verified treatment route. Record discarded mixed sewn assemblies separately.

- Selected flow: Discarded woven outdoor canopy fabric offcut
- Flow property / unit: Mass / kg
- Amount rule: Net attributable offcut waste divided by the first accepted release count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)

###### Discarded sewn canopy reject (`rejected_sewn_canopy_waste_out`)

Record intact or partially sewn nonconforming canopies dispatched for treatment. Distinguish their waste mass from the main-cloth content assigned in the cloth balance. Items held for rework remain in work in progress. Keep owner-directed disposal in the same destination ledger.

- Selected flow: Discarded nonconforming sewn parasol canopy
- Flow property / unit: Mass / kg
- Amount rule: Net attributable sewn canopy waste divided by the first accepted release count.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_shop_loads_causally` | equipment and shared shop load | Use direct measurements or attributable job-level records first. Allocate shared machine loads using recorded operating time and an evidenced power or load profile, and shared auxiliary loads using a documented driver for the activity using them. Allocate a measured parent total only after accounting for directly assigned submetered loads. Match driver activity to the same interval, including jobs outside the cohort, and disclose any unsupported portion. Use a count share only after demonstrating comparable load per item in that interval. | |
| `reconcile_rework_and_failures` | production attempts, residues and held work | Keep setup, failed attempts, recuts and rework with the intended eligible job or specification cohort, including closed failures of that cohort. Allocate no output count to them. Document carried work and bring earlier matched burdens into the cohort at closure. If an independently reported cohort has no accepted release, report the failed workload and totals without a per-item result. | |
| `separate_residual_status` | reusable stock, usable remnants, rejected parts and waste | Keep withdrawals and returns of intact customer stock as custody movements. A separately useful cut remnant requires a documented source, recipient, specification and real use. It earns no avoided production credit by default. If a genuine joint output cannot be separated by subdivision, justify a physical relationship before considering another allocation relationship and disclose the method and sensitivity. Assign confirmed or pending treatment responsibility to residuals and account for treatment once; neither a return authorization nor recycling destination proves a co-product. | `unsd-cpc3-parasol-service-2025`; `treasure-garden-replacement-canopy-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_release` | `canopy_workshop_fabrication` | Order eligibility, final inspection and custody release | Work order, title and fee record, acceptance checklist and signed handover | Job and sublot; fee line and ownership terms; site; lot; frame pattern revision; dimensions and tolerances; sewn details; final inspection results; canopy ID; receiver; physical release time; cancellations and holds | Match the signed order and bill to cloth receipts, inspection and dated handover by unique canopy ID. Check status in the release log and resolve duplication. | item | Each order, unit and release event | Intake to first physical release, including work spanning the cutoff | Fabricating shop and workshop gate | Count only unique qualifying first releases in the closed cohort | Linked fee and title record, approved specification, dated inspection and signed release |
| `cp_cloth_balance` | `canopy_workshop_fabrication` | Main cloth custody and consumption; physical output and transferred or returned material evidence | Site stock and cut ledger, weight tickets and lot trace | Lot; fibre and finish; receiving and carry dates; roll tare; gross receipt; opening and closing stock and work in progress; net cut piece mass; accepted embedded cloth and complete canopy mass; unused and usable returns; discarded cut cloth; main-cloth portion of sewn rejects | Weigh on a checked scale or use lot-matched dimensions and measured mass per area with stated uncertainty. Reconcile cutoff stock and transfer records, including recuts, before job closure. | kg | Each receipt, issue, cut batch, release or disposition; every cutoff | Opening through closure and signed final stock reconciliation | Material at in-scope shop and its recorded handover | Sum by original lot and mutually exclusive destination within the accepted cohort, keeping gross custody, effective use and net canopy mass distinct | Calibrated weight or verified measured area records, verified lot matching, purchaser and recipient receipts |
| `cp_shop_energy` | `canopy_workshop_fabrication` | Equipment and shared workshop electricity | Meter/bill records, equipment log and allocation calculation | Meter identity and parent meter; source, region and voltage; times and readings; equipment and operating, setup and idle time; load profile; out-of-scope jobs; periods; assignments and estimates | Match submetered or logged actual equipment use to the cohort work. For shared loads use recorded operating drivers and reconcile direct assignments and remaining meter amounts. | kWh | Each lot or metering interval with work logs | Matched actual work interval including setup, rework and justified common load | Workshop, identified equipment and attributable auxiliary scope | Sum nonoverlapping attributed amounts for cohort operations and disclose measured versus estimated shares | Read history, equipment time logs, load profile and parent meter balance |
| `cp_shop_supplies_fate` | `canopy_workshop_fabrication` | Thread and separately observed ancillary supplies; custody and treatment of residuals | Issue log, separate net weight ledger and transfer or treatment receipt | Actual item ID, material or waste specification; supplying party and owner; issue and return; tare; net mass by stream; affected job; reuse or waste status; receiving party, date and process | Check issue and return records, verify material specification and weigh each confirmed flow. Reconcile destinations and responsibility with the recipient or treatment record. | kg | Each issue, return and residual handoff | Included jobs through release, with later confirmation of in-gate residual fate | Workshop exchanges with documented external custody destinations | Aggregate attributable net supply use and outgoing amounts by verified stream and fate without overlap | Lot issue tickets, weight records and authorized transfer or final treatment receipts |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_count` | `completed_canopy_service` | N is the number of distinct qualifying canopy IDs with passed inspection and first physical release. Join by stable ID and exclude voided and duplicate records. Select the cohort before summing activity. | `cp_order_release` | N accepted canopy service units | `unsd-cpc3-parasol-service-2025` |
| `main_cloth_closure` | Customer main cloth | Opening unused cloth and work in progress plus receipts must equal closing unused cloth and work in progress plus uncut returns or transfers, usable cut cloth transferred, main cloth in accepted canopies, cloth offcut waste and main cloth in rejected assemblies. Account for segregated waste awaiting dispatch within the waste totals and carry it by fate and lot until treatment is confirmed. Internal transfers cancel. Reconcile measured differences by lot and explain against declared uncertainty. Net cloth use is the accepted embedded cloth plus attributable discarded main cloth after stock and usable transfers are reconciled. For positive net cloth use, divide the main-cloth mass in accepted canopies by net cloth use to report the cohort cloth yield. If a genuine joint use is evidenced, allocate any linked share per section 7. | `cp_cloth_balance`; `cp_shop_supplies_fate` | Auditable net cloth use, cloth yield when defined and separate custody totals | `treasure-garden-replacement-canopy-2021` |
| `electricity_assignment` | `grid_electricity_in` | Sum directly assigned electricity and disjoint shares of the remaining shared electricity from the same intervals. For each remaining pool multiply its electricity by the cohort driver's share of the full covered driver total. Document uncovered intervals. Apply a factor of 3.6 only for conversion from kWh to MJ. | `cp_shop_energy` | Attributable cohort electricity | |
| `inventory_per_accepted_canopy` | All inventory rows | For positive N, divide each attributable cohort inventory amount by N after custody, stock, work in progress, load attribution and treatment reconciliation. For N equal to zero, retain the recorded job totals and mark the normalized result unavailable. Keep the accepted service count, physical net canopy mass, reusable returns and treatment flows separate. | `accepted_count`; `main_cloth_closure`; `electricity_assignment`; `cp_shop_supplies_fate` | Per-reference inventory on the first accepted release basis | |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_order_trace` | Applicability and denominator | Match fee, title, physical material, specified part, acceptance and custody handover to the same order. Report repeated identifiers, replaced inspections or disputed ownership. | Executed order, fee record, lot receipts, measured inspection results and signed release |
| `dq_mass_and_fate` | Material and residuals | Use the same recorded measurement condition and reconcile main cloth separately from installed trim or thread. Assess the discrepancy against combined uncertainty. Record actual usable return or fate and resolve unexplained deviations before issuing a dataset. | Weight checks, area and lot tests where used, stock ledger, threshold rationale and receipts |
| `dq_energy_coverage` | Workshop utilities | Show work times and meter coverage for the same included jobs. Report exclusions, proxy sources, unmeasured periods and shared-load uncertainty. Review importance of excluded or unresolved contributions. | Work tickets, meter intervals and load-driver reconciliation |
| `dq_no_unfounded_defaults` | Quantitative values | Report actual measured values, transparent attributed estimates, observed absence and unavailable data distinctly. Catalogue options and prices give no default mass, yield, power, treatment mix or service life. | Site records, calculation and explicitly disclosed gaps |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_service_gate` | Applicability and reference | Fail applicability for missing proof of customer title through release or missing separately identifiable manufacturing fee, goods sale, an existing canopy repair, or release only after attachment to the parasol. Verify the item is a finished detached part associated with the stated frame pattern. Where a service code is required, document the separate subclass evidence or report classification as unresolved. | `unsd-cpc3-parasol-service-2025`; `treasure-garden-replacement-canopy-2021`; `plia-parasols-faq` |
| `validate_count_and_cohort` | Reference and inventory denominator | Recompute N from matching unique accepted and released IDs. Require a positive N for a per-item result. Reject mismatched work and gate intervals, duplicate releases and double counting of rework or any nonconforming part. Confirm that held stock and closed failures have explicit disposition. | |
| `validate_ledger_and_inventory` | Mass, electricity, and final use or treatment | Reconcile cloth and work-in-progress balances, attribute meter intervals without overlap, and trace each return and waste dispatch to its verified responsibility. Detect double linkage of upstream customer material or waste treatment. Identify the actual supply and waste flows and verify count support on any service UUID before native dataset release. Mark missing or unresolved evidence and affected checks as incomplete. | |
| `validate_comparable_use` | Downstream scope | Verify workshop-gate conditions, relevant fabric and frame pattern, declared allocation and output acceptance before reuse. Provide actual data coverage and missing or proxy information alongside the check findings. | |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Workshop-gate background service input for a comparably specified new canopy model, with customer cloth supply and downstream processes linked independently |
| allowed_use | Foreground service for one first accepted detached woven canopy under matching fee, title, cloth specification, frame pattern, release criteria and workshop route |
| excluded_use | Complete parasol footprint, repair, onsite installation, fabric production, unrelated sewn goods, canopy or frame life, and any inference of safety, durability or native dataset approval |
| required_metadata | All section 3 qualifiers, site and period, handoff evidence, source and treatment nodes, flow identities, cohort totals and accepted count |
| required_quality_disclosure | Uncertainty, measured and shared electricity, net use and stock reconciliation, treatments and data gaps, data coverage, and validation status |
| update_trigger | Change in contract ownership or fee, cloth or frame pattern, parts workflow, acceptance gate, inventory representativeness or treatment responsibility |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-parasol-service-2025` | official_guidance | [UNSD, CPC 3.0 Division 88 explanatory note](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88) | Ownership and fee conditions for identifying a toll manufacturing transaction |
| `unsd-cpc3-parasol-parts` | official_guidance | [UNSD, CPC 3.0 38922](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/38922) | General umbrella-parts goods subclass title used for comparison |
| `unsd-cpc21-parasol-parts-isic` | official_guidance | [UNSD, CPC 2.1, printed pp. 75 and 309](https://unstats.un.org/unsd/classifications/unsdclassifications/cpcv21.pdf#page=89) | Historical 38922 correspondence to HS heading 66.03 and ISIC Rev. 4 class 3290 |
| `wco-hs2022-chapter66-note2` | official_guidance | [WCO, HS 2022, Chapter 66 Note 2](https://www.wcoomd.org/-/media/wco/public/global/pdf/topics/nomenclature/instruments-and-tools/hs-nomenclature-2022/2022/1266_2022e.pdf?la=en) | Heading 66.03 goods exclusion and separate classification of unfitted textile parts and covers |
| `unsd-cpc3-made-up-textile-services` | official_guidance | [UNSD, CPC 3.0 88215](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88215) | Made-up textile article manufacturing service subclass for separate comparison |
| `treasure-garden-replacement-canopy-2021` | handbook | [Treasure Garden 2021 catalog, printed pp. 80–81 and 138](https://imgdataserver.com/site/docs/EX/EX2021.pdf#page=83) | Replacement-canopy-only items keyed to frame specification, including C809 for UCP409 with a customer-owned fabric option, and an order-linked fabric receipt and return workflow. Establishes the route, with fee and title subject to actual order evidence. |
| `plia-parasols-faq` | handbook | [Plia Parasols, Frequently Asked Questions, replacement and bespoke canopy entries](https://pliaparasols.co.uk/pages/frequently-asked-questions) | Independent confirmation that a replacement fabric canopy can be ordered without a frame and that bespoke customer-fabric work is offered. |
| `plia-bespoke-parasol` | handbook | [Plia Parasols, Bespoke Parasol](https://pliaparasols.co.uk/products/bespoke-parasol-canopy) | Customer textile selection and workshop sewing evidence in a complete-parasol offer. Relevant to operation identification only. |
