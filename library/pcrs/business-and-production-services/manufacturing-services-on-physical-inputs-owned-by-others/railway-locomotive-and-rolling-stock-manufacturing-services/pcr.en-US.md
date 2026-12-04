---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.railway-locomotive-and-rolling-stock-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract fabrication and acceptance of open steel freight wagons

## 1. Scope and Applicability

This PCR covers paid factory fabrication, assembly and first accepted handover of a new nonpowered, conventional open steel freight wagon for general freight. Apply it to one declared configuration at one plant. The customer owns the principal free-issued steel and major components, retains title as they become work in progress and owns the completed wagon before and at acceptance. The fabricator takes custody and earns a verified fabrication fee. Fabricator-purchased consumables and minor supplies can be included in the service inventory. The fee, physical custody movements and ownership of upstream burdens are each recorded separately. CPC Division 88 sets the fee and ownership test. Its railway rolling-stock subclass refers back to that test, and ISIC Rev. 4 class 3020 includes manufacture of nonpowered freight rolling stock. `unsd-cpc-3-0-2025`, `unsd-isic4-3020`

In December 1993 the Indian Ministry of Railways reported actual wagon deliveries, two distinct contracted fabrication charges for BOXN and BCNA, and free issue of steel and major components, including bogies, wheelsets and air brakes. Indian Railways documentation identifies BOXN as an open wagon. The 1995 Parliamentary Standing Committee separately describes Ministry-issued components, builder-procured paints and electrodes, and contract inspection. A 2008 manufacturer filing documents changes in free-issue lists and procurement terms. These records support the service route and its custody and inspection questions. They leave title clauses and individual acceptance records for the specific historical BOXN orders unverified. Establish actual principal-input and finished-output title and the separate fee from the modelled order and its records. The railway audit independently distinguishes workshop production and direct procurement from approved vendors. Its terminology does not decide whether a given order passes the CPC service test. `lok-sabha-wagon-orders-1993`, `rdso-wagon-types`, `lok-sabha-wagon-procurement-1995`, `titagarh-prospectus-2008`, `cag-rail-freight-2014`

The route covers complete open freight wagons. Covered wagons, tank cars, hoppers, powered vehicles, bare frames, standalone wagon bodies or parts, and manufacture of rail or track fixtures require their own scope decision. Exclude factory own-account wagon sales, overhaul and repair, rail freight operations, installation of fixed rail assets and post-handover transport or mounting work. Apply this method to environmental inventory accounting using existing contract, production and acceptance records. Railway design, safety approval, security and operational fitness require separate evidence and decisions.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.railway-locomotive-and-rolling-stock-manufacturing-services |
| classification_refs | The manifest records a narrower railway rolling-stock manufacturing service scope. Consult the canonical classification mapping for the accepted relation and linked decision if present. |
| covered_products | A paid order to fabricate, assemble and first hand over an accepted complete new nonpowered open steel freight wagon from customer-owned principal steel and major assemblies. |
| excluded_products | Own-account wagon goods, covered or special-purpose rolling stock, parts-only fabrication, powered vehicles, rail track fixtures, used-wagon repair and overhaul, external freight, rail operations and field commissioning. |
| representative_product | Factory service resulting in one complete conventional open steel bogie freight wagon of the declared contractual configuration at first accepted handover. |
| production_route | Custody receipt of free-issued inputs, factory fabrication and assembly, attributable finishing and pre-handover inspection, first recorded acceptance and custody handover. |
| market_state | Contract fabrication service completed at the agreed plant handover point. The customer owns the wagon and the provider bills the fabrication service. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Paid fabrication, assembly and first accepted plant handover of a new nonpowered open steel freight wagon from customer-owned principal materials. |
| How much | Service for one whole wagon of the declared configuration at its unique first accepted handover. |
| How well | Complete wagon matching the identified order and configuration with the applicable factory test and inspection records, disposition of holds and authorized contractual acceptance. |
| How long or cycle | From physical custody receipt at the fabricator to the first accepted handover at the declared plant boundary. Record actual event dates, rework and any pre-handover holding interval. |
| reference_flow_link | `reference_product` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract fabrication and acceptance service for an open steel freight wagon |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | plant and reporting period; work order and fee evidence; title clauses for principal steel and major components and output; input form and constituent materials with designation or lot; declared wagon configuration and included work; records for receipt through assembly and acceptance and handover; matched stock and WIP; unique wagon identity and first acceptance; plant utility scope; residue ownership and destination; upstream boundary and native service compatibility |

