---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.mobile-text-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Mobile text services

## 1. Scope and Applicability

This PCR covers access to SMS for sending and receiving text on cellular phones, mobile phones, smartphones and similar SMS-capable mobile devices, across operators, brands and supported radio generations. It covers mobile-originated (MO) and mobile-terminated (MT) SMS, charged inbound, outbound or both, including pay-per-text, prepaid message allowances and time-based or unlimited access. Single-part and concatenated text, different encodings, on-net/off-net and roaming paths are scenario variants of the service. They retain separate delivery, segment and resource records. The official boundary is CPC 3.0 subclass 84132 (`unsd-cpc30-mobile-text`, printed page 437).

Do not broaden the word text into every messaging application. The official 84132 note specifies SMS; MMS is explicitly named in the adjacent fixed-telephony note, not in 84132. This PCR therefore excludes the MMS message body, uploaded/downloaded image/audio/video attachments, RCS, instant-messaging/OTT applications and their general mobile-data service. A notification transported as SMS can enter only as its actual SMS bearer, without pulling the referred MMS payload into this category. An object actually encoded inside an SMS is recorded in its SMS user-data/segment fields, not as an assumed MMS attachment. Bank-alert/advertising notification applications are distinguished from their separately bounded SMS transport; notification application service is listed under 84190 (printed page 439). Fixed-location SMS access belongs to the fixed-telephony boundary. Voice, private circuits, specialised telemetry and wholesale carrier facilities are not the retail mobile SMS reference product.

A logical user message, an encoded SMS transfer unit, an attempted delivery and a billed text are different quantities. A service-centre acknowledgement is not evidence of receipt at the destination device; device receipt is not evidence that a person read it. Retain unsuccessful attempts, retries, duplicate suppression, expiry, store-and-forward time and delivery-status signalling in the burden inventory. These distinctions follow `etsi-sms-23040`, clauses 2.1.1, 3.1 and 9.2.3.24.1; no universal characters-per-message or kWh-per-text factor is specified.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.mobile-text-services |
| classification_refs | CPC 3.0 84132 Mobile text services; classification context does not establish an accepted mapping |
| covered_products | Access to send/receive mobile SMS text; MO/MT; inbound/outbound charging; metered, allowance and temporal/unlimited plans; actual concatenated and encoded text variants |
| excluded_products | MMS body and attachments; RCS/OTT messages and general mobile data; mobile voice; fixed-location SMS access; notification application/campaign service; private circuits; specialised telemetry; wholesale carrier facilities |
| representative_product | One equivalent annual SMS-capable mobile account with declared access quality, network/terminal configuration and actual SMS use profile |
| production_route | Mobile device through SMS-supporting access/control/core, SMS service centre/store-and-forward, interconnect/roaming and destination endpoint; actual CS, packet/IMS or satellite SMS route disclosed |
| market_state | Operational SMS access and use under a declared mobile account entitlement; tariffs do not define physical output |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Make SMS sending and receiving available to a mobile account and carry its declared actual SMS traffic to the stated delivery endpoints |
| How much | One equivalent annual SMS account service, with separately declared logical messages, transfer segments, attempts and confirmed delivery outcomes |
| How well | Declared coverage, bearer, service availability, delivery evidence endpoint, delay/expiry policy, encoding and concatenation support; no implied guarantee of human reading |
| How long or cycle | One specified consecutive twelve-month calendar service period; actual available account-hours and calendar hours retained |
| reference_flow_link | mobile_sms_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Annual mobile SMS access and use service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | account entitlement and tariff type; study year and actual hours; available SMS account-hours; access coverage and SLA; device types and sender/recipient endpoint boundary; SMS bearer and network topology; MO/MT and on-net/off-net/roaming mix; encoding and concatenation scheme; logical message and segment definitions; attempted, accepted, delivered, failed, expired and unknown counts; deduplication key; confirmation endpoint; latency/validity policy; SMS versus MMS/OTT exclusions; network/terminal/support allocation drivers; supplier boundaries |

Annual service use with a realistic traffic scenario follows `itu-l1410-2024` clauses 7.2.2.3–7.2.2.4. Let H be the actual calendar hours in the declared twelve months and A the sum of each account's union of hours with its declared SMS entitlement available; keep MO-only, MT-only and jointly available hours separate. Equivalent account-years U = A / H. Use a coherent plan/SLA/device/route stratum and report its measured traffic profile; do not equate unlike account-years merely because their prices match. A zero-message but available account retains its share of access, standby, asset and support burdens. Optional per-completion throughput ratios use matching same-year resource-event and completion-event windows, positive measured denominators and a stated evidence class; they are not complete message/cohort footprints or substitutes for access supply.

