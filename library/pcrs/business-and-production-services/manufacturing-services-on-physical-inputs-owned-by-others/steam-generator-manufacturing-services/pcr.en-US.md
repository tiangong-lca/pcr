---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.steam-generator-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract shop manufacture of primary screen boxes for civil steam generators

## 1. Scope and Applicability

Apply this PCR to a separately payable workshop order for the manufacture of a new, complete, non-pressure-retaining primary screen-box assembly for the steam drum of a stationary civil steam generator. The order must identify the assembly as a dedicated internal part of an identified civil steam generator and trace the principal purchaser-issued steel sheet into the work. The purchaser retains title to the principal input, work in progress and finished assembly while the contractor has custody. Use the first documented handback at which the purchaser accepts the complete assembly under the same order. Receipt for inspection, a partial delivery and conditional acceptance remain open.

CPC 3.0 places fee-based outsourced steam-generator manufacture on materials owned by others in subclass 88713. ISIC Rev. 4 class 2513 corroborates the manufacturing activity for steam generators, associated equipment and power-boiler parts. CPC 3.0 subclass 42342 identifies physical parts for steam boilers and auxiliary plant, including the covered dedicated part by inference from its documented parent equipment. A seller-owned supply of that part belongs on the goods side. The narrower service interpretation follows from the dedicated part and continued purchaser ownership together. Keep complete boilers, independent manufacture of generic sheet-metal articles, separately sold machining or surface treatment, standalone inspection, and maintenance or repair of existing equipment outside this PCR. Exclude secondary screen boxes, other drum internals, pressure-retaining assemblies, central-heating boilers and nuclear or military work. [unsd-cpc3-2025; unsd-isic4-2513; unsd-cpc3-parts]

BHEL's 2025 enquiry names primary screen boxes in complete outsourced drum-internals manufacture and requires workshop execution, purchaser-issued principal material, return with evidence and job-work invoicing. Annex II lists complete primary screen-box assemblies for an industrial boiler as counted items. Use the actual signed item count even when the contract prices shop work by mass. A separate 2019 BHEL enquiry documents the same custody and fee arrangement for drum internals, and NIT_45391 identifies heat-recovery steam generators and auxiliary boilers as the receiving equipment in another drum-internals work contract. SEAM reports work for dedicated boiler components, providing context for the distinction between a component and complete boiler. The purchaser documents establish an offered procurement route. Prove actual title, consideration, new dedicated manufacture and first accepted handback from the executed order and site records before applying the method. [bhel-screen-box-2025; bhel-drum-internals-2019; bhel-hrsg-2019; seam-boiler-components]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.steam-generator-manufacturing-services |
| classification_refs | CPC 3.0 Steam generator manufacturing services, narrower. See the manifest and canonical mapping for the acceptance decision. |
| covered_products | Paid shop manufacture of a new complete primary screen-box assembly dedicated to a stationary civil steam generator, from purchaser-owned principal steel sheet through first accepted handback. |
| excluded_products | Seller-owned goods, generic fabrication, secondary screen boxes, other internals, pressure-retaining assemblies, complete boilers, nuclear and military uses, engineering, standalone treatment or inspection, repair, installation, transport and operation. |
| representative_product | Shop manufacture service for one declared primary screen-box assembly of the identified civil steam generator. |
| production_route | Documented purchaser-material intake, attributable workshop conversion and integral acceptance work, first purchaser-accepted handback. |
| market_state | Completed separately payable shop manufacture service with documented same-order handback and retained purchaser title. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the ordered shop manufacture of a new complete primary screen-box assembly through the first purchaser-accepted handback. |
| How much | Service for one complete accepted primary screen-box assembly of the single declared configuration. |
| How well | The purchaser's signed or authenticated acceptance for the complete identified assembly is closed, with any reservation resolved and the same assembly traced to the executed order. |
| How long or cycle | One cycle from documented receipt of principal purchaser material at the workshop through first eligible handback, including attributable earlier attempts and pre-acceptance rework. |
| reference_flow_link | screen_box_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract shop manufacture service for a first-accepted civil steam-generator primary screen-box assembly |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | executed order and identifiable job-work fee; purchaser title and issue-lot trace; declared civil parent equipment and part configuration revision; workshop and reporting period; unique assembly ID or traceable order-line item key; first complete signed acceptance and handback route; intended material basis; cohort closure, residual routes and measurement coverage |

