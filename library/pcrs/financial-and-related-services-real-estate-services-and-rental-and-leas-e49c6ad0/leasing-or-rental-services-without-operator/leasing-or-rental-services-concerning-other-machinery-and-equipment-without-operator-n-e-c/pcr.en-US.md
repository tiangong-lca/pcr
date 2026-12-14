---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-other-machinery-and-equipment-without-operator-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Leasing or rental services concerning other machinery and equipment without operator n.e.c.

## 1. Scope and Applicability

This cross-brand category covers operational leasing/rental without an operator of other industrial and commercial machinery, whether electrical or not, outside the neighboring equipment classes. It retains engines/turbines, machine tools, mining/oilfield equipment, lifting/handling equipment, coin-operated gambling machines, exhibition material, professional/scientific measuring and control apparatus, accommodation/office containers and other industrial/commercial equipment. These functions are separate strata; a generator, balance and habitable container do not deliver interchangeable hours. Source unsd-cpc3-2025 establishes classification only. Each concrete dataset selects one compatible duty stratum with complete performance, assets and operating responsibilities. The ten capital cards are conditional concrete candidates, not an exhaustive catalogue and not empirical defaults. Unlisted real equipment, materials, residuals and treatment need additional atomic cards and evidence; absence must be documented, never inferred from omission.

Exclude financial leasing, machinery supplied with its operator, personal/household goods, agricultural equipment (73121), construction/civil-engineering equipment including construction site huts (73122), office machinery/furniture other than computers (73123), computers (73124), telecommunications equipment (73125) and intermodal freight containers (73117). Accommodation/office containers remain included. Ambiguous site-hut/container use or mixed contracts require semantic review based on actual function and contractual duty; appearance, rental duration and brand do not determine classification. Split independently supplied functions without duplicating shared burdens.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-other-machinery-and-equipment-without-operator-n-e-c |
| classification_refs | CPC 3.0 73129 |
| covered_products | All industrial/commercial functional strata listed in Scope, including non-electrical equipment |
| excluded_products | Exclude financial leasing, machinery supplied with its operator, personal/household goods, agricultural equipment (73121), construction/civil-engineering equipment including construction site huts (73122), office machinery/furniture other than computers (73123), computers (73124), telecommunications equipment (73125) and intermodal freight containers (73117). Accommodation/office containers remain included. Ambiguous site-hut/container use or mixed contracts require semantic review based on actual function and contractual duty; appearance, rental duration and brand do not determine classification. Split independently supplied functions without duplicating shared burdens. |
| representative_product | Qualified equipment duty without operator, specified by function and performance across brands; no single model represents the category |
| production_route | Owned fleet or externally bought compatible duty; deploy, maintain readiness, operate, repair, return and retire through attributed lifecycle phases |
| market_state | Operational rental service with physical equipment; candidate methodology requiring independent review |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Maintained contractual availability of one functionally qualified industrial equipment duty slot without an operator |
| How much | One service item explicitly defined as one fulfilled qualified duty slot for 1 elapsed hour |
| How well | Declared function, capacity, accuracy/safety/environment and ready-to-use acceptance; maintain contractual duty during unused qualified intervals |
| How long or cycle | 1 h = 3600 elapsed seconds for this service definition; actual clipped intervals, not a billing day or operating hour |
| reference_flow_link | rental_duty |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fulfilled one-hour rental duty for qualified other industrial equipment |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum; actual equipment configuration and serials; performance capacity and quality; promised independent duty slots; actual acceptance and substitute coverage; observation timestamps and calendar conventions; owned versus purchased duty slices; customer and lessor operating responsibilities; supplier dataset boundary and reference; completed or prospective lifecycle and original asset residual phases; actual waste treatment technology and residue owners |

Count support does not verify the unresolved reference-service UUID or imply physical count/time equivalence. The authored service definition and cp_duty explicitly convert elapsed seconds to hours and hours to these service items. Reference quantity and every final row share this Q. Missing required qualifiers make a concrete data package incomplete.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_items | reference product | Number of items | Item(s) | Q=fulfilled seconds/(3600 s/h)/(1 h/service item); use fulfilled_duty and cp_duty. One service item is a declared one-hour duty, not one machine or monetary transaction. |
| typed_units | all inventory rows | row native property | row native unit | Raw conversion, disjoint attribution to native B, normalization by Q and supplier expansion are ordered stages. Item(s), h, kg, MJ, t km and vehicle km are never silently equated. No invented asset mass or useful life. |

## 5. System Boundary

The rental function is maintained access to a qualified physical asset. Include asset acquisition/manufacture and retirement responsibility, deployment, readiness, calibration, storage/idle capacity, repair/refurbishment, maintenance, attributed operation and necessary incremental participant activity. Include duty-conditioned active/standby/charging/HVAC energy and emissions regardless of who pays; identify the collecting owner, meter and downstream interface. Operating fuel is not zero merely because supplied by the customer. Separately identify the customer production system: ore, workpiece and production feed, independent manufacturing output, gambling stakes/winnings, exhibition visitor consumption and unrelated office business are not rental reference output or automatic rental allocations. Where feeds are also service consumables (e.g. coolant) or equipment-caused losses/emissions are inseparable, explicitly measure and allocate the responsible operation slice, document exclusions and preserve a linked customer-process inventory; unresolved causality is a gap. A downstream dataset importing this rental inventory must suppress the same operation, capital and treatment already included; alternatively publish a clearly named rental-core partial boundary plus a separate compatible use scenario, never claim that partial result as full leased-system lifecycle.

Declare observed-period inventory, completed asset lifetime or prospective full lifecycle. Period observation alone is not full life. Future maintenance, replacement, decommissioning and actual treatment obligations require evidenced timing, native quantities and beneficiary capacity or explicit scenarios/gaps; allocate each lifecycle obligation across all responsible duty, other uses and idle capacity before matching Q. Do not assign all retirement to the final reporting period. Secondary lives and transfer of residual responsibility require evidence, rather than adopting the first-owner cutoff of era-equipment-2019. Replace scenario quantities with actuals through a versioned restatement/delta; never add both. Carbon-only sources do not establish all-impact inventory completeness.

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original equipment configuration and supplier reference, ownership, carried residual burden, duty commitments, opening stock and existing postings |
| starting_condition_role | Auditable service-start facts, not permission to omit upstream assets or past unposted obligations |
| product_classification_scope | Full 73129 category by qualified functional stratum, excluding neighboring classes after semantic review |
| recursive_input_rule | Bought same-category duty is one purchased native service input with compatible supplier reference and coverage; do not recursively duplicate its fleet, operation or treatment |
| upstream_dataset_requirement | Original whole-equipment datasets or specific component/building datasets with original dimensions, reference amount, lifecycle phase, chemistry, geography, technology, allocation and boundaries; disclose missing coverage |
| disclosure | Owned/bought slices, service core and customer-use interfaces, operating load, shared/idle/failed capacity, future obligations, residuals and all evidence gaps; source methods are carbon-focused and do not certify full LCA |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_duty | Contracted functional duty and subrental | required | All fulfilled duty units | Disjoint lifecycle owner | Native B then per Q service items |
| p_capital | Owned equipment lifecycle capacity | conditional | Owned rental asset or supporting capital is attributable | Disjoint lifecycle owner | Native B then per Q service items |
| p_logistics | Delivery, return and repositioning | conditional | Actual asset, participant or waste movement caused by service | Disjoint lifecycle owner | Native B then per Q service items |
| p_operation | Equipment energy and conditioned operation | conditional | Leased equipment operation during promised duty, including customer-supplied operation | Disjoint lifecycle owner | Native B then per Q service items |
| p_maintenance | Readiness, calibration, repair and refurbishment | conditional | Readiness and lifetime obligations for the rental service | Disjoint lifecycle owner | Native B then per Q service items |
| p_end | Retirement and actual waste treatment | conditional | Dispatched waste or attributable lifetime treatment obligation | Disjoint lifecycle owner | Native B then per Q service items |

### Process: Contracted functional duty and subrental (`p_duty`)

#### Inputs

##### Product flows

###### Purchased one-hour rental duty for qualified other industrial equipment (`subrental_duty`)

