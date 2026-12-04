---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.agricultural-and-forestry-machinery-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract shop manufacture of corn-header cross-auger assemblies

## 1. Scope and Applicability

Apply this PCR to separately paid workshop manufacture of a new, complete, removable cross-auger assembly for the gathering and feeding function of an identified corn harvesting header. Identify the header make and model, the ordered part and configuration revision, and the item's dedicated connection to that header from the part and acceptance records. Require the same executed order to show that the purchaser owns both principal physical inputs before conversion begins: the new steel core tube and either the preformed steel flight or the steel stock used to make it. Trace actual physical issue of each to the work order and its incorporation into the new assembly. A preformed flight can be bought by the purchaser or procured on its behalf, with documented purchaser title before conversion and physical issue before use. For workshop-made flight, apply the same requirements to its incoming steel stock. The purchaser retains title to the principal inputs, work in progress and completed assembly through handback. Close the service at the first documented unconditional purchaser-accepted workshop handback, with the assembly complete and uninstalled.

CPC 3.0 Division 88 covers outsourced conversion on another unit's physical inputs for a service fee when the provider does not own the output. Subclass 88771 refers to that rule. ISIC Rev. 4 class 2821 covers manufacture of harvesting machinery and sends conveyors for farm use to class 2816. Class 2814 covers mechanical power-transmission elements, including transmission shafts. The physical assembly qualifies as a harvester part under CPC 3.0 subclass 44129 by its documented in-header crop-feeding function and dedicated part identity. A separate material-handling conveyor remains outside even when used on a farm. A commodity shaft, tube, loose flight, or standalone cut, coating or machining service provides insufficient evidence of this assembly route. Merchant supply of an equivalent finished article belongs on the goods side. Whole headers, whole harvesters, other agricultural or forestry assemblies, food-processing equipment, repair and refurbishment are outside the scope. [unsd-cpc3-2025; unsd-cpc3-44129; unsd-isic4-2821; unsd-isic4-2816; unsd-isic4-2814; case-ih-corn-head]

BAS-Agro reports a completed order for new Ziegler corn-header assemblies. Its customer supplied a prior sample for part identification. Case IH independently identifies the cross-auger as a component of a corn header; Banghe distinguishes dedicated harvester assemblies within a wider offer that also includes general conveyors. Falcon offers full outsourced assembly, quotes complete builds and describes fit-up on actual customer-supplied shafts, pipes or tubes. SunfloroMash describes making parts on customers' metal at its harvesting-header business. These separate records support the technical route and a customer-stock commercial option. Apply it only when the executed order, its material and custody chain, an actual separately identified conversion charge, and its matching acceptance demonstrate the same new complete assembly. Neither a borrowed fit-up piece, an old sample, drawings, a quote alone nor a parts invoice establishes that conjunction. [bas-agro-ziegler-2026; case-ih-corn-head; banghe-harvester-auger; falcon-full-assembly; falcon-quote; sunfloromash-customer-metal]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.agricultural-and-forestry-machinery-manufacturing-services |
| classification_refs | CPC 3.0 Agricultural and forestry machinery manufacturing services, narrower. See the manifest and canonical mapping for the acceptance decision. |
| covered_products | Paid workshop manufacture of a complete new cross-auger assembly for an identified corn harvesting header, from purchaser-owned steel core tube and preformed flight or its steel stock, through first accepted uninstalled workshop handback. |
| excluded_products | Seller-owned goods, generic conveyor systems, commodity driving elements, loose flights, standalone metalworking, food-processing machinery, other parts and machinery, design, independent inspection, repair, installation, freight and field operation. |
| representative_product | Conversion service for one accepted dedicated cross-auger assembly of the declared corn-header configuration. |
| production_route | Identified purchaser-stock receipt, attributable fabrication and assembly, integral shop verification, then first unconditional accepted workshop handback. |
| market_state | Completed separately paid conversion service with continued purchaser title and documented first acceptance of the complete uninstalled assembly. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Complete the contracted manufacture of a new corn-header cross-auger assembly through accepted uninstalled workshop handback. |
| How much | Service for one accepted complete assembly of one declared configuration. |
| How well | The purchaser has unconditionally accepted the identified complete assembly. A signed or authenticated handback links the item to its order, header application and matched purchaser-issued stock. |
| How long or cycle | One workshop cycle from first documented qualifying principal-stock receipt through first eligible handback, including linked earlier fabrication attempts and pre-acceptance rework. |
| reference_flow_link | cross_auger_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract shop manufacture service for a first-accepted corn-header cross-auger assembly |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | executed work order and actual separately identified conversion charge; purchaser title from before conversion through handback and issued tube and flight-material lots; corn header make and model; dedicated part ID and configuration revision; workshop and observation period; unique assembly key; first complete uninstalled workshop handback with purchaser acceptance; closed cohort; residual routes and measurement coverage |

