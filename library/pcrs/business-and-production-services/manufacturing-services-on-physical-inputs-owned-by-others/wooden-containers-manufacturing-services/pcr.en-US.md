---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.wooden-containers-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll assembly of new uncoated softwood stringer pallets

## 1. Scope and Applicability

Use this PCR for fee-based assembly of new, uncoated and untreated stringer pallets from prepared solid-softwood deck boards and stringers owned by the customer. The assembler supplies steel pallet nails and uses grid-powered assembly and on-site handling equipment, with plant-compressed air where pneumatic tools are used. The customer retains title to the timber and finished pallets. Verify the heat, preservative and other treatment status from receipt and release records. The site receives ready-to-assemble parts and ends the service at documented acceptance and custody handoff at the plant. The fee and title terms establish the service transaction. The accepted count measures completed assembly. The physical pallet belongs in the customer's material ledger (`unsd-cpc3-wooden-container-services-2025`).

This route covers a subset of wooden container manufacturing services. Unsourced product ratings or service-life assumptions do not establish applicability. Supplier-owned pallet sales belong on the goods side (CPC 3.0 `31702`). ISIC Rev. 4 class `1623` independently corroborates pallet manufacturing activity. The CPC Division 88 ownership and fee test determines the service scope. Exclude sawmilling, cutting, notching, standalone toll planing of lumber (CPC 3.0 `88311`), drying, phytosanitary heat treatment, coating, crates and block pallets, refurbishment, repair or remanufacture of used pallets, on-site fuel combustion, off-site customer logistics, pallet use and pallet end of life (`unsd-cpc3-wooden-container-services-2025`, `unsd-cpc3-wooden-pallet-goods`, `unsd-isic4-wooden-containers`, `usda-fpl-pallet-lci-2020`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.wooden-containers-manufacturing-services |
| classification_refs | CPC 3.0 `88314`, narrower scope limited to the customer-owned toll assembly route in section 1 (`unsd-cpc3-wooden-container-services-2025`) |
| covered_products | Toll nailing and assembly of new untreated, uncoated stringer pallets from prepared customer-owned solid-softwood components |
| excluded_products | Supplier-owned pallet production, other wooden containers and pallet designs, timber preparation and treatments, on-site fuel combustion, used-pallet refurbishment, repair or remanufacture, and downstream logistics, use and disposal |
| representative_product | One new uncoated stringer pallet, assembled from prepared solid-softwood deck boards and stringers with operator-supplied steel pallet nails |
| production_route | Component receipt and issue, fixture and nailing, same-order rework as needed, inspection and documented release |
| market_state | Completed assembly service at the accepted factory handoff of the customer-owned pallet |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed toll assembly of one new uncoated, untreated softwood stringer pallet |
| How much | 1 accepted pallet at the defined factory handoff |
| How well | Meet the identified drawing and revision, pallet dimensions and tolerances, component and nailing schedule, and documented inspection criteria for fit, fastener seating and damage. Declare a performance class or load requirement only when supported by the contract and applicable test or qualification evidence. |
| How long or cycle | One completed service cycle within a closed order or traceable sublot from input acceptance to pallet handoff, including attributable rework before release |
| reference_flow_link | `completed_pallet_assembly_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll assembly service for a new uncoated softwood stringer pallet |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | fee agreement and title to inputs and pallets; site and line; order and lot identifiers with observation dates; drawing revision and accepted dimensions; actual wood species or species group with grade and receipt moisture condition; deck-board and stringer configuration; steel nail specification and schedule; treatment and coating status; acceptance criteria and evidence; handoff location and disposition responsibility |

Each unique accepted pallet released under the order provides one service item. Document the physical count and custody transfer separately. Use the actual contract specification and evidence for the completed unit and any performance claim. Pallet mass, load and lifetime supply no conversion or multiplier for the service reference.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_unique_release` | completed service and pallet transfer | Number of items | Item(s) | Count unique pallets with documented final acceptance and custody handoff. Match serial IDs or nonoverlapping signed sublot counts to one drawing revision. Exclude rejected, held and unfinished pallets from the accepted count. A corrected pallet accepted after rework counts once. |
| `reconcile_components` | deck boards and stringers | Number of items and mass | Item(s), kg | Reconcile piece counts by component type and specification. Retain measured net mass and moisture evidence where amounts are reported by mass or assessed on a dry basis. Use calibrated, tared weighing and matched lot samples. For dry reconciliation use dry mass = net wet mass times one minus measured wet-basis water fraction, with the applicable sampling method recorded. Document the basis and any moisture or sampling uncertainty. Preserve dry-basis results and convert them to the equivalent wet-basis water fraction when needed. If inferring the wood mass of a complete pallet from its net mass, first subtract the measured installed steel (`usda-wood-handbook-2021`). |
| `meter_electricity` | grid electricity, assembly and compressors | Energy | kWh, MJ | Retain interval kWh and use 1 kWh = 3.6 MJ where the selected dataset uses MJ. Identify whether air is generated on site and whether its compressor is already included in the parent meter. If air metering is used to partition compressor electricity, use the same reference conditions and measurement interval for all branches. Count the purchased electricity once (`usda-fpl-pallet-lci-2020`). |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Prepared customer-owned solid-softwood deck boards and stringers accepted at the assembly site against a drawing, counted by specification and tagged by lot |
| starting_condition_role | Customer custody input to the toll assembly foreground after component production |
| product_classification_scope | Fee-based nailing and assembly of new untreated, uncoated stringer pallets up to documented factory acceptance and custody handoff |
| recursive_input_rule | Recovered pieces, staged units and in-line corrections stay internal to the same order. Cancel duplicate internal movements when consolidating. Track unused conforming inputs returned across the gate as customer property. |
| upstream_dataset_requirement | Link operator-supplied nails, site electricity and attributable auxiliary materials and treatment once as applicable. The customer goods model links upstream component production and off-site logistics independently, together with this service on the matching specification. |
| disclosure | Declare contract title, plant and meter boundaries, scope and dates of the matched cohort, stock cut, specification, added materials, rework, release and residual responsibilities and material gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_custody_and_fee` | contract, receipt and release | Verify the fee agreement, retained customer title to the prepared timber and finished units, receipt acceptance, and matching final acceptance and custody handoff. Cover the assembly service at the defined site gate. Keep own-account sales, preparation of incoming components and off-site movements outside that gate. | `unsd-cpc3-wooden-container-services-2025`; `unsd-cpc3-wooden-pallet-goods`; `unsd-isic4-wooden-containers` |
| `boundary_assembly_operations` | assembly line and support | Include attributable receiving, staging, on-site moves, fixture setup, nailing, inspections, same-order rework, cleanup and residual segregation up to documented handoff. Include direct and shared electricity for in-scope equipment and on-site compressed-air supply. At an integrated site isolate the assembly line from wood preparation, drying and supplementary treatment. | `usda-fpl-pallet-lci-2020`; `eu-pef-method-2021` |
| `boundary_evidence_transfer` | external evidence, logistics and end of life | Use the FPL study to identify operations and material and utility records. Its product-system quantities per load delivered, design load and life values, transport, use, repair and landfill scenarios are outside the declared assembly basis. Even the study's appendix values per pallet represent a different observed mix of sites and designs. Use order-matched site records for amounts and variability. | `usda-fpl-pallet-lci-2020` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `component_intake` | Prepared component receipt and custody | required | Every covered order | Accepted receipt, issue, stock and unused customer returns | 1 Item(s) reference flow |
| `pallet_assembly` | Nailing and same-order correction | required | Every covered order | Fixture, fastener issue, electricity and attributable rework | 1 Item(s) reference flow |
| `pallet_release` | Inspection, handoff and residual disposition | required | Every covered order | Accepted service count, physical custody and actual transfers of rejects and residues | 1 Item(s) reference flow |

The cards list gate exchanges for this route. Keep observed attributable support inputs and releases, such as tool lubricant, discarded nail packaging and wood particulate, on separate atomic rows if evidenced. Identify the actual substance and receiving compartment for elementary flows. Show absence from site evidence and disclose gaps where material exchanges are unmeasured. The internal transfer of compressed air from a plant compressor to a tool creates no purchased-air exchange.

### Process: Prepared component receipt and custody (`component_intake`)

#### Inputs

##### Product flows

###### Prepared solid-softwood pallet deck board (`deck_board_intake`)

Record accepted customer-owned deck boards against the lot, role and drawing specification as they enter site custody. Retain separate counts at each specification.

- Selected flow: Prepared solid-softwood pallet deck board
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-pallet-lci-2020`

###### Prepared solid-softwood pallet stringer (`stringer_intake`)

Record accepted customer-owned stringers by design and lot. Document any notching completed upstream.

- Selected flow: Prepared solid-softwood pallet stringer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-pallet-lci-2020`

#### Outputs

##### Product flows

###### Unused solid-softwood pallet deck board (`unused_deck_board_return`)

Count separately any conforming unused deck board returned to the customer by specification. Match the actual custody transfer and exclude pieces held in stock.

- Selected flow: Unused solid-softwood pallet deck board
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-pallet-lci-2020`

###### Unused solid-softwood pallet stringer (`unused_stringer_return`)

Count separately any conforming unused stringer returned to the customer by specification and match it to the custody receipt.

- Selected flow: Unused solid-softwood pallet stringer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-pallet-lci-2020`

### Process: Nailing and same-order correction (`pallet_assembly`)

#### Inputs

##### Product flows

###### Operator-supplied steel pallet nail (`steel_pallet_nail_in`)

Use the native physical fastener identity for one steel pallet nail specification per exchange. Record shank type, dimensions, grade and coating, purchased and returned mass, stock change and extra rework issue. Verify the particular supplier link before use.

- Selected flow: Steel fasteners `ebfe08f5-42c8-484e-b39a-684a35981c24`
- Flow property / unit: Mass / kg
- Amount rule: Net consumed steel nail mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_steel_pallet_nail_issue`
- Sources: `usda-fpl-pallet-lci-2020`

###### BOSTITCH Air Tool Lubricant for pneumatic pallet nailing (`bostitch_air_tool_lubricant`)

Use only for the verified actual product separately issued to a compatible oil-lubricated tool used in the declared assembly. Confirm product grade and measured supply. Document other actually used grades separately. A pneumatic tool's presence does not establish oil use.

- Selected flow: BOSTITCH Air Tool Lubricant for pneumatic pallet nailing
- Flow property / unit: Mass / kg
- Amount rule: Attributable evidenced net kg divided by the matched positive first accepted pallet count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: bostitch-n80cb-manual

###### Grid electricity (`grid_electricity_in`)

Retain attributable demand for the line, on-site electric handling, inspections and any site compressor used for this order. Record supplier, voltage and geography. Separate parent and child readings before aggregation.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-pallet-lci-2020`

### Process: Inspection, handoff and residual disposition (`pallet_release`)

#### Outputs

##### Product flows

###### Toll assembly service for a new uncoated softwood stringer pallet (`completed_pallet_assembly_service`)

Record one service item for each unique finally accepted pallet with a matching factory handoff under the fee agreement.

- Selected flow: Toll assembly service for a new uncoated softwood stringer pallet
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-wooden-container-services-2025`

###### Accepted customer-owned stringer pallet (`accepted_pallet_custody_transfer`)

Qualify the native physical product as the exact untreated, uncoated stringer pallet on the order. Retain the signed count and weigh the released net wood plus installed steel in kg, excluding any shipment accessories. Use the same accepted lots for mass and count. Custody measurement carries no separate allocation of assembly burden.

- Selected flow: Pallets, box pallets and other load boards, of wood, pallet collars of wood `4b49871e-95be-4e0c-9223-9902f9eaa763`
- Flow property / unit: Mass / kg
- Amount rule: Measured net handoff mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_accepted_pallet_transfer`
- Sources: `unsd-cpc3-wooden-pallet-goods`

##### Waste flows

###### Discarded untreated softwood pallet component (`discarded_softwood_component`)

Record segregated wood discarded from failed new assembly or damaged intake parts under the service contract. Exclude recovered pieces reissued internally and wood dispatched in intact rejected pallets.

- Selected flow: Discarded untreated softwood pallet component
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-pallet-lci-2020`

###### Discarded steel pallet nail (`discarded_steel_pallet_nail`)

Record discarded nails and nails salvaged from failed assemblies only when dispatched as a separate steel waste stream. Keep internal reuse and steel remaining in intact rejects out of this row.

- Selected flow: Discarded steel pallet nail
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-pallet-lci-2020`

###### Separately collected spent pneumatic pallet nailer oil (`separately_collected_pallet_nailer_oil`)

Use only for separately collected used oil from the matched tool or its circuit when actual waste quantity and receipt are verified. Keep co-collected condensate, filter media or mixed residues in their single characterized stream.

- Selected flow: Separately collected spent pneumatic pallet nailer oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable evidenced net kg divided by the matched positive first accepted pallet count N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: bostitch-n80cb-manual

###### Discarded intact nailed softwood stringer pallet (`discarded_intact_pallet`)

Record a nonconforming new pallet removed as an intact wood-and-steel waste article only when its waste status and destination are recorded. Keep a pallet returned as customer property on a separate custody record and avoid counting disassembled wood and nails again.

- Selected flow: Discarded intact nailed softwood stringer pallet
- Flow property / unit: Mass / kg
- Amount rule: Attributable recorded amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `usda-fpl-pallet-lci-2020`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_matched_shared_energy` | line electricity and compressor loads shared between orders | Directly meter or subdivide by order first. Attribute remaining shared line electricity using measured equipment power and occupied time by operating state. For a shared compressor use attributable air demand at comparable pressure and meter reference conditions to partition the measured electricity for the same interval, with an evidenced driver for standby and leakage. Reconcile shares to the parent reading and disclose uncertainty and gaps. | `usda-fpl-pallet-lci-2020`; `eu-pef-method-2021` |
| `retain_single_service_burden` | service and customer-owned material transfers | Retain assembly and attributable rework and residual handling burdens on the single service result. Record prepared components and the finished pallet as customer property movements, without a second share of assembly burden. In customer goods calculations link the compatible service once and each upstream component once. | `unsd-cpc3-wooden-container-services-2025`; `eu-pef-method-2021` |
| `classify_reject_disposition` | unused components, recovered pieces and waste | Return conforming unused components as customer property. Keep recovered parts reissued within the order in its stock ledger. Classify rejects using actual destination, custody and function. Keep wood, steel and intact composite rejects distinct. Apply the applicable wider study method before assigning any burden to a genuinely marketed residual or recovery route. Document which party links treatment so it is counted once. | `usda-fpl-pallet-lci-2020`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Site Evidence Ledger

Retain the records below for the same closed order or matched lot cohort. Verified flow identities are required before formal exchange-level associations are made.

| Record ID | Process ID | Measurement scope | Record type | Raw fields | Collection method | Unit | Frequency | Observation period | Site scope | Aggregation basis | Quality evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_component_custody` | `component_intake` | Wood receipt, stock, issue and returns | Receipts, traveler and stock ledger | Order, component lot and role, timber species group and grade, dimensions, counts, measured net mass and moisture if used, opening and closing quantities, return reason and recipient | Count by component and lot, weigh on a calibrated scale when using mass, sample representative moisture where needed and match receipt, issue and return | Item(s), kg, wet-basis fraction | Each transaction and stock cut | Cohort boundaries | Defined receiving and work stores | Per reference flow | Contract, count reconciliation, tare, scale and sample records |
| `record_nail_issue` | `pallet_assembly` | Steel nail issue, stock and losses | Purchase lot, issue and recovery records | Nail type, drawing schedule, issue and returns, recovered and discarded nails, stock, counted pieces and net mass | Weigh net issue and returns or convert counted nails with weighed samples of the same nail lot and specification. Reconcile recoveries and scrap to stock and installed nail positions. | kg, Item(s) | Each issue or return transaction and stock cut | Same closed orders and rework | Assembly-line stores and workstations | Per reference flow | Specification, scale, sample size, issue and scrap reconciliation |
| `record_electricity_air` | `pallet_assembly` | Grid electricity, lines, electric handling and compressed air | Parent and submeter logs, line traveler and air records | Meter IDs and hierarchy, interval kWh, timestamps, operating mode and duration, power, air volume with reference pressure and temperature, compressor idle and leak indicators | Use synchronized intervals or targeted tests, reconcile attributable uses to parent electricity and retain evidence for the selected shared-load driver | kWh, kW, h, m3 at declared conditions | Each meter interval and allocation period | Production, setup, attributable idle, rework and cleanup of the same cohort | Covered workstations, electric handling and shared compressor | Per reference flow | Meter calibration, supply invoice, compressor and branch diagram and allocation record |
| `record_final_acceptance` | `pallet_release` | Service completion and material custody | Inspection traveler and signed handoff | Order, lot, drawing revision, pallet IDs or unique sublot counts, dimensions and tolerance checks, nail checks, damage, acceptance status, consignee, dates and transfer point | Inspect against the contract, reconcile initial fails and reinspection, count each finally accepted pallet once and match its custody handoff | Item(s) | Each inspection and handoff | Closed accepted releases linked to the production cohort | Plant inspection and dispatch gate | Per reference flow | Signed acceptance, checks and release count reconciliation |
| `record_rework_residuals` | `pallet_release` | Nonconformance, rework, retained stock and residues | Incident traveler, bin ticket, inventory and receipt from destination | Lot, originating operation, reason, status, rework inputs, recovered piece IDs or counts, WIP, residual type, tare and net mass or count, treatment and custody | Trace failed units and extra resources back to the originating order. Segregate, weigh and record actual transfers, and reconcile partial assemblies at opening and closing cuts. | kg, Item(s) | Each event or container transfer and stock cut | Same closed cohort or traceable stock reconciliation | Line, inspection and waste handoff | Per reference flow | Rework trace, scale tickets, destination evidence and contract responsibility |

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_steel_pallet_nail_issue` | `pallet_assembly` | `steel_pallet_nail_in` | Traceable nail lot and issue tickets | Nail specification, opening and closing stock, issues and returns, rework issue and measured net mass | Weigh on a calibrated scale or use measured nail mass from the same lot and the nail count. Reconcile stock and returns and include rework. | kg | Each issue and stock cut | Same closed order cohort | Assembly line and nail store | Per reference flow | Nail records in the site ledger, weigh tickets and material reconciliation |
| `cp_pallet_nailer_oil` | `pallet_assembly` | Nailer lubricant supply, equipment duty and distinct fates | Supplier, tool and service logs with stock and transfer records | Actual tool model and job; lubricating configuration, verified formulation and lot; measured issue, stock, unused return, fitted tool or airline reservoir quantity; recovered or separately collected oil, receiver and actual exhaust path | Match site tool and supply spec to the same work and period. Reconcile dedicated use first; assign shared duty where supported by measured runs or activity and complete matching loads. | kg supplied or transferred, retain original issue units | Each issue, machine service and transfer with stock closure | Matched assembly and supported shared tool window | Included pneumatic nailing tool or supply branch and actual spent-oil handover | Keep each formulation and independently verified receiving fate separate. Reconcile each charge and stock once. | Actual supplier, wet-mass or compatible density evidence, maintenance/stock, receiver or release records |
| `cp_accepted_pallet_transfer` | `pallet_release` | `accepted_pallet_custody_transfer` | Signed handoff and scale tickets | Order and drawing revision, released pallet count, net mass and tare, wood condition at handoff, handoff date and recipient | Weigh net pallets from the matched accepted cohort on a calibrated scale, excluding shipment accessories. Reconcile net mass to the accepted handoff counts. | kg | Each matched cohort handoff | Same accepted cohort | Factory handoff gate | Per reference flow | Signed acceptance, scale calibration and release records in the site ledger |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_accepted_release` | Service denominator and all foreground exchanges | Define N as the unique accepted pallet count released in the closed cohort. Divide each attributable cohort exchange total by N, using common order IDs and consistent opening and closing cutoffs. Include setup, idle, failures and rework attributable to that cohort. Require N greater than zero. | Accepted releases, cohort exchange totals and stock reconciliation | Site inventory per declared service item | `eu-pef-method-2021` |
| `close_wood_component_counts` | Deck boards and stringers, separately by specification | Reconcile opening usable stock and work in process plus received components against closing usable stock and work in process, unused returns, components embodied in accepted pallets, and other documented exits. Count same-order recovered parts as internal transfers. Include wood embodied in an intact rejected pallet in exits once. Use the verified bill of materials and actual component use. Record fractured parts by their traceable original count and keep fragment mass separately. Replacement parts must match the approved drawing and the covered route. Report signed differences and reconcile any dry mass balance using matched moisture measurements converted to a common dry mass basis. | Component counts, drawing revision, handoff counts, actual substitutions, partial units, returns and residues | Signed piece differences by component specification and dry mass differences where measured | `usda-fpl-pallet-lci-2020`; `usda-wood-handbook-2021`; `eu-pef-method-2021` |
| `close_steel_nail_mass` | Operator-supplied nails | Reconcile opening stock of nails, nails embedded in opening WIP and nail receipts against closing nails and nails embedded in closing WIP, returns, accepted embodied nails and scrap. Include steel in intact external rejects once. Attribute unrecovered losses or sampling differences explicitly. | Counted or weighed nails, lot-specific conversion samples, effective nail schedule, inventory and residual data | Net attributable nail input and signed balance difference | `usda-fpl-pallet-lci-2020` |
| `close_pallet_nailer_oil` | Actual tool oil supply and verified external fates | Use measured attributable issues with unused returns and usable stock carryover removed, or reconcile documented receipts and opening and closing storage. Use the actual as-supplied formulation and a verified conversion if needed. Tool or airline oil retained in service is stock. Separate verified recovery and waste from any release, and record any unresolved amount. Report oil mist as elementary only with an evidenced outdoor receiving path, identified material and independently supported released mass at the relevant boundary. Use one matching normalization and retain compressor energy in its existing reconciled electricity account. | cp_pallet_nailer_oil, record_electricity_air, record_rework_residuals | Attributed kg of actual oil and separately verified waste before normalization, plus documented fate | `bostitch-n80cb-manual` |
| `close_electricity_intervals` | Attributable line and compressor use | For each interval add covered directly metered kWh and the evidenced share of each residual parent load. Reconcile direct and residual shares to the parent before dividing by the accepted count. Keep air-volume allocations auxiliary. | Matching meter intervals, line share drivers and air records | Cohort and normalized electricity with allocation coverage | `usda-fpl-pallet-lci-2020`; `eu-pef-method-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_matched_cohort` | Releases and numerator | Use the same specification, order set and site, with traceable stock cuts for any records spanning the production and handoff dates. Report coverage and exclude material unresolved open work from a closed cohort until it can be reconciled. | Signed releases, traveler, inventory records and allocation intervals |
| `quality_quantity_evidence` | Site quantities and absent exchanges | Report observed quantities, uncertainty, missing records and documented absences. Establish site-specific balance tolerances from count, weighing, moisture or meter uncertainty as applicable. Published research supplies no transferable numeric range for this service route. | Raw ledgers, calibration, uncertainty method and coverage record |
| `quality_provider_links` | Inputs and destinations | Retain technology, geography, period, flow-property compatibility, provider evidence and responsibility for every linked supply or waste treatment. Where material amounts, identities or destinations remain unverified, record the unresolved coverage. | Supplier and destination records and model crosswalk |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_single_service_reference` | Applicability, count and acceptance | Require a fee and title record, the prepared-input and assembly-only route, one service reference, the drawing and acceptance requirements, and a positive deduplicated count with signed custody handoff. Require separate physical transfer evidence and exclude incomplete and rejected units from the denominator. A product rating requires its own evidence. | `unsd-cpc3-wooden-container-services-2025`; `unsd-cpc3-wooden-pallet-goods` |
| `validate_component_and_reject_closure` | Wood and steel reconciliation | Require matched opening and closing cuts, returns, WIP, accepted units, rejects and rework. Check count and any reported mass balances and explain signed differences against documented tolerances. Check that each waste transfer has a status and destination and that dismantled wood or steel is excluded from any intact-reject total. Mark significant unresolved balances or losses as incomplete. | `usda-fpl-pallet-lci-2020`; `eu-pef-method-2021` |
| `validate_measured_energy` | Meter and compressor boundary | Match measured and allocated electricity to the parent intervals and check the kWh-to-MJ conversion when used. Check that separate branch and compressor loads are counted only once and that the allocation driver and operating states represent the included orders. Mark material unmeasured loads, overlapping meters or unsupported shares as incomplete. | `usda-fpl-pallet-lci-2020`; `eu-pef-method-2021` |
| `validate_pallet_nailer_oil` | Pneumatic nailer oil and compressor scope | Check actual model, lubricating configuration, verified formulation and measured use. Reconcile return, stock, separate or mixed waste fates and any independently substantiated environmental release. Do not count a possible tool exhaust or lack of measurements as a quantified environmental release. Keep compressor electricity reconciled once. | `bostitch-n80cb-manual` |
| `validate_model_linkage` | Customer model and residual treatment | Require a single service link per matching accepted unit and one upstream link for each customer material supply. Verify actual waste treatment responsibility, inventory flow identity, amount property and native unit before linking. Keep unresolved identities and significant data gaps explicit in completeness reporting. | `unsd-cpc3-wooden-container-services-2025`; `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site- and order-specific gate-to-gate unit process for toll nailing and assembly of new softwood stringer pallets |
| downstream_use | Add the accepted-item service once to a matching customer pallet model with independently linked components, downstream logistics and other stages as study scope requires |
| allowed_use | The matching assembly route, drawing, component and nail specifications, acceptance criteria, operation period and customer custody conditions |
| excluded_use | Full pallet product footprint, load-distance or lifetime comparison, rating or compliance assertion, treatment, repair or remanufacture models |
| required_metadata | Reference qualifiers, supplier and gate information, cohort, signed release, material and residual responsibility, meter hierarchy and allocation choices |
| required_quality_disclosure | Matched cohort coverage, stock differences, rework, meter and allocation uncertainty, missing measurements, unresolved identities and provider compatibility |
| update_trigger | Change in title or commercial scope, product design or nail type, assembly or treatment route, site, acceptance evidence, utility sourcing, waste destination or observation basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-wooden-container-services-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF pp. 473 and 477](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf); [subclass 88314](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88314) | Division 88 fee and ownership test, wooden container service scope and separate lumber manufacturing |
| unsd-cpc3-wooden-pallet-goods | official_guidance | [UNSD, CPC 3.0 goods subclass 31702](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/31702) | Physical wooden pallet as a goods class, distinct from the fee-based assembly service |
| unsd-isic4-wooden-containers | official_guidance | [UNSD, ISIC Rev. 4 class 1623, Manufacture of wooden containers](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1623) | Independent activity classification explicitly including manufacture of wooden pallets |
| usda-fpl-pallet-lci-2020 | literature | [Alanya-Rosenbaum and Bergman, USDA Forest Products Laboratory, FPL-RP-707, 2020, §§ 1.2–1.4, 2.4–2.8, Tables 9–10 and Appendices C and E](https://www.fpl.fs.usda.gov/documnts/fplrp/fpl_rp707.pdf) | Separates assembly-nailing, ancillary utilities, board preparation, supplementary treatment, logistics, repair and end-of-life scenarios. Supports record selection without transferring life-cycle results or supply quantities. |
| usda-wood-handbook-2021 | handbook | [USDA Forest Products Laboratory, 2021, FPL-GTR-282, chapter 13, moisture content determination](https://research.fs.usda.gov/treesearch/62261) | Wood moisture basis, oven-dry determination, measurement uncertainty and conditions for moisture-meter readings |
| eu-pef-method-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I, §§ 3.2.1, 4.4.2, 4.5–4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Reference basis, electricity disaggregation, physical attribution and primary-data quality |
| bostitch-n80cb-manual | literature | [BOSTITCH N80CB Series Operation and Maintenance Manual, p. 5, Lubrication and p. 11, Accessories](https://www.toolservicenet.com/i/BOSTITCH/GLOBALBOM/QUCA/N80CB-1/0/Instruction_Manual/EN/102775REVL_N80CB.pdf#page=5) | Documents oil names and the possibility of tool exhaust when oil is used. The actual job determines tool, grade, use and environmental fate. |