Mandatory quantity derivation: Use cp_subrent with native_attribution to collect/convert the specific native quantity and attribute once to B. Use purchased_duty; no capital-phase share. Normalize q=B/Q then supplier_expansion I=(q/R)*v once; no later division or repeated share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Externally procured duty slice with matched function, performance and duration; excludes the same slice from own asset manufacture.

- Selected flow: Purchased one-hour rental duty for qualified other industrial equipment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_subrent`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Fulfilled one-hour rental duty for qualified other industrial equipment (`rental_duty`)

Mandatory quantity derivation: 1 Item(s) output per qualified reference service item; observed native output is Q via fulfilled_duty and cp_duty. Exclude from typed_final_inventory; no supplier expansion.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Reference output only; no environmental supplier expansion.

- Selected flow: Fulfilled one-hour rental duty for qualified other industrial equipment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: 1 Item(s)
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_duty`
- Sources: `ghg-product-2011`

### Process: Owned equipment lifecycle capacity (`p_capital`)

#### Inputs

##### Product flows

###### Diesel engine generator set (`diesel_generator`)

Mandatory quantity derivation: Use cp_capital and capital_phase: native original-asset B=N0*f*d/C. Normalize q=B/Q then supplier_expansion I=(q/R)*v once. R refers to the whole original asset and its original size; do not apply another duty/trip share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Engine and power generation stratum; actual rated power, duty cycle and emissions technology; CE source supports only bounded generator lifecycle/energy context from its sampled equipment, not this phase equation, quantities or useful life.

- Selected flow: Diesel engine generator set
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`; `era-equipment-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_generator)
  - Upper: max(H_diesel_generator)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_generator
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Industrial natural-gas turbine (`gas_turbine`)

Mandatory quantity derivation: Use cp_capital and capital_phase: native original-asset B=N0*f*d/C. Normalize q=B/Q then supplier_expansion I=(q/R)*v once. R refers to the whole original asset and its original size; do not apply another duty/trip share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Turbine stratum; actual fuel composition, power and exhaust controls.

- Selected flow: Industrial natural-gas turbine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gas_turbine)
  - Upper: max(H_gas_turbine)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for gas_turbine
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### CNC metalworking lathe (`cnc_lathe`)

Mandatory quantity derivation: Use cp_capital and capital_phase: native original-asset B=N0*f*d/C. Normalize q=B/Q then supplier_expansion I=(q/R)*v once. R refers to the whole original asset and its original size; do not apply another duty/trip share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Machine-tool stratum; work envelope, accuracy, spindle and coolant system.

- Selected flow: CNC metalworking lathe
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

###### Oilfield drilling rig (`drilling_rig`)

Mandatory quantity derivation: Use cp_capital and capital_phase: native original-asset B=N0*f*d/C. Normalize q=B/Q then supplier_expansion I=(q/R)*v once. R refers to the whole original asset and its original size; do not apply another duty/trip share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Mining/oilfield stratum; drilling capacity, power, attachments and actual pressure system.

- Selected flow: Oilfield drilling rig
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_drilling_rig)
  - Upper: max(H_drilling_rig)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for drilling_rig
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lead-acid battery electric forklift (`electric_forklift`)

Mandatory quantity derivation: Use cp_capital and capital_phase: native original-asset B=N0*f*d/C. Normalize q=B/Q then supplier_expansion I=(q/R)*v once. R refers to the whole original asset and its original size; do not apply another duty/trip share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Lifting/handling stratum; capacity, lift height, traction chemistry and charging system.

- Selected flow: Lead-acid battery electric forklift
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

###### Coin-operated electronic gambling machine (`gambling_machine`)

Mandatory quantity derivation: Use cp_capital and capital_phase: native original-asset B=N0*f*d/C. Normalize q=B/Q then supplier_expansion I=(q/R)*v once. R refers to the whole original asset and its original size; do not apply another duty/trip share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Coin-operated gambling stratum; actual display, computing and coin-handling configuration.

- Selected flow: Coin-operated electronic gambling machine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

###### Reusable aluminium exhibition display panel (`exhibition_panel`)

Mandatory quantity derivation: Use cp_capital and capital_phase: native original-asset B=N0*f*d/C. Normalize q=B/Q then supplier_expansion I=(q/R)*v once. R refers to the whole original asset and its original size; do not apply another duty/trip share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Exhibition-material stratum; panel dimensions, finish, connectors and fire/safety performance.

- Selected flow: Reusable aluminium exhibition display panel
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

###### Professional electronic precision balance (`measurement_balance`)

Mandatory quantity derivation: Use cp_capital and capital_phase: native original-asset B=N0*f*d/C. Normalize q=B/Q then supplier_expansion I=(q/R)*v once. R refers to the whole original asset and its original size; do not apply another duty/trip share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Professional/scientific measurement/control stratum; range, uncertainty, calibration and environment.

- Selected flow: Professional electronic precision balance
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`

###### Fitted steel office accommodation container (`office_container`)

Mandatory quantity derivation: Use cp_capital and capital_phase: native original-asset B=N0*f*d/C. Normalize q=B/Q then supplier_expansion I=(q/R)*v once. R refers to the whole original asset and its original size; do not apply another duty/trip share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Accommodation/office-container stratum; original dimensions, habitable floor area, insulation, HVAC and fit-out; RICS is used solely as physical built-asset stage context for this container, not the general allocation equation.

- Selected flow: Fitted steel office accommodation container
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`; `rics-wlc-2024`

###### Industrial rotary-screw air compressor (`air_compressor`)

Mandatory quantity derivation: Use cp_capital and capital_phase: native original-asset B=N0*f*d/C. Normalize q=B/Q then supplier_expansion I=(q/R)*v once. R refers to the whole original asset and its original size; do not apply another duty/trip share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Other commercial/industrial stratum; pressure, flow, power, oil system and air treatment.

- Selected flow: Industrial rotary-screw air compressor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_air_compressor)
  - Upper: max(H_air_compressor)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for air_compressor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Delivery, return and repositioning (`p_logistics`)

#### Inputs

##### Product flows

###### Road freight transport of rental equipment by truck (`loaded_freight`)

Mandatory quantity derivation: Use cp_logistics with native_attribution to collect/convert the specific native quantity and attribute once to B. Use transport_native and supplier boundary check. Normalize q=B/Q then supplier_expansion I=(q/R)*v once; no later division or repeated share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Loaded mass-distance not already supplier-contained; actual payload and trip allocation.

- Selected flow: Road freight transport of rental equipment by truck
- Flow property / unit: Goods transport (mass*distance) / t km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_logistics`
- Sources: `ghg-product-2011`; `era-equipment-2019`

###### Empty equipment-delivery truck travel (`empty_truck`)

Mandatory quantity derivation: Use cp_logistics with native_attribution to collect/convert the specific native quantity and attribute once to B. Use transport_native and supplier boundary check. Normalize q=B/Q then supplier_expansion I=(q/R)*v once; no later division or repeated share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual positive-distance empty leg excluded from loaded supplier service; vehicle-distance-compatible dataset.

- Selected flow: Empty equipment-delivery truck travel
- Flow property / unit: Vehicle distance / vehicle km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_logistics`
- Sources: `ghg-product-2011`; `era-equipment-2019`

### Process: Equipment energy and conditioned operation (`p_operation`)

#### Inputs

##### Product flows

###### Alternating current (`operation_electricity`)