Declare all required qualifiers in the dataset or linked foreground evidence. The native quantity property and unit group support counting. Resolve the distinct service product identity and verify its property and unit compatibility before creating a native reference exchange. Preserve the whole-wagon acceptance record as evidence. The historical procurement record uses four-wheeler equivalents, which may include fractions. Use unique physical wagons as the count and retain any procurement equivalent only as a separately labelled administrative field. `lok-sabha-wagon-orders-1993`

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each complete wagon ID once when first contractual acceptance and plant handover can both be documented. Hold or reject records, repeat tests, invoice lines, rakes, axle counts and nominal capacity provide no reference count. Use the actual net mass only in the physical ledger. |
| meter_energy | electricity | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | MJ | Preserve raw metered kWh by meter and interval and convert attributable electricity using 1 kWh = 3.6 MJ. Reconcile the meter hierarchy before summing line and release energy. For `fabrication_electricity` and `acceptance_electricity`, keep the metered electrical energy in the foreground records. Before binding a native exchange, verify the actual supply and confirm that the native flow property and unit represent the measured quantity directly or through a documented and verified mapping. Retain the native property identity. |
| component_basis | physical material movements | Mass and number of items | kg and item | Keep the received state, count and traceable net mass for each steel lot or installed component movement. Where conversions are needed, use the actual weighed lot or verified component mass for that configuration and received state. Record the evidence and uncertainty. Preserve the distinction between a wheelset and a bogie delivered with wheelsets already installed. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The fabricator first takes documented custody at the plant of customer-owned steel and free-issued major components allocated to an eligible work order. Declare the received form, constituent material identifiers where available, lot or serial and custody terms. |
| starting_condition_role | Customer inputs cross into the processing boundary as physical custody movements. Declare the purchaser of fabricator supplies and where their background burdens are attributed. |
| product_classification_scope | Paid factory transformation and first accepted handover of one complete new conventional open steel freight wagon of a declared configuration. |
| recursive_input_rule | Represent in-plant moves and rework as internal ledger movements. If a qualifying fabricator buys a separate transformation as part of the same order, link the supported upstream stage and stop the recursion at the actual received state. Require matching custody and ensure disjoint activities. |
| upstream_dataset_requirement | Link provider-purchased materials, utilities and treatment to compatible background datasets. Track principal customer material quantities and inherited burdens in the customer wagon model. In a coupled model account for each provider and customer contribution once. |
| disclosure | Declare the gate, accepted cohort and custody transfer points. Record supplier geography, measurement period, missing links, justified allocation, relevant observed composition and fates, and which inventory or model carries each inherited burden. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| establish_gate | order and boundary | Start at recorded physical custody receipt. Include storage and handling attributable to the order, factory fabrication, assembly, actual finishing, site testing and recorded signoff needed for acceptance, attributed cleaning and residual handling or treatment. End production at the first documented accepted handover at the agreed plant point. If acceptance and physical collection occur on separate dates, tie both records to the same wagon and account for attributable holding through the declared handover. Escalate a contract where first acceptance can only occur after external freight or commissioning. | `unsd-cpc-3-0-2025`, `lok-sabha-wagon-procurement-1995` |
| own_and_trace | principal feed and completed wagon | Verify the title clauses, custody receipts and first acceptance/handover against the same order and configuration. Keep the fabrication fee traceable alongside the customer's steel, major assemblies, completed wagon and unused stock return records. If the service graph cannot retain an unburdened physical custody transfer consistently with the study model, keep the transfer in a linked physical ledger and assign inherited customer material burdens once in the customer model. | `unsd-cpc-3-0-2025`, `lok-sabha-wagon-orders-1993`, `ec-pef-2021` |
| actual_inputs_and_fates | plant supplies, releases and residuals | Identify every actual material and utility separately by grade, formulation, supply point and relevant treatment or transport destination. Include attributable energy and consumables for fabrication, finishing, in-plant handling and tests. Identify any measured or calculated site release by medium and substance. Record returns, internal reuse and waste routes distinctly, attach the burdens of contracted treatment once, and disclose gaps as gaps. | `titagarh-prospectus-2008`, `lok-sabha-wagon-procurement-1995`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| fabricate | Custody receipt and factory fabrication | required | Approved order, documented free issue of principal material and site fabrication activity. | Input custody, stock, body fabrication and assembly | per 1 item reference flow |
| accept | Finishing, inspection and accepted plant handover | required | Complete matching wagon and documented first acceptance and handover. | Final work, recorded tests, service output and return of the physical wagon | per 1 item reference flow |
| residuals | Cleanup, segregation and residual handoff | conditional | Recorded cleanup, usable returns, waste or separately evidenced releases caused by the same order. | Attribute cleanup and track each residual fate or treatment path | per 1 item reference flow |

