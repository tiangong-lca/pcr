---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.textile-apparel-and-leather-production-machinery-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll manufacture of Jacquard quick-connect pulley assemblies

## 1. Scope and Applicability

Apply this PCR to a separately paid workshop order for one drawing revision of a new, bearing-equipped, quick-connect harness pulley assembly dedicated to an electronic Jacquard weaving machine. The principal supplies and retains title to the physical moulding resin and to the resulting assembly. The order covers dry moulding of the assembly's constituent parts and final assembly, inspection and first conforming handback to that principal or its authorized recipient at the workshop gate. The identifiable article contains the specified bearing-equipped wheels and carrier, with the harness cords, hooks and quick connectors fitted. Use the actual order, stock issue, fee and acceptance records to confirm eligibility. [unsd-cpc3-machinery-2025; sunny-m5-pulley; sino-jacquard-parts; wenzhou-pulley-patent]

Sunny Moulding describes a new injection-moulded M5-family bearing pulley product with a supplied-material option and shows the fitted assembly; its offer includes other configurations. Sino Textile's catalogue identifies machine-specific fitted assemblies separately from loose wheels, and a Wenzhou patent identifies the complete pulley body with its wheel, bracket, hook and connector elements. UNECE describes supplied-material processing as returning finished output for a fee under retained ownership. The sources document a commercial option, product identity and activity. A specific completed job qualifies only with its own matched title, fee and physical acceptance evidence. [sunny-m5-pulley; sino-jacquard-parts; wenzhou-pulley-patent; unece-global-production-2015]

CPC 3.0 identifies textile machinery manufacturing services in the relevant subclass and applies the Division 88 ownership and fee rules. ISIC Rev. 4 class 2826 independently includes Jacquard machinery and auxiliary equipment for textile manufacture. The own-account sale of the finished dedicated part belongs with textile machinery parts goods. A standalone generic wheel or bearing, an unclassified moulded blank, a whole Jacquard module, a repair, a separate wash or coating operation, on-loom installation, and textile weaving are outside this PCR. [unsd-cpc3-machinery-2025; unsd-cpc3-textile-parts; unsd-isic4-textile-machinery]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.textile-apparel-and-leather-production-machinery-manufacturing-services |
| classification_refs | CPC 3.0 Textile, apparel and leather production machinery manufacturing services, narrower. See the manifest and canonical mapping for the classification decision. |
| covered_products | Paid dry moulding and assembly of one declared new bearing-equipped quick-connect Jacquard harness pulley assembly from the principal's retained-title moulding stock, through first conforming handback. |
| excluded_products | Provider-owned part sales, standalone generic pulleys and bearings, unidentifiable moulded intermediates, whole Jacquard modules or machines, repair, installation, wet treatment and textile production. |
| representative_product | Service to deliver one completed bearing-equipped quick-connect harness pulley assembly for a declared electronic Jacquard weaving machine family. |
| production_route | Workshop custody of owner stock, dry moulding, final assembly, order-specific acceptance and handback of the complete dedicated part. |
| market_state | Separately charged completed service. The complete assembly passes back to its existing owner at the documented gate. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the commissioned dry manufacture of a bearing-equipped quick-connect Jacquard harness pulley assembly, through its first conforming handback. |
| How much | Service for one first-accepted complete assembly. Count the assembly once as one item, including its fitted wheels, carrier, harness cords, hooks and quick connectors. |
| How well | Verify the declared machine-interface and part revision, complete configuration and order-specific inspection and functional acceptance. Retain the conformity decision and custody record together. [sunny-m5-pulley; sino-jacquard-parts; wenzhou-pulley-patent] |
| How long or cycle | One matched closed order cohort from the workshop receipt of principal-owned inputs through first conforming handback, including attributable setup, attempts, rework and residual disposition. |
| reference_flow_link | pulley_service_out |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll manufacture of a first-accepted Jacquard quick-connect pulley assembly |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | workshop and production cell; order and closed cohort dates; drawing revision and Jacquard weaving machine interface; bearing-equipped quick-connect configuration; physical owner stock and identified resin grade; separate fee and continuous title; receipt and material lots; first accepted unit keys or nonoverlapping sublots with counted pieces; acceptance criteria and handback evidence; failed and held and reworked dispositions; utility coverage and residual routes |

