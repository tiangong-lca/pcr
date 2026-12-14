---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.carrier-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Carrier services

## 1. Scope and Applicability

This PCR covers wholesale telecommunications carrier services across operators and brands: originating, terminating and transiting domestic or international calls on wired or wireless facilities; interconnection and settlement services; originating calls from another carrier's local network or payphones; exclusive-use circuits; and jointly used facilities including pole attachments. Service fees identify the transaction, but money is not the physical output. Internet traffic peering or transit between ISPs belongs to Internet backbone services and is excluded, as are retail fixed/mobile subscriptions, content hosting, broadcast programming and courier transport. The official category boundary is `unsd-cpc30-carrier`.

Keep three separate service strata: call carriage, exclusive circuit capacity, and shared physical facility occupancy. A study instantiates one stratum and one specified annual service contract; it may report the other strata separately. They are not interchangeable service units. Within call carriage, preserve origination, transit and termination segments and circuit-switched/packet-switched and wired/wireless technologies. Dedicated circuits can carry data without becoming ISP-to-ISP Internet transit. A passive pole attachment has infrastructure and maintenance burdens even when it consumes no electricity directly. No operator-specific equipment, universal kWh/minute factor or emissions factor is prescribed.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.carrier-services |
| classification_refs | CPC 3.0 84110 Carrier services; classification is contextual, not approval of a mapping |
| covered_products | Inter-carrier call origination, transit and termination; interconnection; exclusive circuits; shared facility occupancy such as pole attachments |
| excluded_products | ISP-to-ISP Internet backbone peering/transit; retail subscriptions; content hosting; broadcasting content; carriage of parcels |
| representative_product | One specified annual wholesale carrier-service contract, instantiated within one service stratum |
| production_route | Active switching/transmission over wired or wireless networks; reserved exclusive circuit; passive shared infrastructure occupancy |
| market_state | Operational wholesale service delivered between declared demarcation points under a service agreement |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the declared wholesale call-carriage, exclusive-circuit or shared-facility service to another carrier |
| How much | One annual service contract with a measured, declared physical service bundle; do not pool unlike contracts |
| How well | Declared endpoints, technology, availability, capacity, call completion/quality and protection configuration appropriate to the stratum |
| How long or cycle | One specified consecutive twelve-month service period; actual dates and outages declared |
| reference_flow_link | carrier_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Annual carrier-service contract |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | service stratum; provider/recipient network boundary; origination/transit/termination responsibility; endpoints and geography; wired/wireless and switching technology; period; delivered connected call-minutes for calls; reserved bandwidth and circuit-hours for circuits; attachment count, occupied capacity/space, pole span and occupancy-hours for shared facilities; SLA and outages; redundancy; allocation model; upstream service inclusion |

