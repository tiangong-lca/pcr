---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.macaroni-noodles-couscous-and-similar-farinaceous-products-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll extrusion and drying of bulk durum-semolina pasta

## 1. Scope and Applicability

Apply this PCR to a fee-based service that converts customer-owned food-grade durum wheat semolina and supplied potable water into one declared format of plain, uncooked, unfilled dried pasta. Use one identified fixed line with mixing and kneading, die extrusion and cutting, electrically heated drying, cooling, inspection and first accepted bulk handover. The customer retains legal title to the semolina and conforming pasta through acceptance. The operator records custody and invoices for conversion.

The service starts at accepted semolina intake and ends at the first documented acceptance of conforming bulk pasta at the plant. Exclude upstream wheat production, semolina milling, inbound and onward transport, independently contracted packing and storage, retail packing, own-account pasta manufacture and resale, and preparation of cooked meals. Fresh, filled, egg, laminated and other non-extruded pasta and couscous are outside this route. Include temporary in-line holding, failed passes, rework and routine cleanup attributable to the covered service.

UNSD CPC 3.0 Division 88 defines outsourced manufacturing on other units' physical inputs and output ownership under the service contract. Subclass 88166 is broader than this route. Subclass 88161 covers grain mill product manufacturing services and 88167 covers prepared meals and dishes manufacturing services. De Cecco's product EPD corroborates the physical steps; its integrated milling, packaging, supply, site data and life-cycle results have different boundaries.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.macaroni-noodles-couscous-and-similar-farinaceous-products-manufacturing-services |
| classification_refs | CPC 3.0 88166, narrower subset of macaroni, noodles, couscous and similar farinaceous products manufacturing services |
| covered_products | Completed toll manufacture of one declared plain dried durum-semolina pasta shape, accepted in bulk |
| excluded_products | Other food and pasta routes, mill services, own-account production and resale, separate storage and packing, and downstream cooking |
| representative_product | Processing fee for converting customer semolina into accepted bulk dried pasta |
| production_route | Semolina intake, water dosing and kneading, die extrusion and cutting, electrically heated drying, cooling and bulk acceptance |
| market_state | Completed conversion service supported by a first accepted bulk release by the customer or their authorized representative |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contracted conversion of customer-owned semolina into an accepted bulk lot of plain dried durum-semolina pasta of the declared extruded shape |
| How much | The service corresponding to 1 kg net accepted bulk pasta at the measured release moisture |
| How well | Complies with the contract's recipe, shape, integrity and moisture acceptance criteria, with measurements tied to the released lot |
| How long or cycle | Intake through first accepted bulk handover for a traceable lot or campaign, including attributable start-up, holds, rework and cleanup |
| reference_flow_link | `pasta_conversion_service_out` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll extrusion and drying service for bulk durum-semolina pasta |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | contract and fee; retained customer title; customer lot and site line; semolina grade; declared shape and recipe; drying energy route; release tests and criteria; net accepted bulk mass and actual wet-basis moisture; tare and sample methods; acceptance gate and time; customer or delegated sign-off; reporting cohort and boundary responsibilities |