The cards identify individual candidate exchanges. Use site values for all applicable exchanges with actual identity, material composition or grade, source, basis, and quantity. The stock and job records must trace each purchased or free-issued item. Expand the inventory with individual evidenced exchanges for any additional steel shape, brake component, paint, fuel, process gas, water source, waste or direct release. Evidence an absent exchange before omitting it. Keep interstage moves, reused offcuts and in-plant rework in the job ledger and cancel repeated internal transfers when consolidating the service. Work in progress is carried across periods with its recorded loads. Keep stand-alone evidence even before a compatible native exchange is available.

### Process: Custody receipt and factory fabrication (`fabricate`)

#### Inputs

##### Product flows

###### Customer-owned hot-rolled steel plate (`steel_plate_received`)

Use weighed receipt and actual grade, heat and lot. Relate plates issued to the job to opening and closing stock, reused offcuts, unused returns and credited quantities only in the appropriate ledger.

- Selected flow: Customer-owned hot-rolled steel plate
- Flow property / unit: Mass / kg
- Amount rule: Net receipt mass attributed to the cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `lok-sabha-wagon-orders-1993`, `titagarh-prospectus-2008`

###### Customer-owned cast-steel bogie frame (`bogie_frame_received`)

Record this frame as an individual free-issued item where the frame is supplied separately. If received as part of a complete assembly, characterize that one assembly, record its actual constituent inventory, and account for each constituent only once.

- Selected flow: Customer-owned cast-steel bogie frame
- Flow property / unit: Number of items / item
- Amount rule: Unique frame receipts attributed to the cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `lok-sabha-wagon-procurement-1995`

###### Customer-owned wagon wheelset assembly (`wheelset_received`)

Count individually received wheelset assemblies by batch or serial and attribute to wagon IDs. If an assembly is already included in a received bogie, keep its identity in the constituent record and include its burden only with that assembly.

- Selected flow: Customer-owned wagon wheelset assembly
- Flow property / unit: Number of items / item
- Amount rule: Wheelset receipts attributed to the cohort without duplication
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `lok-sabha-wagon-orders-1993`, `titagarh-prospectus-2008`

###### Customer-owned air brake distributor valve (`brake_valve_received`)

When separately free-issued as part of the actual contracted brake equipment, record the valve by type, supplier lot and installed or returned status. Other individually received brake components require distinct exchanges.

- Selected flow: Customer-owned air brake distributor valve
- Flow property / unit: Number of items / item
- Amount rule: Unique valve receipts attributed to the cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `lok-sabha-wagon-orders-1993`, `lok-sabha-wagon-procurement-1995`

###### Grid electricity for fabrication and assembly (`fabrication_electricity`)

Record the grid portion of the actual electricity mix for fabrication, handling and assembly using meter intervals. Identify independently sourced electricity separately and exclude duplicate meter readings.

- Selected flow: Grid electricity for fabrication and assembly
- Flow property / unit: Energy / MJ
- Amount rule: Cohort electricity from the identified grid supply in MJ
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`

###### Solid steel welding wire (`steel_welding_wire`)

Verify the actual grade, supplier lot and job issue. Reconcile net wire draw including documented discarded wire, with closing inventory and usable returns excluded. Retain melted electrode mass separately from unmelted discards, and trace deposited material and associated residues to the actual work.

- Selected flow: Solid steel welding wire
- Flow property / unit: Mass / kg
- Amount rule: Stock-adjusted net wire draw attributable to the cohort divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `lok-sabha-wagon-procurement-1995`


###### Separately supplied carbon dioxide for wagon body welding (`weld_shielding_co2_in`)

Apply only when an eligible electric arc weld on the wagon body or its integral fabrication joint uses a verified separate pure CO₂ supply. Confirm the actual technique and supplier gas identity. Record mixtures separately by their actual identity. Keep supplied mass, actual environmental gas fate and unrelated stock or operations distinct.

- Selected flow: Carbon dioxide for welding shielding
- Flow property / unit: Mass / kg
- Amount rule: Net directly delivered or reconciled supplied mass attributable to the covered welding divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wagon_weld`
- Sources: `epa-ap42-12-19`; `niosh-mild-steel-welding-2014`

#### Outputs

##### Elementary flows

###### Wagon body arc-welding PM10 released outdoors (`wagon_weld_pm10_air`)