The machine token `item` denotes one unit of native Item(s). The native count property and unit group are identified independently of the service product flow.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count distinct finished assemblies only after the first accepted custody handback. Match accepted inventory and physical return counts. A wheel, connector, mould shot, parent module, package or inspection event never counts as an assembly. |
| measured_material | material and residual accounting | Mass | kg | Use tared net weights for stock, returned material, assemblies and residuals, or measured and documented same-specification item masses to convert counts for material balance. Keep the observed mass, condition and scale uncertainty. The service denominator stays a count. |
| cohort_basis | all inventory rows | Declared row property | Declared row unit | Set N to the positive count of unique first-accepted complete assemblies for the declared cohort. Divide each attributable physical exchange by N once while preserving its numerator unit. Record separate electricity evidence in kWh and convert by multiplying by 3.6 only when reporting MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Physically received, traceable principal-owned moulding resin and the identified assembly inputs under a fee order, before the workshop begins its moulding and assembly work. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower than textile machinery manufacturing services. Covers dry complete manufacture and acceptance of a dedicated bearing-equipped Jacquard quick-connect pulley assembly. |
| recursive_input_rule | Carry onsite work in process, approved rework and same-order internal polymer recirculation inside the foreground. Purchased bearings, cords and other independently identified inputs keep their own upstream identities. |
| upstream_dataset_requirement | In the linked owner product model, connect the verified production burdens of the issued resin, bearing, cord and other inputs, inbound transportation, and applicable external waste treatment once. Link vendor utilities and consumables at their measured flows. Avoid duplicate supply links between the service and owner product inventories. |
| disclosure | State title and fee evidence, physical start and handback, included cell and utilities, opening and closing stock, acceptance and disposition, material destinations, unknown quantities and allocation basis. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_title | service order and returned property | Verify the direct fee for manufacture and physical issue of the principal's moulding resin. Verify continuous principal title to that resin and the assembly through handback. Retain the customer-owned part as a separate physical custody exchange. A catalogue price or a drawing alone cannot substantiate the order. | unsd-cpc3-machinery-2025; unece-global-production-2015; sunny-m5-pulley |
| boundary_cell | qualifying onsite work | Include receipt, set-up, moulding, dry trimming, assembly, order-attributable internal handling, inspection, packing and return staging through the gate. Include actual associated utilities, ancillary material, captured residuals and direct emissions. Confirm coverage of drying, noncontact cooling, extraction and shared support where used. | sunny-m5-pulley; wenzhou-pulley-patent; nist-mould-energy-2010 |
| boundary_gate | inspection and first return | Close each counted assembly at the first documented conforming physical handback. Retain burden from attributable runs and rework through that event and attributable rejects resolved within the closed cohort. Keep held work and its attributable burdens together until disposition or isolate them with documented subdivision. Exclude later transport, installation, use and repairs. | sunny-m5-pulley; jrc-ilcd-2010 |
| boundary_outlet | retained stock, waste and releases | Record reusable owner returns as custody, discarded material as waste and direct releases by named substance and compartment. Keep actual offsite fates and noncontact utility discharges separate. A dry product route alone cannot establish zero discharge or emissions. | jrc-ilcd-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| jacquard_pulley_cell | Workshop manufacture and accepted handback | required | Dedicated order at one named workshop cell, with matched custody, moulding, final assembly, inspection and accepted handback. | foreground | pulley_service_out |

### Process: Workshop manufacture and accepted handback (`jacquard_pulley_cell`)

#### Inputs

##### Product flows

###### Principal-owned moulding-grade thermoplastic pellet (`owner_resin_in`)

Verify the polymer name, actual grade and supply form for the declared moulded part against supplier and issued-lot records before any native flow is used. The pulley brand or an unspecified plastic description does not establish polymer identity. Reconcile the principal-owned receipt and use by lot. Record any additional distinct grade separately and review route comparability.

- Selected flow: Principal-owned moulding-grade thermoplastic pellet
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: sunny-m5-pulley; unece-global-production-2015

###### Bearing for the declared pulley wheel (`pulley_bearing_in`)