Mandatory quantity derivation: Use cp_operation with native_attribution to collect/convert the specific native quantity and attribute once to B. Normalize q=B/Q then supplier_expansion I=(q/R)*v once; no later division or repeated share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Metered active, standby and duty-conditioned HVAC/charging electricity; customer and lessor meters reconciled.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; unit group `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_operation_electricity)
  - Upper: max(H_operation_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for operation_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fossil diesel fuel (`diesel_supply`)

Mandatory quantity derivation: Use cp_fuel with native_attribution to collect/convert the specific native quantity and attribute once to B. Normalize q=B/Q then supplier_expansion I=(q/R)*v once; no later division or repeated share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual diesel engine route; upstream supply and direct exhaust are separate.

- Selected flow: Fossil diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_fuel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_supply)
  - Upper: max(H_diesel_supply)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_supply
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Pipeline natural gas (`gas_supply`)

Mandatory quantity derivation: Use cp_fuel with native_attribution to collect/convert the specific native quantity and attribute once to B. Normalize q=B/Q then supplier_expansion I=(q/R)*v once; no later division or repeated share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual turbine or other gas-fired equipment route; measured composition, no diesel equivalence.

- Selected flow: Pipeline natural gas
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_fuel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gas_supply)
  - Upper: max(H_gas_supply)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for gas_supply
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Potable tap water (`water_supply`)

Mandatory quantity derivation: Use cp_operation with native_attribution to collect/convert the specific native quantity and attribute once to B. Normalize q=B/Q then supplier_expansion I=(q/R)*v once; no later division or repeated share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual sanitation/cooling needed by office accommodation or equipment duty; unrelated occupant production excluded.

- Selected flow: Potable tap water
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_supply)
  - Upper: max(H_water_supply)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_supply
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Domestic sanitary wastewater from an accommodation container (`domestic_wastewater`)

Mandatory quantity derivation: Use cp_waste_operation: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual wet sanitary wastewater from rental-conditioned water use; separate production/process wastewater needs specific chemistry cards.

- Selected flow: Domestic sanitary wastewater from an accommodation container
- Flow property / unit: Mass / kg
- Amount rule: Use cp_waste_operation: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_waste_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_domestic_wastewater)
  - Upper: max(H_domestic_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for domestic_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### Carbon dioxide, fossil, to air (`co2_air`)

Mandatory quantity derivation: Collect disjoint direct elementary native kg with cp_fuel; apply native_attribution once if shared, giving E. typed_final_inventory uses E/Q once without supplier expansion; suppress supplier-contained releases.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Direct fossil combustion exhaust only; independently reconcile carbon oxidized to CO2 and captured carbon.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_fuel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2_air)
  - Upper: max(H_co2_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Methane to air (`ch4_air`)

Mandatory quantity derivation: Collect disjoint direct elementary native kg with cp_fuel; apply native_attribution once if shared, giving E. typed_final_inventory uses E/Q once without supplier expansion; suppress supplier-contained releases.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual measured or evidenced unburned methane including gas-system losses.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_fuel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ch4_air)
  - Upper: max(H_ch4_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ch4_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen oxides to air (`nox_air`)

Mandatory quantity derivation: Collect disjoint direct elementary native kg with cp_fuel; apply native_attribution once if shared, giving E. typed_final_inventory uses E/Q once without supplier expansion; suppress supplier-contained releases.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual engine/turbine exhaust; declare species and reporting basis compatible with selected flow.

- Selected flow: Nitrogen oxides to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_fuel`
- Sources: `ghg-product-2011`

### Process: Readiness, calibration, repair and refurbishment (`p_maintenance`)

#### Inputs

##### Product flows

###### Mineral lubricating oil (`lubricant_supply`)

Mandatory quantity derivation: Use cp_materials with native_attribution to collect/convert the specific native quantity and attribute once to B. Normalize q=B/Q then supplier_expansion I=(q/R)*v once; no later division or repeated share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual engine, hydraulic or compressor lubricant of specified grade; other grades require own cards.

- Selected flow: Mineral lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`

###### Mineral-oil metalworking emulsion (`cutting_emulsion_supply`)

Mandatory quantity derivation: Use cp_materials with native_attribution to collect/convert the specific native quantity and attribute once to B. Normalize q=B/Q then supplier_expansion I=(q/R)*v once; no later division or repeated share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual machine-tool coolant of declared concentration; measured prepared liquid vs concentrate conversion.

- Selected flow: Mineral-oil metalworking emulsion
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`

###### Tungsten-carbide cutting insert (`carbide_insert`)

Mandatory quantity derivation: Use cp_materials with native_attribution to collect/convert the specific native quantity and attribute once to B. Normalize q=B/Q then supplier_expansion I=(q/R)*v once; no later division or repeated share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual rented machine tooling included in rental duty; cobalt binder and grade declared.

- Selected flow: Tungsten-carbide cutting insert
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`

###### Flooded lead-acid traction battery (`lead_battery_supply`)

Mandatory quantity derivation: Use cp_materials with native_attribution to collect/convert the specific native quantity and attribute once to B. Normalize q=B/Q then supplier_expansion I=(q/R)*v once; no later division or repeated share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Replacement for the declared lead-acid forklift; pack, electrolyte and casing boundaries fixed; alternative chemistry requires its own chain.

- Selected flow: Flooded lead-acid traction battery
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`

###### HFC-134a refrigerant (`r134a_supply`)

Mandatory quantity derivation: Use cp_refrigerant with native_attribution to collect/convert the specific native quantity and attribute once to B. Normalize q=B/Q then supplier_expansion I=(q/R)*v once; no later division or repeated share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual R134a office-container HVAC or industrial cooling circuit only; other refrigerants require specific cards.

- Selected flow: HFC-134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_refrigerant`
- Sources: `ghg-product-2011`

###### Alternating current (`readiness_electricity`)

Mandatory quantity derivation: Use cp_readiness with native_attribution to collect/convert the specific native quantity and attribute once to B. Normalize q=B/Q then supplier_expansion I=(q/R)*v once; no later division or repeated share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Metered depot readiness, repair, calibration and storage electricity not already supplied within an equipment/service dataset.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; unit group `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_readiness`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_readiness_electricity)
  - Upper: max(H_readiness_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for readiness_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Calibration service for an electronic precision balance (`balance_calibration`)

Mandatory quantity derivation: Use cp_calibration with native_attribution to collect/convert the specific native quantity and attribute once to B. Normalize q=B/Q then supplier_expansion I=(q/R)*v once; no later division or repeated share.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual outsourced accepted calibration of the declared measurement range/uncertainty; supplier coverage suppresses parallel technician travel, energy and standards manufacture.

- Selected flow: Calibration service for an electronic precision balance
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_calibration`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_balance_calibration)
  - Upper: max(H_balance_calibration)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for balance_calibration
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Used mineral lubricating oil (`waste_oil`)

Mandatory quantity derivation: Use cp_waste_maintenance: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Measured oil dispatch with water, halogen and solids assays; no assumed treatment completion.

- Selected flow: Used mineral lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Use cp_waste_maintenance: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_waste_maintenance`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_oil)
  - Upper: max(H_waste_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent aqueous mineral-oil machining emulsion (`waste_emulsion`)

Mandatory quantity derivation: Use cp_waste_maintenance: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Wet dispatched liquid; oil content measured separately and not added again as a second dispatch.

- Selected flow: Spent aqueous mineral-oil machining emulsion
- Flow property / unit: Mass / kg
- Amount rule: Use cp_waste_maintenance: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_waste_maintenance`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_emulsion)
  - Upper: max(H_waste_emulsion)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_emulsion
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent flooded lead-acid traction battery (`waste_lead_battery`)

Mandatory quantity derivation: Use cp_waste_maintenance: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual removed pack with matching electrolyte/casing cut; not a lithium-ion waste proxy.

- Selected flow: Spent flooded lead-acid traction battery
- Flow property / unit: Mass / kg
- Amount rule: Use cp_waste_maintenance: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_waste_maintenance`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_lead_battery)
  - Upper: max(H_waste_lead_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_lead_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### HFC-134a to air (`r134a_air`)

Mandatory quantity derivation: Collect disjoint direct elementary native kg with cp_refrigerant; apply native_attribution once if shared, giving E. typed_final_inventory uses E/Q once without supplier expansion; suppress supplier-contained releases.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Single designated release owner for independently evidenced unused, installed and recovered-gas air release.

- Selected flow: HFC-134a to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_refrigerant`
- Sources: `ghg-product-2011`

### Process: Retirement and actual waste treatment (`p_end`)

#### Inputs

##### Product flows

###### Re-refining treatment of used mineral lubricating oil (`treat_oil`)

Mandatory quantity derivation: Use cp_treatment: B=actually treated compatible native kg, attributed once to the responsible lifecycle beneficiaries. Normalize q=B/Q, then supplier_expansion I=(q/R)*v once. Dispatch alone is not B; pending scenarios remain separate and are replaced by actuals.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Authored conditional technology candidate, with actual route occurrence still unresolved. Apply only after independent verification of actual facility, compatible feed, completed treatment and residue owners: re-refining of assayed waste oil; dehydration/distillation route and accepted water/halogen cut; close oily bottoms and wastewater in supplier boundary or add specific residue cards.

