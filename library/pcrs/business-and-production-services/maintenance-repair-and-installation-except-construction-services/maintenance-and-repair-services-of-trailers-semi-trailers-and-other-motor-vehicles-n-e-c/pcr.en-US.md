---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-trailers-semi-trailers-and-other-motor-vehicles-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Composite sidewall panel repair for dry-van semitrailers

## 1. Scope and Applicability

Use this rule to compile the retrospective environmental inventory for a paid fixed-shop repair that replaces one genuinely damaged composite sidewall panel on an existing, in-service, nonrefrigerated road semitrailer used for ordinary nonhazardous civilian freight. The customer retains title. The repair provider takes temporary custody under an identifiable order, and the owner or its designated receiver takes back the same trailer at the first authorized return after the scoped repair. Verify payment or settlement for the performed service, whether by the owner or by an insurer or warranty payer acting on its behalf. Document one panel location, the panel construction, the recorded damage and the asset-specific compatibility record for the supplied material. Incidental new fasteners and sealing materials for the one panel are in scope when used. Other panel constructions, patch-only repairs, multi-panel work, repairs to adjacent supports or frame, full rebuilds, and conversions are outside this profile. The PCR uses the shop's documented disposition and acceptance solely as evidence of service delivery.

The CPC 3.0 explanatory notes include semitrailer body repairs and recognize that repair fees can cover labour, parts and supplies. The one-panel cohort covers a subset of that repair subclass. The same subclass also covers camper and motorhome services and scheduled maintenance, which are outside this profile. Tractor repair falls under motor-vehicle repair, and railway rolling stock repair falls under other transport equipment repair. New freight semitrailers and their separately supplied parts are goods. Trailer manufacturing services, independent technical inspection and separate parts retail have their own classification scopes. Refrigerated vans, tankers, intermodal containers, emergency roadside services, independent towing and ordinary freight haulage are outside the service gate.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-trailers-semi-trailers-and-other-motor-vehicles-n-e-c |
| classification_refs | CPC 3.0 subclass 87143, narrower semitrailer body repair scope |
| covered_products | Paid workshop repair of one documented damaged composite sidewall panel by replacement on an existing customer-owned road dry-van semitrailer in nonhazardous civilian freight service |
| excluded_products | Other assets, panel constructions and repair routes, structural work beyond the panel, routine maintenance, manufacture and transport outside the service gate |
| representative_product | One completed service with a recorded check and first authorized return of the original semitrailer |
| production_route | Workshop custody and scope verification, documented panel repair activity, recorded check and outcome, authorized return and reconciliation of repair residues |
| market_state | Completed paid repair service at the provider handoff with continuing customer ownership of the trailer |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Repair one documented damaged composite sidewall panel by replacement on the original customer-owned dry-van semitrailer |
| How much | One accepted service episode for one trailer and one bounded panel location |
| How well | The completed order records the panel outcome, the provider's check, acceptance by the authorized party, and first handback of the original identifiable trailer |
| How long or cycle | From custody intake through first authorized handback, with linked residue disposition traced to closure and a reporting cutoff for unresolved records |
| reference_flow_link | `panel_repair_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Composite sidewall panel repair service for a dry-van semitrailer |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | provider site and reporting period, intake cohort and cutoff, payer and completed service evidence, trailer type and original identity key, customer title and authorized receiver, panel location and construction, damage record and compatible material trace, repair outcome and first accepted return, attempt and residual dispositions, utility allocation and supplier boundary |

The service count uses the original trailer, bounded damage episode and panel location as a combined key. Link later payment evidence to the same episode without moving the physical handback gate. Record later work as outside this episode's gate, and require a distinct qualifying damage episode for another reference output. The retained trailer and its handback are physical custody records. This inventory uses the released service as its reference output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_service_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count first authorized handback of the original trailer after a recorded satisfactory check and authorized acceptance of the scoped job. Link repeat attempts to their original episode. Invoice, visit, part and panel counts are separate records. |
| `matched_cohort_basis` | all inventory rows | Number of items | Item(s) | Divide each attributable exchange total by the number of unique accepted episodes in the same closed cohort. Keep service count, panel mass and electricity distinct. Retain the source unit, conversion and observation scope. |
| `net_material_basis` | new materials and repair residues | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use net measured mass, or verified part-specific net mass times audited quantity, for the actual lot and condition. Separate product, packaging and retained existing mass. Document tare, weighing record or piece-to-mass support, and the uncertainty of conversions. |
| `electricity_basis` | metered electricity | Energy | kWh | Preserve meter intervals and actual kWh. If reporting in MJ, multiply by 3.6 MJ/kWh. Account for parent and child meters once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing identifiable customer-owned nonrefrigerated freight semitrailer with one recorded damaged composite sidewall panel arriving in workshop custody against an authorized paid repair order |
| starting_condition_role | Existing asset condition and custody receipt define entry into the repair service foreground |
| product_classification_scope | Paid semitrailer body repair for one panel, through recorded check and first authorized handback of the same asset |
| recursive_input_rule | Link only incremental supplies and services to this repair. Track original asset receipt, retained material, return and any owner-directed transfer of removed material in the custody ledger. |
| upstream_dataset_requirement | Link geography- and technology-matched production of newly consumed materials, relevant packaging, their attributable inbound logistics and utilities, plus substantiated external repair activities, waste transport and treatment. Supplier and site records must define disjoint scopes. |
| disclosure | Declare receipt and accepted handback, title and custody, panel and site eligibility, asset and order join keys, transport and supplier split, residual fates, utility footprint, cohort cutoffs, unresolved data and the boundary used for linked background data. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `gate_open_close` | custody, eligibility and delivery | Join the authorizing order, intake asset ID, recorded damage and one panel location, completed work and asset-specific material record, documented check, authorization and handback. Capture attributable intake, staging, repair, rechecks, cleanup and residual sorting at the shop. Include linked pre-handoff retries and trace subsequent disposition of already generated residues. | `unsd-cpc3-2025`, `iloca-sidewall-service`, `xpo-composite-panel-2019` |
| `gate_asset_context` | existing asset and external activities | Keep original semitrailer manufacture, already retained material, customer travel to and from the shop, the traction unit, later trailer use and eventual trailer end of life outside the repair inventory. In a linked trailer study attribute existing manufacture and later use in the corresponding trailer lifecycle stages. Include only attributable supply logistics, contracted repair activity and transport of generated residuals in this service's linked inventory. | `unsd-cpc3-2025`, `ec-environmental-footprint-2021` |
| `gate_route_eligibility` | repair scope and evidence | Use the documented panel type, compatibility evidence and actual completed scope to screen each job. Keep panel-only jobs eligible when separately identified unrelated work is independently measured. Move inseparable multi-panel or structural work to a separate cohort and disclose the exclusion and burden coverage. | `xpo-composite-panel-2019`, `amston-trailer-projects`, `freighter-shop-repairs` |
| `gate_residuals` | removed material, reusable stock and releases | Reconcile installed new material, unused returns, discarded new offcuts and rejects, removed existing material, and any measured release. Trace owner returns by custody receipt and discarded material by waste destination. Report identified direct releases as separate elementary exchanges and treatment transfers as waste exchanges. Flag unmeasured constituents and unknown fate for review. | `xpo-composite-panel-2019`, `ec-environmental-footprint-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `shop_panel_repair` | Workshop sidewall panel repair and handback | `required` | Eligible paid fixed-shop order, with linked activities from receipt through acceptance and residual accounting | Foreground service and attributable support | 1 Item(s) of accepted panel repair service |

