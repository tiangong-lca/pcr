---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-office-and-accounting-machinery
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# On-site paper-feed repair of a dedicated office photocopier

## 1. Scope and Applicability

Use this PCR for the retrospective inventory of a separately charged on-site repair of one identified, customer-retained office photocopier. The work order must establish a paper-feed failure due to a worn roller, physical replacement with a compatible paper-feed roller or kit, and customer acceptance and return to use of the same asset following an ordinary standalone copy check. The customer retains the machine under its existing ownership or custody arrangement. The supplier delivers one repair service. Title to the machine does not transfer with the service.

The UNSD notes explicitly place photocopying machines in office machinery repair and place computer peripheral printers in a different repair subclass. Determine the asset's equipment class from the actual model documentation and fixed-asset or service records, with photocopying as its dedicated function. A local copy button alone is insufficient to establish that a printer or mixed-purpose device qualifies. Use the method for the identified paper path, whether a copy-paper supply path or an original-document feed path when that path is evidenced and exercised independently. Keep these different feed functions identifiable in the dataset. Exclude computer peripheral printers, uncertain mixed-function assets, facilities wiring, preventive maintenance, standalone diagnosis, off-site refurbishment, whole-machine replacement, installation or relocation, managed print subscriptions, separately sold consumables, routine customer copying, commercial copy production, and software or network services.

Technical Office Solutions offers paid on-site repair and carries feed rollers. TIR lists charged feed repairs and copier service. Ricoh Hong Kong's maintenance terms illustrate a signed service report after satisfactory work, and the Ricoh order in the Northwest Louisiana Council of Governments records distinguishes mechanical wear repairs from installation, software and connectivity. New York State Unified Court System procurement Exhibit F records actual photocopier feed faults and replacement and test work, including a September 2016 report of duplex copy jamming followed by tray feed-roller replacement. These sources establish plausible market, work and acceptance evidence separately. The court records are historical examples from a rental program with mixed jobs. The public examples do not establish that a specific job meets this PCR's standalone asset, separate fee and customer acceptance conditions together. Use the actual work order, parts and acceptance records to decide qualification and model the historical service.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-office-and-accounting-machinery |
| classification_refs | See the CPC 3.0 reference in the manifest and the canonical classification mapping. |
| covered_products | Separately charged on-site physical repair of a verified worn paper-feed roller or kit in one retained dedicated office photocopier, through documented acceptance and handback |
| excluded_products | Computer peripheral printer repair, uncertain mixed-function equipment, maintenance subscriptions, standalone diagnosis, preventive service, off-site repair, replacement machine, installation, wiring, ordinary copier operation, consumables trade, software and network services |
| representative_product | One accepted on-site paper-feed repair for one identified dedicated office photocopier |
| production_route | Attributable job intake and travel, on-site physical repair, standalone copy check of the affected path, customer acceptance and handback, and attributable closeout |
| market_state | Identified customer's existing photocopier returned as usable after the documented copy check and acceptance of the separately charged repair |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | On-site paper-feed repair by physical replacement of a verified worn roller or kit in one identified dedicated office photocopier |
| How much | One accepted repair cycle for one photocopier |
| How well | The same asset completes an ordinary standalone copy check using the repaired path without the reported feed failure. The authorized recipient confirms satisfactory completion and accepts handback against the same work order. |
| How long or cycle | One repair cycle from attributable job intake through the first accepted copy check and handback. Include attributable dispatch, repeat work before acceptance, and related travel and residual closeout. |
| reference_flow_link | `accepted_feed_repair` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted on-site paper-feed repair service for one dedicated office photocopier |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | eligibility evidence for dedicated photocopying asset and identified paper path; model and auditable asset, site and work-order identifiers; customer custody and service-provider role; separately charged scope; verified wear diagnosis and repair part number and condition; copy check mode, result and date; authorized acceptance and handback evidence and date; geography and time window; repeat work and cutoff; part and other residual custody and disposition; shared loads and data coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_repair_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count the first accepted handback per unique eligible asset and repair cycle. A visit, elapsed hour, part, page or invoice line is supporting evidence only. Pending or rejected work contributes no accepted output. |
| transport_activity | `technician_van_travel` | Length | km | Record actual vehicle distance by attributable trip leg and vehicle class. Allocate shared legs once. Where a vehicle-kilometre dataset is used, retain its occupancy, load and operating coverage where relevant. |
| test_energy_basis | `site_test_electricity` | Energy | MJ | Use attributable consumption from the measured repair and check window, or a documented model-specific measured power and observed duration by operating state. Convert kWh to MJ using 3.6 MJ per kWh. Copier rated power or the office utility bill alone cannot establish this consumption. |
| parts_and_residual_basis | roller, supplies and residuals | Mass | kg | Retain part or supply count, identity and condition with net measured mass or traceable same-part specification. Use as-transferred net mass for each residual and record tare. A supplied kit and its component parts may share one stock reconciliation, with only one upstream model for each supplied item. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing identifiable dedicated photocopier at the customer's site with verified wear-related paper-feed failure and a separately charged repair order |
| starting_condition_role | Customer-retained asset receiving a service. Identification and custody establish continuity through acceptance. The asset's historic production and normal use belong to the wider copier system when relevant. |
| product_classification_scope | On-site restoration of the failed paper-feed function of one dedicated office photocopier by replacing worn feed hardware, within office machinery repair |
| recursive_input_rule | For each attributable subcontract, delivery, vehicle trip and waste route, link a matched bounded supplier inventory or separately model its underlying exchanges. Reconcile the exact scope before linking constituent inventories. |
| upstream_dataset_requirement | Match the actual compatible roller or kit, part condition, packaging material, vehicle type and transport mode, electricity market, paper grade, toner and waste route. Disclose proxies and identify embedded delivery, vehicle operation, combustion, packaging and treatment coverage. |
| disclosure | Declare the observed site and job population, paper path, custody, acceptance, measurement and cutoffs, share of primary data, uncertain or pending dispositions, included transport and supplier services, and exclusions for copier manufacture, routine use and eventual whole-machine disposal. Disclose the capital coverage of any linked transport or supplier dataset. |

