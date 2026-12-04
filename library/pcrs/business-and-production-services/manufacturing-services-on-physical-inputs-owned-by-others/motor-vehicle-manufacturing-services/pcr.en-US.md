---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.motor-vehicle-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Final assembly service for new passenger minivans from customer-owned assemblies

## 1. Scope and Applicability

Use this PCR for separately paid factory final assembly of a new conventional internal-combustion passenger minivan from the customer's consigned major physical assemblies. The customer must own the principal prepared assemblies and retain title through their conversion into the complete vehicle and its first accepted handback. The declared route receives an already painted body assembly and prepared powertrain components at the final-assembly gate. A model may contain gasoline or diesel configurations, but each resource intensity must use a separately defined, comparable cohort.

Magna's third-quarter 2003 filing names Voyager among the programs using consigned third-party components and a value-added assembly fee. Its annual report records 39,835 and 14,737 Voyager units assembled on that basis in 2003 and 2002 respectively. DaimlerChrysler independently reports the transfer of Voyager production in Graz to Magna Steyr under an assembly contract. The OEM's minivan description supports the product family. These records support the existence of the assembly route at program level. Use the actual order to verify the legal title of the finished vehicle, ownership and state of received assemblies, the separately paid fee and first acceptance of each vehicle. Public program totals cannot supply a study denominator or inventory intensity.