The count measures completion of the service. Record the physical handback and material custody in kg; the count supplies no default assembly weight. Use a native service-flow link only after confirming compatible identity, flow property and unit group.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count distinct eligible assembly keys once at first unconditional accepted workshop handback. A batch signature requires a complete matched item list. Pending inspection, conditional release, partial deliveries, later re-signatures and terminal rejects contribute zero accepted items. |
| net_custody | principal tube and flight material, physical assembly and steel residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated, traceable net weights with actual tare, excluding packaging and temporary fixtures. Record whole assembly weight, the portion traced to purchaser-owned tube and the portion traced to purchaser-owned flight material separately. Reconcile each material origin and recorded condition. |
| closed_cohort | normalized exchanges | Declared exchange property | Declared exchange unit | Use one workshop, one configuration and a closed order cohort with positive accepted count N. Match every numerator to that cohort over its full covered work history. Use actual intake and acceptance records across reporting periods. Divide once by N; quantities priced by kg, work hours or putative production yields do not establish service count. |
| metered_energy | purchased workshop electricity | Energy | kWh or MJ | Preserve measured units, intervals and source boundaries. Where conversion is required, use 1 kWh = 3.6 MJ and retain original readings. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First documented workshop custody receipt of purchaser-owned principal steel core tube or flight material under the identified work order. Record each principal input's physical issue before use. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Paid shop conversion on purchaser-owned steel tube and flight material to deliver a new complete dedicated corn-header cross-auger at first accepted handback, uninstalled. |
| recursive_input_rule | Keep intermediate fabrication, internal stock movements and pre-acceptance rework inside the workshop service. Carry the purchaser's tube and preformed flight or its underlying steel stock as separate traceable inputs and link each upstream supply once in the consuming study. A flight made in the workshop is an internal intermediate. |
| upstream_dataset_requirement | Match workshop energy, bought inputs and waste-treatment links to actual flow, method, place and period. In the consuming assembly study, link the principal stock as received and account separately for transport. When upstream preformed flight supply already includes its steel, avoid an additional steel-supply link for that same flight. |
| disclosure | Record start and disposal or return routes, retained title, service charge, identified configuration, full item and lot trace, signed workshop acceptance, covered activities, measurement coverage and material balance gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | executed work order | Apply only to a complete new dedicated cross-auger when the same executed order and its records prove purchaser title to the core tube and the preformed flight or its incoming steel stock before conversion, actual physical issue and incorporation of both principal inputs, continued purchaser title to work in progress and the finished assembly through first accepted handback, and a separately identified actual conversion charge. Independently evidenced contractor consumables and ancillary stock may be included in the inventory. A principal item that remains contractor-owned when conversion begins, a principal-stock sale bundled into the conversion charge, a fit-up sample or a parts invoice alone is insufficient. | unsd-cpc3-2025; unsd-cpc3-44129; bas-agro-ziegler-2026; falcon-full-assembly |
| b_shop | shop_conversion | Include documented internal receipt and handling, actual fabrication and assembly activity, attributable utilities and support, integral shop inspection, pre-acceptance rework and handling of site residuals. Exclude upstream manufacture, engineering or design services, external freight, independent inspection, installation, field use and post-acceptance warranty. If the recorded boundary bundles material offsite work inseparably, report the result incomplete for this workshop route. | falcon-full-assembly; banghe-harvester-auger; jrc-ilcd-2010 |
| b_gate | cross_auger_service | Use the first unconditional purchaser-accepted handback at the workshop for the complete uninstalled item. Retain matched release and acceptance identifiers and their timestamps. A dispatch-only record, an acceptance only after installation or in field use, or a partial shipment does not establish the gate. | bas-agro-ziegler-2026; jrc-ilcd-2010 |
| b_fates | purchaser material and site outlets | Track incorporated tube and flight material, usable return, contained scrap, terminal rejected material, captured residues, measured direct release and retained stocks by actual fate and material origin. A matched internal transfer or reused part stays inside the custody ledger, with a single ultimate fate. | unsd-cpc3-2025; jrc-ilcd-2010 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| shop_conversion | Contract shop conversion through first accepted workshop handback | required | Same-order pre-conversion title and physical issue for principal tube and flight material, continuous purchaser title, separate charge, dedicated new assembly and uninstalled first accepted handback are evidenced | Collect workshop activity and link purchase, custody and acceptance ledgers to each finished item | cross_auger_service |

