---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.wood-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll planing of dry solid-softwood lumber

## 1. Scope and Applicability

This PCR covers a fee-based service at an identified plant. The plant receives already-dry, customer-owned rough solid-softwood lumber, planes it to specified dimensions, and releases accepted unfinished stock for return to the customer. The customer owns the incoming boards and the processed boards throughout. The fee covers the processing service. Record the finished boards separately as a transfer of customer property. The route includes in-line end trimming when needed to meet the agreed length. [unsd-cpc3-2025; unsd-isic4-wood-planing; corrim-pnw-lumber-2020]

The scope is narrower than the CPC wood manufacturing services subclass. Under the Division 88 ownership and fee criteria, the cited wood planing activity supports the classification of this outsourced route. Drying can be a wood manufacturing activity in its own right and is outside this PCR. Veneer and panel manufacture, carpentry articles and assembled joinery belong to separate service subclasses. Merchant sales of own-account lumber supply a physical good and require a lumber product model. This PCR also excludes primary sawing, other woods or engineered stock, moulding and profiling, preservative treatment, coating, and operations after first acceptance. [unsd-cpc3-2025; unsd-isic4-wood-planing; corrim-pnw-lumber-2020]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.wood-manufacturing-services |
| classification_refs | CPC 3.0 Wood manufacturing services; narrower; see manifest and unsd-cpc3-2025 |
| covered_products | Fee-based planing of already-dry, customer-owned rough solid-softwood lumber into unfinished dimensioned stock. |
| excluded_products | Own-account lumber sales; sawing primary stock; drying; hardwood and engineered wood; veneer and panels; carpentry and joinery; profiling, treatment and finishing; transport packaging and dispatch. |
| representative_product | Contract planing at one declared site, for identified softwood, target dimensions, acceptance criteria and release moisture condition. |
| production_route | Accept dry rough boards; set up and feed planer; plane to specification; trim ends as needed; manage dust and residues; inspect and release. |
| market_state | Completed service at the first positive quality release, with unfinished dimensioned boards available to the customer. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the contracted planing service on customer-owned dry rough solid-softwood boards, evidenced by accepted dimensioned unfinished stock. |
| How much | Service for 1 m3 of net solid-wood volume of conforming boards at first release, using actual finished dimensions at the measured release moisture condition. |
| How well | Meet the declared species or mix, actual finished dimensional tolerances, surfaced faces and surface quality, and agreed acceptance and moisture criteria under identified measurement methods. [corrim-pnw-lumber-2020; usda-fpl-wood-moisture-2021] |
| How long or cycle | Intake of already-dry stock through first positive release, including setup, tests and attributable rework. No service life is assigned. |
| reference_flow_link | planing_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll softwood planing service measured by accepted dimensioned stock |
| Reference flow property | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` |
| Reference unit group | Units of volume `93a60a57-a3c8-12da-a746-0800200c9a66` |
| Reference unit | m3 |
| Required qualifiers | customer ownership of incoming and processed boards; service order and fee basis; site and reporting period; linked lots and first-release identifiers; softwood species or mix and incoming stock condition; planing configuration and surfaced faces; actual finished dimensions with tolerances and volume method; intake and release moisture with measurement basis and method plus agreed limits; quality specification with sampling and release disposition; Q cohort with stock and WIP changes and utility attribution; residue ownership and fate with the linked material boundary |

The volume property measures the amount of stock for which the service has been completed. The service identity is distinct from the solid-softwood goods flow. Invoice units and dispatch records can corroborate the order. Q comes from documented first acceptance.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_volume | planing_service; planed_lumber_return | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | Use the sum of actual length × width × thickness in metres for conforming rectangular boards at first release. For like-size strata, count accepted boards and use representative measured member dimensions or measured individual volumes, with sampling and uncertainty documented. Use actual solid cross-sectional area where minor geometry variation matters and record its measured basis. Exclude air gaps, packaging and all unaccepted stock. Never use nominal dimensions, green-size board feet, gross bundle cube or an assumed density in Q. [corrim-pnw-lumber-2020] |
| wood_moisture | wood receipts, stocks and physical outputs | Mass and moisture fraction | kg; % | Measure net mass at the relevant gate or inventory event. Use representative moisture observations for each stage and residue stream. Record meter, settings and species and temperature correction where applicable or an oven-dry sample method. For dry-basis fraction u, dry mass equals measured mass divided by (1 + u). For wet-basis fraction w, dry mass equals measured mass × (1 − w). Convert percentages to fractions. Use measured release moisture with actual dimensions for Q independently of the dry-mass balance. [usda-fpl-wood-moisture-2021] |
| electrical_units | grid_electricity | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | kWh; MJ | Report integrated electrical energy. If converting, apply 1 kWh = 3.6 MJ once and retain the original meter unit. kW describes power and requires integration over operating time for energy. Before linking a native exchange, verify its property and unit. If the native property differs from Energy, require a documented, verified mapping and retain the native property identity. The shared energy unit group establishes unit conversion only. |
| cohort_basis | all inventory rows | Declared row property | row unit | Divide attributable raw numerator totals A_i once by positive Q for the same site, route, declared specification and accepted release cohort. Keep the physical custody and dry-mass ledgers separately from any allocation of burdens. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned, already-dry rough solid-softwood lumber accepted into plant custody and suitable for the declared planing route. Record lot, moisture, ownership, receipt, and any rejection. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower coverage of CPC 3.0 wood manufacturing services, for fee-based planing of already-dry rough solid-softwood lumber owned by the customer. |
| recursive_input_rule | Begin with dry rough boards. Retain internal passes and reinspection within the same order and carry their burdens into the release cohort once. |
| upstream_dataset_requirement | Link logging, primary sawing, drying of incoming wood and external transport on the owner's side when covered by the product study. Link actual upstream supply for electricity and other operator-purchased inputs to the service. Count each upstream wood and service burden once in a combined lumber model. |
| disclosure | Disclose site, starting and release conditions, custody and residue ownership, physical transfers, scope exclusions, plant and meter boundaries, stock/WIP reconciliation, actual residue treatment and timing. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_intake | planing | Include intake checks, related in-plant handling and staging of conforming dry lots, setup and trials, feeding and planing, any in-line end trimming, dust extraction, inspection and internal rework before accepted release. Record wet or otherwise out-of-scope incoming lots and segregate any drying and other preparation beyond this route. | unsd-cpc3-2025; corrim-pnw-lumber-2020 |
| b_first_release | planing_service; planed_lumber_return | End at documented first positive release ahead of transport packaging, finished stock storage after release, truck loading and dispatch. Follow associated residues to their documented handoff or treatment boundary. Reconcile already released opening stock and later shipments separately from Q. | corrim-pnw-lumber-2020 |
| b_custody | wood transfers | Keep ownership evidence for the intake and accepted and nonconforming boards. Include the physical quantities and attributable wood loss when connecting the service to the owner's goods model. Refer to the linked upstream wood supply without duplicating its burdens in the service. | unsd-cpc3-2025 |
| b_actual_exchanges | planing | Record any additional attributable electricity source, fuel, water, consumable, waste or elementary release individually, supported by actual site use, material or compartment and units. Record co-located drying and primary sawing in separate meter or allocation ledgers. Support absence with route evidence. | corrim-pnw-lumber-2020 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| planing | Toll planing and first quality release | required | Accepted dry rough boards through first conforming release; keep separate receipt, operations, utility, quality and residue ledgers. | foreground | planing_service |

### Process: Toll planing and first quality release (`planing`)

The single foreground process is subdivided in the site records for attribution. Intermediate boards and captured material circulating inside the plant remain internal. Record product transfers, wastes and releases to the environment by actual disposition, with one row per specific exchange. Express wood mass exchanges as net as-weighed mass for the declared condition, and preserve the corresponding dry mass in the reconciliation when supported.

#### Inputs

##### Product flows

###### Accepted rough lumber at intake (`rough_lumber_in`)

Record the net as-weighed intake mass by customer lot with its measured moisture. Keep actual incoming dimensions separately. Exclude pallets, stickers, and packaging tare.

- Selected flow: Already-dry rough solid-softwood lumber
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; corrim-pnw-lumber-2020

###### Electricity at the planing site (`grid_electricity`)

Include line drives, infeed and grading equipment, collector fans and attributable auxiliary loads measured at the supply boundary. Separate other suppliers if present and reconcile to the site supply meter.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: corrim-pnw-lumber-2020

###### Hydraulic oil for stationary equipment (`stationary_hydraulic_oil`)

Where used, use planer_hydraulic_stock_fate to distinguish fresh stores, retained charge, net additions, returns and waste fates. Retain a product-specific measured density and temperature if converting a recorded liquid volume to mass.

- Selected flow: Hydraulic oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: corrim-pnw-lumber-2020

#### Outputs

##### Product flows

###### Completed toll planing service (`planing_service`)

Record the fee-based service completed at first accepted release. Use accepted net geometric volume to measure this service and link its custody evidence to the accepted lumber row.

- Selected flow: Toll softwood planing service measured by accepted dimensioned stock
- Flow property / unit: Volume / m3
- Amount rule: 1 m3
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; corrim-pnw-lumber-2020

###### Accepted dimensioned stock for the owner (`planed_lumber_return`)

Record the owner's accepted boards on the same volume basis as the service. Measure net mass and moisture separately for the balance. Reconcile later dispatch to the positive release without adding a second completed service.

- Selected flow: Dry dimensioned unfinished solid-softwood lumber
- Flow property / unit: Volume / m3
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; corrim-pnw-lumber-2020

###### Unused rough lumber returned to the owner (`unused_rough_return`)

Weigh unused board stock leaving the gate. Distinguish physical returns from rough stock still held at the site.

- Selected flow: Unprocessed dry rough solid-softwood lumber
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025

###### Nonconforming planed boards returned to the owner (`offgrade_planed_return`)

Report identifiable boards the customer takes back outside the original acceptance specification. Keep disposal rows for the material that actually leaves as waste.

- Selected flow: Off-grade dry planed solid-softwood lumber
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; corrim-pnw-lumber-2020

###### Dry planer shavings with a verified outlet (`recovered_shavings`)

Apply to separated clean shavings with a verified material outlet and a documented product or customer material transfer. Weigh this share by disposition.

- Selected flow: Recovered dry softwood planer shavings
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: corrim-pnw-lumber-2020

###### Captured softwood sawdust with a verified outlet (`recovered_sawdust`)

Apply to separately captured sawdust from in-line end trimming when it has a documented material outlet as a product or custody transfer. Keep container and lot records.

- Selected flow: Recovered dry softwood sawdust
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: corrim-pnw-lumber-2020

##### Waste flows

###### Dry planer shavings sent as waste (`waste_shavings`)

Record weighed shavings actually sent for treatment as waste, including waste sent to recovery. Verify the handoff and route.

- Selected flow: Discarded dry softwood planer shavings
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: corrim-pnw-lumber-2020

###### Captured softwood sawdust sent as waste (`waste_sawdust`)

Record separately captured fine sawdust from trimming sent to waste treatment. Treat collector transfers as internal movements until final disposition.

- Selected flow: Captured dry softwood sawdust waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: corrim-pnw-lumber-2020

###### Unfinished softwood end offcuts sent as waste (`waste_offcuts`)

Record weighed test pieces and end offcuts sent to waste treatment by lot and destination if they are in the same waste stream. Record materially distinct rejected boards or separately transferred offcuts in their own ledger rows.

- Selected flow: Discarded dry solid-softwood end offcuts
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: corrim-pnw-lumber-2020

###### Used stationary planer hydraulic oil sent for treatment (`used_stationary_hydraulic_oil`)

Use only for actual used hydraulic oil drained or demonstrably collected from covered stationary circuits and separately dispatched for treatment or recovery. Record in-machine retention, continued reuse, returns and separately managed mixtures by actual fate.

- Selected flow: Used stationary equipment hydraulic oil sent for treatment
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net used fluid dispatched by positive first-accepted net solid-wood volume of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_planer_hydraulic_fate`
- Sources: `corrim-pnw-lumber-2020`; `epa-used-industrial-hydraulic-oil`