The accepted item counts the completed service. Record net physical mass and purchaser custody on their own measurement basis. Keep native service-flow identity pending until a compatible count-based service flow is verified.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each distinct eligible assembly key once at first complete accepted handback. A lot-level record supports an item count only if it links a complete, non-duplicated item list to that acceptance. Exclude held, rejected or partial items and repeated signatures. |
| net_custody_mass | purchaser sheet, assembly and residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use traceable net weights with actual tare and a consistent recorded material condition. Reconcile purchaser sheet on its own material basis. Record the total net handed-back assembly mass separately from the attributable sheet content. |
| cohort_basis | all normalized foreground exchanges | Declared row property | Declared row unit | Count N for one closed order cohort, configuration and workshop. Match every numerator, including eligible earlier attempts, to that cohort, and divide by positive N once. Tender tonnage, invoice mass and the number of loose pieces cannot substitute for accepted service count. |
| meter_units | purchased electricity | Energy | kWh or MJ | Retain meter units and the measured period. Use 1 kWh = 3.6 MJ when changing the energy representation and preserve the raw readings. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented workshop custody receipt of purchaser-owned principal steel sheet traceable to one new primary screen-box order. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Separately payable shop manufacture of one declared complete non-pressure-retaining primary screen-box assembly for an identified stationary civil steam generator. |
| recursive_input_rule | Carry work in progress, internal material movements and attributable rework inside the service. Treat purchaser steel as a separately traceable upstream input and prevent duplicate linkage of identical work or steel. |
| upstream_dataset_requirement | Link principal material production once in the wider product study, alongside separate logistics. Match supplies and treatment datasets to actual flow, route, geography, technology and period. |
| disclosure | Declare start and first accepted handback, ownership, item and lot keys, fee scope and freight split, exposure of measurement gaps, material closure and verified residual destinations. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_order | commercial and physical applicability | Require executed records for retained purchaser title to principal sheet, work in progress and finished assembly, separately identifiable conversion consideration and dedicated civil steam-generator part. Free issue and a nominal work contract require title and actual fee corroboration. Keep seller-owned goods supply outside this boundary. | unsd-cpc3-2025; unsd-cpc3-parts; bhel-screen-box-2025 |
| b_workshop | shop_manufacture | Include internal handling, attributable conversion, integral shop acceptance activity, ordinary pre-acceptance rework and on-site collection of residues. Keep engineering, independent inspection services, upstream material manufacture, freight, installation, operation and post-acceptance work outside. | bhel-screen-box-2025; bhel-drum-internals-2019; jrc-ilcd-2010 |
| b_handback | screen_box_service | Use the first documented handback where the purchaser accepts the complete identified item under the order. If signed acceptance is at purchaser intake, match the dispatch key and exclude separately evidenced transit and handling outside the workshop. Keep a cohort with inseparable offsite burdens incomplete for this boundary. | bhel-screen-box-2025; bhel-drum-internals-2019; jrc-ilcd-2010 |
| b_fates | custody and environmental outlets | Record principal sheet, matched handback, reusable returns, inventory still held, discarded pieces, captured residues and any evidenced direct release by their actual fate. Keep physical title and waste destination evidence independent of the source of the service fee. | bhel-screen-box-2025; jrc-ilcd-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| shop_manufacture | Workshop manufacture through first accepted handback | required | Executed fee order, retained title, a known dedicated part, and linked complete first accepted handback | Collect the covered workshop activity and connect item and material records to purchaser acceptance | screen_box_service |