Record the actual discrete bearing specification and count from issue and assembly records. If a bearing arrives as part of a purchased integrated item, use the actual purchased item and avoid a second input for its bearing.

- Selected flow: Bearing for the declared pulley wheel
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: sunny-m5-pulley; wenzhou-pulley-patent

###### Jacquard harness cord stock (`harness_cord_in`)

Record separately received cord by its actual specification and tared mass. Cord already included in a received preassembled fitting remains in that article. Keep returned and discarded cord separate in the material ledger.

- Selected flow: Jacquard harness cord stock
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: sino-jacquard-parts; wenzhou-pulley-patent

###### Separately received Jacquard harness hook (`harness_hook_in`)

Use for a separately received finished harness hook issued for fitting on this order. Verify the article specification, material, supplier lot and owner. A hook formed inside this cell is carried in the resin or other actual inputs and the internal material ledger.

- Selected flow: Jacquard harness hook
- Flow property / unit: Number of items / item
- Amount rule: Count actual external receipts assigned to the closed cohort and divide by N, with unused returns explicit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_harness_fittings`
- Sources: `wenzhou-pulley-patent`; `sunny-m5-pulley`

###### Separately received Jacquard harness quick connector (`harness_quick_connector_in`)

Use for the finished quick connector separately received and issued to this order. Match its interface, verified article material and supply lot. A connector moulded inside the cell remains an internal intermediate.

- Selected flow: Jacquard harness quick connector
- Flow property / unit: Number of items / item
- Amount rule: Count actual external receipts assigned to the closed cohort and divide by N, with unused returns explicit.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_harness_fittings`
- Sources: `wenzhou-pulley-patent`; `sunny-m5-pulley`

###### Externally received prefitted Jacquard harness subassembly (`prefitted_harness_subassembly_in`)

Use for an actual received article with its hook or quick connector already fitted, if the order still meets the moulding-and-fitting gate. Record the exact supplied configuration and materials. Record the external article once. Record other loose parts only when independently received and issued.

- Selected flow: Prefitted Jacquard harness subassembly
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable prefitted article receipts divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_harness_fittings`
- Sources: `wenzhou-pulley-patent`; `jrc-ilcd-2010`

###### Purchased grid electricity (`grid_electricity_in`)

Use metered attributable electricity and all evidenced shared loads, including upstream of the cell meter where needed. Separate any other actual supply source and reconcile meter overlap.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: nist-mould-energy-2010

###### Mains water for noncontact cooling (`cooling_makeup_in`)

Record metered external make-up where a mains-fed noncontact system serves the cell. Keep internal circulation and other actual water supply identities separate.

- Selected flow: Mains water for noncontact cooling
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

###### Corrugated shipping carton (`corrugated_box_in`)

Include the actual corrugated carton mass allocated to the first handback where used. Keep it outside part net weight.

- Selected flow: Corrugated shipping carton
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

#### Outputs

##### Product flows

###### Toll manufacture of a first-accepted Jacquard quick-connect pulley assembly (`pulley_service_out`)

The fixed reference represents a paid service for one uniquely counted first-accepted complete assembly with a matching gate receipt.

- Selected flow: Toll manufacture of a first-accepted Jacquard quick-connect pulley assembly
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: sunny-m5-pulley; unece-global-production-2015

###### Conforming customer-owned Jacquard quick-connect pulley assembly (`pulley_custody_out`)

Reconcile the physical accepted handback count to N and retain the distinct custody movement and measured net mass in the ledger.

- Selected flow: Conforming customer-owned Jacquard quick-connect pulley assembly
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: sunny-m5-pulley; sino-jacquard-parts

###### Unused customer-owned moulding-grade thermoplastic pellet returned to its owner (`unused_resin_out`)

Weigh unused, still usable principal resin returned in its original material state and link it to the lot. Separately capture returned components by actual specification when present.

- Selected flow: Unused customer-owned moulding-grade thermoplastic pellet returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unece-global-production-2015; jrc-ilcd-2010

###### Nonconforming Jacquard quick-connect pulley assembly returned as customer property (`reject_custody_out`)

Record only actual returns retained as non-waste customer property. Include no such piece in N and verify that its fate is independent of discarded pieces.

- Selected flow: Nonconforming Jacquard quick-connect pulley assembly returned as customer property
- Flow property / unit: Number of items / item
- Amount rule: Attributable measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unece-global-production-2015; jrc-ilcd-2010

###### Unused harness hook returned to its owner (`unused_hook_return_out`)

Use for usable loose parts actually transferred back to their owner. Same-site restocking is recorded in closing stock. A part inside a returned subassembly or complete pulley is carried with the containing article.

- Selected flow: Usable returned Jacquard harness hook
- Flow property / unit: Number of items / item
- Amount rule: Matched actual separate usable handback count divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_harness_fittings`
- Sources: `wenzhou-pulley-patent`; `jrc-ilcd-2010`