### Boundary Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| define_repair_scope | onsite_feed_repair | Establish the model's dedicated office photocopier classification, the verified wear failure in the assigned paper path, and a separately priced repair from the order and invoice or equivalent records. Include attributable preparation, travel, parts delivery, work at the customer's site, checks, retries and closeout regardless of which party supplied a resource. | `unsd-cpc-3-0-notes-2025`, `technical-office-solutions-ricoh`, `ricoh-hk-maintenance-terms` |
| recognize_handback | accepted_feed_repair | Require a dated, passed standalone copy check exercising the affected path and authorized acceptance and handback for the same asset and repair scope. Record media, copy mode, observed feed outcome and check event. An invoice, technician closure or dispatch record on its own leaves acceptance unverified. | `ricoh-hk-maintenance-terms`, `ny-courts-copier-service-history` |
| separate_other_services | onsite_feed_repair | Subdivide simultaneous work by directly attributable activities and supported shared loads. Exclude cases with materially inseparable work outside the scope. Keep ordinary copying, annual service plans, consumable or machine sales, and installation separate from the declared repair service. | `unsd-cpc-3-0-notes-2025`, `technical-office-solutions-ricoh`, `nlcog-ricoh-order-2024` |
| close_parts_custody | onsite_feed_repair | Reconcile issued, installed, returned unused and removed roller items with the approved work order. Determine whether the removed part is retained by the customer, transferred as a supplier core, held in stock, or known to enter a waste route. Record holder and first receiver, record later clearance against the original transfer, and disclose unknown onward fate. | `nlcog-ricoh-order-2024`, `ricoh-hk-maintenance-terms` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| onsite_feed_repair | On-site copier paper-feed repair and handback | required | Verified eligible work scope, replaced worn feed hardware, passed local copy check and accepted same-asset handback | Tag dispatch, site work, test and acceptance, and residual closeout as activities within one service process | `accepted_feed_repair` |

The cards cover distinct exchanges for observed routes. For other actual modes, materials, supplies, direct releases or receiving routes, add separate exchanges supported by the matching records. Record purpose, period, site, owner and supplier, and identify whether the foreground or a linked inventory already covers the exchange. Keep the job, activity and custody ledgers independently of open flow-identity gaps.

### Process: On-site copier paper-feed repair and handback (`onsite_feed_repair`)

#### Inputs

##### Product flows

###### Technician travel by light service van (`technician_van_travel`)

Include allocated vehicle-kilometres only for an actually recorded call represented by a compatible complete van-operation dataset. Reconcile shared and return legs with actual records. For a leg represented by measured fuel or charging and separate foreground use, use the pertinent input and emissions rows below. A zero billed travel fee provides no evidence of zero distance.

- Selected flow: Technician travel by light service van
- Flow property / unit: Length / km
- Amount rule: Attributable vehicle km divided by N for corresponding complete activity only.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `technical-office-solutions-ricoh`, `nlcog-ricoh-order-2024`

###### Diesel fuel for light service van travel (`van_diesel`)

Use the reconciled actual diesel grade or blend supplied for the portion of van operation modelled at the foreground. Retain supplier and physical grade records and include the supplied blend or its evidenced constituents once.