##### Elementary flows

###### Wood dust released to outdoor air (`wood_dust_to_air`)

Quantify actual atmospheric discharge from in-bound duct outlets or fugitive paths using a route-specific measurement or a documented source calculation. Record size coverage and compartment, resolving overlapping fractions before aggregation. Collected dust remains a physical residual.

- Selected flow: Softwood dust to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable ledger total A_i / Q for the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m3 reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: corrim-pnw-lumber-2020

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | planing | Subdivide line, extraction and in-plant handling records first by order and equipment. Assign setup, rejects, rework and run-specific idling to the jobs that cause them. Preserve these burdens when an interval has no release. Scope-matched overhead serving multiple jobs is attributable to all the jobs it serves under an evidenced driver. | corrim-pnw-lumber-2020 |
| a_shared | grid_electricity | Prefer dedicated, matched submeter data. Where circuits serve multiple lines, multiply actual equipment service time by measured operating-state power, or use synchronized measured extraction airflow with the corresponding fan load and documented pressure conditions. Include all served lines and idle states. Reconcile shares to supply meters and disclose gaps and sensitivity. Use a justified allocation driver only for the unmetered shared part. | corrim-pnw-lumber-2020 |
| a_material | wood transfers and residuals | Assign planing burdens to the service and retain output boards and unused or off-grade returns as customer custody transfers. Record the quantity, owner, and fate of each separated residual. Where a recovered stream is independently marketed, check separate functions and seek subdivision first. Review any residual allocation using a documented causal relationship or a justified alternative with sensitivity. No automatic displacement credit applies. Preserve the unallocated dry-wood balance. | unsd-cpc3-2025; corrim-pnw-lumber-2020 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