###### Unused harness quick connector returned to its owner (`unused_connector_return_out`)

Use for usable loose parts actually transferred back to their owner. Same-site restocking is recorded in closing stock. A part inside a returned subassembly or complete pulley is carried with the containing article.

- Selected flow: Usable returned Jacquard harness quick connector
- Flow property / unit: Number of items / item
- Amount rule: Matched actual separate usable handback count divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_harness_fittings`
- Sources: `wenzhou-pulley-patent`; `jrc-ilcd-2010`

##### Waste flows

###### Discarded thermoplastic moulding runner (`runner_waste_out`)

Weigh discarded runner material by declared grade and actual destination. Keep any internal regrind within its controlled lot. If the tooling produces no separate runner waste, document the observed condition.

- Selected flow: Discarded thermoplastic moulding runner
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: nist-mould-energy-2010; jrc-ilcd-2010

###### Discarded unassembled moulded Jacquard pulley carrier (`moulded_reject_waste_out`)

Weigh rejected moulded carriers discharged as waste before assembly. Distinguish other discarded moulded articles, purge material and later assembly rejects when they occur.

- Selected flow: Discarded unassembled moulded Jacquard pulley carrier
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: wenzhou-pulley-patent; jrc-ilcd-2010

###### Discarded Jacquard quick-connect pulley assembly (`assembly_waste_out`)

Record the net discarded assembly mass and actual destination. Record removed materials by their independent physical identity and exclude them from this mass where separately weighed after disassembly.

- Selected flow: Discarded Jacquard quick-connect pulley assembly
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: wenzhou-pulley-patent; jrc-ilcd-2010

###### Separately discarded harness hook (`discarded_hook_waste_out`)

Use for an identifiable part that is actually discarded separately, including an independently verified reject from in-cell moulding or fitting. Record material, condition and verified receiver. Complete assemblies, mixtures, separately transferred runners and material held or reused each retain their actual fate.

- Selected flow: Discarded Jacquard harness hook
- Flow property / unit: Mass / kg
- Amount rule: Attributable weighed net mass actually transferred separately for treatment divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_harness_fittings`
- Sources: `wenzhou-pulley-patent`; `jrc-ilcd-2010`

###### Separately discarded harness quick connector (`discarded_connector_waste_out`)

Use for an identifiable part that is actually discarded separately, including an independently verified reject from in-cell moulding or fitting. Record material, condition and verified receiver. Complete assemblies, mixtures, separately transferred runners and material held or reused each retain their actual fate.