Use only when actual welding of the qualified new wagon body or its integral joint has a verified PM10 release after any working controls. Reconcile the documented wire, process, base metal, surface condition, exhaust and sampled particle fraction. Keep generated and captured fume distinct from actual outdoor release.

- Selected flow: Welding particulate matter, PM10, to air
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable outdoor PM10 mass from actual covered welds divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wagon_weld`
- Sources: `epa-ap42-12-19`; `niosh-mild-steel-welding-2014`

###### Wagon body welding particulate manganese released outdoors (`wagon_weld_particulate_mn_air`)

Use only for verified particulate manganese at the actual outdoor welding outlet on a reported elemental Mn mass basis. Confirm the particle fraction and compatible base and filler chemistry. A result reported as total Mn does not identify a particular manganese compound. Identify Mn within measured PM10 as a contained contribution.

- Selected flow: Particulate manganese as Mn to air
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable particulate Mn mass actually released outdoors divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wagon_weld`
- Sources: `epa-ap42-12-19`; `niosh-mild-steel-welding-2014`

### Process: Finishing, inspection and accepted plant handover (`accept`)

#### Inputs

##### Product flows

###### Grid electricity for finishing and inspection (`acceptance_electricity`)

Use meter intervals for finishing, handling, inspection and tests through handover, including attributable repeats. Use the electricity supply actually recorded for each interval and reconcile any shared feeder with fabrication.

- Selected flow: Grid electricity for finishing and inspection
- Flow property / unit: Energy / MJ
- Amount rule: Attributable grid-supplied energy in MJ
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `lok-sabha-wagon-procurement-1995`, `ec-pef-2021`

###### Solvent-borne alkyd steel primer (`alkyd_primer`)

Conditional on site records confirming this specific formulation. Record wet product mass consumed, supplier formulation and lot. Identify an actual different paint as its own flow and separately record any locally added thinner or cleaner.

- Selected flow: Solvent-borne alkyd steel primer
- Flow property / unit: Mass / kg
- Amount rule: Stock-adjusted wet mass consumed by the matched cohort
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `lok-sabha-wagon-procurement-1995`, `ec-pef-2021`

#### Outputs

##### Product flows

###### Contract fabrication and acceptance service for an open steel freight wagon (`reference_product`)

Count the fabrication service at the first accepted handover of one complete wagon. Confirm unique wagon ID, declared configuration, contractual acceptance and physical handover.

- Selected flow: Contract fabrication and acceptance service for an open steel freight wagon
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`, `lok-sabha-wagon-orders-1993`

###### Customer-owned complete open steel freight wagon (`accepted_wagon_return`)

Record each physical custody handover and trace it to the first accepted service record. The ledger retains the documented net wagon mass and configuration for physical reconciliation. Treat the movement as return of the customer's property.

- Selected flow: Customer-owned complete open steel freight wagon
- Flow property / unit: Number of items / item
- Amount rule: Verified physical handovers for the matched accepted wagons
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`, `lok-sabha-wagon-orders-1993`

##### Elementary flows

###### Xylene emitted to air (`xylene_air`)

Conditional on evidence for this named substance and its direct site release. Use site measurement or a documented substance balance with actual product composition, captured residues and treatment. Use the verified species and air compartment, and reconcile against any aggregate reporting for the same emission.

- Selected flow: Xylene emitted to air
- Flow property / unit: Mass / kg
- Amount rule: Cohort mass of the named constituent released to air
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`


### Process: Cleanup, segregation and residual handoff (`residuals`)

#### Outputs

##### Product flows

###### Unused customer hot-rolled steel plate returned to owner (`unused_plate_return`)

Trace the customer return to receipt lot, usable condition and signed handover. Record partial sheets on the same net mass basis when kept as reusable stock by the customer.

- Selected flow: Unused customer hot-rolled steel plate returned to owner
- Flow property / unit: Mass / kg
- Amount rule: Net mass returned as usable material
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`, `ec-pef-2021`

##### Waste flows

###### Hot-rolled steel plate scrap for external recycling (`steel_scrap_recycling`)

Use weighed offcuts and rejects that enter this documented scrap stream. Trace owner, haulier and downstream fate. Record other metal classifications or treatment destinations separately and keep any actual sale distinct.