These standalone ledgers support site data collection, physical reconciliation and numerator attribution. An exchange is formally linked to a ledger only after its compatible native identity is verified.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | planing | receipts and wood stock | order and custody ledger | Contract, fee basis, owner of input and processed boards, species or mix, lot and board or bundle IDs, pre-dried condition, net mass and tare, rough dimensions, moisture, receipts and returns, opening and closing rough/WIP stock and burdens | Join signed work orders and custody records to material locations, weigh tickets and run IDs. Inspect incoming moisture and confirm supplied condition. | kg; m; % | Each lot or movement and period close | Same release cohort including traceable carry-in | Intake and staging through release | Record gross-minus-tare amounts and state-specific stock and transfers for each order; isolate unrelated and already released stock | Signed custody records, calibrated scale, moisture and instrument records, stock and WIP reconciliation |
| cp_release | planing | acceptance and volume | finished board inspection and release ledger | Lot, board or homogeneous stratum, actual dimension readings, accepted piece count, faced surfaces, defects and acceptance disposition, first release timestamp, acceptance limits, sampling, moisture, net mass and tare | Measure actual finished dimensions with calibrated instruments; record sampling frame and tests. Link release, reinspection, rejection and dispatch without duplicating the first acceptance. | m; m3; kg; % | Each release and contract sampling event | All positively released stock for the study cohort | Planer line inspection and release gate | Sum measured conforming board volumes for Q; retain finished mass and moisture for reconciliation | Instrument ID and calibration, sizing and moisture method, tolerances, raw dimensions and counts, first-release proof |
| cp_operations | planing | energy and purchased inputs | metering and issue ledger | Equipment, line, run, timestamps, load/idle states, electrical readings, relevant branch airflows and pressure conditions, stock issues and returns, supplier inputs, revenue-grade supply total | Integrate synchronized meter intervals and stocks; record equipment-specific load tests where needed for attribution. Check against supply and purchase records. | kWh; h; m3/h; kg | Each run, metered interval or input issue | Setup, runs, rework and idle intervals associated with matched orders including WIP carry-in | Planer, extraction system and in-bound auxiliaries; shared meters with all users identified | Attribute raw quantities to the matched release cohort; identify dedicated and shared load and reconcile to supply | Meter schematic, coverage, calibration, inventory/audit trail and shared-load residual |
| cp_residues | planing | wood balance, residues and air discharge | residue and emissions ledger | Source, materials, owner, container and lot IDs, net weights, moisture, retained and exiting stocks, date, disposition and recipient; discharge location, particle definition, concentration or estimate basis, air volume and operating time | Weigh at collection and handoff with tare and stock reconciliation. Match direct air measurements or source calculations to operating and extraction states; track captured and released quantities. | kg; %; mg/m3; m3; h | Each movement and period close; representative emissions intervals by operating state | Whole matched cohort including stock changes | Planer and dust system to external air, custody or treatment handoff | Sum attributable net quantities by material and actual fate; match discharge intervals without reusing captured dust | Weigh evidence, custody/treatment receipts, monitored coverage and uncertainty, balance residual |
| cp_planer_hydraulic_fate | planing | Stationary hydraulic circuit charge and fluid fate | Equipment and service records, fluid specification, stores, weighing and receiving receipts | circuit, oil grade and batch, volume temperature and density, opening and closing supply and circuit charge, additions, returns, reuse, drains, collected losses, net mass, receiver and fate, jobs and allocation driver | Reconcile stores and circuit charge on a consistent basis. Verify each fate, conversion, period carryover and any residual. | kg with original volume, temperature and density | Each top-up, service, actual transfer and stock close | Equipment service interval matched to accepted cohort | Fixed hydraulic equipment used in this planing route and actual waste interface | per 1 m3 reference flow | Verified fluid and circuit, measurement basis and receiving evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_release_volume | planing_service; planed_lumber_return | Q equals the sum of actual net lengths × widths × thicknesses for uniquely first-accepted rectangular pieces at the release gate, or accepted count times supported representative measured volumes by stratum. For material departures from a rectangular profile use measured net cross-sectional area times measured length under a documented method or confirm route eligibility. Use positive Q. If an order yields zero Q, retain measurable impacts against the causal order or documented loss cohort for justified reporting; no per-m3 result is available for that order. | cp_custody; cp_release | Q in m3 | corrim-pnw-lumber-2020 |
| dry_wood_balance | physical wood transfers and residues | Reconcile opening stock plus receipts against closing stock plus accepted wood, unused and off-grade returns, recovered outputs, wastes and separately quantified wood loss. Convert each mass to oven-dry equivalent on its own supported moisture basis and maintain raw values. Attribute prepared wood and associated burdens of opening/closing WIP once; exclude any internal recirculation. Treat moisture change separately from missing dry wood. Investigate the dry-wood residual against justified site measurement uncertainty and disclose unresolved differences. | cp_custody; cp_release; cp_residues | Dry-mass balance, accounted yield and residual in kg | usda-fpl-wood-moisture-2021; corrim-pnw-lumber-2020 |
| attribute_utilities | grid_electricity and measured operating inputs | Sum dedicated use and the documented share of unmetered asset totals for matched operating and idle intervals. If allocating a shared meter interval, sum compatible measured demand indicators for all served users and apply the cohort's fraction only to that measured total. Resolve zero-demand intervals by causal tracing or documented common overhead so no energy disappears. Reconcile demand and total consumption. | cp_custody; cp_operations | Attributable original-unit totals and reconciliation | corrim-pnw-lumber-2020 |
| normalize_once | all inventory rows | After stock and meter reconciliation, divide each attributable numerator A_i by Q exactly once. Keep numerator, Q, units, coverage and uncertainty. Accepted board volume transfer is numerically 1 m3 per reference flow at the same gate. The service reference is still one distinct exchange. | cp_custody; cp_release; cp_operations; cp_residues | Inventory amount per 1 m3 reference flow | |
| planer_hydraulic_stock_fate | stationary_hydraulic_oil; used_stationary_hydraulic_oil | Reconcile fresh stocks separately from circuit opening and closing charge, actual net additions, recovery and reuse, returns and drains. Record documented captured leaks or other fates and unresolved residuals. Convert liquid volume using density for the actual product and temperature. Carry retained fluid and assigned burden across periods, and use an evidenced physical driver for shared service. Record verified actual used oil transfer once and keep mixed waste separately. Do not infer environmental releases from additions or a balance residual. Normalize by positive accepted net solid-wood volume for the same cohort. | cp_planer_hydraulic_fate; cp_operations; cp_residues; cp_release | Attributable net fluid supply and waste kg by fate | corrim-pnw-lumber-2020; epa-used-industrial-hydraulic-oil |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_match | all inventory rows | Match inputs, utilities, rejects and residues to the same actual site, owner order or documented compatible pool, specifications, route and release period. Preserve stock and WIP as quantities and carried burdens. | Work orders, lot/board history, inventory register and matched meter data |
| dq_moisture | rough_lumber_in; planed_lumber_return; wood residues | Record measured moisture at intake and release and representative moisture for each mass balance stream; disclose method, species, corrections, timing and variability. Use comparable measurements for the specified condition and grade. | Calibrated device or oven-dry results, method and sampling record |
| dq_defaults | all inventory rows | Collect site-specific electricity, yield, wood moisture, other inputs, residues and emissions. The observed PNW values cover integrated regional mills, with a wider gate, allocation conventions and input volume conversions. They do not establish site ranges, quality limits, yield, or default quantities for this service. | Site records and declared representativeness, uncertainty, gaps and justified non-applicability |
| dq_residues | recovered wood, waste and air | Verify product, waste or emission treatment by evidence of actual fate. Prevent simultaneous transfer, waste and emission claims on the same quantity. For mixed capture, verify composition and record one actual stream until fractions have been physically separated and evidenced. | Container and mass records, treatment tickets and atmospheric measurement or calculation evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | dataset | Verify fee, customer ownership of rough and planed wood, incoming dry softwood state, route, physical outputs and first-release gate. Reject use for merchant lumber, drying, panels, article manufacture or an inseparable integrated mill inventory. | unsd-cpc3-2025; unsd-isic4-wood-planing; corrim-pnw-lumber-2020 |
| v_reference | planing_service | Require one service reference of 1 m3 of accepted actual solid volume, a positive measured Q and all qualifiers. Reject nominal-size, dispatch or gross bundle volume, repeated acceptance, and rejected or rework stock outside first positive release. | corrim-pnw-lumber-2020 |
| v_reconcile | physical wood, energy and residues | Verify site, stock, period, order and release linkage. Reconcile attributable energy to supply, dry wood to recorded fates and residual, and first-release Q to accepted custody transfer. Review residuals exceeding justified site measurement uncertainty or uncovered periods. Enforce evidence-backed absence and consistent attribution with the upstream customer model. | corrim-pnw-lumber-2020; usda-fpl-wood-moisture-2021 |
| v_native | inventory and references | Verify any eventual native service UUID separately from wood goods and confirm reference volume support; verify inventory UUID, unit and flow type per exchange before claiming native linkage. Report unresolved identity, quantity, attribution, and coverage where relevant. A finite structure or unit check alone leaves site evidence and methodology subject to review. | |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use an independently qualified service contribution in a linked customer-owned softwood model accounting separately for incoming dried lumber and later stages. |
| allowed_use | Same ownership model, dry solid-softwood input, route and gate with documented dimensions, moisture, quality, geography and period. |
| excluded_use | Complete merchant lumber production, upstream forestry or drying, other product routes or ownership, or extrapolation of integrated-mill coefficients without support. |
| required_metadata | All reference qualifiers, order and custody evidence, positive release gate and period, utility and physical data linkages, supply and residue handling. |
| required_quality_disclosure | Data coverage, dimensional and moisture uncertainty, changes in stock and WIP, allocations, residual dispositions, native linkage gaps and omitted or unverified checks. |
| update_trigger | Change in input condition or ownership, site or route, dimensions or acceptance specification, supply or extraction, outlet, gate, or representativeness of evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 473 and 477; [wood manufacturing services subclass](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88311) | Division 88 fee and ownership basis, applicable wood service subclass, and separate veneer, panel and carpentry service subclasses. |
| unsd-isic4-wood-planing | official_guidance | [UNSD, ISIC Rev. 4, Sawmilling and planing of wood](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/1610), explanatory note | Planing as a wood manufacturing activity and distinction from panel manufacture. The activity class also includes drying; the applicable service scope follows the CPC and the declared gate. |
| epa-used-industrial-hydraulic-oil | official_guidance | [US EPA, what is used oil, reference table](https://www.epa.gov/hw/reference-table-question-what-used-oil) | Managed used industrial hydraulic fluid example. Verify actual site classification and receiver. |
| corrim-pnw-lumber-2020 | literature | [Milota, revised by Puettmann, CORRIM/AWC, Life cycle assessment for the production of Pacific Northwest softwood lumber, March 2020](https://corrim.org/wp-content/uploads/2020/06/CORRIM-AWC-PNW-Lumber.pdf), § 5.3.7, planing inventory on p. 36 (Table 10 in the list of tables; Table 11 on the page) | Separating the planing stage, first-quality route operations, actual dimensions, wood balance and moisture conventions, extraction and residue categories. The reported integrated mill quantities and wider packaging/dispatch gate are contextual. |
| usda-fpl-wood-moisture-2021 | handbook | [Bergman, USDA Forest Products Laboratory, Wood Handbook, FPL-GTR-282, chapter 13](https://research.fs.usda.gov/treesearch/62261), 2021, Determination of Moisture Content | Interpreting dry and wet moisture bases, oven-dry measurement, and electrical meter species and temperature corrections. |