The amount describes the service. Keep the net bulk pasta transferred to the customer as a separately measured custody quantity. The assessment does not imply a cooking yield or dry-matter functional unit.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_mass_basis` | service and inventory denominator | Mass | kg | Measure gross and matching tare for each accepted bulk release. Use the actual net mass at measured release moisture. Exclude bins, liners and pallets, duplicates, rejects and unreleased stock. Sum eligible releases once and require a positive total. Where partial releases span reporting cuts, include each only when its attributable share and remaining stock burden are separately supported. Otherwise keep the order and its releases together in the completed cohort. |
| `wet_moisture_basis` | semolina, pasta, wet rejects and stocks | Mass | kg and wet-basis mass fraction | Pair representative moisture samples with each mass by stream, lot, state and time. Convert dry-basis moisture d to wet basis w = d / (1 + d) if the assay basis is documented. Dry solids = net mass × (1 − w). Water = net mass × w. Keep dry-solids yield as a balance check. |
| `utility_measurement_basis` | dose water, cleaning water and electrical load | Mass or energy | kg; kWh or MJ | Preserve raw units and meter periods. If water was metered by volume, use measured or documented density at the measurement conditions to obtain mass. Convert electrical readings with 1 kWh = 3.6 MJ when needed. Record access to the dryer meter and the meter hierarchy. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Traceable food-grade durum semolina received and accepted for the customer's paid conversion order before dosing and kneading |
| starting_condition_role | Customer-owned custody input; wheat production, milling and delivery belong to the upstream customer material chain |
| product_classification_scope | Customer-title, fee-based toll conversion to conforming bulk pasta before separate packing or downstream cooking |
| recursive_input_rule | Follow reused material as an internal lot-linked transfer. Trace any rework carried from another covered lot to its stock and burden record. An external dried pasta input to be repacked or traded is outside this route. |
| upstream_dataset_requirement | Link process and cleanup water, electricity and applicable residue treatment once under the parties' recorded responsibilities. Retain semolina production and inbound logistics in the customer material model. |
| disclosure | State intake and acceptance gates, exclusions, title, lot scope, drying configuration, meter coverage, stock at cut-offs, material fates and responsibility for each inventory link. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `eligible_contract_gate` | title and gate | Match customer title, service fee, intake lot and accepted release to the same order. End at first contract acceptance of measured conforming bulk pasta before separate packing, storage or shipping. Attribute related cleanup and waste handling to the campaign even when logged after release. | `unsd-cpc3-2025`; `de-cecco-pasta-epd-2026` |
| `included_line_operations` | fixed line | Include material handling, dosing, kneading, extrusion and cutting, electrically heated drying, ventilation and cooling, compliance checks, in-line holding, release handling and attributable rework and cleanup. Include controls and transfers for waste and material emissions by actual fate. | `de-cecco-pasta-epd-2026`; `jrc-fdm-bref-2019` |
| `custody_and_links` | customer interface | Link the conversion once in the customer goods model. Retain semolina, unchanged semolina returns and accepted pasta in the custody balance. If the chosen model would treat those records as separately supplied goods or create another manufacturing link, retain them as separate physical custody records. Reconcile utilities and waste responsibility across both models. | `unsd-cpc3-2025` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `semolina_intake` | Semolina receipt and holding | required | Each covered lot | Approved custody intake and unchanged returns | Net semolina kg |
| `dough_forming` | Dosing, kneading, extrusion and cutting | required | Each covered lot | Process water addition and dough shaping | Wet formed dough kg |
| `pasta_drying` | Electrical drying and cooling | required | Each covered lot | Measured moisture removal and dry product conditioning | Dry pasta net kg and actual wet-basis moisture |
| `bulk_release` | Inspection and first accepted bulk handover | required | Each covered lot | Quality acceptance and unique service completion | 1 kg reference flow |
| `line_utilities_cleanup` | Electricity and line cleanup | required | Each covered campaign | Stage duty, energy attribution, cleaning and captured residues | Metered energy and segregated residue quantities |

Record weighed or otherwise substantiated stage transfers and stock, including formed dough to dryer, cooled pasta to inspection and permitted rework. Internal transfers cancel for the consolidated service. Use each conditional card only for its evidenced physical stream. Add an individually identified card and supporting evidence for any other material exchange observed. Keep measured or inferred water vapor, captured solids and any actual particulate release distinct.

### Process: Semolina receipt and holding (`semolina_intake`)

#### Inputs

##### Product flows

###### Accepted semolina intake (`accepted_semolina`)

Use the net amount admitted to covered custody and the intake moisture result. Record rejected deliveries separately from admitted stock.

- Selected flow: Food-grade durum wheat semolina
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `de-cecco-pasta-epd-2026`

#### Outputs

##### Product flows

###### Unprocessed semolina returned (`unchanged_semolina_return`)

For an actual return of accepted semolina without processing, use calibrated net mass and return moisture. Match the transfer to the original intake and its documented custody.

- Selected flow: Unprocessed durum wheat semolina
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-2025`

### Process: Dosing, kneading, extrusion and cutting (`dough_forming`)

#### Inputs

##### Product flows

###### Potable water dosed into dough (`kneading_water`)

Use the total measured dosing attributable to the matched lots, including failed mixes assigned to them. Exclude cleanup water and moisture already in semolina.

- Selected flow: Supplied potable water
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `de-cecco-pasta-epd-2026`

#### Outputs

##### Waste flows

###### Wet dough sent to treatment (`discarded_wet_dough`)

Record permanently discarded wet dough by net weight, moisture and actual destination. In-line wet trim reused within the documented production order remains in the rework ledger.