Exclude vehicle sales, commercial buses and trucks, body-only work (including body manufacture on a bus chassis), parts or powertrain manufacture sold separately, battery-electric and hybrid programs, assembly starting with an unpainted body, and work on used vehicles. Independent engineering, standalone inspection or testing, regulatory certification, transport after handback and vehicle operation are outside the service. A licensed design, customer tooling, financing or control of a brand cannot substitute for physical ownership.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.motor-vehicle-manufacturing-services |
| classification_refs | CPC 3.0 88811 Motor vehicle manufacturing services, narrower scope under division 88. ISIC Rev. 4 class 2910 corroborates the whole-vehicle activity. CPC 3.0 49113 identifies the distinct passenger vehicle goods class. |
| covered_products | Paid first factory final assembly of one complete new ordinary conventional combustion passenger minivan from principal customer-owned prepared assemblies, with continuing customer title. |
| excluded_products | Complete vehicle sales, commercial bus and truck assembly, separate body or component production, repair and refurbishment, engineering, certification, transport and vehicle use. |
| representative_product | Final assembly of one new passenger minivan from consigned prepared assemblies, exemplified commercially by the Voyager program subject to order-level qualification. |
| production_route | Receipt of identified already painted body assembly and prepared principal mechanical assemblies, substantive whole-vehicle final assembly, in-scope checks and corrections, and first accepted factory handback. |
| market_state | A paid completed assembly service and a physically handed-back customer-owned new vehicle, recorded separately. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Factory final assembly service from consigned major prepared assemblies through first accepted handback of a complete new conventional combustion passenger minivan. |
| How much | One service item for one unique qualifying minivan first accepted and handed back. |
| How well | The authorized customer recipient accepts the identified complete new minivan under the order's agreed configuration and release criteria, with applicable pre-release exceptions closed. |
| How long or cycle | From documented receipt at the final-assembly gate until first accepted factory handback, including attributable holds, checks and rework. Confirm distinct fee settlement retrospectively without moving the first handback date. |
| reference_flow_link | assembly_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Final assembly service for one first-accepted customer-owned conventional combustion passenger minivan |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | order and unique vehicle identifier; customer and continuing legal title to principal assemblies and completed vehicle; separately settled assembly fee; factory final-assembly perimeter and reporting period; new minivan configuration and fuel type; received body coating and principal assembly state; in-scope release checks and rework; first authorized acceptance and factory handback; physical mass basis and retained-fluid state; metered coverage; allocation and residual fate |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_count | assembly_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each uniquely identified minivan once at its first accepted handback with matching title and a separately settled assembly fee. Reinspection, repeat custody transfers and payment postings add no items. |
| physical_mass | Consigned arrivals and physical handback | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Determine net measured physical mass by matched verified scale records with tare and removable shipping fixtures excluded. Record the as-received and handback fluid state, including fuel remaining at handback. Keep measured mass independent of the count of paid services. |
| electrical_energy | Electricity | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | kWh, MJ | Preserve meter kWh for reconciliation and convert once for an MJ flow using 1 kWh = 3.6 MJ. Match the facility supply interface and metering perimeter. |
| fuel_mass | Factory gasoline or diesel | Mass | kg | Keep purchased or issued fuel, fuel consumed inside the gate, fuel drained or returned and fuel retained in the released vehicle separately reconciled by fuel type. If the record is volumetric, use measured or documented lot density at the recorded conditions and retain the conversion evidence. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Receipt for a paid final-assembly order of one identifiable new principal assembly set, including the customer's already painted body assembly and prepared powertrain components, at the declared factory final-assembly gate. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Final factory assembly of a new ordinary combustion passenger minivan and first accepted physical handback under continuing customer title. |
| recursive_input_rule | Attribute a returned, replaced or reissued principal assembly and a repeat check to its original or documented recipient order. Reconcile stock and work in progress across the intake and handback periods and avoid repeating either the component intake or the accepted service. |
| upstream_dataset_requirement | Maintain physical custody exchanges for the received assemblies and the finished minivan. In the customer's wider vehicle model, link production and delivery of these assemblies once, at their actual received condition. In the conversion inventory include attributable site operations and linked backgrounds for actual provider inputs and assigned waste treatment. |
| disclosure | Declare the receipt and acceptance gates, title and fee evidence, body coating and assembly completeness, factory fuel movements and actual in-gate consumption, separated utility perimeter, staged and reworked jobs, residual recipients and incomplete measurements. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_eligibility | minivan_final_assembly | Join the same order's title terms, consignment receipts, finished vehicle ownership record, separate paid assembly line and first authorized acceptance and handback. Customer-supplied parts with assembler title to the output before delivery, or a purchase of principal inputs by the assembler, disqualify the service. An order with ambiguous ownership or an inseparable sale remains outside the eligible cohort. | unsd-cpc3-2025, magna-voyager-q3-2003, magna-assembly-2024, fisker-magna-2021, nio-jac-2022 |
| b_incoming_state | minivan_final_assembly | Record the prepared body as already painted at receipt, and record which components arrived attached and which arrived separately. Require substantive assembly of a whole new vehicle. Exclude upstream stamping, body construction, main coating and engine or transmission production, including when such work is on the same campus. Intake or handling of an already complete vehicle is ineligible. | unsd-isic4-2910, eu-car-manufacturing-bemp-2019, unsd-cpc3-passenger-goods |
| b_gate | assembly_service | Include matched receiving and staging, the final assembly line, internal moves, ordinary contractual completion checks and attributable correction before the first authorized acceptance and physical handback. A signed or equivalent customer release and a physical custody record must identify the same vehicle. Show storage after handback, distribution, in-use fuel and end of life separately. | unsd-cpc3-2025, daimlerchrysler-voyager-2002, ghg-protocol-product-2011 |
| b_energy | Factory electricity and test fuel | Within the declared gate include directly attributable final-line, in-boundary staging, check and rework energy. Separate coating booths, ovens and unrelated service areas from common meters before attribution. Record the measured in-factory fuel consumed in matched movement or checks. Carry retained fuel as mass in the delivered vehicle and record its transfer without assigning later combustion to the service. Keep standalone regulatory tests and off-site driving outside this gate. | eu-car-manufacturing-bemp-2019, ghg-protocol-product-2011 |
| b_fates | Custody, rework and residuals | Reconcile unused or rejected owner assemblies, sustained work in progress and actual loss separately from complete accepted returns. Document responsibility and destination for each actual waste stream, and link its treatment once where it falls to the service. A continued storage entry is an open stock balance. | unsd-cpc3-2025, ghg-protocol-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| minivan_final_assembly | Factory final assembly and first accepted handback | required | Documented painted-body intake, the qualifying factory perimeter, continuous customer title and the matched release cohort. | foreground | assembly_service |

### Process: Factory final assembly and first accepted handback (`minivan_final_assembly`)

Keep legal ownership, physical movements and charges as separately auditable records. Record one atomic row for each actual separately received assembly, provider input, waste or direct emission. An assembly's received mass includes parts that arrive attached. In addition to the representative rows below, record any actual ancillary part, adhesive, fluid, supplied packaging material, final-line heat, wastewater or direct emission as its own exchange with the real identity, site amount and destination or compartment. A linked supply background can cover electricity generation burdens. The line inventory records its actual attributed use. Published program evidence provides no transferable line-utility, issue, waste, emission or residual-fuel quantities.

#### Inputs

##### Product flows

###### Received pre-painted body and chassis assembly (`painted_body_in`)

Use this physical flow where the consigned assembly includes the coated body and chassis in the received assembly state. If the configuration uses a distinct body-only or chassis-only intake, record the actual separate identity rather than this combined flow.