### Process: Workshop manufacture through first accepted handback (`shop_manufacture`)

#### Inputs

##### Product flows

###### Purchaser-issued principal sheet (`principal_steel_sheet`)

Trace the purchaser's steel sheet into the covered cohort. Specify the actual sheet commodity and split materially distinct grades into separate exchanges.

- Selected flow: Steel sheet
- Flow property / unit: Mass / kg
- Amount rule: Net principal-sheet intake traceable to the cohort over the entire covered cycle, divided by N. Include traced receipts from an earlier reporting period exactly once. Track opening custody and internal issues for reconciliation without counting them as new receipts.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `bhel-screen-box-2025`

###### Purchased workshop electricity (`shop_electricity`)

Use shop consumption records on the actual supply basis and split identifiable shared and out-of-scope consumption.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Direct and apportioned purchased electricity attributable to the cohort, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Steel welding electrode supplied to the covered work (`steel_welding_electrode`)

Use only where an actual steel electrode is documented. Keep other supplies in separately identified exchanges.

- Selected flow: Steel welding electrode
- Flow property / unit: Mass / kg
- Amount rule: Net traceable consumption after unused returns and stock change, divided by N. Separate input mass from retained metal in the assembly.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `bhel-screen-box-2025`

###### Purchaser-issued rust preventive oil (`purchaser_rust_preventive_oil`)

Include the actual purchaser-issued oil where the covered work order documents workshop application. Reconcile approved attributable consumption and evidenced losses with the opened and unopened stock, receipts and returns.

- Selected flow: Purchaser-issued rust preventive oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable as-supplied net oil mass before normalization, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `bhel-screen-box-2025`

#### Outputs

##### Product flows

###### Completed contract manufacture service (`screen_box_service`)

Count once when the unique complete eligible assembly is accepted at handback. Divide N eligible first acceptances by the same N to obtain the reference amount.

- Selected flow: Contract shop manufacture service for a first-accepted civil steam-generator primary screen-box assembly
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-2025`; `bhel-screen-box-2025`

###### Purchaser's completed assembly at handback (`customer_screen_box`)

Use this transfer to trace the purchaser's material. It does not create a second remunerated output.

- Selected flow: Primary screen-box assembly for a civil steam generator
- Flow property / unit: Mass / kg
- Amount rule: Actual summed net mass handed back for the accepted items in the cohort, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `bhel-screen-box-2025`

###### Reusable purchaser-owned steel sheet returned (`reusable_steel_sheet_return`)

Use for measured, identified usable sheet returned into the purchaser's stock. Keep internal reuse in the custody ledger.

- Selected flow: Reusable steel sheet
- Flow property / unit: Mass / kg
- Amount rule: Net weight of the actual usable sheet return from the cohort, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `bhel-screen-box-2025`

##### Waste flows

###### Discarded steel sheet offcuts (`discarded_sheet_offcuts`)

Track offcuts that leave custody as waste to the evidenced receiver. Record usable returns separately.

- Selected flow: Steel sheet offcut waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable net disposed offcut mass from outgoing transfer records, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `bhel-screen-box-2025`; `jrc-ilcd-2010`

###### Captured steel fabrication dust (`captured_steel_dust`)

Use when the shop documents captured steel dust sent for treatment. Verify composition and destination separately.

- Selected flow: Captured steel fabrication dust waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable net captured steel dust transferred for treatment, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Separated rust preventive oil sent to waste handling (`discarded_rust_preventive_oil`)

Use only for an actual segregated and manifested oil residue, including an evidenced waste return where that is the actual destination. Track usable returns, retained film and spilled or captured oil by their actual distinct fates.

- Selected flow: Separated rust preventive oil sent to waste handling
- Flow property / unit: Mass / kg
- Amount rule: Attributable gross waste less tare on the segregated transfer, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `bhel-screen-box-2025`; `jrc-ilcd-2010`

###### Oil-contaminated wipes sent to waste handling (`rust_preventive_oil_wipes_waste`)

Include only separately transferred oil-contaminated wipes or an evidenced equivalent solid wiping medium. Use the actual waste identity and count the associated oil only as a constituent of the carrier in the oil balance.

- Selected flow: Oil-contaminated wipes sent to waste handling
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured net transferred wipe waste mass, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `bhel-screen-box-2025`; `jrc-ilcd-2010`

##### Elementary flows

###### Measured particulate release to ambient air (`direct_pm10_air`)

Use only for a documented release of the specified particle size to ambient air. A capture record alone cannot establish emitted mass or environmental compartment.

- Selected flow: Particulate matter, PM10
- Flow property / unit: Mass / kg
- Amount rule: Net mass emitted to ambient air as measured or calculated from compatible documented source measurements for the cohort, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Manganese in welding particulate to outdoor air, as Mn (`weld_manganese_air`)

Use only when compatible actual final outlet evidence or a validated species-specific method supports a material release for the identified operation. Report elemental Mn mass; separately verify a named compound if available.

- Selected flow: Manganese in welding particulate to outdoor air, as Mn
- Flow property / unit: Mass / kg
- Amount rule: Attributable Mn mass actually discharged to outdoor air, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-ap42-electric-arc-welding`

