---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.veneer-sheet-and-wood-panel-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll rotary peeling of green softwood veneer

## 1. Scope and Applicability

Use this method for fee-based rotary peeling of prepared, already-conditioned softwood blocks owned by the customer. The operator receives debarked blocks cut to peeling length, peels, clips, sorts and stacks the unbonded green sheets, and hands them off at the first documented acceptance before drying. The customer retains title to the supplied wood and accepted sheets. Record the fee agreement and material custody separately. The owner procures the conditioned stock and accounts for upstream wood and conditioning. The operator records its actual grid electricity and attributable materials and releases inside the service gate (`unsd-cpc3-veneer-services-2025`, `corrim-western-plywood-2025`, `usda-fpl-plymap-1990`).

The CPC subclass also includes wood panel manufacturing services. This method takes only the specified green veneer route. ISIC Rev. 4 class 1621 corroborates the veneer-making activity and the Division 88 note establishes the customer-ownership and fee criteria. Merchant production or resale of veneer on own account belongs to goods. Standalone stock planing falls under wood manufacturing services (CPC 3.0 `88311`). Exclude log procurement, debarking, bucking and conditioning, slicing or sawing veneer, hardwood, preservative treatment, adhesives, powered drying or redrying even on the same premises, plywood and other panel fabrication, off-site transport and the customer's downstream uses. Require a documented handoff and isolated in-scope loads on an integrated line (`unsd-cpc3-veneer-services-2025`, `unsd-isic4-veneer-panels`, `corrim-western-plywood-2025`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.veneer-sheet-and-wood-panel-manufacturing-services |
| classification_refs | CPC 3.0 `88312`, narrower subset for the toll route in section 1 (`unsd-cpc3-veneer-services-2025`) |
| covered_products | Fee-based rotary peeling, clipping, sorting and stacking of customer-owned conditioned softwood blocks into accepted green veneer |
| excluded_products | Own-account wood goods, incoming block preparation and conditioning, standalone stock planing, hardwood or non-rotary routes, dried veneer, treated or bonded material, plywood and other panels |
| representative_product | Rotary peeling service yielding accepted unbonded green softwood veneer of a declared species, grade and dimensional specification |
| production_route | Conditioned block receipt, rotary peeling, clipping, contract sorting and stacking, documented first acceptance and handoff |
| market_state | Completed toll service at the first accepted green-veneer handoff before drying |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed toll service producing accepted green rotary-peeled softwood veneer from customer-owned conditioned blocks |
| How much | The service associated with 1 cubic metre of net accepted green sheets measured at the first handoff |
| How well | Meet the order's species, sheet grade, net length, width and thickness tolerances, permitted defects and green moisture acceptance. Retain the actual measurements and acceptance evidence. |
| How long or cycle | One closed order or traceable sublot from accepted conditioned-block intake to documented green sheet handoff, with attributable rework and stocks reconciled |
| reference_flow_link | `completed_green_veneer_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll rotary peeling service for accepted green softwood veneer |
| Reference flow property | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` |
| Reference unit group | Units of volume `93a60a57-a3c8-12da-a746-0800200c9a66` |
| Reference unit | m3 |
| Required qualifiers | fee and input/output title; site and line with handoff point; order and dates with linked block and accepted sheet lots; botanical softwood species or documented species group; received conditioned state; required grade and permissible defects; accepted net dimensions (length × width × thickness) and tolerances; actual green moisture (method and basis with sampling time and acceptance limits); receiving party and documentary release |