- Selected flow: Coated or painted body and chassis assembly `266d5ac4-bae7-4853-8b34-c8f780077713`
- Flow property / unit: Mass / kg
- Amount rule: Matched received net mass assigned to the cohort, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_custody`
- Sources: `unsd-cpc3-2025`, `eu-car-manufacturing-bemp-2019`

###### Consigned prepared gasoline engine (`gasoline_engine_in`)

Record the separately received gasoline engine when required by the declared configuration. Where it is already included in a received powertrain assembly, use the actual whole assembly identity and mass.

- Selected flow: Prepared gasoline engine for a passenger minivan
- Flow property / unit: Mass / kg
- Amount rule: Matched received net mass assigned to the cohort, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-2025`

###### Consigned prepared diesel engine (`diesel_engine_in`)

Use for a separately received diesel engine in the declared diesel configuration. If delivered as part of an already assembled powertrain, record the actual received assembly once.

- Selected flow: Compression-ignition internal combustion piston engines, of a kind used for the propulsion of vehicles other than railway or tramway rolling stock `2bc283a7-36f3-40f7-9e15-54851b888d33`
- Flow property / unit: Mass / kg
- Amount rule: Matched received net mass assigned to the cohort, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_custody`
- Sources: `unsd-cpc3-2025`, `chrysler-voyager-minivan-2005`

###### Separately received transmission (`transmission_in`)

Record a consigned prepared transmission only when it is physically received separately from the engine or whole powertrain assembly.

- Selected flow: Passenger-minivan transmission assembly
- Flow property / unit: Mass / kg
- Amount rule: Matched received net mass assigned to the cohort, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-2025`

###### Attributed medium-voltage grid electricity (`mv_electricity_in`)

Use this flow only for a verified compatible medium-voltage supply interface. Attribute final-line readings to that actual supply and reconcile the metering perimeter, including any in-boundary distribution loss once. Use separate matching flows for other supply types. The selected flow records delivered electricity in MJ using its native reference property Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (slot 0). For a concrete dataset, use 1 native MJ per 1 MJ of attributed metered electrical energy only after verifying that the target exchange or adapter preserves the delivered-MJ amount at the same supply interface and retains the native property. Document that mapping or leave the native exchange link unresolved.

- Selected flow: Electricity, alternating current (medium voltage, 1-35 kV grid supply) `c07611c7-3863-50ed-9836-29e12103149a`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Verified attributed electricity converted once from kWh to MJ, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_utilities`
- Sources: `eu-car-manufacturing-bemp-2019`, `ghg-protocol-product-2011`

###### Gasoline added within the factory boundary (`gasoline_in`)

Record actual attributable factory additions for the matching fuel type, net of any amount returned to usable stock. Track handback fuel, actual combustion and evidenced non-combustion losses separately.

- Selected flow: Motor gasoline
- Flow property / unit: Mass / kg
- Amount rule: Divide actual attributable factory fuel additions in kg, net of reusable returns, by the matched positive first accepted vehicle count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghg-protocol-product-2011`

###### Diesel added within the factory boundary (`diesel_in`)

Record actual attributable factory additions for the matching fuel type, net of any amount returned to usable stock. Track handback fuel, actual combustion and evidenced non-combustion losses separately.

- Selected flow: Motor diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Divide actual attributable factory fuel additions in kg, net of reusable returns, by the matched positive first accepted vehicle count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghg-protocol-product-2011`

#### Outputs

##### Product flows

###### First accepted paid final assembly service (`assembly_service`)

The reference output counts the service that reaches first acceptance, documented handback and verified separate settlement. The physical vehicle is a distinct custody exchange.

- Selected flow: Final assembly service for one first-accepted customer-owned conventional combustion passenger minivan
- Flow property / unit: Number of items / item
- Amount rule: 1 item.
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-2025`, `magna-voyager-q3-2003`

###### Physical handback of the accepted new minivan (`minivan_custody_out`)

Record the owner's physically returned vehicle linked to the same first acceptance and unique vehicle identifier. Net mass includes the declared fluid state and excludes removable transport equipment and packaging.

- Selected flow: Complete new conventional combustion passenger minivan
- Flow property / unit: Mass / kg
- Amount rule: Sum measured net mass at first accepted handback for the matched cohort, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-passenger-goods`, `unsd-cpc3-2025`

###### Unused pre-painted body and chassis returned to the owner (`painted_body_return`)

Use when an unused assembly of the same confirmed body-and-chassis identity is physically returned as usable stock. Rejected material declared waste requires its own waste identity and discharge record.

- Selected flow: Coated or painted body and chassis assembly `266d5ac4-bae7-4853-8b34-c8f780077713`
- Flow property / unit: Mass / kg
- Amount rule: Actual net mass returned as usable stock attributed to the matched cohort, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_fates`
- Sources: `unsd-cpc3-2025`, `ghg-protocol-product-2011`

##### Waste flows

###### Discarded corrugated packaging board (`corrugated_board_waste`)