- Selected flow: Diesel fuel for light service van travel
- Flow property / unit: Volume / L
- Amount rule: Attributable litres burned plus documented attributable unburned losses, divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Motor gasoline for light service van travel (`van_petrol`)

Use the reconciled gasoline grade or blend supplied for the separately modelled portion of van operation. Verify the actual grade, supplier and contents. Account for the supplied blend or its evidenced constituents once.

- Selected flow: Motor gasoline for light service van travel
- Flow property / unit: Volume / L
- Amount rule: Attributable litres burned plus documented attributable unburned losses, divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Supply electricity for light service van charging (`van_charging_electricity`)

Use verified electricity at the charging supply point for the attributable electric duty, with charging losses included once. Match the supply to the actual grid region and voltage. Account for storage changes or unmatched charging intervals separately.

- Selected flow: Supply electricity for light service van charging
- Flow property / unit: Energy / kWh
- Amount rule: Attributable kWh at the supply-side charging boundary divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `doe-epa-ev-charging`

###### Compatible photocopier paper-feed roller (`replacement_feed_roller`)

Apply to a supplied individual roller. Where supplied as a kit, document the compatible kit part number, contents and condition and model the kit once as its own identified supply item, or model its individual constituents with reconciled quantities.

- Selected flow: Compatible photocopier paper-feed roller
- Flow property / unit: Mass / kg
- Amount rule: Net kg installed or consumed in attributable repair attempts after excluding unused returns and unused stock.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `technical-office-solutions-ricoh`, `tir-xerox-copier-repair`, `nlcog-ricoh-order-2024`, `ny-courts-copier-service-history`

###### Grid electricity for on-site repair and check (`site_test_electricity`)

Count actual site energy consumed for the repair-related equipment and check window, including attributable failed checks. Use a separate exchange for a different observed power supply.

- Selected flow: Grid electricity for on-site repair and check
- Flow property / unit: Energy / MJ
- Amount rule: Attributable metered or supported estimated MJ of grid electricity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `nlcog-ricoh-order-2024`, `ny-courts-copier-service-history`

###### Uncoated test copy paper (`test_copy_paper`)

Count sheets actually consumed in the repair checks, including misfeeds and rejected sheets. Track any returned unused paper and reusable customer originals separately from consumed test stock.

- Selected flow: Uncoated test copy paper
- Flow property / unit: Mass / kg
- Amount rule: Net kg of attributable uncoated paper used, measured directly or calculated from actual sheet count, area and documented basis weight.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `nlcog-ricoh-order-2024`, `ny-courts-copier-service-history`

###### Black toner consumed in copier checks (`test_black_toner`)

Use only for attributable black toner consumption. Substantiate observed consumption or use a measured model-specific use factor matched to page coverage and mode. Record a missing reliable basis as a data gap.

- Selected flow: Black toner consumed in copier checks
- Flow property / unit: Mass / kg
- Amount rule: Net attributable kg of black toner consumed, including the failed check burden.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `nlcog-ricoh-order-2024`, `ny-courts-copier-service-history`

###### Corrugated board carton for the repair part (`corrugated_kit_carton`)

Use this exchange when such a carton is supplied with the part and its production is outside the linked part dataset.

- Selected flow: Corrugated board carton for the repair part
- Flow property / unit: Mass / kg
- Amount rule: Measured or traceable net kg of carton attributed to the supplied repair part.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `technical-office-solutions-ricoh`, `nlcog-ricoh-order-2024`

###### Polyethylene bag for the repair part (`kit_polyethylene_bag`)

Use this exchange only if the observed part package includes a documented polyethylene bag and the part inventory lacks its production.

- Selected flow: Polyethylene bag for the repair part
- Flow property / unit: Mass / kg
- Amount rule: Measured or traceable net kg of polyethylene bag attributed to the supplied repair part.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `technical-office-solutions-ricoh`, `nlcog-ricoh-order-2024`

#### Outputs

##### Product flows

###### Accepted on-site paper-feed repair service for one dedicated office photocopier (`accepted_feed_repair`)

Recognize the output when the accepted work order confirms successful standalone photocopying on the affected path and handback of the same eligible asset.

- Selected flow: Accepted on-site paper-feed repair service for one dedicated office photocopier
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `unsd-cpc-3-0-notes-2025`, `technical-office-solutions-ricoh`, `ricoh-hk-maintenance-terms`

##### Waste flows

###### Discarded photocopier paper-feed roller (`discarded_feed_roller`)

Record only a roller with evidence of discard. A customer-retained part or supplier exchange core that has not been discarded stays on the custody ledger. Record any later confirmed discard once against the original job.