Use one comparable species or verified species group, sheet grade, nominal dimensional specification and moisture acceptance band per reported stratum. Keep other accepted grades or specifications separate and reconcile the shared loads. Qualify the product flow as a fee-based service. Maintain the material movement separately even though its net volume measures completed service.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_net_green_volume` | accepted sheet lot and service reference | Volume | m3 | Sum measured net sheet length × width × thickness in metres for uniquely accepted rectangular sheets. For sheets clipped to variable widths, use measured net area × measured thickness. Group repeated sheets only where accepted count and representative actual dimensions are documented with sampling and uncertainty. Exclude pallet space, stack gaps, torn or clipped portions outside the acceptance dimensions, rejects and unreleased stock. Use green measurements at handoff. |
| `measure_green_moisture` | intake, accepted sheets and residual wood | Moisture and mass | kg and dry-basis mass fraction | Describe lot sampling, time, instrument, calibration and moisture basis. Determine representative dry-basis moisture u = (wet mass − oven-dry mass) / oven-dry mass and use dry wood mass = net wet wood mass / (1 + u) for wood reconciliation. Convert a wet-basis fraction w by u = w / (1 − w). Record any meter correlation to an appropriate reference method for the species, temperature and green moisture range. Dry wood mass checks material balance. It supplies no conversion to reference volume (`usda-wood-moisture-2021`). |
| `retain_actual_electricity` | line and attributable support electricity | Energy | kWh, MJ | Preserve net metered kWh for covered intervals and apply 1 kWh = 3.6 MJ when needed for the selected electricity dataset. Reconcile nested meters and shared loads before normalizing. Tie the supply region and voltage to the plant (`corrim-western-plywood-2025`). |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned debarked softwood blocks, cut to peeling length and already conditioned, accepted into custody against the job specification |
| starting_condition_role | Physical customer input available to the toll service after upstream block preparation and conditioning |
| product_classification_scope | Fee-based rotary peeling of the customer's conditioned blocks into accepted clipped, sorted and stacked green sheets |
| recursive_input_rule | Same-order reclipping, regrouping, internal routing and held stacks remain in work in process until first acceptance or disposition. Reconcile returned or reissued material by original lot. |
| upstream_dataset_requirement | Connect applicable operator inputs and waste treatment once. The customer separately links conditioned stock supply and logistics using matching product specification, moisture state and the single toll service result. |
| disclosure | Report ownership and fee, contracted specification, intake and handoff points, isolated line loads, cohort and acceptance, measurement coverage, rework, residual destinations and responsibility, and uncertainty. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_custody_fee` | contract and customer material | Verify that the customer owns the physical blocks and released sheets. Trace fees and title, lot intake and the receiving party's custody signoff. Where stock is bought by the customer or conditioned on the same premises, account for its supply and conditioning outside the peeling gate. | `unsd-cpc3-veneer-services-2025`; `corrim-western-plywood-2025` |
| `boundary_green_end` | green end and integrated sites | Include attributable receiving, staging, on-site electric moves, rotary peeling, clipping, green sorting and stacking, inspection, same-job rework, cleanup and residual segregation through the first accepted green handoff. Segregate conditioning, dryers, bonding and panel manufacturing on integrated sites. | `corrim-western-plywood-2025`; `usda-fpl-plymap-1990` |
| `boundary_source_transfer` | process evidence and quantitative inputs | Use the western plywood survey's operation map and PLYMAP's green-end distinction as process evidence. Obtain electricity, output volume, yield, moisture and residual amounts from the site cohort. Integrated mill totals and simulation assumptions have different boundaries and bases. | `corrim-western-plywood-2025`; `usda-fpl-plymap-1990` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `conditioned_block_receipt` | Conditioned block receipt and custody | required | Every covered order | Intake, lot and stock tracking, unused stock return | 1 m3 reference flow |
| `green_veneer_peeling` | Green veneer peeling, clipping and sorting | required | Every covered order | Rotary line and support electricity, same-order rework | 1 m3 reference flow |
| `green_veneer_release` | First green handoff and residual disposition | required | Every covered order | Accepted service, material custody and residual classification | 1 m3 reference flow |

Use separate atomic exchanges for observed ancillary inputs and releases, for example one actual lubricant or one identified elementary pollutant to its receiving compartment. Include applicable site-generated wastes. Document measured absence and unresolved material gaps separately. A residual appears once under its evidenced gate fate. The physical veneer handoff and service indicator are linked in the site ledger and represent distinct data roles.

### Process: Conditioned block receipt and custody (`conditioned_block_receipt`)

#### Inputs

##### Product flows

###### Customer-owned conditioned softwood peeling block (`conditioned_block_in`)

Record the tared green mass, block lot, received condition and moisture sample of the debarked, bucked blocks accepted under the job. Keep the customer purchase and title in the custody ledger.

- Selected flow: Customer-owned conditioned softwood peeling block
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `corrim-western-plywood-2025`

#### Outputs

##### Product flows

###### Unused conditioned softwood peeling block returned (`unused_block_return`)

Record separately each actual return of unused conforming blocks, linked to the intake lot and the customer's receipt. Carry internal unopened stock at the cutoff.

- Selected flow: Unused conditioned softwood peeling block returned
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-veneer-services-2025`

### Process: Green veneer peeling, clipping and sorting (`green_veneer_peeling`)

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity_in`)

Retain measured electricity attributable to the green end, including receiving and electric handling, setup, runs, attributable idle time, corrections, inspection, stacking and cleanup up to handoff. Assign shared loads using the measured interval evidence in section 7.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `corrim-western-plywood-2025`