Include separately weighed corrugated paperboard discarded from eligible final-assembly intake or staging. Keep reusable packaging and its return in the custody ledger.

- Selected flow: Waste corrugated paperboard
- Flow property / unit: Mass / kg
- Amount rule: Measured net board mass attributed to the matched cohort, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghg-protocol-product-2011`

###### Segregated discarded steel fasteners (`steel_fastener_waste`)

Include only demonstrably segregated steel fasteners discarded during eligible final assembly or pre-release correction. Verify actual receiver and treatment responsibility.

- Selected flow: Waste steel fasteners
- Flow property / unit: Mass / kg
- Amount rule: Measured net steel fastener mass attributed to the matched cohort, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ghg-protocol-product-2011`

##### Elementary flows

###### Direct fossil carbon dioxide to air from in-gate vehicle fuel use (`factory_fossil_co2`)

Attribute fossil CO₂ to fuel actually burned during in-gate checks and moves. Resolve the fossil share when the physical fuel blend contains biogenic carbon. Count neither fuel carried over in the tank nor exhaust from post-gate use.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified discharged species mass in kg by the matched positive first accepted vehicle count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tailpipe`
- Sources: `epa-mobile-combustion-2023`

###### Biogenic carbon dioxide from in-gate vehicle exhaust (`factory_biogenic_co2`)

Record only the evidenced biogenic CO₂ from the fuel actually burned, such as the biogenic carbon in a verified ethanol or biodiesel blend. Separate it from fossil CO₂ and preserve the calculation basis.

- Selected flow: Carbon dioxide, biogenic, to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified discharged species mass in kg by the matched positive first accepted vehicle count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tailpipe`
- Sources: `epa-mobile-combustion-2023`

###### Methane from in-gate vehicle exhaust (`factory_tailpipe_methane`)

Quantify actual gasoline or diesel exhaust methane by matched engine configuration, duty and operating control. Use distinct evidence for any unburned fuel vent, leak or spill.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified discharged species mass in kg by the matched positive first accepted vehicle count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tailpipe`
- Sources: `epa-mobile-combustion-2023`, `epa-moves-light-duty-2026`

###### Nitrous oxide from in-gate vehicle exhaust (`factory_tailpipe_nitrous_oxide`)

Quantify the actual mass of nitrous oxide for verified engine events with compatible fuel, engine and aftertreatment coverage.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified discharged species mass in kg by the matched positive first accepted vehicle count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tailpipe`
- Sources: `epa-mobile-combustion-2023`, `epa-moves-light-duty-2026`

###### Carbon monoxide from in-gate vehicle exhaust (`factory_tailpipe_carbon_monoxide`)

Report material carbon monoxide with evidence covering the actual event, including applicable starts and idle and final outlet controls.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified discharged species mass in kg by the matched positive first accepted vehicle count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tailpipe`
- Sources: `epa-moves-light-duty-2026`

###### Nitric oxide from in-gate vehicle exhaust (`factory_tailpipe_nitric_oxide`)

Report when material with resolved nitric oxide mass at the actual discharge or a demonstrably compatible species-specific calculation. A NOₓ total as NO₂-equivalent provides no separate nitric oxide mass.

- Selected flow: Nitric oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified discharged species mass in kg by the matched positive first accepted vehicle count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tailpipe`
- Sources: `epa-moves-light-duty-2026`

###### Nitrogen dioxide from in-gate vehicle exhaust (`factory_tailpipe_nitrogen_dioxide`)

Report when material using resolved nitrogen dioxide at the real outlet. Use a compatible species-specific factor only where justified. Keep total NOₓ as NO₂-equivalent distinct from this mass.