- Selected flow: Hot-rolled steel plate scrap for external recycling
- Flow property / unit: Mass / kg
- Amount rule: Weighed scrap mass at recycling handoff
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`

###### Separately transferred captured wagon welding fume solids (`captured_wagon_weld_fume_waste`)

Use for identifiable fume solids collected from actual covered wagon body welding, weighed separately and dispatched to a verified treatment recipient. Keep retained collector stock, separately used filters, bulk plate scrap and coating waste distinct. When fume remains in a weighed spent filter or mixed shipment, account for that transfer once under its actual identity.

- Selected flow: Captured steel wagon welding fume solids waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable verified mass of independent net waste transfer divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wagon_weld_waste`
- Sources: `epa-ap42-12-19`; `ec-pef-2021`

###### Waste solvent-borne alkyd primer (`waste_alkyd_primer`)

Conditional on separate collection of this residual wet formulation for external treatment. Record its actual composition and destination. Separately identify sludge, spent cleaner, filters or other residual material when generated.

- Selected flow: Waste solvent-borne alkyd primer
- Flow property / unit: Mass / kg
- Amount rule: Net mass transferred for the evidenced treatment route
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| assign_activity | shared fabrication, finishing and tests | Assign direct metered or otherwise verified activities by order and wagon. Subdivide meter boundaries before allocating shared loads. For the remainder choose actual exchange-specific drivers, such as metered machine load and recorded occupancy for fabrication or test-bay load and occupied test time for inspection. Attribute start-up and standby to the work causing them or justify how pooled idle loads are shared within the same meter interval. Compare the chosen driver with actual loads, reconcile all shares to each measured pool, and report sensitivities for material estimates. | `ec-pef-2021` |
| assign_wip_and_failure | stock, trials, failure and rework | Preserve opening and closing WIP by job, including its prior resource use. Trace attributable repeat work, inspection and failed units to the accepted service cohort when records support causation. Allocate unavoidable group losses only across the documented homogeneous order cohort. Retain orphan quantities or canceled orders as unresolved or separate activity, with an explicit disposition. Rework and repeated signoffs create one service count at most. | `ec-pef-2021` |
| assign_custody_and_fate | customer materials, equipment and residuals | Class the completed wagon and usable returns as custody legs. Assign each provider resource, residue transport or treatment and material upstream contribution once at its modelled boundary. Record reusable provider or customer equipment as equipment, separate from the wagon parts and fee. Attribute any equipment impacts included by the study using evidenced use and life, with a single chosen capital treatment. Keep scrap waste treatment separate from documented scrap sale. A separately marketed recovered output requires review of multifunctionality under the study method before applying the service model. Exclude avoided virgin material credits for scrap return or disposal from the service result. | `unsd-cpc-3-0-2025`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use stand-alone field ledgers for actual activities, because the candidate flow identities still need verification. Preserve meter time, lot and wagon IDs, custody and destination identifiers, original values and units. Reconcile production, inventory and release records across the same cohort and include carried work. The sources establish the kind of fabrication contract and factory activities. Transferable production ranges for net wagon mass, steel and component quantities, utility shares, yields, emission factors, time and treatment shares remain unavailable. Measure these locally where relevant and disclose any estimates and evidence gaps.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_title_stock | fabricate | Contract, material and custody evidence | contract_and_stock_record | order and fee identifier, supplier, title clauses, received state, steel grade and heat or part ID and lot, net quantity, WIP state, shop issue, return, transfer and rework event | Cross-check contract and paid invoice against custody receipts, traceable weight or counts and stock records. Link each installed part to the relevant wagon or record its other fate. Use constituent lists to resolve overlapping assemblies. | item, kg | per order, receipt, issue, return and inventory close | first custody receipt through assigned cohort handover, including opening and closing stock/WIP | receiving, storage and fabrication areas | Reconcile gross receipt and use by material identity and state. Carry physical quantity and attributable prior activity to the linked cohort. Keep receipt and install counts internally traceable. | signed contract and invoice, issue tickets, weight record, lot and serial trace, stock records |
| cp_handover | accept | First completed service and custody handover | inspection_acceptance_and_handover_record | work order, configuration control ID, wagon ID, actual net mass or evidence, test event and required result, competent acceptor, hold or rework status, first signed acceptance and delivery timestamp | Match the documented test and disposition record to an authorized first acceptance and physical delivery record. Reconcile IDs and exclude units with incomplete evidence. Preserve records from failed attempts, later signoffs and earlier custody receipts. | item, kg, date-time | per test, status change, acceptance and handover | fabrication through gate, including repeat work and documented holding | fabrication, inspection and agreed plant handover point | Dedupe eligible wagon IDs across releases and dates. Keep signed custody transfers and mass records as independent physical evidence. | controlled configuration record, traceable test, signatures, calibrated scale evidence or traceable weight record, delivery receipt |
| cp_meters | fabricate | Utility supply and activity attribution | meter_and_activity_record | supply identity, feeder and device, opening and closing readings, meter interval, active and idle time, order, finish or test event, pooled driver and other loads | Read submeters by interval and reconcile to the encompassing meter, utility records and order activity logs. Segregate independent supplies and reconcile attributable idle loads. Document and test physical drivers for any shared pool. | kWh, MJ, h | per relevant meter interval or shift, plus utility reconciliation | same production, holding and cleanup intervals as recorded for the cohort, including carried loads | fabrication, finishing, handling, inspection and cleanup | Sum nonoverlapping direct amounts and supported interval shares by actual supply. Retain the unassigned remainder and its disposition. | meter readings and calibration, invoices, driver validation and interval ledger |
| cp_consumable | accept | Consumables, formulation and direct releases | material_use_and_release_record | order, purchased grade or formulation, supplier and lot, composition source, issue or measured use, unused return, contained quantity, captured amount, medium, emission measurement or estimate method | Verify purchased material specifications and safety data against purchase and issue records. Capture actual net amounts by substance or product. For each evidenced release use site measurements or a documented mass balance and check overlap with aggregate releases and waste. | kg, m3 where applicable | per lot issue, coating or cleanup event, measurement and stock close | all use and release intervals assigned to the cohort | fabrication, finishing and cleanup | Sum stock-adjusted and attributed quantities by identity, state and medium. Preserve release calculations and any unassigned difference. | supplier declarations, weighing or meter records, stock balance, measurements or calculation provenance |
| cp_wagon_weld | fabricate | Actual wagon body weld inputs and verified outdoor particulate | Weld, supply, collector and monitoring ledger | Order, wagon ID, joint and method, base and surface, filler classification, actual wire draw and melt-consumed mass, gas identity and delivery, capture and recirculation, sample basis, PM10 or Mn and size fraction, discharged volume, outdoor outlet, interval and detection limits | Link eligible welding and stock records to the actual source and control operation. Retain disjoint production periods and corroborate source partition. Distinguish worker or pre-control observations from actual environmental release. | kg, mg/m3 and compatible m3 or gas unit | Each issue, weld and monitored interval | Matched active production and monitored discharge in closed cohort | Actual covered body welds and documented final outdoor outlet | per reference flow | Weld log, lot records, supply reconciliation and actual outlet measurement evidence |
| cp_wagon_weld_waste | residuals | Separately dispatched captured weld fume solids | Segregation and waste handover record | Weld/source IDs, collector, composition, generation and holdings, tare and separate shipment mass, receiver, treatment and scope | Link collector and verified waste movement to the actual covered welds. Record retained dust or actual mixed filter material in its own disposition. | kg | Each separate recorded handoff | Matched collection interval and covered cohort | Actual collector, segregation point and first receiver | per reference flow | Source allocation or separation evidence, calibrated tared weight, signed receipt and treatment |
| cp_residual | residuals | Residual, reuse, and fate evidence | segregation_and_treatment_record | material ID or composition, quantity and state, source order and wagon, rework outcome, owner, separate destination, optional sale, carrier and receiving facility | Weigh or count before movement and trace unique movement IDs back to the work order. Reconcile internal reuse, usable returns, sold output and waste. Check recipient evidence and include actual treatment or disposal once. | kg, item, m3 where applicable | per segregation, rework, return or waste handover and period close | custody receipt through same cohort, including traceable subsequent treatment receipts | plant segregation or cleanup point and first external handoff | Sum distinct recorded fates by stream and handoff. Cancel repeated internal movements in the consolidated inventory. | calibrated weight, reuse ledger, signed return, sale or transport and waste treatment records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_service | non-reference inventory rows | Define N as the positive count of distinct eligible wagon IDs of the declared configuration with first documented acceptance and handover in the cohort. For each exchange total A assigned to the cohort, add its traced opening carry-in and attributable new quantities, including any caused by failed attempts. Subtract its closing carry-forward and amounts assigned to other orders. Keep each external movement on its own exchange and cancel internal reuse in consolidation. Compute A divided by N once. Where N is zero or the material carryover is unresolved, keep the ledger and block the normalized result. | cp_title_stock, cp_handover, cp_meters, cp_consumable, cp_residual, calculate_wagon_welding | exchange amount per 1 item reference flow | `ec-pef-2021`, `lok-sabha-wagon-orders-1993` |
| calculate_wagon_welding | Wire, separately delivered CO₂, captured fume and outdoor particulate | Reconcile net wire draw from attributable opening and issued stock less closing stock and usable returns. Separate melt-consumed wire from unmelted waste. Use verifiable delivered gas mass or matching-condition metered volume and verified density, excluding unrelated stock. Use independently weighed net waste dispatches and verified outdoor release measurements. When using a measured concentration, multiply compatible PM10 or particulate Mn concentration by corresponding discharged air volume and convert mg to kg. Reconcile overlapping PM10 and elemental Mn so the contained mass is never added twice to a particulate total. No lab generation factor, capture adjustment to already post-control measurements, or missing-interval estimate without source evidence. Apply ordinary normalization only once. | cp_wagon_weld, cp_wagon_weld_waste, cp_title_stock, cp_handover | Attributable kg by identity and fate before normalization | `epa-ap42-12-19`, `niosh-mild-steel-welding-2014`, `ec-pef-2021` |
| share_interval | electricity and shared loads | For each supply and matching interval, subtract uniquely metered direct quantities from the encompassing meter pool. Multiply the remaining pool by the target order's evidenced driver divided by the sum of eligible driver values over all included orders and activities. Assign and disclose any standby, other uses or unassigned remainder. Require nonnegative disjoint allocations and reconcile the sum before cohort normalization. Convert attributable kWh to MJ using the meter_energy rule. | cp_meters, cp_handover | attributed utility amount by supply and interval | `ec-pef-2021` |
| close_material | stock, constituents and physical balances | Reconcile opening stock and WIP plus net receipts with closing stock and WIP, material in accepted outputs, unused returns, and physically evidenced spent amounts, losses or residuals on the same material basis. Match part counts and material or documented constituent masses separately. Balance actual coating mass across deposited product, captured material, residual waste and direct releases where these are evidenced. Record the unclosed quantity and uncertainty separately. Check opening and closing balances across periods using the same lot and work-order IDs. | cp_title_stock, cp_handover, cp_consumable, cp_residual | state-matched custody and material reconciliations | `ec-pef-2021`, `titagarh-prospectus-2008` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| qa_gate | contract, custody and gate | Prove the separately priced service boundary and customer ownership of the principal input and completed output with order, title and payment records. Preserve linking identifiers between steel, components, site activities and first accepted handover. Record authority and evidentiary basis for each acceptance. | contract terms, paid fabrication invoice, stock issue, wagon register, acceptance and custody delivery records |
| qa_coverage | utility, material and residual data | Declare meter coverage and hierarchy, measurement accuracy, traceability, cohort fit, actual material representation, allocation sensitivity, missingness and boundary limitations. Use real supply shares and preserve chemistry or grade where relevant. Justify any tolerance from instrument and method uncertainty. Treat an unsupported zero, residual fate or missing measurement as an evidence gap. | invoices, calibration and time series, composition and custody records, balance error, treatment documentation and measured variability |
| qa_native | native exchange and background fit | Maintain gaps for any unverified service flow, material, elementary release or residual. Verify each identity, property, reference unit, geography, technology and provider. Check that the distinct service reference is compatible with the native items basis before linking it. | verified native direct records and site evidence of actual representation or documented limitations |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_applicability | order and route | Require the contract to establish retained customer ownership of principal steel and major components, customer title to completed output, and the distinct fee. Confirm newly made nonpowered open freight stock, one declared configuration and a plant gate. If title, fee or gate is ambiguous, hold applicability pending records. | `unsd-cpc-3-0-2025`, `unsd-isic4-3020`, `lok-sabha-wagon-orders-1993` |
| verify_count | reference_product and cohort | Require one service reference of 1 item. Reproduce N from unique first accepted handovers, the accepted configuration and signer authority. Check duplicates, cancellations, testing-only records, invoice and delivery timing, and cross-period opening and closing WIP. Reject zero denominators and administrative capacity equivalents. | `lok-sabha-wagon-orders-1993`, `lok-sabha-wagon-procurement-1995` |
| verify_reconciliation | metering, inventories and destinations | Reconcile quantities before normalization. Check assembly/component overlap, one assignment of inherited upstream burdens, traced steel and coating balances, energy normalization and pooled shares, rework and rejected wagon activities, conditional absences and distinct custody or treatment fates. Require one normalization for non-reference exchanges and report remaining differences. | `titagarh-prospectus-2008`, `ec-pef-2021` |
| verify_interpretation | evidence and intended use | Identify checks performed, unresolved scope, transfers and unsupported native links, and report evidence coverage. Reject a claim of a complete comparable service dataset if material activities, owner assignment or residual paths remain unknown. A site acceptance record establishes the counting event for this inventory. Environmental results confer no railway safety approval or authorization to operate. | `lok-sabha-wagon-procurement-1995`, `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Isolated paid fabrication contribution to a compatible customer wagon study, linked through matching physical custody evidence. |
| allowed_use | Environmental modelling with matching route, ownership, first handover gate, site conditions and count basis, with separate customer-material accounting. |
| excluded_use | Whole-wagon cradle-to-gate result, rail transport or vehicle use result, another wagon route, complete wagon transaction price, repair work, safety or conformity certification. |
| required_metadata | Contract, fee and title evidence; site and period; configuration; unique cohort and gate; utility and material mix; allocation and load coverage; WIP, custody and waste reconciliation; native links and boundary disclosure. |
| required_quality_disclosure | Sampling and stock basis, measurement and allocation uncertainty, unsupported values, unresolved identities or backgrounds, and exclusion or quantification of material transfers and treatment. |
| update_trigger | Change in contract ownership, fee scope, configuration, received form, fabrication or test boundary, utility mix, accepted gate, provider, residual route or modelling of inherited loads. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-2025 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 484. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Division 88 input and output ownership and service fee, and scope of the railway rolling-stock subclass. |
| unsd-isic4-3020 | official_guidance | UN Statistics Division, ISIC Rev. 4 class 3020 explanatory note. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/3020 | Nonpowered freight rolling stock, specialized parts and track fixture distinction. |
| lok-sabha-wagon-orders-1993 | official_guidance | Lok Sabha Debates, written answers, 21 December 1993, printed pp. 45–46. https://eparlib.sansad.in/bitstream/123456789/2964961/1/lsd_10_8th_21-12-1993.pdf | Historical free-issued steel and major equipment, delivered orders and distinct contracted fabrication charges. Figures in four-wheeler equivalents describe procurement only. |
| rdso-wagon-types | official_guidance | Indian Railways Research Designs and Standards Organisation, Revised Maintenance Manual for Wagons 2.0, ch. 4, §417, wagon type table. https://rdso.indianrailways.gov.in/uploads/CH-4%283%29.pdf | BOXN listed under open wagons and BCNA under covered wagons. Used for type distinction only. |
| lok-sabha-wagon-procurement-1995 | official_guidance | Lok Sabha Standing Committee on Railways, Sixteenth Report, Requirement, Procurement and Utilisation of Wagons, printed pp. 4–5, paras. 7–10. https://eparlib.sansad.in/bitstream/123456789/56617/1/railways_10_16_1995.pdf | Separately sourced Ministry components for assembly, builder-procured minor inputs and consumables, and inspections under the manufacturing contracts. |
| titagarh-prospectus-2008 | dataset | Titagarh Wagons Limited, Red Herring Prospectus, 11 March 2008, risk factors 3–4, printed p. xiii, and Stage 2 and Railway Wagon Process Flow, printed pp. 96–97. https://www.sebi.gov.in/cms/sebi_data/attachdocs/1295253858398.pdf#page=99 | Historical free issue and separate plant inputs. The issuer documents actual welding of the underframe, side wall and end body and joining in main fabrication; technique, shielding use and emissions remain order-specific. |
| cag-rail-freight-2014 | official_guidance | Comptroller and Auditor General of India, Management of Goods Trains in Indian Railways, Report No. 31 of 2014, §2.6.2, printed pp. 10–11. https://cag.gov.in/webroot/uploads/download_audit_report/2014/Union_Performance_Railways_Management_Goods_trains_31_2014_chapter_6.pdf | Independent manufacturer and direct procurement context, separate from railway workshop production. |
| epa-ap42-12-19 | official_guidance | [US EPA AP-42 §12.19, Electric Arc Welding](https://www.epa.gov/sites/default/files/2020-11/documents/c12s19.pdf#page=3) | §§12.19.1.2 and 12.19.2 and Tables 12.19-1/2 distinguish gas-shielded operation, particulate and metals, and generation versus capture. No table factor is applied. |
| niosh-mild-steel-welding-2014 | literature | [Keane et al., Profiling Mild Steel Welding Processes, 2014](https://stacks.cdc.gov/view/cdc/199706/cdc_199706_DS1.pdf) | Mild-steel arc welding trials show the influence of actual shielding, method and electrode on generated fume and manganese. Those observations supply no outdoor rate for a particular wagon plant. |
| ec-pef-2021 | official_guidance | European Commission Recommendation (EU) 2021/2279, Annex I, §§4.2 and 4.5. https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | Inventory accounting, multifunctionality, subdivision and relevant physical allocation. The PCR specifies site calculations. |