Record other evidenced purchases, purchaser-issued fitted parts, discarded builds, waste or emissions in separate actual exchange rows using verified identity, quantity and direction. Reconcile steel from discarded builds in the custody balance. Classify material still held as stock or work in progress until its actual fate is recorded. Apply zero or not applicable only where the actual data support that decision.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | shop_manufacture | Subdivide records by job and activity. Charge directly traced conversion, setup, repeated integral acceptance and rework to their causal cohort. Retain attributable terminal rejection burdens in a closed cohort with positive N. Keep standalone failed orders or open items identifiable until separately resolved. | jrc-ilcd-2010 |
| a_shared | pooled meters and outlet sources | Remove nested or direct readings from the measured source total first. Attribute the residual using a measured physical driver matched to the source and interval, such as observed equipment load and active time for shared electricity. Include all covered and competing users, relevant standby and unassigned quantities. Disclose a material unattributable remainder as a gap. | jrc-ilcd-2010 |
| a_custody | purchaser materials and residuals | Protect against duplicate input and waste linkage in the purchaser's wider study. Ownership movements and residual collections alone establish no co-product or avoided burden. If a distinct beneficial co-output is demonstrated by quality and disposition records, document it and apply the study's attributed allocation method. Do not default to invoice price, mass or scrap proceeds. | unsd-cpc3-2025; jrc-ilcd-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Keep these site evidence ledgers independently of native exchange linkage. Join records by site, order line, lot, uniquely identified assembly and cohort.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_handback | shop_manufacture | title, fee and counted service | executed order, issue, dispatch and acceptance ledger | Shop, order, priced job-work line, owner and material lot, parent steam generator, part and revision, item key, release and receiving events, final state and timestamp | Link executed title and pricing, material issue, shop job record and purchaser acceptance for the same complete item. Record a freight split when applicable | item | Every material intake, item state change and handback | Complete closed cohort and attributable earlier attempts | Shop receipt and purchaser handback checkpoints | Count each first accepted eligible item once and retain the signed disposition of held, reworked and rejected items | Executed agreement and fee record, material issue, item-specific linkage and authenticated acceptance |
| cp_custody | shop_manufacture | principal-sheet and assembly mass | net weighing and material-custody ledger | Lot and item keys, gross and tare weights, scale identity, actual material condition, receipt, carry-in, remaining stocks and unfinished items, net assembly mass and evidenced material composition | Reconcile scale and stock records by actual material basis without substituting full assembly mass for input sheet content. Record the actual recipient and fate of returns | kg | Each transfer and custody close | Same cohort with evidenced carry-in and carry-out | Shop material stores, workshop and handback | Close owner-sheet mass by origin and disposition and report total physical handback mass separately | Scale verification, actual tare, material trace and signed transfer records |
| cp_utilities_supplies | shop_manufacture | electricity and as-used consumables | metering, usage and job issue ledger | Source and period, supply identity, nested readings, equipment duty, all shared users, shop activity, product and lot, issues, returns and stock change | Reconcile source meters and actual job issue records and retain all users of shared consumption. Link to accepted and attributable failed activity | kWh, MJ or kg as recorded | Each metered interval, stock close and issue record | Covered job periods, earlier attempts and shared intervals | Shop work areas and associated source meters | Attribute direct quantities first and reconcile compatible shared remainder, documented drivers, actual consumption and unexplained amounts | Meter map and calibration, issue records, load evidence, source invoices and reconciliation |
| cp_oil_weld | shop_manufacture | Oil use and actual welding release | Purchaser issue and return, job, stock and release records | material and item IDs, oil lot and formulation, original units, opening and closing opened and unopened stock, receipts and issues, reusable returns, actual application, film, spent oil, wipe carrier and destination, base and filler grade and consumed amount, arc method and mode, controls, species fraction and outlet coverage | Reconcile oil to order, issue and actual stock with custody and fate evidence. Verify actual welding by consumable and job records and match measurements or validated calculation to the actual final source and interval. | kg, original supplier units, mg/m3 or m3 | Each issue, return, application, welding and release interval | Closed acceptance cohort and attributable pre-acceptance rework | Shop storage, oiling, welding and control points for the order | Reconciled usage, fate and species mass by lot and process, with unresolved quantities visible | Product specifications, issue/return and receiving proof, stock and scale, control state and actual source evidence |
| cp_outlets | shop_manufacture | discarded, captured and direct outlet quantities | transfer and outlet ledger | Job and source, destination, material state, constituent or particle size, quantity, units, period, route, coverage and detection limits | Match verified waste transfers to their receiving route. Derive environmental releases only from measured released mass or compatible concentration and discharge records | kg, mg/m3 or m3 as recorded | Each transfer and observed outlet interval | Same cohort or a compatible attributable observation window | Shop exits, capture points and ambient releases | Count each transfer or emission by actual fate once and keep resulting stocks and unassigned portions visible | Receiver record, source map, calibration, actual monitoring or calculation records and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_count | screen_box_service | Form N by counting distinct eligible item keys at first complete accepted handback under the same cohort. Retain each key's first accepted date and flag duplicates and open or failed statuses. | cp_order_handback | Positive N and matched accepted item list | bhel-screen-box-2025; bhel-drum-internals-2019 |
| c_sheet | purchaser sheet balance | Opening tracked sheet and its portion in work in progress plus net received sheet equals its portion in accepted assemblies, reusable return, terminal rejects and offcuts, captured or other independently evidenced loss, and closing tracked sheet and work in progress, plus the unresolved difference. Use real trace records to distinguish contributions in mixed material. | cp_custody; cp_order_handback; cp_outlets | Origin-specific net sheet balance, separate net physical assembly mass, unclosed difference and assessment | bhel-screen-box-2025; jrc-ilcd-2010 |
| c_share | shared utilities, supplies and outlet quantities | For each compatible source interval, sum attributable direct quantity and retained shared remainder multiplied by the evidenced cohort share among all relevant users. Retain unmatched or unattributable quantity separately. | cp_order_handback; cp_utilities_supplies; cp_outlets | Matched numerators, share and source reconciliation | jrc-ilcd-2010 |
| c_rust_preventive_fate | Purchaser-issued rust preventive oil actually applied in the shop | Reconcile opening inventory plus attributable receipts less closing inventory, verified reusable returns and retransfers, by lot on an as-supplied basis. Distinguish opened and unopened containers at each stock close. Retain the raw unit and convert volume only with density matched to actual lot and temperature basis. Retain actual application as an activity record. Reconcile net oil to disjoint terminal fates including adherent film, separately transferred spent oil, oil in wipes and actual environmental release. Trace any spill to its final fate. Keep recovered reusable oil in the stock or return ledger, and preserve any unclosed difference. Distinguish waste by actual receiving destination and avoid adding the oil in wipes as a second liquid waste stream. Link attributable net oil supply once upstream across purchaser and processor. Record air species only with actual formulation, use and final discharge evidence for identified chemicals. | cp_oil_weld; cp_custody; cp_outlets; c_share | Attributable oil and disjoint material amounts and fates, with unresolved difference | bhel-screen-box-2025; jrc-ilcd-2010 |
| c_weld_species | Particulate constituents of actual welding | Use representative final outlet species mass or compatible concentration times discharged volume. Apply a verified species factor only on matched base metal, filler, process mode, units and controls and multiply by actual electrode consumed. Exclude unused stock, unconsumed stubs and reusable returns, while deposited electrode remains part of consumption. Deduct actual matched capture only from an uncontrolled estimate for the same species, interval and fraction. Keep actual Mn chemical basis and matched PM10 coverage, without counting constituent mass again as total particulate. | cp_oil_weld; cp_outlets; c_share | Actual released welding species masses and resolved coverage | epa-ap42-electric-arc-welding |
| c_release | direct release | Sum documented emitted mass or calculate it from compatible measured concentration and actual discharged volume using explicit unit conversion, common conditions, substance, particle size and environmental compartment. Report the measurement window and detection limit. | cp_outlets | Attributable direct release mass with coverage and uncertainty | jrc-ilcd-2010 |
| c_normalize | all foreground exchange rows | Divide each same-cohort attributable numerator by positive N once. Report one service item and each physical flow in its own unit, with unscaled source quantities retained. | cp_order_handback; cp_custody; cp_utilities_supplies; cp_outlets; cp_oil_weld; c_rust_preventive_fate; c_weld_species | Per-service-item inventory and auditable source totals | jrc-ilcd-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | order, dedicated part and first accepted count | Require contemporaneous proof of the new assembly's parent equipment, retained title, identifiable conversion fee, order trace and matching unique accepted item. Leave conditional, rejected and untraceable items outside the count. | Executed order, item and title audit, authenticated handback with charge evidence |
| dq_match | measurement and cohort consistency | Reconcile material received, held, returned and discarded on the same actual mass basis. Trace earlier work and any unfinished work across the reporting boundary and disclose uncertainties and material unclosed differences. | Custody, net weighing, work-in-progress and time-coverage records |
| dq_outlets | electricity attribution, treatment and direct release | Demonstrate matching time windows and source boundaries, actual residual destinations and the basis for split quantities. Distinguish measured or supported calculated, below detection, evidenced absent and missing values. | Source-meter map, full shared ledger, waste transfer, receiving route and monitoring evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | executed order | Confirm dedicated stationary civil parent equipment, new complete primary screen box, continuous purchaser ownership and identifiable paid conversion. Set evidence unresolved where commercial documents cannot separate merchant supply or actual offsite activity from the covered service. | unsd-cpc3-2025; unsd-isic4-2513; unsd-cpc3-parts; bhel-screen-box-2025 |
| v_handover | screen_box_service | Verify a single matched first complete accepted handback per unique item key, positive N, one declared configuration and site, and linkage to the released cohort. Track repeat sign-offs, held items, rework and terminal rejects without creating duplicate output. | bhel-screen-box-2025; bhel-drum-internals-2019 |
| v_closure | foreground quantities | Verify finite attributable numerators and one division by N. Match the net material, stock, attributable consumption and residual routes to the same cohort. Report unresolved differences and bound effects before asserting completeness. | jrc-ilcd-2010 |
| v_native | native modeling and comparison | Require confirmed native service and exchange identities and compatible properties before claiming a linked native model. Describe evidence gaps, actual handback date and boundary. Compare datasets only on compatible configuration, production boundary, allocation, units and completeness. | jrc-ilcd-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Link evidenced shop manufacture to the purchaser's wider civil steam-generator study. Link principal material, external freight, installation, operation and downstream stages separately using their own scope. |
| allowed_use | Retrospective site-specific inventories for the same narrowly defined separately paid shop route, with actual purchaser ownership, dedicated configuration, closed cohort and documented handback. |
| excluded_use | Complete steam-generator or standalone part-supply inventory, design, operating or inspection guidance, evidence of regulatory compliance, other part families and other service boundaries. |
| required_metadata | Purchaser title, fee and custody trail, parent equipment, part and revision, shop and cohort, accepted item identities, net weights, raw evidence and coverage, source allocation and residual destinations. |
| required_quality_disclosure | Public documents establish classification and procurement context. They supply no transferable site consumption, mass loss, waste or emissions range and no execution proof for a modeled order. Disclose uncertainties, unevidenced or excluded activities, balance differences and unresolved native identities. |
| update_trigger | Change to part definition, ownership, fee scope, site, attributable process, gate, measurement method, allocation, source coverage or residual destination. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 466, 473 and 480](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 title and fee conditions, steam-generator manufacturing services and distinct equipment maintenance or repair. |
| unsd-isic4-2513 | official_guidance | [UNSD, ISIC Rev. 4, class 2513](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2513) | Independent activity classification for steam generating boilers and associated auxiliary plant. |
| unsd-cpc3-parts | official_guidance | [UNSD, CPC 3.0, subclass 42342](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/42342) | Physical-parts category for steam-generating boilers and auxiliary plant, distinct from the shop service. |
| bhel-screen-box-2025 | official_guidance | [BHEL, drum internals enquiry 002, 2 May 2025, §§3.8 and 4.2, Annex I material returns and Annex II](https://tenders.bhel.com/sites/default/files/NIT002-2025-05-02-03%3A57%3A08.pdf) | Named primary screen boxes and the Annex II item-count basis, complete new manufacture at vendor shop, purchaser-issued oil, vendor application, stock and returns reconciliation, documented return and job-work fees. A tender records offered terms. |
| bhel-drum-internals-2019 | official_guidance | [BHEL, drum internals enquiry 064, 5 October 2019, §§1–7 and GST annex](https://www.bhel.com/sites/default/files/tender-enquiry-64_-drum-internals-1570278437.pdf) | Separate boiler-project procurement with free-issue principal sheet, shop manufacture, accepted return and job-work invoices. A tender records offered terms. |
| bhel-hrsg-2019 | official_guidance | [BHEL, NIT_45391, 4 April 2019](https://www.bhel.com/fabrication-hp-drum-internals-hrsg-and-auxiliary-boiler-projects-against-so-7843-7845-7846-and-7790) | Purchaser identifies dedicated drum internals for heat-recovery steam generators and auxiliary boilers under a work contract. |
| seam-boiler-components | literature | [SEAM, projects, boiler parts and services](https://seamlimited.co.in/projects.php) | Supplier reports other dedicated boiler component work. Evidence is for related parts, with title conditions and any particular screen-box completion to be proven separately. |
| epa-ap42-electric-arc-welding | official_guidance | [US EPA AP-42 §12.19 Electric Arc Welding](https://www.epa.gov/sites/default/files/2020-11/documents/c12s19.pdf), §12.19.2 and Tables 12.19-1 and 12.19-2 | Conditional process and consumed-electrode basis for measured or demonstrably compatible particulate and chemical species evidence. |
| jrc-ilcd-2010 | official_guidance | [European Commission JRC, ILCD Handbook, Detailed Guidance, 2010, §§7.4 and 7.9](https://publications.jrc.ec.europa.eu/repository/bitstream/JRC48157/ilcd_handbook-general_guide_for_lca-detailed_guidance_12march2010_isbn_fin.pdf) | Foreground inventory, subdivision, physical allocation, completeness and evidence quality. |