- Selected flow: Nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified discharged species mass in kg by the matched positive first accepted vehicle count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tailpipe`
- Sources: `epa-moves-light-duty-2026`

###### Fine exhaust particulate matter to air from in-gate vehicle use (`factory_tailpipe_pm25`)

Use only for material exhaust PM₂.₅ with verified size, filterable or condensable basis and outlet coverage. Maintain the separate fate of captured matter and support any additional non-overlapping fraction separately.

- Selected flow: Exhaust particulate matter with aerodynamic diameter at most 2.5 µm to air
- Flow property / unit: Mass / kg
- Amount rule: Divide the verified discharged species mass in kg by the matched positive first accepted vehicle count.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tailpipe`
- Sources: `epa-moves-light-duty-2026`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct_shared | Final-line utilities | Use direct meters or traceable order- or line-specific use first. For a meter covering both final assembly and other stages, identify and subtract the independently measured excluded activity and any already assigned submeter quantity. For only the remaining physically linked pool, use measured demand by line or zone and matched hours under comparable operating states. Attribute actual shared base demand with measured load and served time, and retain its unresolved share rather than allocating the plant residual by vehicle count. Verify that the sum of scopes, periods and allocated shares closes to the meter. | eu-car-manufacturing-bemp-2019, ghg-protocol-product-2011 |
| a_custody | Finished minivan, owner stock returns and waste | Assign the conversion inventory to the single paid service. Record the physical vehicle and usable returned stock in the custody balance. Amounts and prices of owner material do not create co-product shares or credits. Attribute handling, documented losses and assigned waste treatment once, using actual responsibility and fate. Assess any independently produced commercial output in a subdivided process before combining results. | unsd-cpc3-2025, ghg-protocol-product-2011 |
| a_cohort | Pre-release correction and closed unsuccessful orders | Attribute pre-release repeat moves, checks and correction to the original or documented recipient order. Carry open or held work and its resources forward. A closed unsuccessful attempt can add burden only when assigned to the same eligible program, received state, site and comparable release cohort with a documented causal basis. It adds zero accepted service items. List unrelated and unassignable amounts separately, and withhold comparable intensity when a material share is unresolved. | ghg-protocol-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order | minivan_final_assembly | Ownership, service contract and fee | Contract, consignment and settlement records | work order, legal owner, principal assemblies, custody terms, finished and in-process title, itemized separate assembly charge, settlement key and evidence | Join the actual executed terms to consignment receipt, fee line and settlement and confirm continuous customer ownership to handback. Record principal material, transport, design or certification charges separately where present. | item and recorded currency | Each order, applicable amendment, credit and settlement | Order and receipt through acceptance and retrospective settlement evidence | Declared factory and order scope | Qualify each order or documented accepted tranche, segregating combined sales and unclear ownership. The fee establishes eligibility only. | Executed terms, itemized paid fee record and consignment records |
| cp_custody | minivan_final_assembly | Receipts, serial linkage and physical mass | Consignment, calibrated-scale, stock and custody records | site, assembly identity, received paint state, separately received versus attached content, relevant engine configuration, lot and vehicle linkage, gross and tare, retained-fluid state, stock movement | Match order-linked incoming lot or unit with assembly issue and vehicle identifier. Weigh with a verified scale or use matched archived readings and subtract actual tare. Include retained fluids in released mass once. Reconcile separate and embedded components with stock and handback records. Summarize measured mass by identity and compatible cohort per reference flow. Preserve opening and closing work and unused returns separately. | kg plus identifier and count fields | Each receipt, issue, substitution, physical handback and period close | Receipts and carry-over matched to handbacks and disposition | Final-assembly receiving gate to declared handback point | per reference flow | Confirmed condition, verified scale and tare, lot-to-vehicle chain and signed custody records |
| cp_release | minivan_final_assembly | Work confirmation, first acceptance and handback | Order, line, release and handover records | unique vehicle identifier, order, complete new configuration, substantive assembly evidence, date and recipient, first accepted event, open holds and corrections, handback key | Match the vehicle and order against the actual factory work, check completion, and document authorized acceptance and first physical handback. Dedupe repeated checks, authorizations and moves. | item | Each completion, hold, correction, acceptance and handback | First accepted handbacks in the reporting window with matched earlier resources and later fee verification | Declared physical factory completion and handback gates | Count qualifying first events once. Preserve failures and still-open events outside the accepted count. | Actual work record, authorized acceptance or equivalent, custody receipt and closed exceptions |
| cp_utilities | minivan_final_assembly | Electricity and associated final-line services | Submeter, supplier statement and line operation logs | supply interface, meter and zone, read intervals, batch and shift, direct and shared readings, line states, served time and excluded area use | Join operating dates and submeter intervals. Isolate final-line, staging, check and pre-release correction load. Reconcile relevant distribution without duplicate meter loads and remove body construction and paint-shop loads. Set out direct and shared causal attribution, coverage and unresolved demand per reference flow. Convert verified kWh to MJ once. | kWh, MJ and hours | Each metered interval and major line or supply change | Entire matched cohort, including attributable earlier work | Declared line, served zones and supply boundary | per reference flow | Meter verification, submeter hierarchy, supplier evidence and closed attribution by measured interval |
| cp_fuel | minivan_final_assembly | Factory fuel additions, actual use and handback fuel | Fuel stock, issue, engine and release records | vehicle, order and fuel lot, grade, verified blend and carbon origin where applicable, raw unit, density and reference conditions or heating value, fuel present at receipt, additions, active use, drains, returned or retained fuel and actual losses | Reconcile matched supply, vehicle stock and fate records. Verify actual burned fuel from engine-event or specific fuel-use records and establish retained handback fuel from measured or independently reconciled data. | kg and original supply or activity units | Each issue, engine event, drain and handback | Matched factory events and opening and closing stock | Declared factory and handback gate | per reference flow | Calibrated quantities, lot composition, timed job and fuel-use records, evidence for return and loss fate |
| cp_tailpipe | minivan_final_assembly | Actual in-gate vehicle exhaust | Vehicle and test or outlet monitoring record | order and vehicle, engine technology and model year, fuel, start and engine thermal state, mode, duty, duration or distance when applicable, aftertreatment, extraction and final outlet, species or size fraction, discharge concentration and flow or measured mass, factor and uncertainty | Match actual engine-on checks and moves to the factory cohort and document how representative measurements or compatible factors cover the final air outlet and the actual operating state. | kg by substance and original activity units | Each start, idle, test, move and documented outlet interval | In-gate operation including attributable pre-release repeats | In-scope vehicle test cells, extraction and in-gate moves | per reference flow | Vehicle event and meter logs, fuel/technology match, outlet evidence, measurement or factor validity |
| cp_fates | minivan_final_assembly | Usable returns, rejects and waste | Disposition, inventory and receiver records | owner and item or material identity, lot or vehicle linkage, stock state, gross and tare, destination, evidence of acceptance and treatment responsibility | Weigh net material and verify signed or equivalent movement and receiver evidence. Distinguish usable returns, open inventory and discarded material. Classify a physical item as waste only with documented status and receiving route. Summarize net quantities by identity and actual fate per reference flow. Reconcile stored balances and document separate treatment, with uncertainties visible. | kg plus identity and count fields | Each movement or loss and period close | Matched cohort movements and documented later disposition | Declared site, any temporary custody and first recipient | per reference flow | Scale and tare, custody chain, waste receipt and reconciliation with stock |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_first_acceptances | assembly_service | N is the count of distinct vehicle identifiers with first accepted handback in the matched reporting cohort, evidenced continuing ownership and a verified separate settled fee. Later settlement confirms the original gate. If N is zero, report cohort balances without a normalized result. | cp_order, cp_custody, cp_release | N in item | unsd-cpc3-2025, magna-voyager-q3-2003 |
| reconcile_physical_custody | Consigned in, incorporated, transferred and stored amounts | By material or identifiable assembly, reconcile opening stock and work in progress plus net receipts and actual in-scope added material against incorporation into handed-back vehicles, usable returns, verified losses or waste, and closing stock and work in progress. Separate fluids and verified emission losses when material. Do not add a subcomponent's mass a second time when it is already included in a parent, or add retained fuel a second time to measured handback mass. Investigate and record unclosed differences. | cp_custody, cp_release, cp_fuel, cp_fates | Measured physical balance and unresolved mass differences by identity | unsd-cpc3-2025, ghg-protocol-product-2011 |
| attribute_electricity | mv_electricity_in | Sum verified directly metered electricity and measured causal shares of the eligible shared remainder for the matched site and operating intervals. Reconcile attributed, excluded and unassigned use to the actual supply record. Convert attributed kWh to MJ once if using the native MJ flow. | cp_utilities, cp_release | Attributed energy by supply and declared coverage | eu-car-manufacturing-bemp-2019, ghg-protocol-product-2011 |
| reconcile_factory_fuel | Gasoline or diesel stock and flows | Reconcile opening fuel in workshop stock and incoming assemblies plus actual additions with closing fuel, unused returns or verified outward transfers, retained handback fuel, evidenced non-combustion losses by actual fate and fuel actually burned. Preserve deliveries, drains and retained fuel separately from combustion. Count attributable factory additions once, net of amounts returned to usable stock. Fuel already present at receipt is a custody quantity. Fuel retained at handback is part of physical handback mass and its upstream supply is linked once across the factory and later vehicle model. Do not treat a balance difference as combustion or a release. | cp_fuel, cp_custody, cp_release, cp_fates | Reconciled additions, actual burned, retained and outward amounts by fuel | ghg-protocol-product-2011, epa-mobile-combustion-2023 |
| calculate_factory_tailpipe | In-gate exhaust by species | Use measured mass at the final outlet or integrate representative named-species concentration times matched exhaust flow over actual covered events, on a common wet or dry and reference basis. Alternatively use matched actual activity times an applicable factor. Match fuel and blend, engine class and model year, start and thermal state, load, aftertreatment and control coverage. Fuel factors apply only to actual fuel burned. Time, starts and distance factors use matched actual durations, start counts or comparable mode distances. Convert to kg. Combine only disjoint source intervals and fractions, and exclude external or post-gate use. A fleet driving cycle or non-road equipment factor cannot substitute for an unverified factory mode. Normalize once by the matched first accepted vehicle count. Keep unsupported source, species or quantity unresolved. | cp_fuel, cp_tailpipe, cp_release | Attributed species mass for verified in-gate vehicle activity | epa-mobile-combustion-2023, epa-moves-light-duty-2026 |
| normalize_by_service | All non-reference inventory rows | Divide each reconciled attributable exchange total by positive N once, using the exchange's own numerator unit. Preserve matched site, line, reporting cohort, powertrain and received painted-body and component state. For compatible, non-overlapping cohorts pool summed exchange totals divided by summed N. Never average stand-alone line intensities without the corresponding accepted counts. | count_first_acceptances, reconcile_physical_custody, attribute_electricity, reconcile_factory_fuel, calculate_factory_tailpipe, cp_fates | Exchange quantities per accepted assembly service item | unsd-cpc3-2025, ghg-protocol-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_order | Eligible orders | Verify continuous principal input and output title, actually paid separate service and unique handback under authorized acceptance from linked records. Keep unclear orders and unchanged pass-through vehicles outside the cohort. | Contract, consignment and paid fee records linked to site work and acceptance |
| dq_boundary | Incoming state and stage separation | Maintain one comparable received body coating, component inclusion and fuel state per cohort and disclose site and collection date coverage. Identify measured, causally allocated and uncovered parts of shared energy. A whole-plant annual total cannot represent final assembly when the painting, body or unrelated loads remain inseparable. | Intake dossier, separate line and supply meters, excluded-use evidence and reconciliation |
| dq_losses | Corrections, materials and direct release | Document how physical differences were investigated, recurring corrections attributed and open stocks carried forward. Distinguish measured zero, justified absence, proxy estimate and unobserved amount. Document uncertainty, any cut-off, actual custody or waste fate and assigned treatment. | Matched inventory, verified tare, fuel reconciliation, substantiated emissions and recipient evidence |
| dq_identity | Reference and inventory | Confirm a compatible native service flow and the actual product, waste and elementary identities before definitive exchange-based use. Report unverified flow bindings and their affected amount coverage. | Native flow, reference property and unit support and corresponding foreground site evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope_title | Work order and input state | Verify an actual new conventional combustion passenger minivan first manufactured to completion from consigned principal prepared inputs and an already painted body. Verify customer ownership through completed handback and a separately paid conversion line for the same order. Reject provider-owned principal inputs or finished output, a vehicle-sale price, a commercial bus or truck, a used vehicle or a mere custody or check-only activity. | unsd-cpc3-2025, unsd-isic4-2910, unsd-cpc3-passenger-goods, fisker-magna-2021, nio-jac-2022 |
| v_reference | assembly_service | Require 1 item as the quantitative reference. Reproduce the denominator from verified first accepted handback and payment evidence for unique vehicle identifiers. Reject repeat counts and unresolved titles, fees or acceptance. Keep physical custody mass, service count and price in distinct fields. | unsd-cpc3-2025, magna-voyager-q3-2003 |
| v_meter_and_cohort | Electricity, custody and resource totals | Verify the identity and received state of each cohort and the matching of metering intervals and earlier attributable work. Check excluded paint or body load, submeter overlap, shared energy evidence, embedded parts, pre-release rework and work-in-progress reconciliation. Material amounts without a supported physical attribution keep the inventory incomplete. | eu-car-manufacturing-bemp-2019, ghg-protocol-product-2011 |
| v_fuel_and_fates | Finished vehicle, factory fuel and actual residuals | Reproduce net handback mass and actual fuel and material balances. Reject duplicate attribution of retained fuel, later tailpipe emissions, unresolved waste described as credited recovery, false zero and mass inferred from a model catalogue. Confirm actual recipients, indicated supply and flow identities, and unit support. | unsd-cpc3-2025, ghg-protocol-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Gate-to-gate conversion inventory per one accepted paid final assembly service for a new conventional combustion passenger minivan. |
| downstream_use | Link the service once to the same customer vehicle or qualified cohort in a wider goods model. Include prepared-assembly supply and its prior stages, later transport, vehicle use and end of life in the relevant owner scope. Align retained fuel, waste treatment and linked supplier interfaces to avoid duplicated burdens. |
| allowed_use | Assembly from the verified comparable received state, continuous title, fee and accepted factory gate. Compare only compatible configurations, line perimeters, attribution and coverage. |
| excluded_use | Complete vehicle footprint, merchant vehicle supply, other vehicle classes or incoming state, regulatory certification, in-use fuel economy and vehicle operating or engineering guidance. |
| required_metadata | Model and fuel configuration, factory and period, extent of incoming body and assemblies, conditional title and fee evidence, first unique handback, measured net mass and fluid scope, matching supply and waste outlets, coverage and allocation. |
| required_quality_disclosure | State the measured, allocated, estimated, absent and unresolved portions, incomplete receipt or delivery evidence, rework and loss treatment, stage separation for utility use, native binding gaps and uncertainty. |
| update_trigger | Change in contract, title or fee, vehicle configuration, starting or release condition, meter boundary, factory protocol, material responsibility or waste fate. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 484](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 requires physical input and output ownership outside the service provider and distinguishes the fee from the value of goods. Subclass 88811 identifies the eligible wider service class. |
| unsd-isic4-2910 | official_guidance | [United Nations Statistics Division, ISIC Rev. 4 class 2910](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2910) | Passenger-car manufacture within whole-vehicle activity and distinct body manufacture, electrical component production and repair. |
| unsd-cpc3-passenger-goods | official_guidance | [United Nations Statistics Division, CPC Version 3.0 subclass 49113](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/49113) | Separate goods subclass for qualifying ordinary passenger vehicles, excluding public-transport vehicles and other listed classes. |
| magna-voyager-q3-2003 | literature | [Magna International, 2003 third-quarter report, SEC Exhibit 99, pp. 13–14](https://www.sec.gov/Archives/edgar/data/749098/000104746903038750/a2123788zex-99.pdf) | Reports actual Voyager assembly under consignment and an assembly-only fee, distinct from full-costed vehicle programs. |
| magna-voyager-annual-2003 | literature | [Magna International, 2003 annual report, Financial Review, Vehicle Assembly Volumes table](https://www.sec.gov/Archives/edgar/data/749098/000104746904010415/a2132482zar.pdf) | Reports 39,835 Voyager assemblies for 2003 and 14,737 for 2002 in the value-added category. These are commercial program volumes. |
| daimlerchrysler-voyager-2002 | literature | [DaimlerChrysler, FY2002 SEC Form 20-F, Chrysler Group international cooperation, p. 22](https://www.sec.gov/Archives/edgar/data/1067318/000104746903006136/a2102841z20-f.txt) | Commissioning party's separate record of Voyager manufacture transferred under the Magna Steyr assembly contract in Graz. |
| chrysler-voyager-minivan-2005 | literature | [DaimlerChrysler Communications, 2005 Chrysler Voyager press material](https://s3.amazonaws.com/chryslermedia.iconicweb.com/mediasite/attachments/FINALvoyager_deu.pdf) | OEM confirmation of the passenger minivan family and distinction of internal-combustion configurations. Brochure values are outside the foreground inventory. |
| magna-assembly-2024 | literature | [Magna International, 2024 annual report, SEC Exhibit 99.1, Significant Accounting Policies](https://www.sec.gov/Archives/edgar/data/749098/000110465925029386/tm251033d6_ex99-1.pdf) | General full vehicle assembly accounting distinction between contract assembly fees for consigned principal components and principal vehicle sales. |
| fisker-magna-2021 | literature | [Fisker Group and Magna Steyr, 2021 manufacturing agreement, SEC Exhibit 10.1, Arts. 17–19](https://www.sec.gov/Archives/edgar/data/1720990/000119312521192732/d175606dex101.htm) | Excluded example where acceptance and consignment terms coexist with a transfer of finished-vehicle title at delivery. |
| nio-jac-2022 | literature | [NIO and JAC, 2022 manufacturing cooperation agreement, SEC Exhibit 4.46, §§ 2.1, 2.5 and 2.6](https://www.sec.gov/Archives/edgar/data/1736541/000110465923051990/nio-20221231xex4d46.htm) | Excluded example with a processing fee alongside provider purchase of vehicle materials and a sale of the assembled vehicle. |
| eu-car-manufacturing-bemp-2019 | official_guidance | [European Commission Decision (EU) 2019/62, Annex §§ 2 and 3.2](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32019D0062) | Automotive stage separation and impact of vertical integration on site-wide comparisons. Supports separate final-assembly utility evidence. |
| epa-mobile-combustion-2023 | official_guidance | [US EPA, Direct Emissions from Mobile Combustion Sources, December 2023](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf), Biofuels and GHG calculation sections | Physical fuel carbon origin and verified fuel or activity basis for CO₂, CH₄ and N₂O. No default factory-duty rate. |
| epa-moves-light-duty-2026 | official_guidance | [US EPA, MOVES6 Light-Duty Onroad Exhaust Emission Rates, EPA-420-R-26-008](https://www.epa.gov/system/files/documents/2026-09/420r26008.pdf), start, running and particulate exhaust | Operating mode, fuel, controls and species/particle fraction distinctions. No imported default road-cycle factor. |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–10](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Attributable scope, data quality, subdivision, physical allocation and documented collection for the declared conversion inventory. |