The rows below define representative individual exchanges. Confirm the actual material and utility identities from site evidence. Add separately identified rows for each additional exchanged product, waste or elementary flow, including packing, each purchased utility, fuel, and each verified release where present. Mark demonstrably absent exchanges as `not_applicable`. Missing measurements and unsupported identities remain explicit gaps. Sections 7 and 8 describe the site evidence and calculations.

### Process: Workshop sidewall panel repair and handback (`shop_panel_repair`)

#### Inputs

##### Product flows

###### New composite sidewall panel (`new_composite_panel`)

Join the panel's part and lot to the recorded original trailer configuration. Attribute the new panel mass consumed, including attributable retry losses, with unused stock returns documented separately.

- Selected flow: New composite dry-van sidewall panel
- Flow property / unit: Mass / kg
- Amount rule: Net cohort mass of new panels consumed divided by accepted service count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `xpo-composite-panel-2019`

###### New aluminum rivet (`new_aluminum_rivet`)

Use this row when the shop confirms aluminum rivets were consumed for the scoped job. Record actual lot and mass, including attributable unusable rivets, and track any other fastener identity in a separate row.

- Selected flow: Aluminum rivet
- Flow property / unit: Mass / kg
- Amount rule: Net cohort mass consumed divided by accepted service count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `xpo-composite-panel-2019`