###### Hydraulic oil for covered green-end equipment (`green_peeling_hydraulic_oil`)

Record actual newly issued oil for an installed hydraulic circuit serving eligible peeling or clipping. Verify the actual fluid formulation and grade, retained charge and net use. Keep other site equipment, such as conditioning, dryers and panel production, out of this exchange.

- Selected flow: Green-end hydraulic oil
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable net mass by positive first-accepted net green veneer volume of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `record_green_end_maintenance`
- Sources: `raute-r7-hybrid-veneer-machinery`; `corrim-western-plywood-2025`

###### Replacement rotary peeling knife blade (`replacement_rotary_peeling_knife`)

Use for an identified replaceable knife actually issued and used in the eligible rotary lathe. Verify the blade article, grade, part mass and actual service life. Track a resharpened blade as the same part on return.

- Selected flow: Replacement rotary peeling knife blade
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable net mass by positive first-accepted net green veneer volume of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `record_green_end_maintenance`
- Sources: `raute-r7-hybrid-veneer-machinery`

#### Outputs

##### Waste flows

###### Used green-end hydraulic oil sent to treatment (`green_peeling_used_hydraulic_oil`)

Use for drained or demonstrably collected used oil separately dispatched to a documented treatment or recovery receiver. Keep retained and reused charge, unused returns and separately managed mixtures distinct.

- Selected flow: Used green-end hydraulic oil sent for treatment
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable net mass by positive first-accepted net green veneer volume of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `record_green_end_maintenance`
- Sources: `raute-r7-hybrid-veneer-machinery`; `epa-used-industrial-hydraulic-oil`

###### Retired rotary peeling knife sent as waste (`discarded_rotary_peeling_knife`)

Use for actual separate terminal waste or recovery dispatch of decommissioned peeling blades. Verify net part mass and receiving route. A sharpening or reusable return has its own non-terminal record.

- Selected flow: Discarded rotary peeling knife blade
- Flow property / unit: Mass / kg
- Amount rule: Divide the attributable net mass by positive first-accepted net green veneer volume of the matched cohort.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `record_green_end_maintenance`
- Sources: `raute-r7-hybrid-veneer-machinery`

### Process: First green handoff and residual disposition (`green_veneer_release`)

#### Outputs

##### Product flows

###### Toll rotary peeling service for accepted green softwood veneer (`completed_green_veneer_service`)

Use the unique accepted net green sheet volume from the covered order as the service measure. Each cubic metre of accepted net green sheets in the declared stratum provides one reference quantity.

- Selected flow: Toll rotary peeling service for accepted green softwood veneer
- Flow property / unit: Volume / m3
- Amount rule: 1 m3
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-veneer-services-2025`

###### Accepted unbonded green softwood veneer sheet (`accepted_green_veneer_transfer`)

Record the accepted sheet lot and its net green volume at customer custody release. Match the service denominator's cohort. Record measured wet mass and moisture separately for wood reconciliation.

- Selected flow: Accepted unbonded green softwood veneer sheet
- Flow property / unit: Volume / m3
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `corrim-western-plywood-2025`

###### Usable green softwood peeler core (`usable_peeler_core_out`)

Record cores released for a documented productive use, with receiving party, specification, net mass and title. A core held on site pending a decision remains in stock.

- Selected flow: Usable green softwood peeler core
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `corrim-western-plywood-2025`

###### Usable green softwood veneer clippings (`usable_green_clippings_out`)

Record segregated clippings with documented productive use, net mass, receiving party and title. Distinguish an actual qualifying transfer from internal recovery or discarded clippings.

- Selected flow: Usable green softwood veneer clippings
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `corrim-western-plywood-2025`

##### Waste flows

###### Discarded green softwood peeler core (`discarded_peeler_core_out`)

Record cores leaving as waste by tared net mass, documented destination and treatment responsibility. Separate these cores from documented usable transfers.

- Selected flow: Discarded green softwood peeler core
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `corrim-western-plywood-2025`

###### Discarded green softwood veneer clippings (`discarded_green_clippings_out`)

Record waste clippings by actual dispatch and net weight, excluding retained material and any intact rejects recorded separately.

- Selected flow: Discarded green softwood veneer clippings
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-plymap-1990`

###### Discarded nonconforming green softwood veneer sheet (`discarded_green_sheet_out`)