### Process: Contract shop conversion through first accepted workshop handback (`shop_conversion`)

#### Inputs

##### Product flows

###### Purchaser-issued principal core tube (`owner_core_tube`)

Keep the actual tube grade, state and issue lot tied to the order and item records. A fit-up sample has a separate custody record and is not principal stock.

- Selected flow: Steel core tube
- Flow property / unit: Mass / kg
- Amount rule: Sum net external tube receipts physically assigned to the closed cohort across its covered cycle and divide by N. Include directly assigned earlier receipts once. Segregate unassigned and reserved future stock before normalization. Carry-forward and internal reissue create no new receipts.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `falcon-full-assembly`; `jrc-ilcd-2010`

###### Purchaser-issued preformed steel flight (`owner_preformed_flight`)

Use this card for an actual incoming preformed flight with documented purchaser title before conversion. Link its custody receipt and physical issue to the same executed order and assembly. If separately bought, retain the purchase record by or on behalf of the purchaser. If the workshop makes the flight, record each actual purchaser-owned incoming steel stock as a separate atomic exchange and the forming activity inside the workshop. Carry the resulting flight internally and apply the same ownership and issue evidence to its steel stock.

- Selected flow: Steel auger flight
- Flow property / unit: Mass / kg
- Amount rule: Sum the net externally received preformed-flight mass physically assigned to the closed cohort and divide by N. Account separately for actual returns and remaining stock. An internally formed flight does not create another intake.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `falcon-full-assembly`; `jrc-ilcd-2010`

###### Purchaser-issued steel stock for in-shop flight forming (`owner_raw_flight_steel`)

Use the actual purchaser-owned stock from which this shop forms the flight. Record each received form, grade and lot. The formed flight is internal. Use the preformed-flight card only for a separately evidenced external receipt.

- Selected flow: Steel stock for corn-header auger flight forming
- Flow property / unit: Mass / kg
- Amount rule: Net external receipts assigned to the closed cohort divided by N. Track usable returns and closing stock separately.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material_custody`
- Sources: `falcon-full-assembly`; `jrc-ilcd-2010`

###### Purchased workshop electricity (`shop_electricity`)

Use the actual grid supply and source interval. Distinguish nested meters, shared area services and feed to other jobs.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum directly measured and supported shared grid electricity attributable to the cohort and divide by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Steel welding wire issued to the work (`steel_welding_wire`)

Record the grade and form of the steel wire actually issued for covered welding. Distinguish stock and usable returns, metal deposited in the joint, unmelted waste and fume fates. Actual melt-consumed wire is a separate activity measurement.

- Selected flow: Steel welding wire
- Flow property / unit: Mass / kg
- Amount rule: Divide attributable wire drawn into work by N, including documented unusable discards and excluding usable returns and remaining stock.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `falcon-full-assembly`; `jrc-ilcd-2010`

###### Argon supplied for integral welding (`welding_argon`)

Use only for verified pure argon actually delivered for covered core-tube and flight joining. Identify any mixed supply separately.

- Selected flow: Argon
- Flow property / unit: Mass / kg
- Amount rule: Attributable net argon delivered to the covered welding, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_weld_source`
- Sources: `epa-ap42-electric-arc-welding`; `jrc-ilcd-2010`