###### Polyurethane sealant (`polyurethane_sealant`)

Use this row when the work and lot records confirm consumption of polyurethane sealant. Measure net as-supplied mass attributed to the job, tracking used material and residues independently of container tare.

- Selected flow: Polyurethane sealant
- Flow property / unit: Mass / kg
- Amount rule: Net cohort mass of as-supplied sealant consumed divided by accepted service count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `xpo-composite-panel-2019`

###### Self-adhesive foam seam tape (`seam_foam_tape`)

Use when the job actually issues this tape for the covered seam. Verify the carrier, adhesive and approved article. Keep separately supplied PVC tape distinct and avoid counting tape already included in a received preassembled panel.

- Selected flow: Self-adhesive foam seam tape
- Flow property / unit: Mass / kg
- Amount rule: Attributable verified amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tapes_air`
- Sources: `xpo-composite-panel-2019`

###### PVC base-rail tape (`base_rail_pvc_tape`)

Use for separately issued PVC tape applied in the covered repair. Verify the article specification and actual quantity, and record carrier and product supply as one whole tape.

- Selected flow: PVC base-rail tape
- Flow property / unit: Mass / kg
- Amount rule: Attributable verified amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tapes_air`
- Sources: `xpo-composite-panel-2019`

###### Purchased compressed air (`purchased_pneumatic_air`)

Use only where the compressed air crosses from an external supplier. Verify metered delivered quantity and supply basis. For an onsite compressor record the attributable electricity as part of direct or shared power, with each parent-meter load matched once.

- Selected flow: Purchased compressed air
- Flow property / unit: Mass / kg
- Amount rule: Attributable verified amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tapes_air`
- Sources: `xpo-composite-panel-2019`

###### Grid electricity (`shop_grid_electricity`)

Use observed shop grid electricity, including direct load and allocated shared load for the work. Account for onsite compressed-air generation through its measured electricity when that electricity is included in this meter footprint.

- Selected flow: Grid-supplied low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Disjoint directly measured and allocated cohort electricity divided by accepted service count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-environmental-footprint-2021`, `xpo-composite-panel-2019`

#### Outputs

##### Product flows

###### Accepted dry-van sidewall panel repair service (`panel_repair_service`)

The first authorized handback of the original trailer after a documented accepted check completes the service episode. Record one service item.

- Selected flow: Composite sidewall panel repair service for a dry-van semitrailer
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-2025`, `iloca-sidewall-service`

##### Waste flows

###### Discarded original composite panel (`discarded_original_panel`)

Use the weighed net mass of the removed old composite sidewall panel when it is sent to treatment. Retain the evidenced consignee and route. When the owner takes it back, document custody and any known onward fate.

- Selected flow: Waste original composite dry-van sidewall panel
- Flow property / unit: Mass / kg
- Amount rule: Cohort net mass of this old panel material sent to treatment divided by accepted service count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `xpo-composite-panel-2019`, `ec-environmental-footprint-2021`

###### Discarded new composite panel offcut (`discarded_new_offcut`)

Weigh and record any discarded new panel offcut with its source panel lot and fate. Identify discarded whole new panels from failed attempts separately with an actual waste identity or reconcile distinct subrecords if both map to the same waste exchange and treatment route.

- Selected flow: Waste new composite sidewall panel offcut
- Flow property / unit: Mass / kg
- Amount rule: Cohort net mass of new composite offcuts sent to treatment divided by accepted service count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `xpo-composite-panel-2019`, `ec-environmental-footprint-2021`

###### Discarded aluminum rivet (`discarded_aluminum_rivet`)

Use this row when the discard stream has confirmed aluminum rivet identity. Record old removals and new retry losses in separate ledger subrecords. Keep other waste identities and route-specific exchanges separate.

- Selected flow: Waste aluminum rivet
- Flow property / unit: Mass / kg
- Amount rule: Cohort net mass of aluminum rivets sent to the documented treatment route divided by accepted service count
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `xpo-composite-panel-2019`, `ec-environmental-footprint-2021`

###### Discarded self-adhesive foam seam tape (`discarded_seam_foam_tape`)

Record when separately identified foam seam tape is actually dispatched as waste. Measure net tape mass and document the receiver. Tape still attached to a discarded complete panel or contained in a mixed residue has one evidenced combined fate.

- Selected flow: Discarded self-adhesive foam seam tape
- Flow property / unit: Mass / kg
- Amount rule: Attributable verified amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tapes_air`
- Sources: `xpo-composite-panel-2019`