- Selected flow: Durum-semolina dough waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

### Process: Electrical drying and cooling (`pasta_drying`)

#### Outputs

##### Elementary flows

###### Dryer water vapor exhausted to air (`dryer_water_vapor`)

Keep process exhaust water in the balance. Use representative dryer exhaust measurements with inlet air moisture removed, or use a documented dryer-specific product water balance with assessed uncertainty. Record condensate and leakage separately. Create an elementary exchange only with applicable method and compartment support.

- Selected flow: Water vapor to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable calculated amount per 1 kg reference flow.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `de-cecco-pasta-epd-2026`

##### Waste flows

###### Nonconforming dry pasta sent to treatment (`discarded_dry_pasta`)

Weigh discarded dry pasta after drying or inspection and document moisture and destination. Separately reconcile held material, authorized rework and any authorized useful outlet.

- Selected flow: Dried durum-semolina pasta waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

### Process: Inspection and first accepted bulk handover (`bulk_release`)

#### Outputs

##### Product flows

###### Completed pasta conversion service (`pasta_conversion_service_out`)

Record one service output linked to the unique accepted bulk release and the measured net mass and moisture of the accepted pasta.

- Selected flow: Toll extrusion and drying service for bulk durum-semolina pasta
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-2025`

###### Accepted bulk pasta custody transfer (`accepted_bulk_pasta`)

Record the accepted customer's material quantity with tare, lot and actual release moisture. Keep this row as physical custody evidence to avoid counting a second service output or burden.

- Selected flow: Bulk dried durum-semolina pasta
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `de-cecco-pasta-epd-2026`

### Process: Electricity and line cleanup (`line_utilities_cleanup`)

#### Inputs

##### Product flows

###### Grid electricity used by the covered line (`grid_electricity`)

Reconcile the drying heater, fans, cooling and other line loads to site meters for the matching intervals, including attributable startup, idle, rework and cleanup. Use dryer submetering or temporary calibrated meters to measure dryer duty; keep stage readings as supporting records for the consolidated electricity amount.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Potable water used in wet cleanup (`cleanup_water`)

Where applicable, meter or measure supplied cleaning water separately from dough dosing. Allocate shared cleanup by evidenced line duty or measured use and record actual discharge or reuse.

- Selected flow: Supplied potable water
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

#### Outputs

##### Waste flows

###### Captured semolina dust sent to treatment (`discarded_semolina_dust`)

Weigh captured semolina dust sent to waste handling and document moisture as needed, source and receiver. Distinguish this weighed solid from outdoor particulate releases estimated under semolina_air_load.

- Selected flow: Captured durum-semolina dust waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

###### Line washwater transferred to treatment (`cleanup_wastewater`)

Use measured wastewater of attributable wet cleanup with the actual receiving treatment and required composition. Where the receiver meters volume, verify density for mass; account for carrier water and solids as composition of the same transfer. Identify condensate separately if present.

- Selected flow: Pasta-line cleaning wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount per 1 kg reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `jrc-fdm-bref-2019`

##### Elementary flows

###### Filterable particulate from dry semolina handling to outdoor air (`semolina_particulate_to_air`)

Use only for a verified outdoor release from actual dry semolina intake, transfer or dosing. Match the outlet after any control or the evidenced outdoor fugitive source and record the covered particle fraction.

- Selected flow: Filterable particulate matter to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable net outdoor mass by positive first-accepted net bulk pasta mass N of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `site_semolina_air_release`
- Sources: `flts-semolina-dust-collection`; `de-cecco-pasta-epd-2026`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `single_service_burden` | service and goods | Assign all attributable conversion burdens to the service. Maintain a separate physical record of the customer-owned accepted pasta. The service price provides contract evidence and does not allocate burdens between the service and the customer's product. | `unsd-cpc3-2025` |
| `shared_line_utilities` | utilities and common work | Subdivide by dedicated equipment, meter or interval first. Allocate only the unresolved common electrical remainder using logged duty and measured operating load for each beneficiary, with standby assigned to its cause. Assign a documented shared cleanup by measured use or compatible line duty. Reconcile the assigned total to the same meter, interval and other work, with a gap where a material share is unsupported. | `jrc-fdm-bref-2019` |
| `failed_and_rework` | completed orders, holds and failed work | Keep the losses, repeat passes and their energy assigned to the completed order that caused them. A reworked quantity contributes to accepted mass once at the qualifying gate. Carry held work and its accumulated burdens with the lot until acceptance or separate disposition. Segregate canceled work that has no causal link to completed orders, and reconcile it in site totals. | `de-cecco-pasta-epd-2026` |
| `residue_fates` | rejected and recovered material | Identify each stream once by actual fate. Confirm quantity, condition, authorization and receiver with evidence before treating a material as a useful output. Keep useful handover in the customer ledger and apply any separately justified product allocation in the customer goods model. Attach actual treatment once for discarded material and grant no assumed substitution credit in the service. | `unsd-cpc3-2025`; `jrc-fdm-bref-2019` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Maintain the following site evidence with stable work-order, lot, line, time window and disposition identifiers. Record amounts as measured or estimated with their units and bases before calculating the inventory. Refer to these records in the dataset documentation. Attach a formal exchange collection link only after verifying the exchange identity and its native quantity support.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `site_custody_release` | `bulk_release` | Custody and service acceptance | Contract, weigh ticket, signed release | contract and fee; site and line; customer, intake lot and release ids; net kg from gross and tare; product shape and recipe; checks and criteria; acceptance timestamp and signed disposition | Join contracts, weigh tickets and authenticated sign-off. Tare the actual bulk containers, liners and supports used. Keep partial releases traceable to the same lot without repeated release ids. | kg and wet-basis mass fraction | Each intake and acceptance event | Intake through acceptance and documented related cleanup | Intake and bulk acceptance on the covered line | Sum unique eligible releases per 1 kg reference flow | Each intake and first acceptance, matched to calibrated scales and custody handovers. Keep rejected intake and all releases separate. |
| `site_material_moisture` | `pasta_drying` | Semolina, work in progress and pasta state | Calibrated weights, sample and stock records | semolina and dough mass; pre- and post-dryer mass; acceptances and material exits; state and wet-basis moisture; method, sample id, time and location; opening and closing stock; reuse origins and destinations | Sample representative material by lot and stream at intake and relevant stage boundaries. Use measured stage masses or document a verified measurement proxy. Match moisture to the weigh time and state. Preserve net kg and the wet-basis fraction. | kg and wet-basis mass fraction | Each lot, stage transfer and inventory cut-off | Opening stock, all covered lot stages and closing stock | Covered intake, forming, drying and bulk stores | Match and reconcile by lot and stage per 1 kg reference flow | Each lot and every inventory cut-off. Tag open orders, cross-lot rework, calibration and sample representativeness. |
| `site_water_residues` | `line_utilities_cleanup` | Water, residuals and treatment fate | Meter, sampling, receiver and cleanup records | water meters or dose records, known density and meter interval; weighed wet and dry rejects; residual moisture and composition; dryer air-side water or stage balance; condensate; washwater; dust; destination and responsible party | Measure process and cleanup additions separately. Record each measured or estimated outflow by point and fate, with the haul or treatment receipt. If wastewater solids are quantified with chemistry-specific loading, derive solids by compatible measurements and avoid adding the same constituent twice. | kg or m3 with density; wet-basis mass fraction | Each dose, cleanup, disposal and representative exhaust observation | Cohort operations and attributable cleanup, with opening and closing stocks | Covered process, cleaning areas and points of release or transfer | Reconcile attributable transfers by fate per 1 kg reference flow | Each covered lot or cleanup campaign, with meter records, weighing and sampling uncertainty, and source observations. |
| `site_line_energy` | `line_utilities_cleanup` | Drying and other electricity | Meter hierarchy and equipment duty logs | opening and closing readings in kWh; parent and child meter ids; line load and interval; heater, fans and cooling; start-up, standby and failed passes; other users; measured duty and operating power | Measure heater, fan and other dryer energy at compatible intervals by installed or temporary calibrated metering. Sum only non-overlapping stages. Reconcile to the line and site meter hierarchy and allocate shared remainder using actual equipment duty. | kWh or MJ | Each run, assignment interval and applicable load category | Matched cohort meter windows, including attributable idle and failed runs | Dedicated stage, line and relevant site meters | Assign by metered stage and justified site share per 1 kg reference flow | All covered operating modes and linked order windows. Record meter calibration, reading gaps, assignment basis and uncertainty. |
| site_semolina_air_release | line_utilities_cleanup | Outdoor releases from dry semolina handling | Intake and dosing logs, outlet or source monitoring and collector records | stage, run and cohort, release point and compartment, capture and duty, fraction and method, detection limit, measured mass or paired concentration, flow and time, captured mass and fate | Match representative monitoring to the actual outdoor source, activity and compatible volume and fraction. Verify common dust control and captured waste. | kg and recorded concentration, gas flow and runtime | Each representative operation or after control changes | Dry handling periods matched to first acceptance | Actual intake, transfer and dosing points and outdoor source | per 1 kg reference flow | Site source and controls, size basis, measured release, detection and attribution evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `net_accepted_mass` | `pasta_conversion_service_out` | N = sum of gross minus matched tare across unique qualifying releases. Use actual as-released mass and moisture. Include partial releases once each when they qualify. Exclude open and rejected mass and require N greater than zero. | `site_custody_release`; `site_material_moisture` | N in kg accepted net bulk pasta at measured release moisture | `unsd-cpc3-2025` |
| `normalize_cohort` | all inventory rows | Divide each exchange total for the same accepted order cohort by N in kg. Sum attributable numerators before division. Include those orders' failed-stage burdens, traceable carried-in burdens and directly related cleanup, even if recorded after the handover. Keep unaccepted stock and its burden together across reporting cuts. For partially released lots, subdivide measured loads first. Assign any remaining common load with an evidenced physical driver for the actual stage and reconcile released and held shares to the lot total. If the subdivision is unsupported, report the lot together in its completed cohort. | N; physical quantities and documented assignments | quantities per 1 kg reference flow | `unsd-cpc3-2025`; `jrc-fdm-bref-2019` |
| `dry_solids_reconcile` | semolina, dough, pasta, residues and stock | Calculate each stream's dry solids from its own measured mass and moisture. Reconcile incoming solids and opening stock against accepted solids, unchanged returns, held closing stock, dry and wet rejects, captured solids, supported emissions and solids in actual wastewater transfers. Cancel internal rework. For yield, divide accepted dry solids by net accounted semolina solids charged after returns and stock adjustments, with documented transferred rework solids. Report the dry-solids residual separately. | `site_material_moisture`; `site_water_residues` | signed dry-solids difference and dry-solids yield | `de-cecco-pasta-epd-2026`; `jrc-fdm-bref-2019` |
| `water_reconcile` | production and cleanup water | Reconcile incoming material water, water dosed, removal at the dryer and other measured sinks, physical handovers, and opening and closing material water. For a dryer-stage estimate, use formed-dough water and opening dryer stock water less water in cooled pasta, stage rejects, captured condensate, other identified losses and closing stock. Compare with net air-side evidence when available. Explicitly include conditioning water when added. Separately reconcile wet-cleanup supply against treatment transfers, reuse, stock, other measured exits and residual; account for process water carried into cleanup once. Keep the signed residual and uncertainty in each balance. | `site_material_moisture`; `site_water_residues` | vapor estimate if supported, process and cleanup water residuals, evidence of total wet-mass closure | `de-cecco-pasta-epd-2026`; `jrc-fdm-bref-2019` |
| `reconcile_measured_energy` | `grid_electricity` | For the same meter and time basis, verify that measured direct loads, assigned common remainder, other work and documented unallocated energy reconcile to the controlling reading. Record separate dryer kWh and kWh per measured kg water removed for quality review when removal is defensible. Report unexplained loads as gaps. | `site_line_energy`; `site_water_residues` | attributable electricity and documented meter reconciliation | `jrc-fdm-bref-2019` |
| semolina_air_load | semolina_particulate_to_air | For each verified outdoor source and particle fraction use measured net mass or multiply paired concentration, exhaust flow and duration on compatible reference bases and convert to kg. Use a factor only if the evidence matches this line, handling stage, capture and size basis, and establishes actual outdoor discharge. Reconcile shared outlets and nested size fractions, and keep captured material and dryer water vapor separate. Distinguish unmonitored, nondetect and verified absence. Keep dry-solids residuals separate. Normalize by positive N for the same cohort. | site_semolina_air_release; site_custody_release; site_water_residues | Attributable kg by actual outdoor source and fraction | flts-semolina-dust-collection; de-cecco-pasta-epd-2026 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_release_trace` | accepted denominator | Trace each eligible net mass and moisture observation to the same title, work order, site line and accepting party. Document partial, held, open, canceled and rejected quantities and their attributed activity. | released lots register, testing records, calibrated weighing and signed custody acceptance |
| `quality_mass_and_energy` | closure and attribution | Declare measured and estimated coverage. Quantify signed wet mass, dry-solids and water residuals, and energy differences, with site-specific screening tolerances based on calibration, sampling and measurement uncertainty. Investigate discrepancies before use. | source measurements, uncertainty estimates, meter hierarchy and reconciliations |
| `quality_missing_evidence` | quantitative values and identity | Use actual records for all material quantities. The sources establish the process and classification, with no transferable numeric moisture acceptance limit, yield, industrial utility, reject or emissions range on the selected service basis. Document which data and native flow identities remain unresolved and any material consequences. | site record inventory, missing-evidence log and verification of release criteria |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligible_release` | eligibility and product reference | Confirm retained customer title at intake and release, service fee, specified electrical drying and shape, contract conformity, actual release moisture and a positive net accepted mass copied from unique accepted events. Confirm the reference is the service output and check custody transfer separately. | `unsd-cpc3-2025`; `de-cecco-pasta-epd-2026` |
| `validate_cohort_reconciliation` | mass and water closure | Check one cohort for the denominator and every applicable numerator. Validate weigh tare and compatible wet-basis moisture, openings and closings, physical transfers, evaporation and cleaning water separately. Require evidence for all material fates and investigate signed residuals beyond the site's supported tolerance. | `de-cecco-pasta-epd-2026`; `jrc-fdm-bref-2019` |
| `validate_energy_and_rework` | drying, common loads and waste | Require measured drying electricity, a reconciled allocation from non-overlapping meter readings, traceable shared and standby loads, and documented responsibilities for each actual waste route. Check that internal rework generates no second intake or accepted output and no treatment link is repeated. | `jrc-fdm-bref-2019` |
| `validate_native_links` | exchange data and downstream linkage | Check flow identity, unit compatibility, treatment destination or release compartment where relevant, and one downstream allocation of the conversion burden. Missing relevant data require investigation before claiming complete coverage. Record a zero only with evidence of monitored zero or demonstrated absence. | `unsd-cpc3-2025`; `jrc-fdm-bref-2019` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | `secondary_dataset` or `background_dataset` for the matched toll conversion in a customer goods model |
| downstream_use | Link once to the actual net accepted bulk pasta mass at the declared release state, with the customer's semolina supply and transport accounted for separately |
| allowed_use | Same product format, recipe, electrical drying route, bulk gate and custody contract; demonstrate representativeness for the target line and period |
| excluded_use | Own-account product manufacture or trade, semolina milling, fresh or filled pasta, retail packing, cooked dishes, use-phase cooking yield, and routes with different thermal supply |
| required_metadata | declared shape, recipe and semolina grade; plant and line; electricity geography; time and cohort; acceptance criteria and actual moisture; custody and model responsibilities |
| required_quality_disclosure | meters and coverage; material and energy residuals with uncertainty; rejected and open work; allocation shares; measured and estimated quantities; unverified exchanges and coverage gaps |
| update_trigger | A change in the contract or gate, format, material recipe, dryer or electrical supply, cleanup or residue routing, acceptance specification, or the quality of measurement evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473–474](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership and fee criteria, subclass 88166 narrower relation, and distinction from grain mill and prepared meal services |
| flts-semolina-dust-collection | literature | [FLTS, food dust collection selection table, flour and semolina](https://www.filtresistemleri.com/en/applications/food-pharmaceutical-dust-collection/) | Documents potential capture at semolina handling points. Outdoor release, particle fraction and attributed mass require site evidence. |
| de-cecco-pasta-epd-2026 | literature | [De Cecco, Durum wheat semolina pasta, EPD-IES-0000282:003, revision 19 May 2026, pp. 3–7](https://www.environdec.com/library/epd282) | Primary process evidence for kneading, die forming and drying, and the distinction between those operations and integrated milling or the packaged goods life cycle |
| jrc-fdm-bref-2019 | official_guidance | [European Commission JRC, Food, Drink and Milk Industries BREF, JRC118627, 2019, §§2.3.2.1.8, 2.3.3.1.4 and 2.3.3.2.1](https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2020-01/JRC118627_FDM_Bref_2019_published.pdf) | Measurement and record context for energy, dry cleanup before wet washing, water and residue separation, and verification at the particular site |