- Selected flow: Discarded photocopier paper-feed roller
- Flow property / unit: Mass / kg
- Amount rule: As-transferred net kg of discarded roller using a matching job and receiving record.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `nlcog-ricoh-order-2024`, `ricoh-hk-maintenance-terms`

###### Discarded test copy paper (`discarded_test_copy_paper`)

Count paper from the on-site repair checks transferred to the actual waste or recovered paper route. Do not treat the test copies as another service output.

- Selected flow: Discarded test copy paper
- Flow property / unit: Mass / kg
- Amount rule: Net kg of discarded test copy paper by weighed or reconciled quantity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `nlcog-ricoh-order-2024`, `ny-courts-copier-service-history`

###### Discarded corrugated part carton (`discarded_kit_carton`)

Record separately when the package carton becomes waste. Document reuse or temporary stock separately until an actual waste transfer.

- Selected flow: Discarded corrugated part carton
- Flow property / unit: Mass / kg
- Amount rule: Net kg of discarded carton released to the observed treatment or recovery route.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `nlcog-ricoh-order-2024`, `ricoh-hk-maintenance-terms`

###### Discarded polyethylene part bag (`discarded_polyethylene_bag`)

Record separately when the documented polyethylene bag is discarded. Use the recorded destination and keep unknown disposition explicit.

- Selected flow: Discarded polyethylene part bag
- Flow property / unit: Mass / kg
- Amount rule: Net kg of discarded polyethylene bag transferred to the observed waste route.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `nlcog-ricoh-order-2024`, `ricoh-hk-maintenance-terms`

##### Elementary flows

###### Fossil carbon dioxide from road tailpipe to air (`van_fossil_co2`)

Use the fossil share of the actual fuel carbon or a compatible origin-resolved measurement. Preserve supported total CO2 and disclose any unresolved origin split.

- Selected flow: Fossil carbon dioxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Methane from road tailpipe to air (`van_methane`)

Use a compatible measured or calculated tailpipe CH4 mass. Account for evaporative releases separately where identified and supported.

- Selected flow: Methane from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Nitrous oxide from road tailpipe to air (`van_nitrous_oxide`)

Use a compatible measured or calculated tailpipe N2O mass. Track separately from NOx.

- Selected flow: Nitrous oxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Biogenic carbon dioxide from road tailpipe to air (`van_biogenic_co2`)

Use the documented biogenic carbon content of the actual burned fuel blend, such as bioethanol in gasoline or biodiesel in diesel, or a compatible origin-resolved measurement. Keep the fossil share separate.

- Selected flow: Biogenic carbon dioxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Carbon monoxide from road tailpipe to air (`van_carbon_monoxide`)

Use measured or calculated CO mass matched to the attributable vehicle and operating phases.

- Selected flow: Carbon monoxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Nitrogen oxides from road tailpipe to air (`van_nox`)

Match the supported mass convention, such as mass as NO2, to the actual factor, result and selected flow. Use an aggregate or identified constituents only once for their common coverage.

- Selected flow: Nitrogen oxides from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Primary road tailpipe particulate matter ≤ 2.5 µm to air (`van_exhaust_pm25`)

Use a compatible primary exhaust PM2.5 mass and size cut. Separate brake and tyre wear and resuspended dust. Do not add overlapping particulate size fractions or totals.

- Selected flow: Primary road tailpipe particulate matter ≤ 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-moves6-road`

###### Sulfur dioxide from road tailpipe to air (`van_sulfur_dioxide`)

Use measured SO2 mass or a compatible source-specific estimate. For a fuel sulfur balance verify sulfur content in actual burned fuel, the emitted gaseous share and S-to-SO2 basis. Exclude sulfur counted as particulate sulfate.

- Selected flow: Sulfur dioxide from road tailpipe to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-road-fuel-sulfur`

###### Ozone from the included copier check to air (`test_ozone_air`)

Use this exchange only for separately identified ozone released by the included repair checks, with a corresponding measured mass or valid model- and phase-specific released mass estimate. Verify the actual receiving compartment and link any indoor generation, decay and onward release once. Keep room-level concentrations or unsupported transfer as observations or gaps.

- Selected flow: Ozone from the included copier check to air
- Flow property / unit: Mass / kg
- Amount rule: Supported attributable quantity divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `uba-office-device-chamber-2009`

## 7. Allocation and Co-product Handling