Record an intact nonconforming sheet dispatched as waste once, with net mass and fate. Link re-clipped sheets and their retained sections to the original lot. Record nonconforming sheets returned as customer property separately.

- Selected flow: Discarded nonconforming green softwood veneer sheet
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-plymap-1990`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_measured_line_load` | common line and support electricity | Submeter or subdivide first. Partition the residual metered load using time in measured equipment power states and actual cohort occupancy for every competing load on that interval. Include documented setup, idle and cleanup shares. Reconcile disjoint branch measurements plus all residual shares with the parent meter. An unsupported material share leaves the inventory incomplete. | `corrim-western-plywood-2025`; `usda-fpl-plymap-1990` |
| `allocate_single_service` | fee-based service and accepted veneer custody | Attribute covered work including failed runs and rework to the fulfilled service cohort. Record the returned physical material as customer custody. Attach the service to the matching customer goods model once and include upstream stock supply separately once. | `unsd-cpc3-veneer-services-2025` |
| `classify_green_residuals` | cores, clippings and rejected sheets | Retained stock and recoverable material circulated within the same order stay in the site ledger. Track actual usable transfers and wastes separately with title, specification or status, destination and responsibility. For a genuine additional productive output, first subdivide attributable activities then apply the study's documented allocation method and sensitivity to any shared burden. A sale, storage, possible fuel use or waste transfer alone supplies no avoided-burden credit. Link actual treatment once at the responsibility boundary. | `corrim-western-plywood-2025`; `usda-fpl-plymap-1990` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Retain these records for the same closed order, traceable sublot or consistently reconciled cohort. Before creating formal exchange-level links, verify the native flow identity and property support.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_block_custody` | `conditioned_block_receipt` | Block intake, issue, return and stock | Signed receipt, lot tickets and inventory | Order, lot, owner, species, conditioned state, tared wet mass, moisture specimen, opening and closing stock, transfers | Match receipts and stock by lot. Use a calibrated scale and record gross and tare. Sample constituent lots for moisture by declared method. | kg, dry-basis moisture fraction | Each lot and stock cutoff | Matched cohort intake and stocks | Handoff and in-scope storage | per reference flow | Receipt, scale checks, calibration and moisture record |
| `record_green_end_electricity` | `green_veneer_peeling` | Covered line and support electricity | Interval meters and machine activity | Parent and child IDs, meter multipliers, time and kWh, power state and occupied time by order, supply geography and voltage | Capture synchronized readings and trace the meter tree. Measure equipment power by state to allocate shared load. Record cleaning, standby and rework periods. | kWh, kW, h | Each operating or allocation interval | Same cohort, with cutoffs reconciled to releases | Receiving, line, stacking, handing over and ancillary electric loads | per reference flow | Meter calibration, interval totals, share justification and supplier evidence |
| `record_green_acceptance` | `green_veneer_release` | Accepted volume, grade, moisture and custody | Inspector record and signed handoff | Order and lot, unique sheet or nonoverlapping stack ID, accepted count, individual or sampled net dimensions and area, grade, defects, moisture basis and readings, mass and tare, timestamp and receiver | Measure net dimensions in the green state with calibrated instruments. Use a documented sampling design for grouped sheets and retain variation. Sample actual moisture and match unique acceptance to the material handoff. | m, m2, m3, kg, dry-basis moisture fraction | Each release and associated sample | First handoffs from the covered cohort | Green inspection and transfer point before dryer | per reference flow | Signed inspection and handoff, gauge and moisture checks, traceability to source lot |
| `record_rework_wood_fates` | `green_veneer_release` | Wood reconciliation, rework and residuals | Batch traveller, scale ticket, stock record and receiving evidence | Original lot and stage, rework operations and resulting grade, opening and closing work in process, exit type, tared mass, moisture basis, title, destination and treatment responsibility | Match every rework to the original lot and tally stocks at consistent cutoffs. Weigh and sample separated residuals and record actual fate. Tie material held after the period to stock or later transfer. | kg and dry-basis moisture fraction | Each rework or movement and stock cutoff | Same production and release cohort | Green line, residual storage and transfer points | per reference flow | Rework history, scale and moisture evidence, recipient docket and reconciliation |
| record_green_end_maintenance | green_veneer_peeling | Hydraulic fluid and blade service life and terminal fate | Oil and part specifications, issue and service logs, weighing and receipts | eligible device and circuit, order and service intervals, oil grade and lot, temperature and density, opening and closing stores and charge, additions, drain, reuse, collected loss, blade ID and net mass, installations, sharpening and retirement, documented receiver and fate | Link actual issue, operation, reuse and dispatch to specific equipment and orders. Reconcile oil quantities and blade masses and lifetime. | kg with original fluid volume, temperature and density and blade activity units | Each issue, maintenance, change, transfer and stock cutoff | Matched eligible cohort, tool and oil carryover | Actual green peeling or clipping equipment and waste interface | per reference flow | Oil and equipment data, service-life and charge records, measurements and reception evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_green_release` | Reference denominator and all foreground exchanges | Sum the net green accepted volume V from uniquely accepted handoffs within the declared stratum. Require V greater than zero. Divide the attributable total of each exchange for the matching cohort by V. Include setup, attributable idle, failed work and corrections with cohort stock reconciliation. Keep clipped pieces outside the accepted specification, rejected sheets and pending stacks out of V. | Cohort lot joins, accepted net dimensions or area and thickness, quantity, release, stock, rework and attributed exchange totals | Gate inventory per 1 m3 reference flow | `corrim-western-plywood-2025`; `usda-fpl-plymap-1990` |
| `close_dry_wood_balance` | Wood intake, outputs and stock | Convert representative tared net wet masses to dry wood mass by moisture stratum. Compare opening wood stock and work in process plus receipts with closing stocks plus accepted material, unused returns, usable transfers, rejects and other actual losses and exits. Carry retained material once. Cancel internal transfers and disclose signed differences, tolerances and uncertainty. | Measured wet mass, paired moisture, opening and closing stocks, disposition and release records | Signed dry wood reconciliation by cohort | `corrim-western-plywood-2025`; `usda-wood-moisture-2021` |
| `close_line_electricity` | Direct and shared electricity | Sum disjoint attributable branch kWh and the evidenced shares of each residual parent load for the cohort. Reconcile to parent totals including the excluded operations and other orders, then use the same V for the covered service. | Synchronized meters, operating-state power, occupancy, accepted volume | Cohort electricity and kWh per 1 m3 reference flow | `corrim-western-plywood-2025`; `usda-fpl-plymap-1990` |
| reconcile_green_hydraulic_oil | green_peeling_hydraulic_oil; green_peeling_used_hydraulic_oil | Close fresh stocks and circuit opening and closing charge, actual net additions, drains, reuse, returns and documented loss fates separately. Convert volume using the actual fluid density at the recorded temperature. Use an evidenced physical driver for shared use and carry retained charge and associated burdens across periods. Include used oil as waste only on a separately evidenced actual transfer and track mixed waste on its actual route. Keep unexplained differences distinct from independently verified environmental releases. Normalize through normalize_green_release by positive matched V. | record_green_end_maintenance; record_green_acceptance | Attributable oil supply and verified waste transfer in kg | raute-r7-hybrid-veneer-machinery; epa-used-industrial-hydraulic-oil |
| attribute_rotary_knife_life | replacement_rotary_peeling_knife; discarded_rotary_peeling_knife | Reconcile actual blades by part ID against inventory, installation, sharpening, reuse and final dispatch. Assign measured part mass to jobs using evidenced actual peeling activity over the blade's observed service life, carrying in-service parts and shares across reporting cutoffs. Sharpening return creates neither a new part nor waste. Record only actual net terminal transfers with verified receiver. Avoid overlap with capital equipment or sharpening services. Normalize through normalize_green_release with positive matched V. | record_green_end_maintenance; record_green_acceptance | Attributable blade supply and actual separate retired mass in kg | raute-r7-hybrid-veneer-machinery; corrim-western-plywood-2025 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_compatible_lots` | Cohort and reference output | Require common eligibility, compatible species, grade, specification and moisture band, paired release and measurement records, and consistent cutoffs. Reconcile opening and closing wood and work in process with any release lag. | Lot crosswalk, contract, custody and documented acceptance |
| `quality_measured_amounts` | Volume, moisture, electricity and residues | Document calibration, uncertainty, sampling representativeness and temporal coverage. Report actual data gaps, record any proven absence and mark significant unresolved gaps as incomplete. | Meter reconciliation, representative samples, controls, recipient records and uncertainty assessment |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope_and_cutoffs` | Contract, site and model boundary | Verify the service fee and retained title, conditioning before intake, the accepted green handoff before drying, and isolation from stock planing, dryers and panel operations. Match the order and site meter cutoffs to the modeled cohort. | `unsd-cpc3-veneer-services-2025`; `corrim-western-plywood-2025` |
| `validate_unique_net_volume` | Service denominator and signed release | Recompute positive accepted net green volume in cubic metres from dimensions, count and acceptance. Check specification, grade and actual green moisture and remove duplicates, pending stock and rejects. An accepted sheet after reclipping contributes its final net volume once. Ensure every exchange uses the same denominator. | `usda-fpl-plymap-1990`; `usda-wood-moisture-2021` |
| `validate_wood_reconciliation` | Wood, rework and residuals | Check dry-basis stock closure and dry mass calculation by lot and moisture stratum. Require a documented fate, status and responsibility for each transfer, with separate tracking for cores, clippings and rejected sheets. Require evidence and justified tolerances for any material difference. | `corrim-western-plywood-2025`; `usda-wood-moisture-2021` |
| `validate_measured_electricity` | Site meters and shared load | Check measured interval kWh, meter nesting and state-based shares. Reconcile loads once and confirm the energy conversion where used. Missing material loads, overlapping meters or unsupported shared-load attribution make coverage incomplete. | `corrim-western-plywood-2025`; `usda-fpl-plymap-1990` |
| `validate_identity_and_model_links` | Reference and all used exchanges | Verify the service and each actual exchange's identity, property, unit and provider before linking. Check that wood procurement, service, custody handoff and residual treatment represent distinct roles and are counted once. Report unresolved identities and important evidence gaps in completeness; withhold a qualified downstream dataset where a required check is unresolved. | `unsd-cpc3-veneer-services-2025`; `corrim-western-plywood-2025` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset for a qualified green veneer peeling service |
| downstream_use | Link once to the verified customer material system for the matching net volume of green veneer accepted before drying |
| allowed_use | Attributed toll service at a comparable site, feed state, declared species, grade, green dimensions and moisture basis supported by records |
| excluded_use | Conditioned stock supply, own-account veneer production, dried veneer or panel datasets, default residue credits and unverified proxy quantities |
| required_metadata | Contract and ownership roles, feed and sheet qualifiers, geography and dates, cutoffs and handoff, meter and stock scope, normalization, residual fate and allocation |
| required_quality_disclosure | Traceability and calibration, volume and moisture sampling, material and meter closure, shares, residual responsibility, coverage and uncertainty. Route-specific electricity and yield ranges are unavailable without matching primary data. |
| update_trigger | Changes to feed or conditioning scope, species, grade, dimensions or moisture band, gate, line or utility boundary, acceptance, co-output use or allocation, and improved site or native identity evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-veneer-services-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, PDF pp. 473 and 477](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 customer ownership and fee criteria, veneer service subclass and separation from stock manufacturing |
| unsd-isic4-veneer-panels | official_guidance | [UNSD ISIC Rev. 4, Class 1621](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1621) | Manufacture of veneer sheets as a distinct activity within veneer and panel manufacturing |
| raute-r7-hybrid-veneer-machinery | handbook | [Raute, Veneer Peeling Line R7-Hybrid brochure, p. 2](https://www.raute.com/en/lines-and-machines/lines/veneer-peeling/veneer-peeling-line-r7-hybrid/?pdf=brochure#page=2) | Manufacturer documents hydraulic and electrical design and replaceable knives. Verify actual equipment, materials and disposition. |
| epa-used-industrial-hydraulic-oil | official_guidance | [US EPA, what is used oil, reference table](https://www.epa.gov/hw/reference-table-question-what-used-oil) | Managed used industrial hydraulic fluid example. Actual classification and receiving route require site evidence. |
| corrim-western-plywood-2025 | literature | [Puettmann, CORRIM, Life Cycle Assessment of Softwood Plywood Production – Western Region, 2025, §§5.4.1–5.4.4 and Tables 9–10](https://corrim.org/wp-content/uploads/2025/05/LCA-Report-Western-Plywood-Report-Final.pdf) | Separation of block conditioning, green peeling and clipping, drying and panel operations, and identification of wood and electricity flows |
| usda-fpl-plymap-1990 | literature | [Spelter, USDA Forest Products Laboratory, PLYMAP, FPL-GTR-65, Introduction and pp. 9–12](https://research.fs.usda.gov/download/treesearch/9658.pdf) | Green-end process distinction, clipping and stacking records and separation from drying |
| usda-wood-moisture-2021 | handbook | [Bergman, USDA Forest Products Laboratory, Wood Handbook, FPL-GTR-282, Chapter 13](https://research.fs.usda.gov/treesearch/62261) | Moisture basis, sampling, oven-dry determination and instrument limitations |