The reference is the actual contracted annual service bundle, not an abstract equal-sized contract across suppliers. Declare the physical quantity even when billing is a fixed fee. A call-minute is connected traffic, with attempted calls, signalling and failed-call energy remaining in the network burden. Circuit-hours and attachment-hours include reserved idle availability. Optional intensities per connected minute, circuit-hour at a stated bandwidth or attachment-hour at stated geometry are derived outputs and must retain all qualifiers. Annual service use and realistic service scenarios follow `itu-l1410-2024` clauses 7.2.2.3–7.2.2.4. The annual service product-flow UUID remains unresolved. The verified count property and unit group use reference unit Item(s) with factor 1; item is the normalized unit alias used throughout this PCR. Countability does not establish a service-flow identity or comparability of unlike contracts.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| annual_reference | reference product | Number of items | item | One reference flow is one specified annual contract bundle; all inventory amounts are per reference flow. Preserve physical sub-denominators separately; never convert minutes, bandwidth-hours or attachment-hours into each other. |
| traffic_accounting | call-carriage and circuit service | Time | min; h | Use connected seconds / 60 for minutes; use exact active reservation hours for capacity-time. Declare one-way/two-way counting and demarcation; never sum ingress and egress of the same delivered call as two outputs. |
| electrical_conversion | electricity_lv, electricity_mv | Energy | MJ | Record electricity at the purchased supply meter; multiply kWh by 3.6 to obtain MJ. Include UPS/cooling losses once; do not multiply an already whole-site meter by an overhead factor. |
| asset_service_life | infrastructure rows | Number of items; Length; Mass | item; m; kg | Use asset-specific in-service quantities and evidenced useful lives; annual consumption equivalents do not imply annual physical replacement. Retain separate lifetime and utilization uncertainty. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Contracted network handover points and physical infrastructure portfolio supporting the annual service, with purchased energy/materials and separately bounded upstream carrier segments |
| starting_condition_role | A declared modelling cut at the carrier handover, not a claim that network assets or purchased transit have zero upstream burden |
| product_classification_scope | Wholesale carrier services as defined above; exclude ISP Internet backbone services |
| recursive_input_rule | Purchased call transit in the same category is a separately identified input at a declared handover; link a supplier dataset and terminate recursion there without re-expanding its already included network. Never replace missing supplier data with zero. |
| upstream_dataset_requirement | Geographic/time/technology-compatible energy and material supply, asset manufacture/transport and end-of-life treatment, plus contracted upstream transit; boundary and allocation provenance required |
| disclosure | Handover points, own/leased assets, upstream segments, active/passive stratum, life stages, life assumptions, overhead meters, allocation pools and cut-offs |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_lifecycle | Include attributable network equipment and support equipment manufacture, transport, operation, maintenance and end-of-life, including switching/control, transmission, cable/duct/pole and power/cooling systems actually used. Include radio access, microwave, satellite or submarine assets whenever the declared route uses them. The microwave asset and purchased satellite-transponder capacity below are explicit route branches; account for every further actual asset as a separate atomic exchange with a supplier inventory. | itu-l1410-2024 |
| boundary_support | Include network management, signalling, service provisioning, settlement/billing and attributable software development, data-centre operation, offices and service travel. Keep purchased cloud/data-centre service and its component electricity disjoint. Optional data-centre building construction is explicitly disclosed and sensitivity-tested if significant. | itu-l1410-2024 |
| boundary_cuts | Assess all life-cycle activities and each material omission for mass, energy and environmental significance and their cumulative effect. Missing data and passive operation do not establish negligible manufacture, upkeep or disposal burdens. End-user handsets and retail activities beyond the wholesale handover are excluded and reported. | itu-l1410-2024; unsd-cpc30-carrier |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| network | Carrier service operation | required | All strata, with each physical exchange conditional on actual presence | Service output, power, cooling and purchased transit | 1 item annual contract |
| infrastructure | Network infrastructure provision and retirement | required | Installed assets attributable to the service, including passive shared facilities | Annualized asset manufacture and end-of-life | Per reference flow |
| support | Carrier service management and maintenance | required | Provisioning, network control, billing, software and field work supporting the service | Attributable support burdens | Per reference flow |

### Process: Carrier service operation (`network`)

#### Inputs

##### Product flows

###### Low-voltage grid electricity (`electricity_lv`)

Calculation rules: `normalize_service`.

For purchased end-use supply below 1 kV only; meter switching, transmission, cooling, UPS and standby demand in disjoint pools. Match supply geography, year, consumption mix and end-use delivery to the actual site; the selected identity already includes MV-LV transformer and terminal distribution losses, which must not be added again. It supplies no universal emissions factor. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity_lv)
  - Upper: max(H_electricity_lv)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity_lv
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Medium-voltage grid electricity (`electricity_mv`)

Calculation rules: `normalize_service`.

Include where purchased at medium voltage; do not also count the same purchase in electricity_lv.

- Selected flow: Electricity, alternating current, medium voltage
- Flow property / unit: Energy / MJ
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity_mv)
  - Upper: max(H_electricity_mv)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity_mv
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Backup generator fuel (`diesel`)

Calculation rules: `normalize_service`.