### Allocation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| assign_by_observed_activity | onsite_feed_repair | Assign dedicated parts, power, supplies, work and trip legs directly to the job. Allocate a shared trip leg among its benefited stops using documented trip causality or incremental distance when recoverable. If that evidence cannot distinguish them, use a declared equal-stop proxy for comparable stops and test sensitivity when the share materially affects results. Split a stop shared by several jobs using recorded jobs or time when these represent the shared resource. Reconcile every shared ledger across all beneficiaries, including jobs outside the study. | `technical-office-solutions-ricoh`, `nlcog-ricoh-order-2024` |
| keep_repeat_work_with_cycle | onsite_feed_repair | Join the initial visit, failed checks, repeat visits and reissued work orders for the same unresolved paper-feed fault to the original repair cycle. A duplicate ticket, partial fix or unaccepted result adds no output. After documented acceptance, count a new cycle only when independent records establish a new eligible incident and separate accepted order. Link repairs for a reopened or misclosed original incident back to its original cohort and disclose any correction after the reporting cutoff. | `technical-office-solutions-ricoh`, `ny-courts-copier-service-history` |
| account_removed_item_transfer | onsite_feed_repair | The accepted service is the only reference output. Test sheets and retained machine custody do not earn co-product allocation. Where parts transfer to the supplier as cores, record the actual reusable or waste status, recipient and onward handling. Link measured treatment for confirmed waste once. Disclose the actual recovery allocation or cut-off convention of linked datasets and omit any avoided new-copier, virgin-material or future-use credit from the foreground service. | `nlcog-ricoh-order-2024`, `ricoh-hk-maintenance-terms` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use one closed, representative cohort by service territory, period, paper path and job scope. Include all attributable attempts for the accepted repair cycles in it, including linked records dated outside the acceptance window. Maintain a parallel registry for cancellations, pending work and unsuccessful standalone cycles. Assign documented common dispatch overhead across all benefiting jobs before cohort selection. Preserve the excluded counts and measured or estimated burdens with the treatment and cutoff. If the study assigns unsuccessful standalone cycles to successful service delivery, disclose the separately calculated burden and its allocation as a sensitivity, using a defined eligible population with consistent period and geography. Keep activity ledgers where corresponding platform flow identity needs review.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job_gate | onsite_feed_repair | Repair order, acceptance and cohort denominator | Work-order and handback ledger | Asset pseudonym, model and category evidence, affected path, original incident key, work-order lineage, separate fee evidence, date, wear diagnosis, part number and condition, copy mode, feed result, authorized acceptance and handback | Join order and invoice, supplier job report, parts record and customer sign-off or traceable equivalent by asset and cycle. Retain other outcomes and dated reopens. | Item(s) | Each order, visit, test and outcome | From intake through handback, with linked corrections and closeout | Provider dispatch base and customer service site, identified by stable codes | Count one eligible first accepted handback per unique repair cycle in the cohort. Preserve work-order duplicates and excluded cases for audit. | Redacted asset record, work order, copy check and authorized acceptance |
| cp_transport | onsite_feed_repair | Technician travel and attributable freight | Dispatch, odometer and carrier ledger | Trip leg, stops, benefiting job keys, total distance, vehicle and powertrain, actual fuel or charge where recorded, load, delivery inclusion, dates | Reconcile route or odometer records against dispatch and append traceable freight records and receiving legs. Document the basis of any reconstruction. Reconcile the matched fuel stock opening, deliveries, transfers and closing balance, verifying separately actual burned quantity and attributable documented unburned losses and their fates. Exclude unused returned or carried-forward fuel. Disclose unexplained differences. Match measurements or factors to actual vehicle class and model year, powertrain and fitted controls, fuel grade and blend, activity phase and local conditions. Use time, distance, starts, burned fuel or other units only where required by the applicable factor. Convert a volume or energy basis using verified fuel properties as needed. Verify supplier activity coverage and meter-based charging delivery, stock changes and losses. | km by vehicle type, fuel in original unit, electricity in kWh, freight activity in linked dataset unit | Each leg or delivery | All attributable preparation, repair, repeat work, return and closeout trips for the cohort | Dispatch base, customer locations and carriers serving the cohort | Assign dedicated legs and partition shared legs over all beneficiaries. Keep alternative fuel-based and distance-based models as mutually exclusive representations for any given leg. | Timestamped route log, meter or fuel record, freight ticket, share reconciliation |
| cp_parts | onsite_feed_repair | Material and packing reconciliation | Part issue, return and materials ledger | Work-order key, model and part number, kit contents, compatibility, lot, condition, dispatched and installed counts, net mass and tare, unused return, stock, separate packaging and delivery coverage | Reconcile parts and packaging records with invoices and installation notes. Weigh by item or use a traceable identical-part mass specification. | item count and kg per matched identity | Each issue, installation and return | All attributable visits and closing stock movement | Provider stores, suppliers and customer site | Aggregate net attributable material consumption by matched part identity, condition and packaging material after returns, using one supply representation. | Invoice and stock movements, compatible part record, scale record or mass specification |
| cp_check | onsite_feed_repair | Attributable power, paper and toner | Site measurement and check log | Work-order and test keys, affected path, mode, result, timestamp, electricity readings or measured state power and durations, sheets consumed, dimensions and paper basis weight, toner consumption or supported factor | Record actual attempted checks and site energy, split shared meter activity using time and measured load, and preserve source and conversion inputs. Use generic test media and record counts and results. For direct-release coverage additionally record the actual device model and print technology, compatible toner and paper, warm-up, checking and attributable follow-up periods, actual test sheets or phase duration, measured or model-specific rate basis, any direct capture or ventilation path, destination, detection limit and ambient or indoor background. Keep settings and duty conditions used for any factor. | kWh or MJ, sheet count, m2, g/m2, kg | Each attempt and check | Repair and acceptance-related measurement windows for the cohort | Site equipment or local circuit covering the observed check | Sum all attributable readings and consumed materials for the same cycles, including failed checks, after excluding normal copying and unattended loads outside the repair. | Meter observations, mode timing, paper specification, measured toner basis and signed outcome |
| cp_residual | onsite_feed_repair | Removed items and waste | Parts custody and transfer ledger | Work-order and transfer keys, part or material, net mass, tare, holder, receiving date, receiver, fate or stock status, linked outbound shipment | Reconcile removed assets or parts with actual handoff, custody and waste records. Track interim stock and document unknown fate. | item count and kg by material or removed part | Each removal, transfer and closeout review | From removal to documented first receipt, with later verified clearance joined to original cycle | Customer site, provider stores and receiving facility | Sum the actual quantities by recorded fate. Deduplicate movement and receiving entries for the same transfer. | Part return or stock record, receiving receipt, waste transfer note and incomplete-fate register |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_accepted_cycles | accepted_feed_repair | N = count of distinct eligible asset and repair-cycle keys with passed affected-path copy check and authorized first accepted handback inside the reporting window. A zero N cannot produce a per-service result. | cp_job_gate; scope and date filters | Accepted service count N | `ricoh-hk-maintenance-terms`, `ny-courts-copier-service-history` |
| distribute_travel | technician_van_travel | Assign each trip's attributable measured kilometres or its separately modelled actual fuel or electricity to jobs on a consistent basis. For a shared leg multiply the leg activity by the documented job share, whose sum across beneficiaries equals one. Use the same job's assigned legs in the cohort numerator. | cp_transport; cp_job_gate; leg activity and share | Attributed kilometres, or alternative separately modelled vehicle consumption | `technical-office-solutions-ricoh` |
| van_fuel_and_exhaust | van_diesel, van_petrol, van_charging_electricity, van_fossil_co2, van_methane, van_nitrous_oxide, van_biogenic_co2, van_carbon_monoxide, van_nox, van_exhaust_pm25, van_sulfur_dioxide | For each actual combustion segment, use compatible measured released mass or sum each disjoint supported activity × species-specific factor. Use actual burned fuel alone for fuel-based factors. Separate start, running and applicable idle coverage to avoid overlap. Record each amount by species and receiving compartment. A battery-electric leg has no fuel tailpipe, and mixed powertrains use the actual source mode. Use a complete vehicle operation dataset covering fuel and use once per covered segment, or combine supply-only data with attributed foreground use. Track material quantities and unsupported emissions as gaps. Record zero only with supporting evidence. | cp_transport; cp_job_gate; matched stock, vehicle and trip record; actual measurement or species-specific factor | Attributed fuel L, charged kWh or measured activity and species kg before normalization | `epa-mobile-combustion-2023`, `epa-moves6-road`, `epa-road-fuel-sulfur`, `doe-epa-ev-charging` |
| convert_test_consumption | site_test_electricity, test_copy_paper, test_black_toner | Convert attributable kWh to MJ by multiplying by 3.6. For a model-specific measured state load in kW multiply by the observed state duration in hours to obtain kWh and sum over states. Where paper is counted, multiply sheets by sheet area in m2 and the recorded basis weight in g/m2 and divide by 1000. Use distinct observations or matched factors for toner used. | cp_check; recorded state and duration, measured energy, sheet count, dimensions, basis weight, and toner evidence | Attributable MJ of electricity and kg of paper or toner by exchange | `nlcog-ricoh-order-2024`, `ny-courts-copier-service-history` |
| calculate_test_air | test_ozone_air, other actually identified check releases | For each independently identified species or particulate size fraction, sum the attributable measured released mass over disjoint relevant test intervals. Where a rate is available, multiply a compatible model-, toner-, paper- and phase-specific rate by actual matching activity. Convert to kg and adjust to the actual receiving compartment only with evidenced capture, decay or transfer. A room concentration, chamber concentration, particle count or certification limit alone cannot give released mass. Keep uncharacterized VOC mixtures and particle counts as distinct observations. Omit unsupported numerical estimates and disclose missing data for possible emissions. | cp_check; measurement or matching model-specific rate, phases, units and release boundary | Supported species mass on the documented receiving basis before normalization | `uba-office-device-chamber-2009` |
| reconcile_materials | replacement_feed_roller, discarded_feed_roller, discarded_test_copy_paper, discarded_kit_carton, discarded_polyethylene_bag | Reconcile issues against installations or actual use, documented losses, unused returns and closing stock. Reconcile removal into retained custody, returned cores, interim stock or actual waste by unique transfer and origin. Record outstanding quantities separately from known treatment. Compare linked treatment and supply inventories for embedded transport and packaging. | cp_parts; cp_residual; receipts and linked dataset scopes | Attributable net kg by supplied identity and actual fate | `nlcog-ricoh-order-2024`, `ricoh-hk-maintenance-terms` |
| normalize_to_service | all inventory rows | Sum the attributable amount for each exchange across the same eligible repair cycles, including their associated repeats, then divide by N. Leave each numerator in its declared exchange unit. Reference output equals 1 Item(s). | cp_job_gate; count_accepted_cycles; allocated and converted exchange totals | Exchange amount per reference flow | `ricoh-hk-maintenance-terms`, `technical-office-solutions-ricoh` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_same_asset | accepted_feed_repair | The documented dedicated device class, serial or stable substitute, customer site, fee scope, related work and dated acceptance must support a coherent record for the same machine. | Redacted device and job linkage with fee and handback evidence |
| dq_cohort_reconcile | onsite_feed_repair | Reconcile all accepted and nonaccepted statuses, repeats and corrections with the declared population, geographic and temporal boundaries, and unmatched records. Disclose selection limits and effect of excluded unsuccessful jobs. | Job roll-forward and repeat/cutoff register with share and denominator reconciliations |
| dq_activity_coverage | onsite_feed_repair | Identify measured, allocated, reconstructed, proxy and unknown values by exchange, with uncertainty, observation period and source coverage. Confirm zero only when justified by activity or custody records. | Meter and trip evidence, part specifications, site contents and coverage or omission register |
| dq_downstream_review | onsite_feed_repair | Confirm custody, amount, first receiving route and linked treatment coverage. Retain stock and unknown onward status separately. Assess sensitivity of material proxies and shared travel. | Transfer reconciliation, receiving receipts, dataset scope and sensitivity record |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference_gate | accepted_feed_repair | An eligible service needs independent evidence of asset classification, separate fee, the diagnosed feed failure and compatible physical part replacement, successful standalone copying through the affected path, and same-asset acceptance and handback. Mark the result incomplete if any gate evidence is missing. Reject diagnosis-only, duplicate, device swap and mixed-scope records for this profile. | `unsd-cpc-3-0-notes-2025`, `ricoh-hk-maintenance-terms`, `ny-courts-copier-service-history` |
| validate_count_and_shares | onsite_feed_repair | Verify that N is positive for an inventory, all exchanges use the same accepted cohort and numerator basis, no reopened repair is counted twice, and partitions conserve trip, meter and stock totals. Check that the same journey appears once and that actual repeat service efforts are included. | `technical-office-solutions-ricoh`, `ny-courts-copier-service-history` |
| validate_actual_amounts | onsite_feed_repair | Preserve measured originals, units, conversion inputs and uncertainty. Missing material quantities or handoff data require a declared gap and its significance. Public price, billing increment, power rating and nominal page yield alone cannot establish the attributed inventory. | `technical-office-solutions-ricoh`, `tir-xerox-copier-repair`, `nlcog-ricoh-order-2024` |
| validate_road_and_check_air | Actual road and copier-check releases | Match the covered source and interval to actual route records, applicable class and factor conditions. Verify fuel supply versus burn and documented loss, origin and compatible mass conventions, as well as checked provider overlap. Disclose missing possible emissions. For each reported test release require documented device, media and activity matching and independently supported mass and receiving compartment. Distinguish test activity from normal use. Unknown species, quantities and release path remain explicit gaps. | `epa-mobile-combustion-2023`, `epa-moves6-road`, `epa-road-fuel-sulfur`, `uba-office-device-chamber-2009` |
| validate_disposition | onsite_feed_repair | Verify the as-transferred residual, receiver and fate record, with no duplicate waste transfer or treatment. Reconcile remaining stock and unresolved fate. Review unsupported recovery, substituted device or lifetime claims before this profile is used. | `nlcog-ricoh-order-2024`, `ricoh-hk-maintenance-terms` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | An attributed on-site corrective maintenance input to an office photocopier use-stage model, with applicable service frequency derived separately. |
| allowed_use | Retrospective use for comparable provider geography, job scope, equipment class and paper path, compatible part condition, measured load coverage and same-asset gate. |
| excluded_use | Forecasting service frequency, operational copies per page, broad maintenance contracts, other repair classes, whole-asset replacement or inferred life extension. |
| required_metadata | Reporting territory and acceptance period, job and visit coverage, eligible population, N, affected path, asset and part class, client and provider roles, copy-check criteria, scope and custody. |
| required_quality_disclosure | Show measured and proxy shares, unresolved identities and custody, excluded or pending cycles and their burden treatment, shared trip assumptions, background dataset coverage and uncertainty. The public sources provide no transferable foreground quantity range. |
| update_trigger | A material change in asset or paper-path class, scope or acceptance, route profile, supply condition, equipment energy use, observed repair performance, or residual treatment. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-notes-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, pp. 466–467](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=466) | Distinguishes photocopying machinery repair from computer peripherals and building wiring. |
| technical-office-solutions-ricoh | handbook | [Technical Office Solutions, Ricoh Copier and Printer Repairs, fees and service coverage](https://www.technicalofficesolutions.com/ricoh.html) | Primary provider offering: paid on-site repairs, stocked feed rollers, possible repeat travel and charges after completion. |
| tir-xerox-copier-repair | handbook | [TIR SIA, Xerox printer and copier repair](https://tir.lv/en/xerox-printer-repair/) | Primary provider offering documenting paid feed-roller work and copier service. No inventory quantity factors are derived from fees. |
| ricoh-hk-maintenance-terms | standard | [Ricoh Hong Kong, General Maintenance Service Agreement, SOD-STDMAI-002/20-06, clauses 2 and 8](https://www.ricoh.com.hk/en/support/-/media/rhk/files/warranties/general-maintenance-service-agreement.pdf) | Manufacturer's on-site repair and parts terms and signed acceptance after satisfactory completion. |
| nlcog-ricoh-order-2024 | standard | [Ricoh USA, Northwest Louisiana Council of Governments Order Agreement 33997282, issued 15 February 2024, order pp. 3–4](https://www.nlcog.org/pdfs/meetings/2024.03.15/RICOH_IMC3510.pdf) | Actual order terms distinguish wear repairs and replacement part custody, installation and connectivity; no quantity range for this service. |
| ny-courts-copier-service-history | dataset | [New York State Unified Court System, OCA/CP-249, Exhibit F, Service Call History, September 2016 entries](https://www.nycourts.gov/solicitations/ocacp-249) | Customer-side historical service calls exemplifying paper-feed failure and actual replacement or test work within a copier rental program. |
| epa-mobile-combustion-2023 | method_factor | [US EPA, Direct Emissions from Mobile Combustion Sources, December 2023, §§1–4](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Fuel reconciliation, separate fossil and biogenic CO2 and separate vehicle-matched CH4 and N2O. |
| epa-moves6-road | method_factor | [US EPA, Overview of the Motor Vehicle Emission Simulator (MOVES6), §§1.1 and 3.1–3.4](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | Road emissions matched to vehicle and duty. Distinguishes running, starts, idle, and non-exhaust wear. |
| epa-road-fuel-sulfur | method_factor | [US EPA, Fuel Effects on Exhaust Emissions from Onroad Vehicles in MOVES3, §9, continued in MOVES6](https://www.epa.gov/sites/default/files/2020-11/documents/420r20016.pdf#page=112) | On-road fuel sulfur, sulfur dioxide and particulate sulfate balance for applicable sources. |
| uba-office-device-chamber-2009 | literature | [German Environment Agency, Testing of Emissions from Office Devices, Texte 16/2009, §§2 and 4, ozone calculation and phase-specific results](https://www.umweltbundesamt.de/system/files/medien/publikation/long/3807.pdf#page=25) | Method and data-quality relevance for separate office-device ozone, particle and individual VOC observations. Chamber data are specific to their measured device and test basis. |
| doe-epa-ev-charging | official_guidance | [U.S. DOE and EPA, Where the Energy Goes: Electric Cars, Charging Losses](https://fueleconomy.gov/feg/atv-ev.shtml) | Charging energy at the supply point includes losses that vary with the vehicle, charging equipment and observation conditions. Use actual measurements. |