- Selected flow: Discarded Jacquard harness quick connector
- Flow property / unit: Mass / kg
- Amount rule: Attributable weighed net mass actually transferred separately for treatment divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_harness_fittings`
- Sources: `wenzhou-pulley-patent`; `jrc-ilcd-2010`

###### Noncontact cooling blowdown sent to wastewater treatment (`cooling_water_waste_out`)

Include only documented discharge to a wastewater treatment receiver. Record a direct discharge by its verified receiving compartment and constituents if applicable.

- Selected flow: Noncontact cooling blowdown sent to wastewater treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured or derived cohort amount / N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: jrc-ilcd-2010

##### Elementary flows

Add an atomic exchange for each evidenced direct release by substance and compartment, using site monitoring or a justified estimate. Retain unassessed pathways as unknown.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_direct | dedicated inputs, utilities and work | Assign recorded direct exchanges and attributable repeat work by order. Subdivide identifiable other production and open work before allocating a shared pool. Reconcile with the parent meter and stock records. | nist-mould-energy-2010; jrc-ilcd-2010 |
| allocation_shared | measured shared utility pool | For a pool shared by multiple jobs, allocate by documented causal load or measured active time in comparable power states. Retain all covered jobs and other loads in the same interval and driver denominator. Disclose uncovered material loads and uncertainty. | nist-mould-energy-2010; jrc-ilcd-2010 |
| allocation_residual | customer property, internal regrind and offsite treatment | Keep returned stock, the physical accepted assembly and non-waste rejected returns in the custody ledger without assigning them a second paid output. Cancel verified same-cohort internal regrind at consolidation. Record offsite reuse, recycling and treatment only as evidenced and document any separately justified modelling treatment. | unsd-cpc3-machinery-2025; jrc-ilcd-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_and_gate | jacquard_pulley_cell | eligibility, acceptance and transfer | effective order, fee, inspection and signed handback records | order and revision, owner and recipient, retained title, identifying interface, listed assembly components, lot, unique unit or nonoverlapping sublot key, actual count, approval, linked rework records, transfer and fee line | Match fee, physical stock issue and approval to signed custody transfer. Reconcile complete first-accepted assemblies to unique records. | item and event | each order, release and custody event | stock receipt through first accepted handback and cohort closure | named workshop, cell and custody gate | Count each distinct complete eligible assembly once. Held, scrapped and nonconforming returns receive separate disposition. | effective order, fee record, sign-off, reconciled piece count and custody receipt |
| cp_material | jacquard_pulley_cell | resin and component stock, acceptance incorporation and returns | material movement, weighing and count records | lot and part specification, actual resin grade, opening and closing stock, input ownership and issue, unused return, incorporated material, stock state, gross, tare, recovered fractions and units | Count or weigh each physical material separately using actual site records, matched lot identities and calibrated tared weights. Verify mass conversions against the declared revision and condition. | kg and item by material | each material movement and cohort stock cut | receipt through return and residual closure | named workshop stores and cell | Balance each resin grade and component specification with opening, external receipts, closing, accepted incorporation, non-waste returns, waste and other measured losses. Cancel internal movements. | stock movement ledger, supplier identities, scale and tare, physical count and matched custody |
| cp_harness_fittings | jacquard_pulley_cell | Loose hook, loose quick connector and received prefitted article | Item, lot, custody and disposition ledger | Order and assembly ID, BOM position, part revision, material and supplier, owner, received configuration, receipts and issue counts, opening and closing stock, incorporation, removals, reuse, rejects, separate discard and tare, actual transfer or receiver | Match supplier and cell records to the declared geometry and same cohort. Separate actual external receipts from pieces produced within the cell. Join removals and returns to their actual fate and avoid charging embedded inputs again. | item and kg | Each stock cut, receipt, fitment/removal and external disposition | Closed cohort including actual rework and held stock | Named cell, stores and recorded handback or treatment gate | per reference flow | BOM revision, material and supply proof, reconciled lot counts, stock/acceptance records and signed transfers |
| cp_utilities | jacquard_pulley_cell | electricity and actual support utilities | meter intervals, shift log and allocation register | supply, readings and units, time stamps, equipment served and meter hierarchy, calibration, job state and shared driver counts | Match direct readings and observed support use to the job timeline, including setup, loads during rework and all meter pools. Document load basis for allocation. | kWh and measured support unit | each meter interval and cohort close | setup through final release operations, at documented coverage | named cell and traced shared utilities | Sum nonoverlapping attributable readings. Use aligned intervals and causal driver exposures for any shared pool. | calibrated meters, timestamps, meter map, utility pool and complete driver register |
| cp_residual | jacquard_pulley_cell | polymer rejects, discarded assemblies, actual outlet streams and direct releases | residue movement and receiving records or direct release assessment | stream identity and lot, gross and tare, units, residual material state, disposition, owner or receiver, treatment or measured discharge, substance and compartment, monitoring method | Segregate and measure each actual stream. Verify dispatch and receiving treatment, or establish direct release by source-specific measurement or justified estimate. Document assessed pathways and evidence for absence or missing data. | kg, m3 or substance mass | each movement or representative monitoring interval | attributable work through recorded cohort disposition | cell, treatment equipment and physical outlet | Assign one destination per separated quantity. Track usable return, internal circulation, offsite waste and direct emission separately. | tared record, receiver receipt, outlet evidence and uncertainty statement |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calculate_accepted_count | pulley_service_out and pulley_custody_out | Set N to the unique first-accepted complete assemblies with a matched conforming handback. Sum accepted pieces across mutually exclusive sublots when serial records are unavailable. Exclude all held, nonconforming, discarded or duplicate pieces and later inspection passes. | cp_order_and_gate | Positive N in item for both the service denominator and the matching physical handback count | sunny-m5-pulley; sino-jacquard-parts |
| calculate_material_balance | resin and each separately tracked specification | Opening material plus external receipts equals closing material plus accepted incorporation, non-waste returns, discarded quantities and other recorded loss. Report the difference against combined measurement uncertainty. Reconcile each component by count or measured mass and account for its stock at the same cohort cut. | cp_material; cp_order_and_gate; cp_residual | Closed material ledgers or disclosed quantitative gaps | jrc-ilcd-2010; wenzhou-pulley-patent |
| calculate_harness_fittings | Separately supplied hook, quick connector, prefitted article and their fates | Reconcile opening stock plus external receipts and any identified internal output against closing stock, incorporation, usable return, discard and documented losses, by lot and article form. Cancel internal fitment, removal and reissue between tracked states. Use each actual external receipt once and exclude parts already charged within a received prefitted article. Keep unusable pieces separately transferred as measured net waste, counted service items unchanged. Use counted or weighed cohort totals in the general normalization rule. | cp_harness_fittings; cp_order_and_gate; cp_residual | Separate receipts and returns in item, waste in net kg, and unresolved balances | wenzhou-pulley-patent; sunny-m5-pulley; jrc-ilcd-2010 |
| calculate_shared_utility | electricity and measured shared support | Add direct usage to each nonoverlapping pool amount multiplied by the job's measured driver divided by the positive pool-wide driver total in the same coverage interval. Retain parent meter reconciliation and source units. | cp_utilities | Attributable usage per interval and cohort in each measured unit | nist-mould-energy-2010; jrc-ilcd-2010 |
| calculate_per_service | attributable inventory rows | Divide each qualifying cohort quantity by N once in its numerator unit. Keep accepted return, unused stock, rejected returns and wastes on their own rows. Include attributable failed attempts, set-up and rework. Withhold complete results when N is unavailable or a material balance or utility attribution remains unresolved. | cp_order_and_gate; cp_material; cp_utilities; cp_residual; cp_harness_fittings | Attributable exchange quantities per one reference service | jrc-ilcd-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_job | eligibility | Confirm the dedicated part revision, owner stock, retained title, payable service and actual first conforming handback. Use signed records of the analysed order. | order, resin issue and receipt, fee evidence, physical configuration, acceptance and handback |
| quality_balance | count and material closure | Reconcile the matched counts, rejected or reworked items, held stock, material and residual fates. Report instrument uncertainty and unexplained differences. | count, inventory, rework and stock records, calibrated weighing and receiver records |
| quality_coverage | measured resource and residual coverage | Distinguish measured, allocated, estimated, demonstrably absent and missing quantities. Disclose material gaps and uncertainty. Derive no transferable ranges from supplier product descriptions or generic energy studies. | meter hierarchy, actual interval and pathway coverage, actual site evidence and audit keys |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_route | service and configuration | Verify the complete bearing-equipped quick-connect assembly matches a dedicated electronic Jacquard weaving machine and the order revision. Reject generic wheels, unfinished blanks, whole modules, restoration, supplier-owned finished parts and evidence of fees only for incidental work. Require linked owner stock, continuous title and separate fee evidence. | unsd-cpc3-machinery-2025; unsd-cpc3-textile-parts; unsd-isic4-textile-machinery; sunny-m5-pulley; sino-jacquard-parts |
| validate_gate_and_count | positive reference and accepted transfer | Require a first accepted handback and a positive deduplicated matched count. Check sublot overlap, rework, outstanding holds, rejection and ordered versus received versus accepted quantities. Confirm the fixed reference amount of one item and the separate accepted custody count. | sunny-m5-pulley; jrc-ilcd-2010 |
| validate_material_and_load | material movements, meters and residuals | Check nonnegative quantities, consistent units, stock and residual reconciliation and actual fate. Validate disjoint meter coverage and positive, period-matched shared drivers. Require evidence for zero, measured uncertainty or an explicit missing value. Mark material gaps as incomplete. | nist-mould-energy-2010; jrc-ilcd-2010 |
| validate_profile | dataset evidence and use | Report checks performed and skipped, findings, coverage and unresolved identities. Verify a native count-compatible service identity before using a native model. Preserve custody and ownership qualifiers when linking the foreground to the owner product model. | unsd-cpc3-machinery-2025; jrc-ilcd-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | One workshop service module in the principal's model for the corresponding Jacquard harness pulley assembly, after matching title, configuration and handback. |
| allowed_use | Evidence-backed modelling of the specified dry, fee-based manufacturing route for a documented machine interface, part revision, workshop and cohort. |
| excluded_use | Own-account part production, generic plastic conversion, complete modules or looms, installation, repair, textile manufacture, worker or product safety, and procurement comparisons based on unscreened sites. |
| required_metadata | Declared part and interface, revision, stock and title, separately charged service, custody gate, site and period, distinct count, quality protocol, flow properties, utilities and residuals. |
| required_quality_disclosure | Meter and stock coverage, failed and held quantities, causal allocation, fate, uncertainty and unresolved exchange identities. |
| update_trigger | Change in ownership, fee basis, part or interface, actual input stock, gate, site, utility or waste route, or access to material new evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-machinery-2025 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, pp. 473, 483 and 487](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=473) | Service ownership, fee and activity boundary. Distinguishes specialised machinery manufacture from moulding unidentifiable intermediates. |
| unsd-cpc3-textile-parts | official_guidance | [UNSD CPC 3.0 subclass 44640](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/44640) | Finished dedicated textile machinery parts as goods. [CPC 3.0 subclass 43320](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/43320) separately identifies general-purpose pulleys. |
| unsd-isic4-textile-machinery | official_guidance | [UNSD ISIC Rev. 4 class 2826](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2826) | Independent activity boundary for looms, Jacquards and textile machinery auxiliary equipment. |
| sunny-m5-pulley | extension_guidance | [Longkou Sunny Moulding M5.2 bearing pulley product offer and photos](https://sunnymoulding.en.made-in-china.com/product/PJrRUzLkqgVs/China-M5-Jacquard-Module-Pulley-with-Bearing-Type.html) | Named new assembly, configurations, commercial supplied-material option, plant moulding and assembly capabilities, and finished part inspection context. |
| sino-jacquard-parts | handbook | [Sino Textile Jacquard spares catalogue, pp. 9–11](https://www.sinotextilemachinery.com/uploads/file/weaving-loom-parts-catalogue-jacquard-spare.pdf) | Independent AXH028 fitted assembly identity, distinct from constituent pulleys and separately sold connectors. |
| wenzhou-pulley-patent | literature | [Wenzhou Yufeng patent publication CN115122662A, abstract and fig. 4](https://patents.google.com/patent/CN115122662A/zh) | Complete Jacquard pulley body configuration and distinction between constituent processing and final assembly. |
| unece-global-production-2015 | official_guidance | [UNECE Guide to Measuring Global Production, country case study 5.2](https://unece.org/DAM/stats/publications/2015/Guide_to_Measuring_Global_Production__2015_.pdf) | Economic distinction between fee processing with retained title and manufacture with purchased stock. |
| nist-mould-energy-2010 | literature | [Weissman et al., Design-stage estimation of energy consumption for injection moulded parts, ASME DETC2010-28889](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=905587) | Physical basis for separate measurement of setup, moulding loads, cycle variability and site-specific energy attribution. |
| jrc-ilcd-2010 | official_guidance | [JRC ILCD Handbook, General guide for Life Cycle Assessment](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | System boundaries, subdivision, foreground inventory quality, allocation and fate documentation. |