The count property and unit group are verified identities; item is the normalized alias of the group's reference unit Item(s), factor 1. The annual SMS service product-flow UUID remains unresolved, and countability does not establish a service-flow identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_supply_basis | reference product and all inventory rows | Number of items | item | One reference flow is one equivalent annual SMS account service; report every exchange per reference flow. Use actual account availability, not purchased text allowance or sales revenue, to establish the access denominator. |
| sms_counting | SMS use records | Number of items | item | Preserve logical messages, unique segment transfers, hop-specific attempts, retries and billed units as separate counters. One concatenated logical message can require multiple transfer units. Report complete, deduplicated destination-confirmed segment sets separately from application-confirmed logical reassembly; neither establishes human reading. |
| encoding_units | text/segment metadata | Data quantity | octet; character | Record actual encoding, encoded octets, user-data header and segment counts. Do not infer segments by dividing character count by a universal 160 or infer attachment traffic from text length. A billed unit conversion requires the actual tariff rule and reconciliation. |
| electrical_units | purchased electricity rows | Energy | MJ | Electrical kWh multiplied by 3.6 gives MJ. Whole-site, cooling and UPS/charger losses are counted once; purchased end-use electricity identities already including distribution losses must not receive the same losses again. |
| electricity_lv_identity | network_electricity_lv, terminal_electricity, support_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Use verified Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`; MJ factor1 and kWh factor3.6. This identity rule does not verify the medium-voltage flow. |
| asset_units | asset inputs and retirement | Number of items; Length; Volume; Mass | item; m; m3; kg | Derive annual physical consumption equivalents from asset-specific calendar lives and installation/retirement dates, including idle, shutdown and repair periods held for service. Convert item to kg with measured kg/item, cable m to kg with kg/m and concrete m3 to kg with kg/m3. Assets collected in kg stay in kg without a second mass multiplier. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared annual mobile SMS account availability, actual SMS network path and relevant sender/recipient devices, with purchased energy, assets and separately bounded interconnect/roaming inputs |
| starting_condition_role | A service-supply and network-handover description; not a zero-burden starting point for equipment, terminals or upstream SMS transport |
| product_classification_scope | Retail mobile SMS access and text transfer under 84132, with explicit exclusions above |
| recursive_input_rule | Purchased same-category SMS transfer is recorded at a declared handover and linked to a supplier dataset whose included nodes/endpoints/life stages are explicit. Terminate recursion at that supplier boundary; do not reconstruct and charge its included resources again. |
| upstream_dataset_requirement | Compatible electricity/material supply, equipment/terminal manufacture and transport, treatment, and supplier SMS/roaming segments; documented delivery, allocation and lifespan scope |
| disclosure | Sender and recipient scope; own/leased/cloud resources; access availability; buffering and retries; actual bearer/routes; embedded versus separately modelled device/network parts; upstream segment coverage; allocation, cut-offs and missing identity/data |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_complete | Include attributable sender and recipient terminal manufacture, transport, use and end-of-life, SIM/charging equipment when not already included, radio access, backhaul, signalling/control, SMS service centre, storage, interconnect/roaming, power/cooling and support infrastructure. This is a complete service boundary. An operator-only network slice is separately identified as partial and cannot be presented as the complete reference service. | itu-l1410-2024 |
| boundary_devices | Include SMS composing, transmission, reception and observed reading/display activity in the declared scenario, plus attributable availability/standby. Do not infer read time from a delivery acknowledgement. For application-originated SMS, the SMS gateway and bearer are included; the bank/advertising application producing the notification remains outside this SMS service. For a non-mobile short-message entity, include its SMS interface/gateway while excluding the downstream notification application. Supplier segments and endpoint records must partition these activities without overlap. | itu-l1410-2024; etsi-sms-23040; unsd-cpc30-mobile-text |
| boundary_routes | Include all actual terrestrial, IP/IMS/Wi-Fi-assisted or satellite SMS resources. Supplier SMS services must disclose their own access/core/endpoint scope. Satellite supply must include its attributable space, launch and ground segments with life/capacity allocation and disposal assumptions; missing or uncharacterized upper-atmosphere/re-entry impacts remain explicit. | itu-l1410-2024; arcep-ict-gap-2023 |
| boundary_omissions | Screen manufacture, transport, operation, software development, consumables, offices and field travel for completeness; include all actual significant physical exchanges as individual atomic rows. Evaluate cut-offs jointly for mass, energy, environmental importance and cumulative effects. Missing data, low traffic, pre-existing or leased assets and no direct emissions do not establish zero upstream burdens. Building/civil works scope and any optional data-centre building exclusion require disclosure and materiality sensitivity. | itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| network | SMS access and network operation | required | All services; each exchange only when present in the actual route | Access availability, transfer, store-and-forward and output | 1 item annual SMS account service |
| assets | Network asset provision and retirement | required | Actual owned/leased access, core and site assets outside supplier-service datasets | Annualized manufacture, transport and end-of-life | Per reference flow |
| endpoints | SMS endpoint devices and charging | required | Relevant mobile sender/recipient devices and SMS gateways per declared complete route | Terminal life cycle and attributed electricity | Per reference flow |
| support | Service provisioning and support | required | Management, software, billing, offices and field maintenance attributable to SMS | Support services and energy | Per reference flow |

### Process: SMS access and network operation (`network`)

#### Inputs

##### Product flows

###### Low-voltage network electricity (`network_electricity_lv`)

Calculation rules: `normalize_sms`.

Use only purchased end-use supply below 1 kV with compatible geography, year and consumption mix. The identity includes MV-LV transformer and terminal distribution losses; do not add them again. Include SMS radio/control/SMSC/storage, cooling, UPS and standby in disjoint meter pools. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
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
  - Lower: min(H_network_electricity_lv)
  - Upper: max(H_network_electricity_lv)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for network_electricity_lv
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Medium-voltage network electricity (`network_electricity_mv`)

Calculation rules: `normalize_sms`.

Where purchased at medium voltage, preserve its supply boundary and own conversion losses; do not also count the same purchase as low-voltage electricity.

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
  - Lower: min(H_network_electricity_mv)
  - Upper: max(H_network_electricity_mv)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for network_electricity_mv
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Backup diesel (`backup_diesel`)

Calculation rules: `normalize_sms`.

Include actual backup tests and outages. Upstream fuel supply must exclude separately modelled onsite combustion.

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
  - Lower: min(H_backup_diesel)
  - Upper: max(H_backup_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for backup_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling make-up water (`cooling_water`)

Calculation rules: `normalize_sms`.

For water-cooled sites only, record purchased make-up and discharge destinations; absence requires site evidence.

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

###### R410A make-up (`r410a_input`)

Calculation rules: `normalize_sms`.

Only R410A systems use this row; other actual refrigerants require separate chemical-specific cards. Purchased refrigerant is not automatically leaked mass.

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

###### Purchased SMS transfer segment (`upstream_sms`)

Calculation rules: `normalize_sms`.

Record actual interconnect/roaming transfer units at the declared hop and acceptance/delivery endpoint; reconcile supplier billing units, failed attempts and included infrastructure. Do not treat one segment as one concatenated logical message.

- Selected flow: SMS transfer service, one transfer unit
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_upstream`
- Sources: `itu-l1410-2024`

###### Purchased satellite SMS transfer (`satellite_sms`)

Calculation rules: `normalize_sms`.

Conditional on actual satellite SMS support, never assumed for every satellite device. Supplier scope includes attributable space/launch/ground manufacture and operation and disposal, with disclosed lifetime/capacity allocation and impact gaps. Keep this segment disjoint from upstream_sms and own endpoint devices.

- Selected flow: Satellite SMS transfer service, one transfer unit
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_upstream`
- Sources: `itu-l1410-2024`; `arcep-ict-gap-2023`

###### Reserved terrestrial SMS access (`reserved_sms_access`)

Calculation rules: normalize_sms.

Include when purchased terrestrial SMS access/capacity is kept available, including zero-message periods. Record reservation start/end, MO/MT capability, gateway/handover, committed SMS throughput/capacity, delay/SLA and protection configuration; unlike configurations are separate. In split supplier data this row contains the availability baseline and per-transfer rows contain only disjoint variable transfer burdens. A complete bundled supplier dataset is used once and excludes duplicate reservation or per-transfer baseline quantities; per-delivered-unit factors alone cannot demonstrate zero-use reserved supply.

- Selected flow: Reserved terrestrial SMS transfer capacity service
- Flow property / unit: Time / h
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_upstream`
- Sources: `itu-l1410-2024`