- Selected flow: Re-refining treatment of used mineral lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_oil)
  - Upper: max(H_treat_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Physicochemical separation treatment of spent aqueous mineral-oil emulsion (`treat_emulsion`)

Mandatory quantity derivation: Use cp_treatment: B=actually treated compatible native kg, attributed once to the responsible lifecycle beneficiaries. Normalize q=B/Q, then supplier_expansion I=(q/R)*v once. Dispatch alone is not B; pending scenarios remain separate and are replaced by actuals.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Authored conditional technology candidate, with actual route occurrence still unresolved. Apply only after independent verification of actual facility, compatible feed, completed treatment and residue owners: emulsion breaking and oil-water separation of matching wet feed; oily sludge and treated-water discharge require actual downstream ownership and chemistry; never credit contained oil automatically.

- Selected flow: Physicochemical separation treatment of spent aqueous mineral-oil emulsion
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_emulsion)
  - Upper: max(H_treat_emulsion)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_emulsion
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hydrometallurgical recovery treatment of flooded lead-acid battery (`treat_lead_battery`)

Mandatory quantity derivation: Use cp_treatment: B=actually treated compatible native kg, attributed once to the responsible lifecycle beneficiaries. Normalize q=B/Q, then supplier_expansion I=(q/R)*v once. Dispatch alone is not B; pending scenarios remain separate and are replaced by actuals.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Authored conditional technology candidate, with actual route occurrence still unresolved. Apply only after independent verification of actual facility, compatible feed, completed treatment and residue owners: route accepting matching lead, sulfuric acid and casing scope; removal/neutralization and lead-bearing residue ownership documented; another actual route needs its own card.

- Selected flow: Hydrometallurgical recovery treatment of flooded lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_lead_battery)
  - Upper: max(H_treat_lead_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_lead_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### High-temperature destruction treatment of recovered HFC-134a (`treat_r134a`)

Mandatory quantity derivation: Use cp_treatment: B=actually treated compatible native kg, attributed once to the responsible lifecycle beneficiaries. Normalize q=B/Q, then supplier_expansion I=(q/R)*v once. Dispatch alone is not B; pending scenarios remain separate and are replaced by actuals.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Authored conditional technology candidate, with actual route occurrence still unresolved. Apply only after independent verification of actual facility, compatible feed, completed treatment and residue owners: halogen-compatible high-temperature destruction with assayed refrigerant feed; destruction performance, scrubber effluent and salts included by one owner; recovery for reuse is not destruction.

- Selected flow: High-temperature destruction treatment of recovered HFC-134a
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_r134a)
  - Upper: max(H_treat_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical dismantling and recovery treatment of depolluted printed circuit boards (`treat_pcb`)

Mandatory quantity derivation: Use cp_treatment: B=actually treated compatible native kg, attributed once to the responsible lifecycle beneficiaries. Normalize q=B/Q, then supplier_expansion I=(q/R)*v once. Dispatch alone is not B; pending scenarios remain separate and are replaced by actuals.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Authored conditional technology candidate, with actual route occurrence still unresolved. Apply only after independent verification of actual facility, compatible feed, completed treatment and residue owners: dry depolluted board feed and mechanical separation; downstream metal, brominated resin fines and dust ownership closed; no assumed precious-metal yield.

- Selected flow: Mechanical dismantling and recovery treatment of depolluted printed circuit boards
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_pcb)
  - Upper: max(H_treat_pcb)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_pcb
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical recovery treatment of clean steel container shell (`treat_steel`)

Mandatory quantity derivation: Use cp_treatment: B=actually treated compatible native kg, attributed once to the responsible lifecycle beneficiaries. Normalize q=B/Q, then supplier_expansion I=(q/R)*v once. Dispatch alone is not B; pending scenarios remain separate and are replaced by actuals.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Authored conditional technology candidate, with actual route occurrence still unresolved. Apply only after independent verification of actual facility, compatible feed, completed treatment and residue owners: dry clean steel-shell cutting and separation after hazardous removals; slag, dust, insulation/coating residuals excluded from feed need separately owned actual routes; no avoided virgin-steel credit.

- Selected flow: Mechanical recovery treatment of clean steel container shell
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_steel)
  - Upper: max(H_treat_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aerobic activated-sludge treatment of domestic sanitary wastewater (`treat_domestic_water`)

Mandatory quantity derivation: Use cp_treatment: B=actually treated compatible native kg, attributed once to the responsible lifecycle beneficiaries. Normalize q=B/Q, then supplier_expansion I=(q/R)*v once. Dispatch alone is not B; pending scenarios remain separate and are replaced by actuals.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Authored conditional technology candidate, with actual route occurrence still unresolved. Apply only after independent verification of actual facility, compatible feed, completed treatment and residue owners: domestic-wastewater route accepting measured wet feed and compatible organic/nutrient load; treated-water discharge, sludge, aeration emissions and downstream sludge fate covered once; no industrial-effluent substitution.

- Selected flow: Aerobic activated-sludge treatment of domestic sanitary wastewater
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_domestic_water)
  - Upper: max(H_treat_domestic_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_domestic_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical recovery treatment of clean aluminium exhibition-panel scrap (`treat_aluminium_panel`)

Mandatory quantity derivation: Use cp_treatment: B=actually treated compatible native kg, attributed once to the responsible lifecycle beneficiaries. Normalize q=B/Q, then supplier_expansion I=(q/R)*v once. Dispatch alone is not B; pending scenarios remain separate and are replaced by actuals.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Authored conditional technology candidate, with actual route occurrence still unresolved. Apply only after independent verification of actual facility, compatible feed, completed treatment and residue owners: dry clean aluminium feed and cutting/separation route with coatings, connectors and composite contamination cut; dust and non-metal residuals have one evidenced downstream owner; no assumed remelting yield or virgin-aluminium credit.

- Selected flow: Mechanical recovery treatment of clean aluminium exhibition-panel scrap
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_aluminium_panel)
  - Upper: max(H_treat_aluminium_panel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_aluminium_panel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Waste HFC-134a refrigerant sent for destruction (`waste_r134a`)

Mandatory quantity derivation: Use cp_waste_end: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Conditional route-compatible captured non-air R134a waste from unused, staging, installed or recovered ledgers; cp_waste_end separately records generation, storage and one measured external dispatch using original event IDs; incompatible contaminated fractions need specific additional rows.

- Selected flow: Waste HFC-134a refrigerant sent for destruction
- Flow property / unit: Mass / kg
- Amount rule: Use cp_waste_end: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_waste_end`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_r134a)
  - Upper: max(H_waste_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Depolluted electronic printed circuit board scrap (`waste_pcb`)

Mandatory quantity derivation: Use cp_waste_end: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual measurement/control or gambling-machine board after separately documented battery/fluid removal.

- Selected flow: Depolluted electronic printed circuit board scrap
- Flow property / unit: Mass / kg
- Amount rule: Use cp_waste_end: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_waste_end`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_pcb)
  - Upper: max(H_waste_pcb)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_pcb
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Clean steel accommodation-container shell scrap (`waste_steel`)

Mandatory quantity derivation: Use cp_waste_end: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual dry emptied shell after insulation, coating hazards, fittings and fluids are separately handled.