#### Outputs

##### Product flows

###### Completed shop manufacture service (`cross_auger_service`)

The count comes from eligible first handbacks. Accepted order quantity divided by the matched N yields the normalized count.

- Selected flow: Contract shop manufacture service for a first-accepted corn-header cross-auger assembly
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-2025`; `bas-agro-ziegler-2026`

###### Purchaser's finished assembly handback (`owner_cross_auger`)

Return the complete physical assembly held for the purchaser. Use the handback as a custody transfer in the consuming assembly study.

- Selected flow: Corn-header cross-auger assembly
- Flow property / unit: Mass / kg
- Amount rule: Sum actual net physical handback mass of matched accepted items and divide by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `bas-agro-ziegler-2026`; `jrc-ilcd-2010`

###### Usable purchaser tube returned (`usable_tube_return`)

Account for usable stock handed back to the purchaser and retain acceptance into that stock ledger. Offcuts transferred as scrap use the waste outlet.

- Selected flow: Reusable steel core tube
- Flow property / unit: Mass / kg
- Amount rule: Sum the net mass returned as usable attributable core-tube stock and divide by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

##### Waste flows

###### Discarded steel tube offcuts (`tube_offcut_waste`)

Use for offcuts transferred to a documented waste recipient. Identify the purchaser source lot where traceable.

- Selected flow: Steel tube offcut waste
- Flow property / unit: Mass / kg
- Amount rule: Sum the net mass of attributable discarded tube offcuts transferred through the evidenced outlet and divide by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Segregated steel offcuts from flight forming (`flight_trim_scrap`)

Use for separately transferred waste from actual flight forming or trimming. Trace its flight lot. Keep usable returns, mixed scrap and tube offcuts in their actual fates without repeating included masses.

- Selected flow: Steel flight-forming offcut waste
- Flow property / unit: Mass / kg
- Amount rule: Measured net mass of distinct flight-offcut waste transfers attributed to the cohort divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material_custody`
- Sources: `falcon-full-assembly`; `jrc-ilcd-2010`

###### Whole rejected assembly sent to scrap (`rejected_assembly_scrap`)

Use where a terminal reject leaves whole to the documented waste recipient. If it is dismantled inside the workshop, record only the actual resulting outlets.

- Selected flow: Rejected steel cross-auger assembly scrap
- Flow property / unit: Mass / kg
- Amount rule: Sum actual whole terminal-reject net mass transferred to scrap from this cohort and divide by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Separately transferred unmelted welding wire waste (`unmelted_wire_waste`)

Use for identifiable discarded unmelted steel wire separately transferred from the covered weld work. Account for usable returns or wire included in another weighed waste shipment at its actual fate.

- Selected flow: Unmelted steel welding wire waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable independently weighed net waste transfer divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_weld_source`
- Sources: `epa-ap42-electric-arc-welding`; `jrc-ilcd-2010`

###### Captured steel fabrication dust (`captured_steel_dust`)

Use where a capture system collects identifiable steel fabrication dust that leaves for a verified route. Keep dust still held in the site inventory.

- Selected flow: Captured steel fabrication dust waste
- Flow property / unit: Mass / kg
- Amount rule: Sum net captured dust transferred out of the workshop and attributable to the cohort, and divide by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

##### Elementary flows

###### Measured ambient particulate release (`pm10_air`)

Use only when evidence identifies an actual outdoor release of the specified particle fraction. Retained steel dust and filter solids stay with their own destination. Reconcile any constituent measured within the same PM10 mass before aggregating particulate totals.

- Selected flow: Particulate matter, PM10
- Flow property / unit: Mass / kg
- Amount rule: Sum the attributable released PM10 mass from compatible monitored sources and observation periods, and divide by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `jrc-ilcd-2010`

###### Particulate manganese from welding released to ambient air (`welding_manganese_air`)

Use for particulate manganese measured on an Mn mass basis at the final outdoor outlet of integral fit-up or joining welds. Match the measured fraction, base steel, wire, operating state and extraction. A total Mn result does not identify a particular compound. Keep workplace sampling and captured solids separate.

- Selected flow: Particulate manganese as Mn to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable verified released particulate Mn mass divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_weld_source`
- Sources: `epa-ap42-electric-arc-welding`; `jrc-ilcd-2010`