Include measured backup testing and outage operation; purchased fuel excludes its downstream combustion inventory.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling make-up water (`cooling_water`)

Calculation rules: `normalize_service`.

Include water-cooled facilities only; retain source and discharge destination.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_water)
  - Upper: max(H_cooling_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling refrigerant make-up (`refrigerant`)

Calculation rules: `normalize_service`.

For equipment charged with R410A only; identify other actual refrigerants in separate specific rows. Purchases are not automatically emissions.

- Selected flow: Refrigerant R410A
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`

###### Purchased satellite transponder capacity (`satellite_capacity`)

Calculation rules: `satellite_capacity_quantity`; `normalize_service`.

Required when satellite capacity supplies the carrier segment. Declare orbit, beam, frequency band, reserved bandwidth, availability and protection. The purchased service supplier inventory must include attributable satellite manufacture and integration, transport and launch/launcher allocation, ground station/control manufacture and operation, station energy, and end-of-life/disposal assumptions. Do not duplicate supplier-included ground energy/assets or purchased call transit. Missing launch or ground data requires an explicit incomplete boundary and further data collection. Preserve high-altitude emission and re-entry impact limitations rather than claiming they are completely characterized.

- Selected flow: Satellite transponder capacity service
- Flow property / unit: Time / h
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_satellite`
- Sources: `itu-l1410-2024`; `arcep-ict-gap-2023`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_satellite_capacity)
  - Upper: max(H_satellite_capacity)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for satellite_capacity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased upstream call transit (`upstream_transit`)

Calculation rules: `normalize_service`.

Record only externally supplied segments in connected minutes and document each handover; preserve supplier boundary.

- Selected flow: Wholesale telephone call transit
- Flow property / unit: Time / min
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service`
- Sources: `itu-l1410-2024`

#### Outputs

##### Product flows

###### Delivered annual service (`carrier_service`)

The single quantitative reference output is exactly 1 item annual contract; actual minutes, capacity-time or occupancy-time are qualifying records, not interchangeable co-products.

- Selected flow: Annual carrier-service contract
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol: `cp_service`
- Sources: `itu-l1410-2024`

##### Waste flows

###### Cooling blowdown (`cooling_effluent`)

Calculation rules: `normalize_service`.

When discharged to treatment, record measured blowdown and its treatment supplier; do not call it an elementary water emission.

- Selected flow: Cooling tower blowdown wastewater
- Flow property / unit: Volume / m3
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_effluent)
  - Upper: max(H_cooling_effluent)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_effluent
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Generator carbon dioxide (`generator_co2`)

Calculation rules: `normalize_service`; `combustion_species`.

Apply species-specific combustion calculation to generator diesel only; no grid generation emissions here.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_generator_co2)
  - Upper: max(H_generator_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for generator_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Generator nitrogen oxides (`generator_nox`)

Calculation rules: `normalize_service`; `combustion_species`.

Use engine/load-specific NOx measurement or documented factor; preserve NO2-equivalent reporting basis.

- Selected flow: Nitrogen oxides, as NO2, to air
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`

###### Generator fine particles (`generator_pm`)

Calculation rules: `normalize_service`; `combustion_species`.

Record separately from NOx and CO2 using a matched engine/control factor or measurement.

- Selected flow: Particulate matter, below 2.5 micrometres, to air
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_generator_pm)
  - Upper: max(H_generator_pm)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for generator_pm
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Difluoromethane leakage (`r32_air`)

Calculation rules: `normalize_service`; `leakage_species`.

Calculate species mass from measured R410A leakage and documented actual blend fraction; do not report CO2-equivalent as an elementary mass flow.