- Selected flow: Clean steel accommodation-container shell scrap
- Flow property / unit: Mass / kg
- Amount rule: Use cp_waste_end: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_waste_end`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_steel)
  - Upper: max(H_waste_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Clean aluminium exhibition-panel scrap (`waste_aluminium_panel`)

Mandatory quantity derivation: Use cp_waste_end: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.

Original collection and normalization context: per reference flow; one qualified 1 h duty service item, using the matching observed Q


Actual separated aluminium panel after fabric, connectors, coatings and flame-retardant content cut is documented; other fractions need own cards.

- Selected flow: Clean aluminium exhibition-panel scrap
- Flow property / unit: Mass / kg
- Amount rule: Use cp_waste_end: measured native dispatched kg, with attributable lifetime tags where required. Keep dispatch/storage/generation ledger only; no supplier expansion or invented emission. Any actual treatment belongs to its specific treatment row.
- Value mode: calculated_value
- Specificity: site_specific
- Normalization basis: per reference flow
- Basis kind: reference_flow
- Evidence kind: calculated_from_collection
- Collection protocol: `cp_waste_end`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_aluminium_panel)
  - Upper: max(H_waste_aluminium_panel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_aluminium_panel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_hierarchy | all attributed rental exchanges | Subdivide measured direct processes first; allocate unavoidable shared native pools using the causal physical driver and complete beneficiaries, including failures and idle capacity. Money, rental fee and asset price are not universal physical allocators. Justify and sensitivity-test an exceptional nonphysical method rather than silently using it. | ghg-product-2011 |
| duty_and_asset_exclusivity | all attributed rental exchanges | One physical asset cannot satisfy incompatible simultaneous commitments. Union substitute coverage for one promised duty, counting at most one output at a time, while retaining burdens of overlapping standby assets. Independently promised compatible multiple duty slots may count separately only with evidenced physical capacity. Owned capital and bought subrental are exclusive for the same served slice; split hybrid duties with original identifiers. | ghg-product-2011 |
| one_fate_and_no_credit | all attributed rental exchanges | Dispatch, storage, treatment and recovered-product output have separate owners and cuts. Each downstream treatment and residue expansion is owned once. Neither assumed avoided machine production nor recycling, recovered material, energy export or rental financial savings produces an automatic subtraction. A separately declared comparative scenario requires supported counterfactual, compatible function and independent review. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_duty | p_duty | reference duty | contract, substitution and acceptance log | contract and duty ID; stratum; required performance; asset serial; opening/closing timestamp; UTC offset; outage; substitute interval; actual acceptance; independent slot count; observation endpoints | Match contracts to asset acceptance and ready-to-use records; inspect conflicts; union overlapping substitute coverage for the same duty; clip [start,end) to the observation window | s; h; Item(s) | Each event and reconciled window | Declared window and whole obligation phases | All physical sites, suppliers and duty beneficiaries | Q=sum independent fulfilled duty seconds/(3600 s/h)/(1 h/service item); failed, cancelled, suspended and incompatible intervals yield no output but retain burdens; unused promised capacity that remains qualified counts | Contract scope, performance acceptance, synchronized clocks and no incompatible simultaneous use of the same asset |
| cp_subrent | p_duty | external duty procurement | supplier service and boundary receipt | supplier duty ID; native purchased hours H; selected native one-hour item duration t0=1 h/item; supplier vector package duration tR; package count K; supplier reference R in compatible one-hour items; functional qualifiers; recipient slices; supplier operation/capital/logistics/treatment coverage; overlaps | Read supplier contract and dataset reference; reconcile purchased service to served duties and retained idle/failed procurement; identify exclusive own-capital versus bought slices Mandatory derivation and reconciliation before delivery: Native selected service quantity H/t0 remains in one-hour items; K=H/tR is a separate procurement-package count, never selected native B. If v describes one package, R=tR/t0 compatible one-hour items; attribute native H/t0 once across complete recipients before B/Q/R expansion. No owned-capital share. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | h; Item(s) | Each event and reconciled window | Declared window and whole obligation phases | All physical sites, suppliers and duty beneficiaries | per reference flow | Supplier original reference, procurement invoice, slice reconciliation and boundary overlap matrix |
| cp_capital | p_capital | asset lifecycle share | serialised asset and phase ledger | asset serial/configuration; original N0 and unit; original size/mass; supplier R; phase opening fraction f; prior postings; remaining calendar capacity C; all beneficiary/idle drivers d; downtime; retirement; future obligations; transfer recipient; obligation ID and physical scope; original native lifetime L0 and unit; quantity/scenario version; all historical obligation postings Pprev with beneficiary IDs; current-phase postings Pcur; conserved remaining Lrem; full original responsibility capacity Co0; all prior, current, future and idle beneficiaries; responsibility-driver dimension and causal basis; remaining phase capacity Corem; original versus revised responsibility endpoints; residual/transfer owner | Verify whole original asset and supplier reference; measure original dimensions/mass when conversion needed; freeze residual fraction and remaining capacity together on each revision; derive capacity from timestamped disjoint slots Independently justify each obligation responsibility driver and beneficiary population; freeze Lrem and Corem together, distinct from asset capital C. Keep measured actual and prospective obligation ledgers separate. Mandatory derivation and reconciliation before delivery: B_j=N0*f*d_j/C; C=sum all finite nonnegative beneficiary and idle drivers; d_j<=C; phase retirement residual=N0*f-sum current-phase B, not subtraction of all historic postings from phase opening; whole-history postings plus transferred/residual balance=N0 For obligation allocation, use future_obligations with its own L0/Pprev/Lrem/Corem ledger; do not reuse an original lifetime L0 with a remaining denominator. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg; h | Each event and reconciled window | Declared window and whole obligation phases | All physical sites, suppliers and duty beneficiaries | per reference flow | Original equipment dataset, measured reference size, phase versions, calendar capacity proof and full conservation reconciliation |
| cp_logistics | p_logistics | loaded and empty movements | weighed trip and vehicle log | trip/leg ID; truck type; positive distance; payload mass; all payloads; empty status; supplier empty-return coverage; direct fuel/meter overlap; target attribution | Link dispatch/custody documents to odometer/GPS and calibrated weights; inspect supplier loaded/empty boundary; select exactly one supplier service or direct vehicle-operation path per leg Mandatory derivation and reconciliation before delivery: Loaded native t km=(payload kg/1000)*km; empty native vehicle km=actual empty km; attribute disjoint multi-client legs once with complete beneficiaries including failed/idle travel; never sum km and t km Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; km; t km; vehicle km | Each event and reconciled window | Declared window and whole obligation phases | All physical sites, suppliers and duty beneficiaries | per reference flow | All-leg reconciliation, supplier reference, load and empty proof; no duplicated supplier-contained empty return |
| cp_operation | p_operation | duty-conditioned utilities | submeter and load-state record | meter ID; opening/closing readings; unit; interval seconds; load state; standby/charging/HVAC scope; customer/lessor owner; all beneficiaries; supplier containment | Read calibrated meters and duty/load logs; subdivide customer production and rental-conditioned operation; record same energy once even if invoice and meter both exist Mandatory derivation and reconciliation before delivery: Native electricity MJ=kWh*3.6; native water is measured kg; B=direct native quantity or shared pool times one justified share; account for standby and idle pools explicitly Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kWh; MJ; kg; h | Each event and reconciled window | Declared window and whole obligation phases | All physical sites, suppliers and duty beneficiaries | per reference flow | Meter calibration, load profile, responsibility and supplier-boundary matrix |
| cp_fuel | p_operation | fuel stock and exhaust | lot fuel, composition and emissions ledger | fuel grade; opening/closing lots and prior-posting state; receipts; unused returns; burned mass; loss/waste mass; carbon fractions; CH4/CO/other carbon; oxidized CO2-carbon; capture kgC or kgCO2; measured net exhaust | Weigh or use calibrated volumetric measurement with measured density; reconcile lot status and actual combustion; use direct species measurement or evidenced species-specific factors with compatible technology Mandatory derivation and reconciliation before delivery: Supply posting includes previously unposted consumed and irreversibly lost/discarded mass; unused returned stock deducted from net supply gets no extra credit; CO2gross=C_oxidized_to_CO2*44/12, CO2net=CO2gross-captured_CO2 with captured kgC*44/12; measured net exhaust receives no second subtraction Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; kgC; kgCO2 | Each event and reconciled window | Declared window and whole obligation phases | All physical sites, suppliers and duty beneficiaries | per reference flow | Lot conservation, oxidation/species/capture proof; no complete oxidation assumption coexisting with extra carbon-bearing exhaust |
| cp_materials | p_maintenance | service consumables and replacement | specific lot and component job card | grade/chemistry; mass; lot opening and prior-posted fraction; issue; unused return; consumed child; irreversible loss; closing unposted lot; replacement serial; supplier composition scope; obligation ID and physical scope; original native lifetime L0 and unit; quantity/scenario version; all historical obligation postings Pprev with beneficiary IDs; current-phase postings Pcur; conserved remaining Lrem; full original responsibility capacity Co0; all prior, current, future and idle beneficiaries; responsibility-driver dimension and causal basis; remaining phase capacity Corem; original versus revised responsibility endpoints; residual/transfer owner | Match jobs to qualified asset and weigh actual used and lost lots; reconcile partial children and unused transfers; verify no original supplier-contained replacement duplicate Independently justify each obligation responsibility driver and beneficiary population; freeze Lrem and Corem together, distinct from asset capital C. Keep measured actual and prospective obligation ledgers separate. Mandatory derivation and reconciliation before delivery: B includes newly posted used plus irreversible lost/discarded quantities once, using direct attribution or one shared-job share; already-posted internal reuse is not fresh supply; future replacements follow lifecycle capacity allocation For obligation allocation, use future_obligations with its own L0/Pprev/Lrem/Corem ledger; do not reuse an original lifetime L0 with a remaining denominator. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event and reconciled window | Declared window and whole obligation phases | All physical sites, suppliers and duty beneficiaries | per reference flow | Specific chemistry/grade, stock state, job and original manufacturer boundary |
| cp_refrigerant | p_maintenance | R134a stock, equipment and recovery | four linked gas-mass ledgers | gas lot and event ID; kg; unused-store U0/U1, external receipts, return-to-store, gross issue to staging, U_air and U_nonair; staging S0/S1, actual installed charge, return-to-store, S_air and S_nonair; installed I0/I1, stock charge, direct external charge, recovered reuse, charged-equipment in/out, recovery, I_air and I_nonair removal; recovered V0/V1, recovery receipts, other receipts, reuse, external dispatch V_dispatch, V_air and other non-air removal V_other_nonair; each event origin/destination, prior-posting state, paired counterpart ID, waste/transfer owner and linked cp_waste_end event; non-air storage versus external dispatch flag | Weigh cylinders with tare and equipment charges; pair every internal transfer by event ID. Keep unused-store and staging losses physically distinct. Independently measure air and non-air removal for each ledger. Route-compatible waste gas has one p_end/waste_r134a owner under cp_waste_end; its store entry is waste generation, not external dispatch. A direct recovered-gas dispatch V_dispatch reuses the same primary custody event, not a second waste dispatch. Other non-air removals V_other_nonair exclude V_dispatch. Incompatible mixtures, sorbents or oil-wet waste need their own atomic waste/route cards and remain gaps until resolved. Charged-equipment transfer is neither gas manufacture nor waste. Mandatory derivation and reconciliation before delivery: U0+external receipts+returns=U1+gross issue+U_air+U_nonair; S0+gross issue=S1+returns+actual installed charge+S_air+S_nonair; I0+stock charge+direct external charge+recovered reuse+charged-in=I1+recovery+charged-out+I_air+I_nonair; V0+recovery+other receipts=V1+reuse+V_dispatch+V_air+V_other_nonair. Each outgoing event appears in one exit term per origin ledger, with paired destination only. r134a_air alone posts U_air+S_air+I_air+V_air once. cp_waste_end owns compatible non-air waste generation/storage and primary measured dispatch; no duplicate adjustment by gas balance. Unexplained residual is a gap, never presumed air. New upstream supply posts only previously unposted actual charge and irreversible unused/staging loss/discard; prior-posted reuse and charged-equipment transfers do not post new supply. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event and reconciled window | Declared window and whole obligation phases | All physical sites, suppliers and duty beneficiaries | per reference flow | Paired custody, tare, independent air evidence, charge cut and no duplicate release between ledgers |
| cp_readiness | p_maintenance | readiness electricity | depot submeter and job-hour record | meter readings; kWh; readiness/repair/calibration intervals; all jobs, failures and idle capacity; supplier containment | Read calibrated depot submeter; subdivide direct jobs and share residual pool using a causal physical driver over all activities Mandatory derivation and reconciliation before delivery: Convert kWh*3.6 to native MJ; direct amounts bypass sharing; shared positive pool uses complete finite nonnegative drivers once to B, then q=B/Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kWh; MJ; h | Each event and reconciled window | Declared window and whole obligation phases | All physical sites, suppliers and duty beneficiaries | per reference flow | Meter calibration, job logs and complete driver/idle reconciliation |
| cp_calibration | p_maintenance | bought balance calibration | calibration acceptance certificate | asset serial; range; uncertainty; accepted calibration count; supplier R and boundary; customer duties benefited; obligation ID and physical scope; original native lifetime L0 and unit; quantity/scenario version; all historical obligation postings Pprev with beneficiary IDs; current-phase postings Pcur; conserved remaining Lrem; full original responsibility capacity Co0; all prior, current, future and idle beneficiaries; responsibility-driver dimension and causal basis; remaining phase capacity Corem; original versus revised responsibility endpoints; residual/transfer owner | Match the accepted supplier service to the asset and qualification record; separate supplier-contained travel, standards and utilities Independently justify each obligation responsibility driver and beneficiary population; freeze Lrem and Corem together, distinct from asset capital C. Keep measured actual and prospective obligation ledgers separate. Mandatory derivation and reconciliation before delivery: Native B=accepted calibration count attributed once across responsible lifecycle beneficiaries; not all future calibration burden in one current duty For obligation allocation, use future_obligations with its own L0/Pprev/Lrem/Corem ledger; do not reuse an original lifetime L0 with a remaining denominator. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s) | Each event and reconciled window | Declared window and whole obligation phases | All physical sites, suppliers and duty beneficiaries | per reference flow | Accepted certificate, supplier original reference and interval beneficiary proof |
| cp_waste_operation | p_operation | waste dispatch ledger | specific weighed custody and storage record | waste identity/chemistry; wet mass; dry/contained mass; opening/closing storage; generated mass; dispatch ID/date/receiver; removals; no-treatment-yet flag; lifecycle beneficiary tag | Measure dispatch independently, verify weighing/custody and chemistry; reconcile generation/storage without adjusting measured dispatch again; document no emission by internal transfer Mandatory derivation and reconciliation before delivery: Opening storage+generation-dispatch=closing storage subject to separately evidenced other transfers; dispatch quantity is ledger only, never supplier-expanded; attributed lifetime dispatch obligation kept distinct from actual-period measured custody Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event and reconciled window | Declared window and whole obligation phases | All physical sites, suppliers and duty beneficiaries | per reference flow | Dispatch receipt independent of treatment completion; assays and custody cut |
| cp_waste_maintenance | p_maintenance | waste dispatch ledger | specific weighed custody and storage record | waste identity/chemistry; wet mass; dry/contained mass; opening/closing storage; generated mass; dispatch ID/date/receiver; removals; no-treatment-yet flag; lifecycle beneficiary tag | Measure dispatch independently, verify weighing/custody and chemistry; reconcile generation/storage without adjusting measured dispatch again; document no emission by internal transfer Mandatory derivation and reconciliation before delivery: Opening storage+generation-dispatch=closing storage subject to separately evidenced other transfers; dispatch quantity is ledger only, never supplier-expanded; attributed lifetime dispatch obligation kept distinct from actual-period measured custody Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event and reconciled window | Declared window and whole obligation phases | All physical sites, suppliers and duty beneficiaries | per reference flow | Dispatch receipt independent of treatment completion; assays and custody cut |
| cp_waste_end | p_end | waste dispatch ledger | specific weighed custody and storage record | waste identity/chemistry; wet mass; dry/contained mass; opening/closing storage; generated mass; dispatch ID/date/receiver; removals; no-treatment-yet flag; lifecycle beneficiary tag | Measure dispatch independently, verify weighing/custody and chemistry; reconcile generation/storage without adjusting measured dispatch again; document no emission by internal transfer Mandatory derivation and reconciliation before delivery: Opening storage+generation-dispatch=closing storage subject to separately evidenced other transfers; dispatch quantity is ledger only, never supplier-expanded; attributed lifetime dispatch obligation kept distinct from actual-period measured custody Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event and reconciled window | Declared window and whole obligation phases | All physical sites, suppliers and duty beneficiaries | per reference flow | Dispatch receipt independent of treatment completion; assays and custody cut |
| cp_treatment | p_end | owned actual treatment | route-specific facility acceptance and completion | treatment ID; linked dispatch; accepted and actually treated native mass; dates; technology; feed wetness/chemistry; removal cut; supplier R; residues and downstream owner; supplier contained fates; prior scenario/version; lifecycle capacity beneficiaries; obligation ID and physical scope; original native lifetime L0 and unit; quantity/scenario version; all historical obligation postings Pprev with beneficiary IDs; current-phase postings Pcur; conserved remaining Lrem; full original responsibility capacity Co0; all prior, current, future and idle beneficiaries; responsibility-driver dimension and causal basis; remaining phase capacity Corem; original versus revised responsibility endpoints; residual/transfer owner | Read actual facility route and completion evidence, not just a recycler name; match each conditional card to feed and supplier boundary; add uncovered specific residue flows and close their downstream paths Independently justify each obligation responsibility driver and beneficiary population; freeze Lrem and Corem together, distinct from asset capital C. Keep measured actual and prospective obligation ledgers separate. Mandatory derivation and reconciliation before delivery: B_t=actual compatible treated quantity attributable once to duty or lifecycle beneficiaries; dispatch is not treated mass; pending handling is gap or separate tagged prospective scenario, replaced by actuals/versioned delta without double counting For obligation allocation, use future_obligations with its own L0/Pprev/Lrem/Corem ledger; do not reuse an original lifetime L0 with a remaining denominator. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each event and reconciled window | Declared window and whole obligation phases | All physical sites, suppliers and duty beneficiaries | per reference flow | Treatment route, feed assays, completion and all residue-owner closure; no automatic recycling credit |

### Calculation Rules

The equations below are authored accounting and conservation definitions. GHG citations support functional, boundary and allocation principles only; CE provides sampled-generator and logistics context only, while RICS supports container-specific stage context only. Neither source establishes the general capital/obligation equations, universal quantities or route occurrence.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| fulfilled_duty | rental_duty | For each independent compatible duty slot, union accepted qualified asset intervals including substitutes, remove outage/suspension and clip [start,end) to the window. Q=(sum elapsed fulfilled seconds)/(3600 s/h)/(1 h/service item). A month/year uses actual calendar endpoints, leap years and clock offsets; never fixed 30/365 days. Q must be positive and finite for normalization. | fulfilled_seconds; cp_duty | Q service items | ghg-product-2011 |
| native_attribution | all non-reference native exchanges | Convert raw values into the row native unit first. Direct/already-attributed quantities B bypass sharing. For a positive shared native pool A, B=A*d/D with all beneficiaries, failed work and idle capacity included in finite nonnegative d, D=sum d>0, target d<=D. A verified zero pool bypasses division. Missing driver or unknown positive pool remains unresolved. B is not an environmental vector. | native_pool; beneficiary_driver; all_drivers | attributable native B | ghg-product-2011 |
| capital_phase | diesel_generator, gas_turbine, cnc_lathe, drilling_rig, electric_forklift, gambling_machine, exhibition_panel, measurement_balance, office_container, air_compressor | For a verified owned whole original asset, B_j=N0*f*d_j/C in native original asset Item(s), with N0>0, f in [0,1], C>0, all finite and d_j>=0. Freeze f and C together; C=sum all remaining beneficiary and idle duty-capacity hours, including failed/maintenance capacity, bounded by evidenced asset capacity. If drivers use rated capacity-time, use that dimension consistently for all beneficiaries. Every phase subtracts its current allocations only from its own opening N0*f. A revision either restates all historic shares or conserves remaining fraction; no restored burden. Supplier R is the original asset reference quantity, never leased area, allocated count or an environmental vector. Original physical dimensions/mass remain disclosed. This is an authored conservation scheme; GHG principles do not prescribe this detailed phase formula. Neither CE sample evidence nor RICS built-asset stages establishes its general equation. | N0; f; d_j; C; cp_capital | native asset B_j and phase residual | ghg-product-2011 |
| purchased_duty | subrental_duty | Selected native one-hour items have t0=1 h/item. Convert actual supplied hours H to N=H/t0 items; direct attribution gives B=N, shared procurement uses one complete recipient-driver share. If the supplier vector v is for one tR-hour package, its reference is R=tR/t0 compatible one-hour items. K=H/tR package count is procurement metadata, not native B; do not substitute K for B or divide duration again. Require finite t0,tR,R>0. Keep unused/failed procurement and suppress own capital for the same served slice. | H; t0; tR; supplier_R; cp_subrent | native bought-service B |  |
| transport_native | loaded_freight, empty_truck | For loaded legs compute t km=(measured payload kg/1000)*distance km. For an actual excluded empty leg use vehicle km=empty distance km, not zero t km. Supplier empty-return coverage decides which path is present; mutually exclusive supplier service versus direct fuel/emissions routes. Trip share once; do not share already attributed t km again. | payload_kg; distance_km; empty_km; cp_logistics | disjoint native transport B values | era-equipment-2019 |
| supplier_expansion | purchased product and actual treatment rows | Chosen post-Q path: q_j=B_j/Q then I_j=(q_j/R_j)*v_j. R_j>0 is the supplier vector reference in the same native unit and configuration; v_j is an environmental vector per R_j. This expansion includes exactly one normalization and one supplier expansion; no later normalize_once. Supplier contained components, energy, direct flows, logistics and residual treatment must be removed from parallel foreground postings. | B_j; Q; R_j; v_j | I_j per reference item | ghg-product-2011 |
| typed_final_inventory | all inventory rows | I=sum purchased-products I_j + sum separately owned actual-treatment I_t + E/Q + H_total/Q + H_normalized. E is disjoint directly collected elementary mass without supplier expansion. H_total is an attributable unnormalized already-expanded vector; H_normalized is already per the identical qualified reference item and is not divided again. Unknown inherited basis blocks use. Waste dispatch is a custody ledger only. Reference rental_duty is excluded from environmental sums. Pending treatment scenarios are separate and replaced, not added to actuals. | purchased_I; treatment_I; E; H_total; H_normalized; Q | I per qualified reference item | ghg-product-2011 |
| future_obligations | lifecycle duties and treatments | Each separately identified native obligation has an original lifetime total L0_o, original full responsibility capacity Co0_o and an independently justified causal driver population including prior, present, future and idle beneficiaries. If all history is restated, use one version of L0_o and Co0_o for every beneficiary and replace old postings. Otherwise freeze phase-opening Lrem_o=L0_o-sum Pprev_o and Corem_o=sum all remaining responsibility drivers together, with Lrem_o>=0, Corem_o>0 and finite nonnegative drivers. Allocate B_o,j=Lrem_o*d_o,j/Corem_o once; Pprev_o contains every earlier obligation allocation, not asset-capital postings. At the next phase, remaining Lrem_next=Lrem_o-sum Pcur_o; never deduct Pprev twice and never reuse L0 against Corem. Current allocations plus unassigned/transferred residual conserve Lrem, and all-history allocations plus remaining/transferred residual conserve L0. Capacity and duty endpoints must be independently evidenced; no implicit reuse of capital C. If physical total L0 changes, versionedly restate all responsibility history or explicitly reconcile the evidenced total delta and prior allocations; no silent burden restoration or negative remaining quantity. Measured actual quantities, prospective obligations and gaps remain separately tagged; actuals replace the matching scenario/version rather than being added. Normalize the attributable native B_o,j by its matching Q only once. | L0_o; Pprev_o; Pcur_o; Lrem_o; Co0_o; Corem_o; d_o_j; Q; cp_capital; cp_materials; cp_calibration; cp_treatment | native attributed future obligation and disclosed uncertainty | ghg-product-2011 |
| fuel_and_gas | diesel_supply, gas_supply, co2_air, ch4_air, nox_air, r134a_supply, r134a_air | Apply cp_fuel and cp_refrigerant stock/species balances in their native kg before attribution. Burned mass, net supplied mass and non-emitted waste are distinct. Direct CO2 uses carbon actually oxidized to CO2 with 44/12 conversion; CH4, CO, residual carbon and captured carbon reconcile independently. R134a gross issue is not installed charge; three ledgers pair all internal transfers. Unexplained residuals are gaps. | cp_fuel; cp_refrigerant | native supply and direct emission B |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_trace | reference and all selected rows | Keep unsupported UUIDs blank and every exact field unresolved; count support establishes a countable reference only, not equipment or rental identity. Verify service unit definitions separately. | Official original bilingual records and reference-chain evidence; actual service contract |
| complete_scope | all functional strata and suppliers | Every actual non-listed input, waste, emission, treatment residue or different technology needs its own specific card and evidence gap until resolved. Do not use zero or another stratum as a proxy without justified uncertainty. | Full BOM, chemistry, meter, job, supplier and residue comparison; absence evidence |
| temporal_integrity | duties and asset lifecycle | Report timestamps, calendar clipping, phase and original supplier size; distinguish actual observation, completed life and prospective obligations, including idle and failed work. | Interval union, physical conflict check, phase residual ledger and versioned scenario replacement |
| stock_and_fate | fuel, materials, refrigerant and waste | Retain posted/unposted lot states, three refrigerant ledgers, independent air proof, actual dispatch and actual treatment cuts. Verify route chemistry and every residual owner. | Paired transfers, lot conservation, assays, custody and treatment evidence |

### Illustrative dimensional and conservation checks

Illustrative arithmetic only, not empirical defaults: a promised 12 h duty has original asset coverage [0,7 h) and substitute [5,12 h), but a verified outage [9,10 h); union gives 11 h, Q=39600 s/(3600 s/h)/(1 h/service item)=11 items, not 14. A single asset also claimed for an incompatible second customer [3,4 h) cannot supply both outputs. For N0=2 original asset items, historical allocations total 0.8 items, so phase f=0.6. A revised remaining calendar capacity has 30 days*24 h/day*2 independent asset slots=1440 slot h; target 240, other served 600 and idle/failed 600 slot h conserve C=1440. B_target=2*0.6*240/1440=0.2 asset items; other=0.5 and idle=0.5, phase sum=1.2. If retirement follows target 0.2 and other 0.1, residual=1.2-0.2-0.1=0.9; do not subtract historical 0.8 again. Original whole-asset supplier R remains 1 item with its original mass/size, never 240 h or a rented portion. A 2.5 t load moved 37 km gives 92.5 t km; excluded actual empty return 19 km gives 19 vehicle km in its own compatible row. If loaded supplier already covers that empty return, separate empty row is absent with evidence. Buying H=14 h of selected one-hour duty yields native B=14 one-hour items before sharing. A supplier vector v per two-hour package has tR=2 h/package, K=7 packages and R=2 compatible one-hour items. For Q=11 reference items, q=14/11 and I=((14/11)/2)*v=7/11*v; package count K must not replace B and then be divided by R again. No owned-capital formula applies. A specific native electricity B=45 MJ, Q=11 items, supplier R=3 MJ yields I=(45/11)/3*v=15/11*v, no further share/division. A direct 2.2 kg emission gives E/Q=0.2 kg/item, no supplier expansion. A fuel opening lot 8 kg already posted and 12 kg unposted, of which unposted 5 kg burns and 1 kg is irreversibly discarded, posts 6 kg new supply, not 20; remaining unposted 6 kg retains its status. These checks test dimensions and conservation only. Separate native-obligation example (not asset-capital C): L0=60 kg of a specified treatment obligation, original responsibility Co0=600 h, and a prior beneficiary 200 h posted 20 kg. On revision retain Lrem=40 kg, while evidenced remaining responsibility is 25 scheduled days*20 h/day=Corem 500 h. Target100, other300 and idle100 h give 8,24,8 kg, conserving 40 kg plus prior20=60. If this phase actually posts target8 and other6 kg, the next opening is 40-8-6=26 kg, not 60 or 6 kg. A separately evidenced next remaining capacity300 h with target60,other180,idle60 gives 5.2,15.6,5.2 kg; total prior20+current14+remaining26=60. The first target Q=100 one-hour items and treatment supplier R=2 kg yields I=(8/100)/2*v=0.04*v. Actual completed treatment later replaces its matched prospective posting, not an additional 60 kg. Positive gas-custody example, all kg: unused U0=10,receipts4,returns1,gross issue6,Uair0.1,Unonair0.2 give U1=8.7; staging S0=0.5+issue6= S1 0.2+return1+installed charge5+Sair0.1+Snonair0.2. Installed I0=7+stock5+direct1+reuse0.5+charged-in2=I1 11+recovery3+charged-out1+Iair0.2+Inonair0.3. Recovered V0=1+recovery3=V1 1.7+reuse0.5+external dispatch1.5+Vair0.1+other nonair0.2. Pair issue,return,charge,recovery and reuse IDs across their respective ledgers. The single air row posts0.5 kg. Nonair removals0.2+0.2+0.3+0.2=0.9 kg enter compatible waste storage; separate recovered dispatch1.5 kg is classified and immediately dispatched under the same custody ID. Waste opening0.4+generation(0.9+1.5)-primary measured dispatch1.5=closing1.3 kg. Do not count generation2.4 kg as dispatch or subtract dispatch1.5 again as other nonair loss. Non-compatible removed mass would need its own atomic card and remain a gap.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_coverage | concrete foreground package | Require a declared UN-compatible stratum and complete functional qualifiers; retain other strata as scope with explicit evidence gaps. Block comparisons across incompatible duties or unresolved site-hut/container classification. | ghg-product-2011 |
| measurement_completeness | concrete foreground package | Require positive finite Q and supplier R, compatible native units, complete collection links and capital-capacity conservation. Unknown or zero Q does not imply zero burden. Finite checker unsupported algebra remains manual review with performed/skipped coverage; no semantic pass is inferred. | ghg-product-2011 |
| identity_and_boundary | concrete foreground package | Require actual verified identity before adopting any UUID. Unresolved reference service and selected candidates block final identity claims. Check suppliers, inherited-vector basis, own/bought duty slices, customer operation, future obligations and one-owner downstream residues. Atomic cards do not establish all-source all-impact completeness. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Qualified equipment-rental service input to a downstream product or service LCA, preserving explicit observed, completed-life or prospective boundary and suppressing already included customer operation |
| allowed_use | Same qualified duty, reference duration, performance and declared operating/lifecycle boundary after independent applicability review |
| excluded_use | Automatic cross-stratum substitution, classification-only approval, financing or operator-inclusive service, unreviewed all-impact claims, duplicate customer operation or automatic avoided-production/recycling credits |
| required_metadata | functional stratum; actual equipment configuration and serials; performance capacity and quality; promised independent duty slots; actual acceptance and substitute coverage; observation timestamps and calendar conventions; owned versus purchased duty slices; customer and lessor operating responsibilities; supplier dataset boundary and reference; completed or prospective lifecycle and original asset residual phases; actual waste treatment technology and residue owners |
| required_quality_disclosure | Candidate status; all identity, source, technology and residue gaps; original asset supplier R and phase; exact Q and shared drivers; actual versus scenario obligations; supplier containment and customer interface |
| update_trigger | Change in duty, equipment function/configuration, operating ownership, source reference, lifecycle capacity, future obligation, actual treatment or verified identity |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF396–400. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Parent73/731 and complete73129 inclusions/exclusions; neighboring73117/73121–25 and732 scope. Classification only; no lifecycle quantities. |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard (2011), PDF29–32,37–40,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Function, reference flow, process-map/boundary and allocation principles only. GHG scope; no all-impact certification, asset lifetime or source-prescribed PCR equations. |
| era-equipment-2019 | literature | ERA / Climate Neutral Group / SGS Search / CE Delft, Research report Carbon footprint of construction equipment (2019), PDF1–8,14–15. https://cedelft.eu/wp-content/uploads/sites/2/2021/03/CE_Delft_2S35_Carbon-footprint-of-construction-equipment-report.pdf | Limited equipment lifecycle/energy, utilisation and loaded/empty logistics context from ten selected machines. Carbon-only, European cases, first technical life and omitted maintenance; not whole73129 quantities, lifetimes or credits. No numerical defaults adopted. |
| rics-wlc-2024 | standard | RICS, Whole life carbon assessment for the built environment, 2nd edition September2023, Version3 August2024, PDF27–30 (printed19–22). https://www.rics.org/content/dam/ricsglobal/documents/standards/Whole_life_carbon_assessment_PS_Sept23.pdf | Bounded stage separation for the physical accommodation/office-container asset: manufacture/installation, maintenance/replacement, operation and retirement. Carbon built-asset method; no reclassification, UK study-period defaults, other-equipment prescriptions or automatic module-D credits. |