###### Reserved satellite SMS access (`reserved_satellite_sms_access`)

Calculation rules: normalize_sms.

Include actual reserved satellite SMS availability even at zero transfers. Declare orbit/beam, frequency/bandwidth or contracted SMS throughput, directional entitlement, handovers, SLA, redundancy and hours. Supplier inventory covers disjoint attributable space/launch/ground lifecycle baseline. Do not add this baseline when already included in a complete bundled satellite service; variable transfer service is separately bounded.

- Selected flow: Reserved satellite SMS transfer capacity service
- Flow property / unit: Time / h
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_upstream`
- Sources: `itu-l1410-2024`

#### Outputs

##### Product flows

###### Annual SMS service output (`mobile_sms_service`)

Exactly one equivalent annual account service is the reference output. Logical messages, segments and attempts describe its use profile and are not interchangeable co-product outputs.

- Selected flow: Annual mobile SMS access and use service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol: `cp_access`
- Sources: `itu-l1410-2024`

###### Recovered R410A exported for reuse (`recovered_r410a_product`)

Calculation rules: normalize_sms.

Only actual recovered R410A exported as a reusable product after its classification and recipient acceptance are verified. Internal recovery to on-site store is not this output. Product export is distinct from the waste-treatment route and is deducted once as external mass in the release balance; no automatic avoided-production credit is granted.

- Selected flow: Recovered refrigerant R410A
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
  - Lower: min(H_recovered_r410a_product)
  - Upper: max(H_recovered_r410a_product)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for recovered_r410a_product
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Recovered R410A exported as waste (`waste_r410a`)

Calculation rules: normalize_sms.

Only externally exported recovered R410A classified as waste for reclamation/destruction. Record actual kg and receiving treatment. Internal recovery/charging is not an export. Deduct exported mass once from the onsite release balance; subsequent treatment emissions belong to the treatment dataset, not onsite air release. Keep this route disjoint from reusable-product export.

- Selected flow: Waste refrigerant R410A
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
  - Lower: min(H_waste_r410a)
  - Upper: max(H_waste_r410a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_r410a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling blowdown (`cooling_blowdown`)

Calculation rules: `normalize_sms`.

Record actual wastewater sent to treatment, independently of evaporated water. Do not represent a treatment transfer as an elementary discharge.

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
  - Lower: min(H_cooling_blowdown)
  - Upper: max(H_cooling_blowdown)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_blowdown
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Cooling water evaporation (`cooling_water_vapour`)

Calculation rules: water_balance; normalize_sms.

Record actual water evaporated to air, independently of blowdown and liquid drift. Derive a water-only mass balance only when all storage and non-vapour terms are measured or supported; unknown residuals are not automatically called evaporation.

- Selected flow: Water vapour, to air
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
  - Lower: min(H_cooling_water_vapour)
  - Upper: max(H_cooling_water_vapour)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water_vapour
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling water droplet drift (`cooling_water_drift`)

Calculation rules: water_balance; normalize_sms.

Include actual liquid-water drift where present and measurable, separate from vapour and treated wastewater. This card is water mass only; any material chemical carried in drift requires its own specific emission row.

- Selected flow: Water droplets, to air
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
  - Lower: min(H_cooling_water_drift)
  - Upper: max(H_cooling_water_drift)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water_drift
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel carbon dioxide (`diesel_co2`)

Calculation rules: `combustion_species`; `normalize_sms`.

Use actual generator fuel and a documented matched combustion factor; no grid-generation emissions here.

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
  - Lower: min(H_diesel_co2)
  - Upper: max(H_diesel_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel nitrogen oxides (`diesel_nox`)

Calculation rules: `combustion_species`; `normalize_sms`.

Use measured or engine/load/control-specific factor, retaining the NO2-equivalent mass convention.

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
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_nox)
  - Upper: max(H_diesel_nox)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_nox
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel fine particles (`diesel_pm25`)

Calculation rules: `combustion_species`; `normalize_sms`.

Record PM2.5 separately from NOx and CO2 using the actual engine-control configuration.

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
  - Lower: min(H_diesel_pm25)
  - Upper: max(H_diesel_pm25)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_pm25
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### HFC-32 release (`hfc32_air`)

Calculation rules: `refrigerant_release`; `normalize_sms`.

Derive species mass from the verified whole-boundary release and actual composition; retain chemical mass, not CO2-equivalent.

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
  - Lower: min(H_hfc32_air)
  - Upper: max(H_hfc32_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hfc32_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### HFC-125 release (`hfc125_air`)

Calculation rules: `refrigerant_release`; `normalize_sms`.

Derive species mass from the verified whole-boundary release and actual composition; retain chemical mass, not CO2-equivalent.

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
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hfc125_air)
  - Upper: max(H_hfc125_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hfc125_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Network asset provision and retirement (`assets`)

#### Inputs

##### Product flows

###### Cellular radio base station manufacture equivalent (`radio_station_asset`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

For the actual SMS radio route; identify the radio generation and capacity. Manufacturing data exclude separately inventoried power, towers and foundations.

- Selected flow: Cellular radio base station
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
  - Lower: min(H_radio_station_asset)
  - Upper: max(H_radio_station_asset)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for radio_station_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### SMS service-centre server manufacture equivalent (`smsc_server_asset`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Include SMS relay/store-and-forward and associated storage/control hardware; hosted processing already in a complete purchased service is excluded here.

- Selected flow: SMS service-centre server
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Optical fibre cable manufacture equivalent (`fibre_cable_asset`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Use actual backhaul/core route length, specification and shared capacity.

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

###### Stationary lead-acid battery manufacture equivalent (`lead_battery_asset`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

For lead-acid site backup only; annual input kg remain kg in retirement calculations. Other actual battery chemistries require their own rows.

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

###### Steel telecommunications tower manufacture equivalent (`steel_tower_asset`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

For tower-supported sites when not included in another asset LCI; retain foundation boundary separately.

- Selected flow: Steel telecommunications tower
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Reinforced concrete radio-tower foundation manufacture equivalent (`concrete_foundation_asset`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

For actual tower foundations outside the tower package; record measured concrete volume and supplier composition, including reinforcing steel in the foundation dataset only once.

- Selected flow: Reinforced concrete radio-tower foundation
- Flow property / unit: Volume / m3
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
  - Lower: min(H_concrete_foundation_asset)
  - Upper: max(H_concrete_foundation_asset)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for concrete_foundation_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Retired cellular radio base station (`waste_radio_station`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Derive prospective end-of-life mass from the same unallocated annual asset equivalent using its proper item/m/m3/kg conversion. Declare collection/recovery/retention and treatment fractions. Do not add disposal already included in the input asset dataset.

- Selected flow: Waste cellular radio base station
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
  - Lower: min(H_waste_radio_station)
  - Upper: max(H_waste_radio_station)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_radio_station
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired sms service-centre server (`waste_smsc_server`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Derive prospective end-of-life mass from the same unallocated annual asset equivalent using its proper item/m/m3/kg conversion. Declare collection/recovery/retention and treatment fractions. Do not add disposal already included in the input asset dataset.

- Selected flow: Waste sms service-centre server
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
  - Lower: min(H_waste_smsc_server)
  - Upper: max(H_waste_smsc_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_smsc_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired optical fibre cable (`waste_fibre_cable`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Derive prospective end-of-life mass from the same unallocated annual asset equivalent using its proper item/m/m3/kg conversion. Declare collection/recovery/retention and treatment fractions. Do not add disposal already included in the input asset dataset.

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
  - Lower: min(H_waste_fibre_cable)
  - Upper: max(H_waste_fibre_cable)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_fibre_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired stationary lead-acid battery (`waste_lead_battery`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Derive prospective end-of-life mass from the same unallocated annual asset equivalent using its proper item/m/m3/kg conversion. Declare collection/recovery/retention and treatment fractions. Do not add disposal already included in the input asset dataset.

- Selected flow: Waste stationary lead-acid battery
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
  - Lower: min(H_waste_lead_battery)
  - Upper: max(H_waste_lead_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_lead_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired steel telecommunications tower (`waste_steel_tower`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Derive prospective end-of-life mass from the same unallocated annual asset equivalent using its proper item/m/m3/kg conversion. Declare collection/recovery/retention and treatment fractions. Do not add disposal already included in the input asset dataset.

- Selected flow: Waste steel telecommunications tower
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
  - Lower: min(H_waste_steel_tower)
  - Upper: max(H_waste_steel_tower)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_steel_tower
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired reinforced concrete radio-tower foundation (`waste_concrete_foundation`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Derive prospective end-of-life mass from the same unallocated annual asset equivalent using its proper item/m/m3/kg conversion. Declare collection/recovery/retention and treatment fractions. Do not add disposal already included in the input asset dataset.

- Selected flow: Waste reinforced concrete radio-tower foundation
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
  - Lower: min(H_waste_concrete_foundation)
  - Upper: max(H_waste_concrete_foundation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_concrete_foundation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: SMS endpoint devices and charging (`endpoints`)

#### Inputs

##### Product flows

###### Smartphone manufacture equivalent (`smartphone_asset`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

For actual smartphone endpoints, including supplier-defined battery/components; do not add these components again.

- Selected flow: Smartphone
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`