###### Discarded PVC base-rail tape (`discarded_base_rail_pvc_tape`)

Use only for separately identified PVC tape actually transferred as waste. Keep trim, integral panel mass, used wipes, other materials and stock held onsite out of this separate transfer.

- Selected flow: Discarded PVC base-rail tape
- Flow property / unit: Mass / kg
- Amount rule: Attributable verified amount divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tapes_air`
- Sources: `xpo-composite-panel-2019`

## 7. Allocation and Co-product Handling

### Allocation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | materials, residues and dedicated utilities | Assign direct records to the actual episode and attempt. Subdivide work bundles and meter footprints wherever direct measurement can identify repair activities. Include customer-supplied new material consumed for the repair with its source and responsibility recorded. Reconcile upstream material linkage with any owner's model to include each incremental production burden once. | `xpo-composite-panel-2019`, `ec-environmental-footprint-2021` |
| `allocate_shared` | common workshop load | After subtracting mapped dedicated readings from their parent reading, allocate the remaining measured pool over eligible and other beneficiary jobs using observed equipment run time weighted by measured representative input power when loads differ. For an evidenced uniform bay load, use metered service-zone occupied time if it represents consumption. Reconcile the residual pool, document standby and common loads and the sensitivity of any proxy. If site records cannot justify a driver or reconcile the pool, mark allocation incomplete. | `ec-environmental-footprint-2021` |
| `allocate_failure_fate` | scoped attempts, retries and nonreturned trailers | Keep attributable attempts in the order episode, including failed attempts before eventual acceptance. Include actually consumed amounts for in-scope episodes that closed without acceptance in the cohort numerator and give them zero reference output. Record held or open episodes and associated quantities separately through closure. Disclose true cancellations with no measured activity separately from missing data. | `iloca-sidewall-service`, `ec-environmental-footprint-2021` |
| `allocate_residual_fate` | removed parts and recovery | Record recovered or discarded material by measured mass and transfer or treatment evidence. The customer trailer and any owner-returned removed panel remain custody items. Attribute the repair's sorting and evidenced treatment burdens once. Any displacement or recycling benefit belongs to a separately declared downstream scenario. | `ec-environmental-footprint-2021` |
| `allocate_subcontract` | subcontracted portions of eligible fixed-shop work | Document the site, order, transport, supplied material and portions covered by contractor records. Use primary disjoint contractor activity or a justified stand-alone inventory for that portion with coverage disclosed. Count contractor and shop records for overlapping operations or material once. | `freighter-shop-repairs`, `ec-environmental-footprint-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Define an intake cohort from consecutive eligible shop orders at the declared site and period. Determine eligibility from the authorized chargeable repair scope and observed intake condition before the outcome is known. Keep failed in-scope attempts in the cohort even when no payment is received. Stratify by comparable panel construction and repair route before aggregation. Follow every eligible episode to accepted handback or documented closure without acceptance. Carry forward open episodes and their linked burdens until closure and disclose their number, recorded burden and censoring. Review unknown material residual fates and document corresponding coverage gaps. A complete closed-cohort profile requires evidence for outcomes, attributable activity and waste handling. No public evidence supports transferable material, utility, residue or time ranges for this cohort. Use observed site values and report representativeness and uncertainty.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order` | `shop_panel_repair` | service eligibility and handback | linked order, check and handback ledger | order and original asset keys, title, payer, repair authorization, panel location and condition, construction, dates, attempt keys, check, authorized recipient and first handback or closure status | Reconcile custody intake, authorized order, shop work, completed service invoice or settlement, result and proof of return against the same episode | Item(s) | each order and attempt | intake window and follow-up to closure | declared shop and authorized receiver interface | deduplicate first authorized accepted handbacks for the closed cohort | signed or controlled acceptance and return evidence, invoice linkage, duplicate and open-case registers |
| `cp_material` | `shop_panel_repair` | material use and stock movements | work-order issue, lot and weighing ledger | episode and attempt, panel and materials lot, source and specification match, net issue, unused return, retained new mass, wastes, initial and closing staged stock and tare | Match purchase and stores issues to the job, weigh with documented tare or use verified part-specific mass and counts, reconcile receipts and returns to consumed amounts and residuals | kg | each material movement and lot | same episodes through closure, including linked retry and residue transfers | shop and in-scope subcontractor | net mass by material, attempt, owner and disposition; separate previously existing material | part and lot match, calibration or supplier mass trace and reconciliation residual |
| `cp_energy` | `shop_panel_repair` | direct and shared grid electricity | interval meter and activity ledger | meter and parent IDs, interval readings, grid location, job link, equipment run time, representative measured power, shared standby, bay occupancy and other beneficiaries | Align readings and activity intervals, reconcile parent and submeter records, document driver measurements and substantiated idle attribution | kWh | each observed interval | meter coverage matched to included episodes with supported interval allocation | declared electrical boundary with supplier activity recorded separately | sum direct and disjoint allocated amounts by episode and cohort | calibrated or checked meter, complete footprint and interval balance |
| `cp_fate` | `shop_panel_repair` | material disposition and identified releases | waste, custody and release ledger | episode and attempt, material identity and origin, net mass, custody recipient or waste carrier, route, manifest and recorded release species and compartment | Match actual offcuts, rejects, removed material, residual transfers and any measured releases to job records and weigh or trace each disposition | kg | each transfer, storage change or measured release | generation through documented fate, with stated cutoff | shop, receiver and contracted treatment interface | reconcile by material identity, origin and fate with staged stock carried forward | scale record, dated manifest or receipt, verified release measurement or disclosed gap |
| `cp_tapes_air` | `shop_panel_repair` | Issued tapes, removed tape and pneumatic source | Job issue, material specification, power/air meters and receiver ledger | Original episode, tape article and base material, opening and closing work, quantity, documented density or mass per length, unused returns, attached versus independent waste, actual receiver, compressor or purchased air source, interval mass or volume/reference conditions and parent meter overlap | Match net issue and actual waste by physical article and job. Use the actual exterior supply meter or the appropriate onsite compressor load once. | kg or source unit with measured basis | Disjoint issue, transfer and meter intervals | Same closed repair cohort | Store, repair bay and physical receiver or air supply point | per reference flow | Calibrated meters, grade and quantity evidence, job and actual receiver receipt |
| `cp_external` | `shop_panel_repair` | attributable external activities and logistics | contractor statement and shipment ledger | service order, task and site, supplier's scope, each included exchange and unit, shipment mass, actual origin, destination and transport mode, residue treatment responsibility | Reconcile contractor activity and logistics documents against shop records and check duplicate materials, meter loads and treatments | native unit by exchange and tonne-km when applicable | each supplier order, leg and treatment | transactions linked to included episodes | supplier, shipment leg and treatment facility | sum disjoint exchange amounts across eligible episodes, assigning flows to the physical shipment or activity | signed statement, dated freight or treatment record and coverage reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_released` | `panel_repair_service` | N is the count of distinct original trailer and panel damage episodes with recorded check, authorized acceptance and first authorized handback in the closed cohort. Closed unaccepted cases contribute zero. Reject the normalization when N is zero. | `cp_order` | N in Item(s) | `unsd-cpc3-2025`, `iloca-sidewall-service` |
| `reconcile_new_material` | newly consumed material by identity | Consumed mass equals net issues plus opening staged stock minus unused returns and closing staged stock for matched jobs. Reconcile consumed mass against installed material, new waste and measured release or documented inventory difference at a consistent mass basis. Keep removed old panel mass separate. | `cp_material`, `cp_fate` | consumed kg and reconciliation difference by material | `xpo-composite-panel-2019`, `ec-environmental-footprint-2021` |
| `share_meter_pool` | shared electricity | For each interval subtract disjoint direct metered loads from the parent reading to form the shared pool. Multiply the shared pool by the job's evidenced driver divided by the total driver across all jobs served. Add its directly measured load. Reconcile the pool and hold incomplete coverage or a zero denominator for review. | `cp_energy`, `cp_order` | attributable kWh by episode, driver and interval plus unassigned kWh | `ec-environmental-footprint-2021` |
| `reconcile_tapes_air` | Separately issued tapes, actual waste and compressed air | Use confirmed net issue after returning usable stock and preserving open work. Convert actual tape length to mass only with a measured matching lot mass per length. Record net separately weighed tape waste and combined waste once by actual fate. For external air use delivered net mass or a compatible verified volume and actual reference density. For internal compressed air use the measured or allocated compressor electricity, excluding meter overlaps and the purchased-air exchange. Pass each raw cohort quantity to normalize_cohort only once. | cp_tapes_air; cp_energy; cp_fate | Attributable distinct quantities before normalization | `xpo-composite-panel-2019` |
| `normalize_cohort` | non-reference exchanges | Divide each closed-cohort attributable exchange total in its own unit by N. Include activity from closed eligible failures and linked retries, with distinct waste routes and supplier or shop boundaries. Account for actual grouped haulage using documented mass-distance by leg and a justified allocation for shared shipments. | `cp_order`, `cp_material`, `cp_energy`, `cp_fate`, `cp_external` | exchange quantity per accepted service item with coverage and units | `ec-environmental-footprint-2021`, `xpo-composite-panel-2019` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_episode` | case eligibility and output | Join paid repair scope, one-panel damage, original identity, actual check and authorized return to one episode. Record holds and outcome coverage with matched periods. | Controlled order, material compatibility and completed return records with consistent keys |
| `dq_mass_fate` | incremental material and residuals | Check material identity and measure net mass by condition and origin. Reconcile new material and both old and new residuals, and flag unexplained losses, absent disposition or unverified identities. | Mass balance, lot evidence, tare, manifest and custody ledger |
| `dq_meter_supplier` | electricity and external coverage | Substantiate utility geography, physical driver and intervals, supplier overlap check and totals. Distinguish confirmed absent flows, observed values and missing data. Report boundaries, exclusions and unresolved material, energy or fate coverage. | Meter balance, driver measurements, supplier and transport evidence and open-data register |

## 9. Validation Rules

### Dataset Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `verify_class_and_handoff` | applicability and acceptance | Reject a work record as a reference output if it lacks the same asset and panel episode key, actual bounded repair, evidence of service payment or settlement, recorded check, authorization or first physical handback. Require a resolved scope for bundled services and keep held or unaccepted episodes out of the count. | `unsd-cpc3-2025`, `iloca-sidewall-service`, `xpo-composite-panel-2019`, `crestwood-vouchers-2024`, `crestwood-voucher-approval-2024` |
| `verify_count_and_boundaries` | cohort and normalization | Require a positive integer N and matching numerator membership, time and site or contractor coverage. Verify duplicate, failed and pending episodes and review unexplained exclusions or flows with incompatible reference units. | `ec-environmental-footprint-2021` |
| `verify_utility_mass_fate` | inventory quantities, completeness and fates | Require finite quantities and evidence for conversions, stock and mass reconciliation, non-overlapping utilities and supplied services, and each material residual fate. Review differences against documented measurement uncertainty, undetermined routes, unknown inputs and any releases without a verified identity. | `ec-environmental-footprint-2021`, `xpo-composite-panel-2019` |
| `verify_native_and_uses` | dataset identity and reuse | Before native dataset acceptance, verify specific exchange identities and their property and unit compatibility. Keep native identity, missing inventory evidence, and assessment of study representativeness as separate findings. The recorded check and handback document service delivery. | `ec-environmental-footprint-2021`, `iloca-sidewall-service` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` after review |
| downstream_use | Link a reviewed inventory per accepted repair episode to a matching maintenance event in an existing dry-van semitrailer assessment. Retain one link for each incremental supply and treatment already included in the repair dataset. |
| allowed_use | Fixed-shop, comparable one-panel composite sidewall repair service with matching custody gate, actual utility geography, residual responsibility and data quality |
| excluded_use | Roadworthiness and certification decisions, general repair averages, traction or transport performance, new trailer manufacture, use-phase savings, assumed life extension and avoided manufacture |
| required_metadata | Site and period, reference count and unit, eligible trailer and panel construction, episodes and data joins, accepted and failed outcomes, original asset handoff, utilities and allocation, suppliers and transit, residual fate and background links |
| required_quality_disclosure | Cohort coverage, opening and closing unresolved episodes, records for exclusions, quantity ranges measured at the site if available, missing data and native identities, and the geography, time and technology represented |
| update_trigger | Change to panel construction or service scope, workshop boundary or utility driver, acceptance or custody record, cohort representativeness, contractor coverage, or waste route |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, section 87, printed pp. 467–468](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=467) | Includes semitrailer body repair, payment by owner or warranty, and labour, parts and supplies within the repair service. Identifies the separately classified motor-vehicle and rolling-stock repair scopes. |
| unsd-cpc3-structure-2025 | official_guidance | [UN Statistics Division, CPC 3.0 structure, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Structure_30Jun2025.csv) | Identifies new freight semitrailers, trailer parts and trailer manufacturing services under distinct product and service headings. |
| iloca-sidewall-service | extension_guidance | [ILoca Services, Service and Repair, sidewall repair example](https://semitrailers.net/service/) | Provider evidence of a dry-van sidewall repair offering and before/after example. The page does not disclose a matched order, settled invoice, panel identity or inventory quantities. |
| xpo-composite-panel-2019 | handbook | [XPO Logistics Manufacturing, ERP-SW01, 2 April 2019, NHTSA archive](https://static.nhtsa.gov/odi/tsbs/2019/MC-10159496-0001.pdf) | Manufacturer evidence of one composite sidewall panel replacement as a repair route for specified trailers and of material matching by trailer unit number. Used for inventory scope, with no transfer of nominal work or material data. |
| amston-trailer-projects | extension_guidance | [Amston Trailer Sales, Completed Service Department Projects, Van Trailer Damage Repair](https://www.amstontrailer.com/projects.htm) | Provider account of actual accident-related wall panel work on an existing van trailer, involving multiple panels and supports outside the one-panel cohort. |
| freighter-shop-repairs | extension_guidance | [Freighter / MaxiTRANS, Our Service Capabilities, Major Repairs, p. 5](https://www.freighter.com.au/wp-content/uploads/2024/09/Service-Capability-Brochure-Singles-web.pdf#page=5) | Provider's before/after example of completed broader trailer repair. Supports the distinction between body repairs in general and this bounded one-panel route. |
| crestwood-vouchers-2024 | dataset | [Village of Crestwood, October 2024 voucher listings, 17 and 24 October, invoices 10425 and 10532](https://crestwood.illinois.gov/content/voucher/10%20OCT.%202024%20VOUCHER%20LISTINGS.pdf) | Public accounts-payable records distinguish red panels purchased for a municipal Discovery trailer and a separately invoiced leaf-and-fender repair on a different municipal Quality trailer. The two entries have distinct assets and scopes and provide no matched panel repair or transferable quantity. |
| crestwood-voucher-approval-2024 | official_guidance | [Village of Crestwood Board of Trustees, meeting minutes, 7 November 2024, p. 3](https://crestwood.illinois.gov/files/min/490/11-07-24%20-%20Minutes.pdf#page=3) | The village board approved both voucher listings. The minutes supply approval evidence for the municipal transactions. |
| ec-environmental-footprint-2021 | method_factor | [European Commission Recommendation (EU) 2021/2279, Annex I](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Method support for system boundaries, primary activity data, processes and physically grounded allocation, stock and flows, and disclosure of waste and utility model coverage. |