The inventory is open to evidenced site-specific exchanges. Enter actual ancillary stock, each shielding gas, fuel, coating, cleaning input, water, packaging and environmental outlet individually where applicable. Include applicable shared workshop support such as extraction, lighting and compressed-air supply. When a utility is generated within the boundary, inventory the supplying resources without billing the internally delivered utility again as a purchased exchange. Identify genuine contractor ancillary stock and consumables as separate exchanges with their own procurement and issue records. Enter returned owner flight stock and discarded flight residues by actual material and fate in separate exchanges where applicable. Retain independently collected records for unlinked exchanges until native identities are confirmed. Use zero only for evidenced non-occurrence.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | shop_conversion | Subdivide by order, item and activity first. Include directly traceable setup, shop standby attributable to the order, repeated integral inspection, rework and terminal failures attributable to a closed cohort. A cohort with no eligible acceptance cannot produce a normalized service inventory; keep its work and residuals traceable. | jrc-ilcd-2010 |
| a_shared | shared supply and monitored sources | Reconcile the source total and subtract nested or directly assigned amounts before allocating the common remainder. Use a measured causal driver across all users in the interval, such as recorded active time multiplied by observed electrical load for mixed equipment use. Keep standby, missing coverage and material unassignable portions visible. Retain the original source total, driver quantities and applied share. | jrc-ilcd-2010 |
| a_custody | physical assembly and steel outlets | Link each purchaser-owned principal supply, the finished assembly transfer and the shop service once in the consuming study. For in-shop flight manufacture, link the incoming steel stock upstream and include formation in the shop service; for preformed flight, link the incoming flight as purchased. Usable purchaser returns and waste transfers alone create no separately valued co-product or recycling credit. Prove any distinct beneficial output and its receiving use, then state the study's applicable treatment approach and justify any allocation. Use the actual conversion charge for qualification, without treating it as a default shared-burden driver. | unsd-cpc3-2025; jrc-ilcd-2010 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Keep source ledgers independently of native exchange linkage. Join by workshop, executed order line, issue lot, unique assembly key and cohort.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_acceptance | shop_conversion | dedicated configuration, title, fee and counted service | executed work order, material issue, charge and acceptance ledger | Order and charge line, title clause and effective time, principal tube and preformed-flight or raw-steel lot, purchase and physical issue references, header make and model, dedicated part revision, item key, start time, release, acceptance site, time and state, attempt and rework keys | Link procurement and issue for both principal inputs to the executed order, verify purchaser title before conversion and through first acceptance of the same complete uninstalled item, and verify the actual service charge separately. Trace all attempts and resolve reservations | item | Each receipt, attempt, state change and handback | Full covered order cohort including earlier attempts | Workshop custody and acceptance points | Count unique qualifying first acceptances once; retain partial, held and rejected dispositions | Executed agreement, title-transfer and purchase evidence where applicable, lot receipts and issues, separate charge, assembly trace and authenticated acceptance |
| cp_material_custody | shop_conversion | origin-specific input, stocks, physical handback and residual steel | custody, net weighing and disposition ledger | Origin, ownership, material condition, tube and flight-material lots, separate ancillary stock identity, order and item key, calibrated device, gross and actual tare, receipts, carry-in, unused returns, installed portion, whole assembly and closing holdings | Use observed net mass or traceable weigh records. Reconcile tube and flight material separately by origin through assembly, internal forming and actual residual fates. Keep genuinely ancillary provider material separately identifiable. Close origin-specific balances and report full physical handback mass separately. | kg | Each movement and cohort reconciliation | Full cycle with opening and closing holdings | Shop stores, fabrication, workshop handback and site waste gate | per reference flow | Scale check, actual tare, material genealogy, transfer and destination records |
| cp_shop_resources | shop_conversion | measured utilities, support and supplies | supply meters, usage logs and job stock records | Site, source, interval, meter parent and child, observed duty and load, competing users and standby, supply lot, stock changes and covered job activities | Match job and source intervals. Separate direct reads and reconcile the allocated remainder with all users. Verify actual net consumable issues and purchased or internal supply routes | kWh, MJ or kg as recorded | Each source interval and material issue or stock close | Covered work and linked earlier attempts, including observed shared intervals | Fabrication, assembly, integral shop verification and attributable shop support | Preserve direct totals, attributed residual shares, original source totals and unassigned amounts | Meter map and calibration, read logs, supply invoices, issue and return evidence, observed driver |
| cp_weld_source | shop_conversion | Actual weld inputs and particulate Mn release | Weld, supply and outlet records | Order, technique, base steel, filler form and grade, wire and shielding use, control and capture state, outlet, sampled fraction, Mn concentration or mass, discharged air volume, interval and detection limits | Link active work, reconciled supply and measured final outlet to the same cohort. Record separate capture and discard transfers. | kg, mg/m3 and m3 or source gas unit | Each issue, covered operation and sampled interval | Closed cohort and matched intervals | Covered core-tube and flight welds and actual final outlet | per reference flow | Weld record, supply evidence, sample and outlet match, receiver and allocation evidence |
| cp_outlet | shop_conversion | waste, captured matter and direct releases | disposition, source monitoring and receiver ledger | Job or applicable source, date and observation coverage, measured material and compartment, particle fraction, quantity and unit, actual destination, detection limit, treatment route | Record each physical outward transfer with receiver. Use monitored release mass or compatible discharge volume and concentration for an actual direct outlet | kg, mg/m3 or m3 as recorded | Each outward transfer and observed source interval | Covered activities and compatible measured source periods | Workshop waste gate, capture point and outdoor release point | Assign each net amount once to its real fate and show unmeasured or shared portions separately | Destination or treatment record, net quantity, source map, monitoring and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_count | cross_auger_service | N is the number of distinct complete uninstalled assemblies first unconditionally accepted at the workshop in the eligible cohort. Reject repeat counts from lot and item documents. | cp_order_acceptance | N and itemized first acceptance ledger | bas-agro-ziegler-2026; unsd-cpc3-2025 |
| c_custody | principal tube and flight material and physical assembly | For each origin, including the principal tube and preformed flight or its underlying steel stock, reconcile opening tracked stock and work in progress plus net receipts against the corresponding mass in accepted handbacks, usable returns, whole rejects, individual wastes, captured or documented emitted loss, and closing tracked stock and work in progress. Report any unclosed difference against measurement uncertainty. Record actual whole assembly net weight separately. | cp_order_acceptance; cp_material_custody; cp_outlet | Origin-specific balance, separate physical handback quantity and unresolved difference | falcon-full-assembly; jrc-ilcd-2010 |
| c_share | attributable workshop resources and outlet sources | For each source interval, subtract directly assigned or nested amounts from the source total once. Add the cohort's direct amounts to the shared remainder multiplied by its evidenced share of all eligible driver quantities. Carry missing, unsupported or unassigned portions separately. | cp_order_acceptance; cp_shop_resources; cp_outlet | Attributable quantities and interval reconciliation | jrc-ilcd-2010 |
| c_release | pm10_air | Sum observed released mass or use concentration multiplied by actual discharged volume for the same particle fraction, compatible physical conditions and measurement interval, with explicit unit conversion. Report unmonitored time and detection limits separately. | cp_outlet | Attributable direct release mass and observation coverage | jrc-ilcd-2010 |
| c_weld_quantities | steel_welding_wire, welding_argon, unmelted_wire_waste, captured_steel_dust and welding_manganese_air | Wire draw is attributable opening stock plus issues less closing stock and usable returns. Record unmelted discards separately from melt-consumed wire. Determine actual argon from metered delivery or a reconciled net-mass supply balance. Use verified density on matching conditions to convert gas volume when needed. For Mn use monitored mass or matching Mn concentration times discharged air volume, converting mg to kg. Count each actual transfer once. Identify overlapping PM10 and Mn observations without adding contained Mn again to total particulate mass. Keep unsupported chemistry and unmonitored periods unresolved. | cp_weld_source; cp_shop_resources; cp_outlet | Attributable kg by exchange before normalization | epa-ap42-electric-arc-welding; jrc-ilcd-2010 |
| c_normalize | all foreground exchange rows | Divide each matched eligible cohort quantity by positive N exactly once and retain its numerator and base unit. Normalize the service count to one item, with physical exchanges expressed in their individual units. | cp_order_acceptance; cp_material_custody; cp_shop_resources; cp_outlet; cp_weld_source | Inventory per accepted service item and auditable numerator ledger | jrc-ilcd-2010 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_commercial | service applicability and product identity | Require contemporaneous evidence for the same executed order: new dedicated assembly, traceable issue and incorporation of both principal inputs, purchaser title before conversion through first eligible workshop handback and an actual separately documented conversion charge. | Executed agreement, procurement and title evidence for both principal inputs, separate charge, issue lots and component genealogy, identified part and authenticated handback |
| dq_cohort | count and measured mass | Reconcile all assigned attempts and fates before using the accepted count. Track retained unused stock and segregated unfinished work. Where material or activity cannot be separated from an unresolved open cohort, disclose the shared gap and withhold completeness. | First acceptance ledger, order status and reconciled net weights, material genealogy and job records |
| dq_sources | electricity, supplies and outlets | Reconcile source intervals, exclude duplicate nesting, identify the actual residual recipient and state monitoring gaps and measurement uncertainty. Distinguish evidenced absence, below detection, measured quantity, supported calculation and missing data. | Source boundaries, matched meters and logs, record coverage, receiver and monitoring evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | executed work order | Check the new complete assembly's documented dedication to an identified corn harvesting header. Verify that the same executed order links both principal inputs to actual pre-use issue and incorporation, with purchaser title before conversion and through first accepted handback, and an actual separate conversion charge. Verify purchased flight title and physical issue, or the corresponding evidence for internally formed flight stock. A bundled sale of a principal component as part of the conversion charge falls outside this route. | unsd-cpc3-2025; unsd-cpc3-44129; unsd-isic4-2821; bas-agro-ziegler-2026; falcon-full-assembly |
| v_gate | cross_auger_service | Verify one first eligible handback per item, positive N, one declared configuration and workshop cohort, and inclusion of attributable pre-acceptance efforts. Cross-check the tube and flight-material lots, executed order line and actual acceptance record. | bas-agro-ziegler-2026; jrc-ilcd-2010 |
| v_balance | physical custody, resources and outlets | Check finite quantities on the matching cohort basis, one division by N, origin-specific closure, separate physical handback mass, exclusive residual and stock fate, and non-overlapping shared source allocation. Leave an unexplained difference or unobserved material outlet visible as a gap. | jrc-ilcd-2010 |
| v_native | exchange identity and dataset comparison | Confirm native identities against actual commodity or service definition, quantitative property, units, direction and outlet compartment before claiming a linked native model. Compare only like configuration, recorded route, gate, measurement coverage and allocation. | unsd-cpc3-44129; jrc-ilcd-2010 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Link documented workshop conversion to the purchaser's wider header or assembly study, with upstream steel, transport, installation and subsequent life cycle stages linked separately. |
| allowed_use | Retrospective foreground accounting for the same paid workshop manufacture route, with witnessed purchaser title, dedicated assembly and complete matching work and custody records. |
| excluded_use | Inventory for seller-supplied parts, another assembly, the whole header or harvester, engineering and production instructions, field or maintenance guidance, or regulatory compliance evidence. |
| required_metadata | Executed order, actual conversion charge, continuous title from before conversion through handback, procurement and issue of the principal tube and flight material, both lots and incorporation, header and assembly identity, shop and cohort, accepted item keys and gate, weights and allocation records, coverage, residual route and destination. |
| required_quality_disclosure | The public sources establish part identity, technical feasibility and available sourcing options. They supply no transferable range for assembly mass, resource use, yield, waste or emission and do not disclose an executed same-order trail for the complete customer-stock case. Disclose actual coverage, uncertainty, open balances and pending native identities. |
| update_trigger | Changed part dedication or configuration, principal stock and title, pricing scope, site and work route, acceptance gate, measurement basis, source coverage, allocation or residual destinations. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 229, 473 and 483](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Harvester-part subclass, Division 88 conditions and subclass 88771. |
| unsd-cpc3-44129 | official_guidance | [UNSD, CPC 3.0 subclass 44129](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/44129) | Physical harvesting-machine parts, including the dedicated assembly by documented application. |
| unsd-isic4-2821 | official_guidance | [UNSD, ISIC Rev. 4 class 2821](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2821) | Harvesting machinery and exclusion of farm conveyors. |
| unsd-isic4-2816 | official_guidance | [UNSD, ISIC Rev. 4 class 2816](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2816) | Independently classifiable lifting and handling equipment, including conveyors and their dedicated parts. |
| unsd-isic4-2814 | official_guidance | [UNSD, ISIC Rev. 4 class 2814](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2814) | Transmission shafts and other generic power-transmission elements. |
| case-ih-corn-head | literature | [Case IH, C500 Series Corn Heads](https://www.caseih.com/en-us/unitedstates/products/harvesting/c500-series-corn-heads) | Cross-auger relation to the corn header as a distinct component. |
| bas-agro-ziegler-2026 | literature | [BAS-Agro, Corn Header Auger Shafts, 28 August 2026](https://bas.ua/en/posts/category/news/corn-header-auger-shafts) | Completed new assemblies for a specific Ziegler corn header. An old specimen was supplied for fit; commercial title and fees for stock and new assemblies are undisclosed. |
| banghe-harvester-auger | literature | [Zhenjiang Banghe Screw Manufacturing, Auger Shafts & Assemblies](https://www.banghe.com.cn/product/154.html) | Actual manufacturer distinguishes dedicated harvester assemblies among several distinct product applications. |
| falcon-full-assembly | literature | [Falcon Industries, Custom Auger Screw Manufacturing and Assembly](https://falconindustries.com/products/screw-auger-flights/) | Full outsourced build and fit-up with actual customer-provided core components. An offer for multiple applications does not establish any particular executed corn-header order. |
| falcon-quote | literature | [Falcon Industries, Request a Quote](https://falconindustries.com/request-a-quote/) | Supplier quotes complete custom assemblies and requests stock identity. A quote does not establish actual payables or title. |
| sunfloromash-customer-metal | literature | [SunfloroMash, Harvesting Headers and Steel Processing Services](https://sunfloromash.com/en/) | Separate first-party evidence of fabrication from customer metal at a harvesting-header business. |
| epa-ap42-electric-arc-welding | official_guidance | [US EPA, AP-42 §12.19, Electric Arc Welding](https://www.epa.gov/sites/default/files/2020-11/documents/c12s19.pdf) | §§12.19.1–2 and Tables 12.19-1–2 distinguish shielding, consumables and elemental particulate by process. No site release rate is inferred. |
| jrc-ilcd-2010 | official_guidance | [European Commission JRC, ILCD Handbook, Detailed Guidance, §§7.4 and 7.9](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | Foreground inventory, extent and completeness, subdivision, physical allocation and data quality. |