###### Mobile feature phone manufacture equivalent (`feature_phone_asset`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

For actual feature-phone SMS endpoints, independent of smartphone assumptions.

- Selected flow: Mobile feature phone
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`

###### Tablet computer manufacture equivalent (`tablet_asset`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Only an actual SMS-capable host in the route, with the complete host inventory and its SMS allocation.

- Selected flow: Tablet computer
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`

###### Laptop computer manufacture equivalent (`laptop_asset`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Only an actual portable SMS host; preserve its distinct manufacture and use-time profile.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`

###### Cellular SMS modem manufacture equivalent (`sms_modem_asset`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Only separately supplied hardware not already included in the host equipment dataset; the host remains included.

- Selected flow: Cellular SMS modem
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`

###### Satellite telephone handset manufacture equivalent (`satellite_phone_asset`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Only when the actual handset and service support SMS text. Satellite network service and handset manufacture are distinct burdens.

- Selected flow: Satellite telephone handset
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`

###### Physical SIM card manufacture equivalent (`sim_card_asset`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Only separately supplied physical SIM cards; embedded SIM manufacture already in the device is not an additional card.

- Selected flow: Physical SIM card
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`

###### Mobile-device charger manufacture equivalent (`charger_asset`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Only a physical charger outside an included device sales package; retain its own life and charging losses in the electricity boundary once.

- Selected flow: Mobile-device charger
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_charger_asset)
  - Upper: max(H_charger_asset)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for charger_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Endpoint charging electricity (`terminal_electricity`)

Calculation rules: `normalize_sms`.

Use wall-socket charging measurements with device/charger losses counted once. Split SMS active and standby/availability contributions; keep both endpoints and all other functions in the allocation register without duplicating supplier-included endpoints. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_terminal`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_terminal_electricity)
  - Upper: max(H_terminal_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for terminal_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Retired smartphone (`waste_smartphone`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Derive prospective end-of-life mass from the same unallocated annual asset equivalent using its proper item/m/m3/kg conversion. Declare collection/recovery/retention and treatment fractions. Do not add disposal already included in the input asset dataset.

- Selected flow: Waste smartphone
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_smartphone)
  - Upper: max(H_waste_smartphone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_smartphone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired mobile feature phone (`waste_feature_phone`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Derive prospective end-of-life mass from the same unallocated annual asset equivalent using its proper item/m/m3/kg conversion. Declare collection/recovery/retention and treatment fractions. Do not add disposal already included in the input asset dataset.

- Selected flow: Waste mobile feature phone
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_feature_phone)
  - Upper: max(H_waste_feature_phone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_feature_phone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired tablet computer (`waste_tablet`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Derive prospective end-of-life mass from the same unallocated annual asset equivalent using its proper item/m/m3/kg conversion. Declare collection/recovery/retention and treatment fractions. Do not add disposal already included in the input asset dataset.

- Selected flow: Waste tablet computer
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_tablet)
  - Upper: max(H_waste_tablet)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_tablet
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired laptop computer (`waste_laptop`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Derive prospective end-of-life mass from the same unallocated annual asset equivalent using its proper item/m/m3/kg conversion. Declare collection/recovery/retention and treatment fractions. Do not add disposal already included in the input asset dataset.

- Selected flow: Waste laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_laptop)
  - Upper: max(H_waste_laptop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired cellular sms modem (`waste_sms_modem`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Derive prospective end-of-life mass from the same unallocated annual asset equivalent using its proper item/m/m3/kg conversion. Declare collection/recovery/retention and treatment fractions. Do not add disposal already included in the input asset dataset.

- Selected flow: Waste cellular sms modem
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_sms_modem)
  - Upper: max(H_waste_sms_modem)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_sms_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired satellite telephone handset (`waste_satellite_phone`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Derive prospective end-of-life mass from the same unallocated annual asset equivalent using its proper item/m/m3/kg conversion. Declare collection/recovery/retention and treatment fractions. Do not add disposal already included in the input asset dataset.

- Selected flow: Waste satellite telephone handset
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_satellite_phone)
  - Upper: max(H_waste_satellite_phone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_satellite_phone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired physical sim card (`waste_sim_card`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Derive prospective end-of-life mass from the same unallocated annual asset equivalent using its proper item/m/m3/kg conversion. Declare collection/recovery/retention and treatment fractions. Do not add disposal already included in the input asset dataset.

- Selected flow: Waste physical sim card
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_sim_card)
  - Upper: max(H_waste_sim_card)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_sim_card
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired mobile-device charger (`waste_charger`)

Calculation rules: `asset_equivalents`; `normalize_sms`.

Derive prospective end-of-life mass from the same unallocated annual asset equivalent using its proper item/m/m3/kg conversion. Declare collection/recovery/retention and treatment fractions. Do not add disposal already included in the input asset dataset.

- Selected flow: Waste mobile-device charger
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoint_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_charger)
  - Upper: max(H_waste_charger)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_charger
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Service provisioning and support (`support`)

#### Inputs

##### Product flows

###### Support electricity (`support_electricity`)

Calculation rules: `normalize_sms`.

Include separately metered low-voltage billing, provisioning, software and office work, excluding all network and endpoint meter pools and purchased cloud electricity. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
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
  - Lower: min(H_support_electricity)
  - Upper: max(H_support_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Field maintenance travel (`support_travel`)

Calculation rules: `normalize_sms`.

For actual travel by this mode; use a complete transport service and do not separately charge its fuel or vehicle life cycle.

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
  - Lower: min(H_support_travel)
  - Upper: max(H_support_travel)
  - Unit: person-km
  - Basis: Per reference flow, independently screened by qa_matched_records for support_travel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased SMS management compute (`cloud_processing`)

Calculation rules: `normalize_sms`.

For externally hosted SMS management/billing only, with actual vCPU/RAM configuration and provider scope. Keep supplier hardware/power and own-site server inventory disjoint.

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
  - Lower: min(H_cloud_processing)
  - Upper: max(H_cloud_processing)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_processing
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_pools | Directly assign dedicated meters, assets and purchased segments first. Define disjoint annual pools with all sharing voice, SMS, data, other services and users in each denominator. Keep radio, core, SMSC/storage, endpoints, cooling and support pools separate where their drivers differ. A price, purchased message allowance or billed text count alone does not establish physical resource use. | itu-l1410-2024 |
| allocation_access | Preserve load-independent availability/standby burdens. Allocate shared access/control resources using measured use time or another evidenced physical driver where load dependence is material; separate measured traffic-dependent demand. Dedicated SMS capacity and active access remain burden-bearing at zero delivered messages. Do not apply a total-network byte factor blindly to small control-plane SMS transactions. Any transaction/time/capacity model must be validated against measured resource demand. | itu-l1410-2024 |
| allocation_sms_centres | For SMSC, relay and storage pools, use measured processing occupancy, store-and-forward byte-hours or validated transaction workload that includes failed attempts, retries and reports; record why the driver represents each pool. Shared transmission uses actual carried traffic where appropriate. State the complete denominator and test alternative load/availability drivers when uncertain. | itu-l1410-2024 |
| allocation_terminal | Allocate end-user devices to SMS by observed active use time, separating SMS composing, transmit/receive and known reading/display from other applications. Split standby/availability only with a defensible disclosed model across all supported functions; do not allocate the whole standby device independently to every service. Keep sender/recipient device-event registries disjoint and deduplicate physical device inventory when both ends occur within the study population. | itu-l1410-2024 |
| allocation_once | Convert unallocated physical records into annual energy, asset equivalents and each pollutant first. Apply the target SMS share and divide by equivalent account-years once, at the final normalization stage. Purchased supplier services already allocated to the studied SMS segment use target share 1; do not repeat supplier allocation. Avoid double counting shared support, included chargers/SIMs, provider cloud assets or upstream energy/EOL. For purchased reserved availability, use either one complete bundled supplier model or an explicitly disjoint availability-hour baseline plus variable-transfer model. At zero transfers a per-delivered-unit factor alone cannot represent contracted available supply; obtain its availability inventory rather than declaring zero. | itu-l1410-2024 |
| allocation_recycling_support | Record recycled-content, treatment allocation and included credits from supplier datasets; do not add avoided-production credit already included upstream. Allocate support by measured work/transactions or a justified compatible physical driver. If physical allocation cannot be established, retain manual review or disclose and sensitivity-test an economic fallback for the same complete pool; never use money as service output. | itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_access | network | annual account access and output | entitlement and network registration records | study dates; actual calendar hours H; account IDs; directional entitlement intervals; suspension/expiry/outage; available account-hours A; plan/SLA/coverage; radio/device mix | Reconcile operator entitlement, registration and outage logs; union overlapping account access intervals without adding send and receive hours twice; derive account_years and retain directional availability profiles | h; item | Event changes with monthly close | Same consecutive twelve months | All accounts in the defined coherent service stratum | per reference flow | Plan terms; access logs; outage reconciliation; account inclusion rules |
| cp_traffic | network | message, transfer and delivery quality records | SMSC and endpoint event ledgers | stable message ID; source/destination/SC/time context; MO/MT; encoding; octets; UDH; expected and actual segment index/count; hop; attempt ID; retry; acceptance time; destination receipt/reassembly evidence; expiry; status timestamp; cutoff; deduplication rule; tariff units; opening/closing queue; carry-in/out IDs; final required completion event time | Reconcile message/segment/attempt and billing ledgers with endpoint evidence; preserve event-time operational counts and submission cohorts separately; ambiguous, partial and unknown outcomes remain explicit; no message-body text is needed for these counters | logical message; segment; attempt; octet; h | Continuous events with monthly reconciliation | Resource events in the study year; cohort/status follow-up cutoff separately declared | Own and purchased SMS hops and declared endpoint confirmation scope | per reference flow | Counter schema; traceable ID linkage; provider status meaning; duplicate checks; missing-status fraction |
| cp_energy | network | purchased network power | meters and bills | site; voltage; supply mix/delivery; kWh; time; meter hierarchy; cooling/UPS/battery loss boundaries; demand and allocation drivers | Reconcile whole-site purchase and disjoint submeters; include standby/testing/outage operation; convert kWh to MJ, establish annual unallocated pools and apply normalize_sms once | kWh; MJ | Interval meters and monthly bills | Same complete twelve months | All included access, transport, core, SMSC and hosting locations | per reference flow | Calibration; bills; meter hierarchy; model validation and missing-data fraction |
| cp_fuel | network | backup diesel and each exhaust species | tank, generator and engine records | opening/closing stock; receipts; external transfers; density; fuel mass; model/load/hours; each species factor/unit or measurement Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings. | Reconcile fuel mass balance and engine log; obtain actual engine/load/control-specific factors or direct species measurements; calculate combustion_species, then normalize once Reconcile source-specific releases with the net total on the same boundary. | kg; h; kg pollutant/kg fuel | Every receipt/run and annual balance | Same complete twelve months | Included own-site generators only | per reference flow | Tank survey; density evidence; matched factor or test report; uncertainty |
| cp_cooling | network | water, refrigerant and effluent | meters and maintenance balances | opening/closing water storage; make-up; blowdown; evaporation; drift/other water exports; measured stream density/temperature and material water fraction; system and on-site store opening/closing refrigerant mass; external receipts/exports; internal transfers; composition; recovered-export waste/product classification and recipient acceptance; mass by export route; treatment route | Apply water_balance on a common mass basis, including storage changes, measured stream densities and non-vapour exports; unknown residuals require investigation. Reconcile water separately from refrigerant. For refrigerant, installed charge plus store is one boundary; internal charging/recovery cancels. Obtain actual constituent fractions, calculate refrigerant_release and normalize once | m3; kg | Monthly meters and each service event | Same complete twelve months | Included network cooling systems | per reference flow | Meter checks; service logs; external recovery receipts; blend specification; treatment records |
| cp_upstream | network | each purchased interconnect/roaming/satellite SMS segment | supplier contract, hop counters and LCI | provider; demarcations; transfer-unit definition; accepted/delivered/failed/retry counts; tariff conversion; reserved access hours and SMS throughput/bandwidth; configuration; SLA; bundle/baseline boundary; included nodes/endpoints; manufacturing/use/EOL; allocation; life/capacity; satellite space/launch/ground scope | Match counted hops, reserved capacity-hour configurations and tariff records to supplier reference units; retain reserved availability and failed transfers, not just successful billing. Partition suppliers, own network and endpoints. Already target-attributed supplier quantities use share1 before division by account-years; match its actual reference unit and do not add failed/retry units again when its per-delivered-unit inventory already includes failure/retry burdens | item; h; octet | Monthly plus topology/contract changes | Same complete twelve months | Every purchased route segment | per reference flow | Supplier unit and boundary; hop reconciliation; life/capacity allocation; documented gaps |
| cp_assets | assets | individual network asset inputs and retirement | network asset register and supplier LCI | model; installed quantity in item/m/m3/kg; dates; total useful life; calendar fraction-year held for service, including idle/shutdown; kg/item or kg/m or kg/m3; allocation drivers; collection/retrieval/retention; EOL route; included stages | Reconcile GIS/topology and installed stock; obtain evidenced lives and actual mass conversions; calculate unallocated annual asset_equivalents, then normalize once. Preserve manufacture/transport/EOL boundaries and the treatment scenario | item; m; m3; kg; year | Annual survey and every replacement | Same study year; asset-life evidence separately dated | Own/leased radio, SMSC, cable, batteries, towers, foundations and every actual support asset | per reference flow | Asset register; manufacturer LCI; weighing/drawings; life rationale; treatment/retention evidence |
| cp_endpoint_assets | endpoints | individual device/charger/SIM inputs and retirement | endpoint population, package scope and supplier LCI | physical device ID/type; complete package; count; host/modem/SIM/charger overlap; actual life; calendar period held for service, including idle/shutdown; measured kg/item; SMS and all-function drivers; sender/recipient role; EOL route | Sample the actual device population, including counterpart devices or SMS gateways not covered by upstream suppliers. Deduplicate device stock and package components. Apply unallocated asset_equivalents then normalize once using the observed SMS allocation | item; kg; year; h | Annual population survey and replacement events | Same study year with evidenced useful lives | Relevant sender/recipient phone, tablet, laptop, modem, satellite-phone, charger and SIM population | per reference flow | Sample design; supplier full-device LCI and package; weighing/life records; duplicate audit; counterpart coverage |
| cp_terminal | endpoints | charging and active/standby electricity | socket meters and device-use sampling | endpoint/device; socket kWh; charging efficiency boundary; SMS composing/transmit/receive/display duration; read status evidence; total active time by all functions; standby time/power; account availability; counterpart/supplier inclusion | Measure representative charging and device activity by type and network state, without deriving human read time from SMS status. Build disjoint active and standby energy pools and use evidenced SMS shares across all functions, then normalize once | kWh; MJ; h | Meter trials and repeated usage samples with monthly population weights | Representative of the complete study year, season and device mix | Every relevant endpoint/charger or explicit documented counterpart proxy | per reference flow | Meter calibration; sample coverage; active/standby reconciliation; model uncertainty; endpoint boundary |
| cp_support | support | support power, travel and hosted compute | work logs, bills and supplier LCI | provisioning/billing/software hours; direct/pooled work; low-voltage kWh; actual travel mode/occupancy/person-km; VM hours/vCPU/RAM; supplier scope; drivers | Directly attribute SMS tasks first; reconcile shared support to all supported services; use complete purchased travel/compute datasets and avoid own-site duplicate power/hardware; normalize once | kWh; person-km; h | Monthly and each field visit | Same complete twelve months | Operations centre, offices, maintenance trips and contracted SMS-support cloud | per reference flow | Work sampling; receipts; invoices/configurations; full-pool reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| account_years | mobile_sms_service | H = exact calendar hours in the declared consecutive twelve months; Clip each account interval to the study year and form its union, with each account's available hours between 0 and H. A = sum of those account-specific available hours; U = A / H. Preserve send/receive availability separately, never sum overlapping MO and MT hours twice. Only compare strata with compatible entitlement, quality and traffic profiles. | cp_access; H; A | U equivalent annual account services | itu-l1410-2024; unsd-cpc30-mobile-text |
| normalize_sms | all inventory rows except mobile_sms_service | The fixed mobile_sms_service output remains 1 item by definition and is never allocated or divided by U. For every other row, in each disjoint annual resource pool, target share f = target SMS physical-driver total / complete all-service/all-user driver total. Annual reference quantity = (sum of pool quantity multiplied by f) / U. Directly target-attributed records use f=1. Asset and pollutant calculations first produce unallocated annual quantities; this is their only allocation and account-year normalization. All shares of a complete pool sum to 1. An idle/availability pool uses its evidenced availability driver, not zero traffic. | cp_access; U; annual raw pools; complete drivers; relevant row protocol | Inventory exchange per reference flow | itu-l1410-2024 |
| traffic_ledger | mobile_sms_service | Link actual transfer segments to their logical messages using provider ID and source/destination/time/concatenation/sequence context; do not deduplicate solely by equal text or a reused concatenation number. Count resource events and each attempt by its actual date/hop, including retries, reports and expiry. Reconcile opening/carry-in and closing/carry-out queues and retain every in-year resource event, including those of messages submitted before or completed after the year. Record subsequent follow-up/retries separately without retroactively mixing them into the annual resource window. Track submission-cohort outcomes at a stated cutoff separately; complete, terminal-unsuccessful, pending/partial and unknown categories are disjoint and reconcile to cohort submissions. A service-centre receipt is not destination delivery. A complete set of destination-received segments is reported separately from application-confirmed reassembly; reading requires separate evidence. | cp_traffic; expected segments; attempt and destination status records | Separate logical, segment, attempt, status and evidence-class counters | etsi-sms-23040 |
| conditional_intensities | mobile_sms_service | Use only an explicitly labelled same-year completion-event throughput ratio: Q_year is this PCR's annual target-attributed inventory: all in-year operating resource events plus that year's allocated asset, availability and support equivalents; N_year counts completions whose final required receipt/reassembly event occurs inside that same year, for one declared evidence class and endpoint. With q_ref=Q_year/U and D_ref=N_year/U, intensity=q_ref/D_ref=Q_year/N_year, only when N_year is positive. Retain carried-in and carried-out messages and all their in-year resource events; later retries remain outside this annual numerator. This is an annual throughput average, not a complete individual-message or submission-cohort footprint. Submission-cohort outcomes at a later cutoff are quality statistics only and must never divide Q_year; a full-cohort footprint requires a separate matching all-period resource model. Do not pool evidence classes or count retries as extra successful completions. At zero N_year retain annual access inventory and mark the ratio unavailable. | cp_traffic; Q_year; same-year N_year; U; declared completion event/evidence class | Same-year completion-event throughput ratio, not a complete message/cohort footprint or access-supply replacement | itu-l1410-2024; etsi-sms-23040 |
| asset_equivalents | radio_station_asset, waste_radio_station, smsc_server_asset, waste_smsc_server, fibre_cable_asset, waste_fibre_cable, lead_battery_asset, waste_lead_battery, steel_tower_asset, waste_steel_tower, concrete_foundation_asset, waste_concrete_foundation, smartphone_asset, waste_smartphone, feature_phone_asset, waste_feature_phone, tablet_asset, waste_tablet, laptop_asset, waste_laptop, sms_modem_asset, waste_sms_modem, satellite_phone_asset, waste_satellite_phone, sim_card_asset, waste_sim_card, charger_asset, waste_charger | Unallocated annual asset equivalent = installed quantity multiplied by fraction of the year in service / evidenced total useful life in years. For treatment mass use measured kg/item for item stock, kg/m for cable, kg/m3 for foundation volume, and no further mass multiplier for kg stock. Apply collection/retrieval/retention and treatment fractions and reconcile every destination. Then apply normalize_sms once. Supplier datasets containing EOL are not charged the same waste treatment again. Calendar time held for service includes idle, standby, shutdown and repair days; use installation/retirement dates rather than powered-on hours for the in-service fraction. | cp_assets; cp_endpoint_assets; quantities; lives; conversions; treatment and retention fractions | Annual asset inputs and disjoint prospective EOL quantities, then per reference flow | itu-l1410-2024 |
| combustion_species | diesel_co2, diesel_nox, diesel_pm25 | Fuel consumed = opening stock + external receipts - closing stock - external non-generator exports - pre-combustion leakage and discard. Calculate each species separately from actual fuel mass and a documented matched factor, or use measured species totals; no universal default factor is supplied. Apply normalize_sms once after the unallocated annual species quantity is established. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission. | cp_fuel; actual density/mass; matched species factor or measurement | Individual combustion emission masses per reference flow | itu-l1410-2024 |
| refrigerant_release | hfc32_air, hfc125_air | Whole-boundary release = opening installed-plus-store mass + external receipts - closing installed-plus-store mass - external exports, including recovered refrigerant actually exported. Internal recovery/charging between equipment and on-site store cancels and is not subtracted again. Investigate negative balances. Each species mass uses actual documented release composition; apply normalize_sms once. | cp_cooling; boundary inventories; external movements; actual component fractions | Individual refrigerant-species masses per reference flow | itu-l1410-2024 |
| water_balance | cooling_water, cooling_blowdown, cooling_water_vapour, cooling_water_drift | Reconcile water mass: opening stored water + external water inputs = closing stored water + blowdown + vapour + drift + every other external water output. Convert each liquid volume using its measured density at stated temperature and water mass fraction where materially different from1; dissolved chemicals/solids are separate. A vapour residual is usable only after all non-vapour terms and storage changes are supported; otherwise measure/model evaporation explicitly and flag the gap. Reject negative or unreconciled residuals. Produce unallocated annual stream quantities first, then normalize_sms once. | cp_cooling; stream volumes; densities; water fractions; storage; drift/other outputs | Separate water input, wastewater, vapour and liquid-drift quantities per reference flow | itu-l1410-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_access | service supply | Retain annual calendar/account availability denominators, zero-use accounts, plan/coverage/directional entitlements and exclusions. An SMS tariff is not evidence of delivered physical message volume. | cp_access; cp_traffic |
| dq_status | message quality | Preserve evidence endpoint and timestamp; distinguish SC acceptance, destination segment receipt, complete segment set, application reassembly, unknown outcome and human reading. Report missing linkage/status and incomplete follow-up rather than treating unknown as success/failure. | cp_traffic; etsi-sms-23040 |
| dq_coverage | all stages and sites | Reconcile all-service/all-user meter and allocation totals, terminal counterpart sampling, manufacturing/transport/EOL, active/idle energy and supplier boundaries. Include all actual additional devices, refrigerants, fuels, chemicals, waste and emissions as separate atomic exchanges. | cp_energy; cp_assets; cp_endpoint_assets; cp_terminal; supplier boundaries |
| dq_representative | all data | Use a complete representative twelve-month period or disclose extrapolation, outages and missing intervals; retain device mix, roaming route, encoding/segmentation and SMS traffic mix. Evidence supports each model/factor/life assumption and sensitivities. | All collection protocols; itu-l1410-2024 |
| dq_identity | all referenced flows | Unresolved UUIDs are explicit identity gaps; generic telecommunication services or hardware do not establish the annual SMS product identity. Retain direct-read identity and unit evidence outside canonical content, and recheck all missing identities before identity-complete delivery. | Manifest unresolved-flow records; verified source identities |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validation_scope | Require the SMS service boundary and all reference qualifiers. Reject incorporation of MMS attachments, OTT/RCS/general data, bank/advertising application service or fixed-location access into the SMS reference output. Require complete relevant network and endpoint coverage or explicitly mark a partial slice. | unsd-cpc30-mobile-text; itu-l1410-2024 |
| validation_counts | Reconcile logical/segment/attempt/hop counters and submission-cohort statuses with encoding, concatenation, deduplication and the actual receipt endpoint. Never equate SC acceptance with destination delivery, all segment receipts with proven reassembly, or receipt with human reading. Separate billing conversions and resource-year events. | etsi-sms-23040 |
| validation_numeric | All measured/modelled quantities, drivers, factors, densities, lives, fractions and intensities must be finite; counts/quantities and weights are nonnegative. H, A, U, useful lives, applicable stream densities and allocation-driver totals are strictly positive. Every density used in volume-to-mass conversion must be finite and strictly positive; every water mass fraction must be finite and within [0,1]. In-service, allocation, retrieval and treatment fractions lie within 0–1 and reconcile. Require positive denominators for each optional intensity. Unknown status, negative release, missing driver or unit conflict triggers error or manual review; no invented zero or division by zero. | itu-l1410-2024 |
| validation_balance | Reconcile meter hierarchy, water/fuel/refrigerant balances, asset mass/life/destination conversions and all physical allocation pools. Confirm one final allocation/normalization, no repeated supplier/device/charger/EOL burdens and retained idle, failed, retry, expiry and zero-use supply burdens. | itu-l1410-2024 |
| validation_identity | Verify reference-product/flow/property/group identity, unit compatibility and bilingual official names before identity-complete release. Candidate mechanical checks do not establish scientific approval, complete identity or publication authority. | itu-l1410-2024 |
| verify_fossil_origin | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | itu-l1410-2024 |
| verify_fuel_draw | Reject stock drawdown as a proxy for combustion. Reconcile supply, burner feed and pre-combustion losses. Leave unexplained differences unresolved. | itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional annual mobile SMS access-and-use inventory with declared traffic, endpoint and delivery-evidence profiles |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Modelling the same SMS entitlement, availability, network/device/roaming mix and traffic scenario after identity and methodological review |
| excluded_use | Generic messaging-app/MMS factors; comparisons with different encoding, segmentation, receipt endpoint or access quality without adjustment; avoided-travel/carbon claims; operator-only slice presented as full service |
| required_metadata | Study period H/A/U; plan/directional entitlement; service availability; MO/MT and route; logical/segment/attempt/status counters; encoding/UDH and tariff conversion; delivery/reassembly evidence and cutoff; device/counterpart scope; asset lives; supply voltage/mix; allocation and supplier boundaries |
| required_quality_disclosure | Primary-data and terminal sample coverage; unknown/partial outcomes; end-of-life and provider overlap; idle allocation; proxy/model/factor uncertainties; life-stage and identity gaps; all cut-offs and sensitivities |
| update_trigger | Changes in SMS technology/bearer, plans, coverage, network/device mix, routing/roaming, encoding/segmentation, delivery policy, supplier boundaries, electricity mix, lifetimes or material new evidence/identities |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-mobile-text | official_guidance | UNSD, CPC Version3.0 Explanatory Notes, 30June2025, printed pages437–439, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Exact SMS access, inbound/outbound and tariff scope; adjacent fixed MMS, non-text data and notification-application boundaries |
| itu-l1410-2024 | standard | ITU-T Recommendation L.1410 (11/2024), https://www.itu.int/rec/T-REC-L.1410-202411-I/en ; clauses7.2.2–7.2.5 and7.3.1–7.3.3.9 | Annual service scenarios; goods/network/service and terminal life-cycle boundary; data quality and allocation. Site-specific protocols and calculations here are declared implementations, not source-provided numeric intensity factors. |
| etsi-sms-23040 | standard | ETSI TS123040 V18.0.0 (2024-05), 3GPP TS23.040 Release18, https://www.etsi.org/deliver/etsi_ts/123000_123099/123040/18.00.00_60/ts_123040v180000p.pdf ; clauses2.1.1,3.1,3.3 and9.2.3.24.1 | SMS MO/MT, report/recipient distinctions, store-and-forward, failure and concatenated transfer-unit semantics; no universal character-to-message inventory factor adopted |
| arcep-ict-gap-2023 | official_guidance | ARCEP/ADEME Technical Experts Committee, Assessment of the environmental impact of the ICT sector: methodological gap analysis, April2023, AppendixIV, https://en.arcep.fr/uploads/tx_gspublication/environment-impact-ICT-sector-methdological-gap-analysis_april2023.pdf | Conditional satellite supply boundary and space/launch/ground lifecycle coverage; method/impact coverage limitations remain disclosed |