- Selected flow: Difluoromethane (HFC-32), to air
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r32_air)
  - Upper: max(H_r32_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r32_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Pentafluoroethane leakage (`r125_air`)

Calculation rules: `normalize_service`; `leakage_species`.

Calculate separately from HFC-32 with the same verified leakage balance.

- Selected flow: Pentafluoroethane (HFC-125), to air
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`

### Process: Network infrastructure provision and retirement (`infrastructure`)

#### Inputs

##### Product flows

###### Switch manufacture equivalent (`switch_asset`)

Calculation rules: `normalize_service`; `asset_consumption`.

Include switching route assets; use supplier manufacture/transport inventory with use electricity excluded.

- Selected flow: Telecommunications network switch
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_switch_asset)
  - Upper: max(H_switch_asset)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for switch_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Microwave transceiver manufacture equivalent (`microwave_asset`)

Calculation rules: `asset_consumption`; `normalize_service`.

Required for a microwave route; record radio frequency, capacity, protection, tower/antenna support and own-site electricity. Use manufacture/transport-only supplier equipment data; count antenna/tower assets separately if not included.

- Selected flow: Point-to-point microwave radio transceiver
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_microwave_asset)
  - Upper: max(H_microwave_asset)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for microwave_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Optical fibre cable manufacture equivalent (`fibre_asset`)

Calculation rules: `normalize_service`; `asset_consumption`.

Include the actually used route length, cable specification and infrastructure sharing; dark or exclusive circuits retain reserved capacity burdens.

- Selected flow: Optical fibre cable
- Flow property / unit: Length / m
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Timber pole manufacture equivalent (`pole_asset`)

Calculation rules: `normalize_service`; `asset_consumption`.

For timber pole attachments only, include attributable pole provision and upkeep; concrete or steel poles require their own specific flow rather than substitution of timber.

- Selected flow: Treated timber utility pole
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Backup battery manufacture equivalent (`battery_asset`)

Calculation rules: `normalize_service`; `asset_consumption`.

For lead-acid backup storage only; distinguish other battery chemistries and replacement lives.

- Selected flow: Stationary lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Retired switch (`waste_switch`)

Calculation rules: `normalize_service`; `asset_consumption`.

Use prospective end-of-life mass associated with annual asset consumption, or a separately justified steady-state retirement model; do not combine both.

- Selected flow: Waste telecommunications network switch
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_switch)
  - Upper: max(H_waste_switch)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_switch
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired microwave transceiver (`waste_microwave`)

Calculation rules: `asset_consumption`; `normalize_service`.

For microwave routes, derive equipment retirement kg from annual item equivalents and measured kg/item; link a disjoint treatment route.

- Selected flow: Waste microwave radio transceiver
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_microwave)
  - Upper: max(H_waste_microwave)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_microwave
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired optical cable (`waste_cable`)

Calculation rules: `normalize_service`; `asset_consumption`.

Retain retrieval fraction, mass per metre and actual end-of-life route; unretrieved cable is explicitly modelled.

- Selected flow: Waste optical fibre cable
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cable)
  - Upper: max(H_waste_cable)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired timber pole (`waste_pole`)

Calculation rules: `normalize_service`; `asset_consumption`.

Retain preservative and hazardous-waste classification; no automatic recycling credit.

- Selected flow: Waste treated timber pole
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_pole)
  - Upper: max(H_waste_pole)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_pole
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired lead-acid battery (`waste_battery`)

Calculation rules: `normalize_service`; `asset_consumption`.

Link licensed treatment and collection route without adding end-of-life already included in the supplier asset dataset.

- Selected flow: Waste lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_battery)
  - Upper: max(H_waste_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Carrier service management and maintenance (`support`)

#### Inputs

##### Product flows

###### Support electricity (`support_power`)

Calculation rules: `normalize_service`.

Include low-voltage provisioning, settlement, software development and office meters outside network energy pools. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_power)
  - Upper: max(H_support_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Maintenance road travel (`field_travel`)

Calculation rules: `normalize_service`.

Include actual maintenance/business travel where this vehicle class is used; use a complete transport dataset and do not also enter its fuel.

- Selected flow: Passenger transport by diesel passenger car
- Flow property / unit: Transport / person-km
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_field_travel)
  - Upper: max(H_field_travel)
  - Unit: person-km
  - Basis: Per reference flow, independently screened by qa_matched_records for field_travel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased cloud compute (`cloud_compute`)

Calculation rules: `normalize_service`.

For purchased management/billing compute only; disclose vCPU/RAM and provider scope. Do not also enter provider electricity or hardware.

- Selected flow: Virtual machine compute service
- Flow property / unit: Time / h
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_compute)
  - Upper: max(H_cloud_compute)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_disaggregate | First separate directly metered equipment/segments and supplier services. Pool only disjoint annual burdens. Include wholesale and retail traffic, owner use and all other users sharing the pool in its allocation denominator. An interconnection settlement payment is not a physical co-product. | itu-l1410-2024 |
| allocation_active | For circuit-switched shared control/access use active service time; for packet-switched resources use carried traffic where the load dependency is supported. Separate measured load-independent power where appropriate and allocate it using availability/use-time supported by the service scenario. Transmission shared resources use carried traffic. Keep failed-call, signalling and idle burdens in a reconciled pool, never make them vanish when output is low. | itu-l1410-2024 |
| allocation_capacity | For an exclusive circuit allocate its dedicated assets and reserved capacity over the contracted availability period, even when traffic is zero. For shared poles use engineering-justified occupied space or structural capacity multiplied by occupancy duration, covering the owner's and every tenant's demand. State the constraining physical resource and distribute unassigned spare infrastructure consistently across users. These are declared foreground allocation implementations, not numeric factors supplied by the standard; test an alternative physical driver. | itu-l1410-2024; unsd-cpc30-carrier |
| allocation_support | Allocate shared service-provider support by measured subscriptions/users or transactions appropriate to the actual work; separate billing transactions from transport traffic. If no defensible physical basis is possible, disclose and justify an economic fallback using same-year revenues for the same disjoint pool, and show a physical-driver sensitivity. Do not use price as the reference output. | itu-l1410-2024 |
| allocation_endoflife | Record supplier recycling allocation, recycled content and treatment boundaries. Use one consistent allocation convention with sensitivity for materially different alternatives; never add a separate avoided-primary-material credit to an asset dataset already containing that benefit. Declare whether end-of-life is included in asset input or modelled as a waste treatment output. | itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | network | delivered service and bought transit | contracts and traffic counters | contract ID; stratum; endpoints; dates; call segment; connected seconds; failed calls; bandwidth; circuit reservation hours; attachment count/space/load; occupancy hours; availability; upstream segment | Reconcile contract, switch counters, reservation logs and facility occupancy register; compare provider and recipient handover records without duplicate ingress/egress counts; Aggregation calculation: Assemble the actual service bundle per reference flow; preserve minutes, bandwidth-hours and occupancy-hours separately | item; s; min; Mbit/s; h; m | Continuous counters with monthly close | Same complete twelve months | All nodes and facility spans used by the declared contract | per reference flow | Signed contract; counter configuration; outage and settlement reconciliation |
| cp_energy | network | purchased electricity | calibrated meters and supplier bills | site; voltage; meter boundary; timestamp; kWh; UPS output; cooling meter; generator output; service allocation drivers | Reconcile whole-site bills with disjoint network/cooling/UPS submeters; use engineering models only for missing meters and label them; Aggregation calculation: Attributable electricity per reference flow using normalize_service; kWh multiplied by 3.6 for MJ | kWh; MJ | Interval measurements with monthly close | Same complete twelve months | Own and leased operating sites, each supply region separately | per reference flow | Calibration; meter hierarchy; bill reconciliation; missing-data fraction |
| cp_fuel | network | backup diesel and individual exhaust species | tank and generator records | deliveries; opening/closing stock; fuel density; fuel mass; operating hours/load; generator model; test/outage split; each pollutant measurement/factor and its unit Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings. | Reconcile tank mass balance with generator run logs; obtain documented engine/load-specific factors or measurements separately for CO2, NOx and PM2.5; Aggregation calculation: Attribute fuel and each species to service pools, then per reference flow Reconcile source-specific releases with the net total on the same boundary. | kg; h; kg pollutant/kg fuel | Each delivery and run; annual balance | Same complete twelve months | Generators serving the contract's operating sites | per reference flow | Tank survey; density certificate; engine test/factor reference and uncertainty |
| cp_cooling | network | water, refrigerant and effluent | cooling meters and service records | water input; blowdown; evaporative loss; refrigerant identity; opening/closing installed and store mass; external purchases and transfers; externally exported recovered mass; internal charge/recovery transfers; blend mass fractions; treatment recipient | Reconcile separate water balance and refrigerant mass balance; distinguish recovered refrigerant from release; inspect maintenance incidents; Aggregation calculation: Attributable quantities and individual released species per reference flow | m3; kg | Meter monthly and each service event | Same complete twelve months | Cooling systems supporting included sites only | per reference flow | Meter checks; service sheets; refrigerant specification; waste transfer records |
| cp_assets | infrastructure | each asset input and retirement flow | asset register and supplier inventories | asset type/model; count/length/mass; installed dates; remaining and total life; measured pole occupancy/engineering capacity; allocation drivers; asset mass in kg/item or kg/m as applicable; kg-based assets retain kg; retrieval fraction; production/transport/EOL boundary; treatment routes | Survey the supporting assets and reconcile with GIS/network topology; obtain manufacturer bills of materials or asset LCI and evidenced lives; model retirement scenario with explicit recovery assumptions; Aggregation calculation: Apply asset_consumption and normalize_service to each specific asset and its disjoint end-of-life treatment, per reference flow | item; m; kg; year; h | Annual register with event updates | Same annual service period; lifetimes separately evidenced | Owned/leased switches, cable spans, poles, batteries and every other actual supporting asset | per reference flow | Asset register; engineering drawings; life evidence; supplier LCI boundary; treatment evidence |
| cp_support | support | power, travel and purchased compute | work logs, bills and supplier data | staff/work orders; service provisioning/billing/software task hours; low-voltage kWh; travel mode/occupancy/person-km; cloud VM hours and vCPU/RAM; supplier boundary; allocation drivers | Reconcile service work orders with dedicated/shared support activities; separate provider compute from own-site meters; Aggregation calculation: Assign directly attributable work first, allocate shared support, then report per reference flow | kWh; person-km; h | Monthly plus each field visit | Same complete twelve months | Network operations centre, offices, field routes and contracted cloud provider | per reference flow | Task sampling; travel receipts; cloud invoices/configuration; boundary reconciliation |
| cp_satellite | network | purchased satellite capacity | supplier contract, reservations and lifecycle inventory | orbit; beam; band; bandwidth; reservation hours; total shared capacity-time; redundancy; supplier space/launch/ground boundaries; life assumptions; supplier allocation and characterization gaps | Reconcile transponder reservations with invoices and supplier segment inventory; require a consistent bandwidth configuration, then derive contract-attributable service hours with satellite_capacity_quantity and allocate once using normalize_service | h; MHz; year | Monthly, plus contract/constellation changes | Same twelve months as service | Each purchased satellite segment and provider, including declared ground handovers | per reference flow | Contract; reserved-capacity logs; supplier space/launch/ground LCI and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_service | all inventory rows | For each disjoint annual pool p, f_p = w_contract,p / sum(w_all_users,p); attributable quantity = pool quantity multiplied by f_p; sum attributable quantities per 1 item annual contract. Direct records of this contract have f_p = 1. All shares for a complete pool must sum to 1; define a separate pool when physical drivers differ. | Annual quantities; complete user weights; cp_service; relevant row protocol | Inventory amount per reference flow | itu-l1410-2024 |
| service_intensities | carrier_service | Call intensity = annual contract inventory / connected minutes; circuit intensity = annual contract inventory / declared circuit-hours at specified bandwidth; shared-facility intensity = annual contract inventory / attachment-hours at specified geometry. Report separately and only for positive measured denominators; zero traffic never removes a reserved service or its annual inventory. | cp_service; annual inventory; stratum | Qualified optional intensity, never a merged cross-stratum factor | itu-l1410-2024 |
| asset_consumption | switch_asset, fibre_asset, pole_asset, battery_asset, microwave_asset, waste_switch, waste_cable, waste_pole, waste_battery, waste_microwave | First calculate the unallocated annual pool equivalent = installed quantity multiplied by fraction of the assessment year in service / evidenced total useful life in years. Convert item-based equipment and poles to end-of-life kg using measured kg/item; convert cable metres using measured kg/m; battery quantities already in kg remain in kg with no second mass-per-item multiplier. Apply documented treatment/retrieval fractions and reconcile all destinations and retained material. Only after these operations apply normalize_service once to each disjoint annual pool; do not multiply by allocation share inside asset_consumption. Supplier asset datasets must exclude separately modelled use and EOL stages. | cp_assets; asset quantity; life; allocation weights; mass per unit; treatment fractions | Asset input and separate end-of-life quantities per reference flow | itu-l1410-2024 |
| combustion_species | generator_co2, generator_nox, generator_pm | Annual fuel mass = opening stock + deliveries - closing stock - non-generator transfers - pre-combustion leakage and discard. For each species separately, emissions = fuel mass multiplied by a documented engine/load-matched species factor, or use measured annual species totals; then apply normalize_service. Preserve mass/volume density conversions and pollutant units. Factors must be acquired for the actual generator; this PCR supplies no default factor. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission. | cp_fuel; species measurement or factor; service allocation | Each individual air-emission mass per reference flow | itu-l1410-2024 |
| leakage_species | r32_air, r125_air | Use one boundary covering both installed charge and all on-site stores: release = opening total mass + external receipts - closing total mass - external exports (including recovered refrigerant actually exported). Recovery or charging between equipment and on-site stores is internal and cancels; do not subtract it again. Reconcile external and internal transfer records before calculating release. Species mass = nonnegative verified release multiplied by actual documented blend fraction; allocate per reference flow. A negative balance triggers investigation and is not forced to zero. | cp_cooling; actual component fractions; service allocation | Individual HFC-32 and HFC-125 masses per reference flow | itu-l1410-2024 |
| satellite_capacity_quantity | satellite_capacity | Sum reserved transponder-hours for the declared constant bandwidth/beam configuration; separate unlike configurations. If supplier data is per MHz-hour, multiply declared MHz by reserved hours and use the matching supplier capacity-time denominator; never treat one hour of unequal bandwidth as equal. Supplier allocation embedded in per-capacity service data is not applied again; normalize_service only allocates any remaining genuinely shared contract pool. | cp_satellite; bandwidth; reserved hours; supplier declared unit | Purchased satellite service per reference flow at stated bandwidth | itu-l1410-2024; arcep-ict-gap-2023 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_contract | service | Complete all required qualifiers; retain traffic model, topology and demarcation. Maintain separate results for every service stratum and distinct SLA/capacity. | cp_service; unsd-cpc30-carrier; itu-l1410-2024 |
| dq_temporal | all records | Use a representative complete twelve-month period matching service and energy counters; identify outages, missing intervals and extrapolation. Asset lives have explicit provenance and sensitivity. | cp_service; cp_energy; cp_assets |
| dq_completeness | boundary | Reconcile energy pools and all allocation shares to full totals; separately screen all actual hardware types, radio/satellite/submarine route assets, buildings, chemicals and support activities. Add each present physical flow as its own specific row; an example list is not permission to omit actual exchanges. | Meter hierarchy; supplier boundaries; ITU checklist |
| dq_unresolved | flow identities and modelled data | Unresolved flow/property/unit-group identities block an identity-complete deliverable. Mark models, factors, supplier proxy data and missing life stages with uncertainty; never invent ranges or treat absence as zero. | Direct identity reads; supplier source and uncertainty register |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validation_service | Require one declared service stratum, one annual reference output and complete physical delivery/SLA qualifiers. Reject pooled cross-stratum intensities, monetary functional units and duplicate ingress/egress counts. | unsd-cpc30-carrier; itu-l1410-2024 |
| validation_balance | Reconcile electricity hierarchy, fuel stocks, water/refrigerant balances, asset life and end-of-life fractions, and allocation shares to complete pools. Investigate negative amounts and zero denominators; preserve outage/idle/test burdens. | itu-l1410-2024 |
| validation_boundary | Verify each purchased upstream segment, asset LCI and cloud service for disjoint life stages. Require explicit evidence for all cut-offs, including passive facilities; no automatic recycling credits or avoided-emission claims. | itu-l1410-2024 |
| validation_identity | Verify UUID identity, reference property, unit compatibility and bilingual names from direct database reads before a usable inventory is released. Keep unresolved service flow identities explicit. Neither this candidate PCR nor mechanical checks establish scientific approval. | itu-l1410-2024 |
| validation_numeric | Require every measured/modelled amount, weight, factor, life, fraction and intensity to be finite. Quantities and weights are nonnegative; useful lives, total allocation weights and optional intensity denominators must be strictly positive. Year-in-service, allocation, retrieval and treatment fractions are within 0–1 and reconcile. Reject NaN, infinity, negative stock-derived releases, inconsistent units and missing denominators; retain an explicit error or manual-review outcome until investigated. | itu-l1410-2024 |
| verify_fossil_origin | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | itu-l1410-2024 |
| verify_fuel_draw | Reject stock drawdown as a proxy for combustion. Reconcile supply, burner feed and pre-combustion losses. Leave unexplained differences unresolved. | itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional annual wholesale carrier-service inventory with full declared service stratum and physical bundle |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Supply-chain modelling of the same carrier service, route, SLA, period and capacity after identity and methodological review |
| excluded_use | Unqualified comparisons of different contracts; generic retail telecom factors; ISP Internet backbone substitution; avoided-travel or avoided-carbon claims without a separate consequential/comparative study |
| required_metadata | Contract stratum and physical bundle; endpoints; technology; switching type; SLA; actual dates; reservation/traffic scenario; asset lives; upstream segments; electricity mix and voltage; allocation pools and drivers; source versions |
| required_quality_disclosure | Primary-data coverage; identity gaps; proxies; load/idle allocation; lifetimes; optional building scope; all cut-offs; supplier and EOL overlap checks; uncertainty and sensitivities |
| update_trigger | Material change in endpoints, capacity, traffic mix, SLA/redundancy, assets/lives, supply mix or allocation; new data period or resolution of material evidence/identity gaps |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-carrier | official_guidance | United Nations Statistics Division, CPC Version 3.0, subclass 84110, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/84110 | Wholesale carrier category includes calls, exclusive circuits and joint facilities; excludes ISP-to-ISP Internet backbone traffic |
| itu-l1410-2024 | standard | ITU-T Recommendation L.1410 (11/2024), Methodology for environmental life cycle assessments of information and communication technology goods, networks and services, https://www.itu.int/rec/T-REC-L.1410-202411-I/en ; clauses 7.2.2.3–7.2.2.4, 7.2.3.4–7.2.5, 7.3.1–7.3.3.9 | Annual service and realistic traffic scenarios; complete network/service boundary; data quality; network and service allocation; EOL. Site-specific collection/calculation implementations in this PCR are declared foreground protocols, not source-supplied numerical factors. |
| arcep-ict-gap-2023 | official_guidance | ARCEP Technical Experts Committee, Assessment of the environmental impact of the ICT sector: methodological gap analysis, April 2023, https://en.arcep.fr/uploads/tx_gspublication/environment-impact-ICT-sector-methdological-gap-analysis_april2023.pdf , satellite systems section | Satellite supplier boundary: space, launch and ground segments; a complete supplier inventory must disclose these segments, lifetime/capacity allocation and unresolved impact coverage. |
