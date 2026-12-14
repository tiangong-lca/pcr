---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.data-transmission-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Data transmission services

## 1. Scope and Applicability

This PCR covers access to wired or wireless facilities and services specifically designed for efficient data transmission on a pay-as-you-use basis, across suppliers and brands. The exact CPC3.0 84150 definition and its private-link exclusion are on printed page438 of `unsd-cpc30-data-transmission`. The same page expressly locates pay-as-you-use satellite data transmission from fixed locations under 84150 by cross-reference from 84133. Covered routes can use shared wired packet/non-IP data facilities, fixed terrestrial wireless/microwave access and fixed-site satellite facilities; a route is not restricted to the public Internet.

Exclude wired or wireless links between specified points for the exclusive use of a client, including qualifying logical private links, under 84140. A private link does not enter this category merely because it has usage billing. A customer-owned or dedicated fixed satellite earth terminal is equipment, and by itself does not establish an exclusive communications link. Retain the actual contract's service boundary, usage charge and shared-facility versus exclusive-link rights. Mobile data access plans under 84133, ordinary Internet access/backbone services under842 and data-centre hosting are distinct reference services; carrying their traffic internally does not make their complete customer product84150. A technology name, per-GB invoice or shared physical backbone alone cannot establish applicability.

Define one coherent handover/protocol/SLA/capacity/route stratum before normalizing. The annual service-use result remains mandatory, including available capacity, zero-use access, idle power, failed transfers, retries, signalling, redundancy and asset life-cycle burdens. A delivered-GB result is a supplementary annual-average service factor, not a claim that every GB causes the same marginal impact or has a complete transaction-specific footprint. No universal electricity-per-GB, overhead ratio, delay, availability or loss threshold is prescribed.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.data-transmission-services |
| classification_refs | CPC3.0 84150 Data transmission services; semantic context is not acceptance of a mapping |
| covered_products | Metered access to efficient data transmission facilities: eligible shared wired/non-IP/IP data transport, fixed wireless/microwave and fixed-site pay-as-you-use satellite data transport |
| excluded_products | Client-exclusive specified-point links including qualifying logical private links; mobile data access plans; ordinary Internet access/backbone; hosting/storage/application processing as separate reference services |
| representative_product | A fixed-handover metered data service, annual operation reported and additionally expressed per one delivered decimal-GB service package at a declared interface, quality and usage profile |
| production_route | Required customer-premises equipment through wired/fixed-radio/satellite access, transport/control/core and supplier segments to the declared receiving service port |
| market_state | Operational usage-charged transmission service with measured receiving-handover acceptance and declared service rights |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver customer service-data units between specified service handover interfaces using an eligible metered transmission service |
| How much | Supplementary exchange reference: one package delivering1decimalGB of accepted service-data-unit octets under one declared interface/header/quality profile; retain the complete annual service result separately |
| How well | Declared service ports and protocol layer, accepted-data criterion, direction/fan-out, capacity/throughput, latency/jitter, loss/integrity, availability and protection configuration; unlike SLA/interface profiles are not pooled |
| How long or cycle | Delivery within the declared SLA; inventory and traffic from one representative consecutive twelve-month service-use period, with actual dates, capacity-hours and carried-in/out work disclosed |
| reference_flow_link | data_delivery |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Data transmission service, one delivered decimal GB |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | usage-charge and non-exclusive service applicability; source/destination ports and geography; wired/fixed-radio/fixed-satellite route; protocol and measurement layer; exact SDU/header/padding/compression/encryption counting rule; receiving acceptance and duplicate key; direction and recipient/fan-out rule; GB/byte/bit convention; traffic and failure/retry profile; calendar period; annual available capacity and reserved hours; SLA, latency/jitter/loss/integrity and outages; protection/redundancy; supplier segment/CPE boundaries; asset lives and allocation |

Here item counts one fixed1GB delivered-service package; it is not an information-quantity property and does not imply that an arbitrary item equals a GB. Count/property/group identity is verified, while the exact service product-flow UUID remains unresolved. One GB =10^9 eight-bit bytes (octets); GiB =2^30 bytes and is not silently treated as GB (`nist-binary-prefixes`).

ITU-T L.1410 clauses7.2.2.3–7.2.2.4 specify annual network/service use where applicable and allow additional specific units. This PCR retains that annual function: report the actual year's defined facility/service population, available capacity-time, SLA/traffic scenario and complete attributed annual inventory Q_year, even at zero delivery. This PCR additionally chooses the1GB package for exchange communication; ITU does not directly prescribe1GB as the universal functional unit. Let D_oct be the measured uniquely accepted SDU octets of the target stratum during the same year, and D_GB=D_oct/10^9. For positive D_GB, the supplemental per-package quantity is Q_year/D_GB. At zero delivery retain the annual service-function report and mark per-GB inventory unavailable/inconclusive; never turn its resource burden into zero or claim successful1GB normalization.

The SDU definition is fixed at the declared customer-facing service access point and layer. Count bytes inside that SDU according to the declared header policy, excluding lower-layer framing, padding, FEC and control overhead from D_oct while retaining their resource burdens. Do not call IP/frame totals application-unique payload without evidence. Deduplicate provider retransmission copies of the same SDU at the receiving handover; customer resubmissions, compression/reconstruction and application duplication require explicit layer-specific linkage rather than a universal conversion. Count two genuinely distinct directions separately, never the same delivered unit once at ingress and again at egress. For fan-out, state whether delivery is per intended recipient; duplicates to the same recipient are not additional delivery. Report incompatible definitions separately.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_package_count | reference product | Number of items | item | One output item is exactly the declared1GB delivery-service package; all exchanges are per reference flow. Package count is derived from accepted octets, not from price, nominal link rate or an assumed information-property UUID. |
| decimal_data | delivery ledger | Data quantity | octet; GB | D_GB=D_oct/1000000000. One octet is8bits; GiB uses1073741824bytes and requires explicit conversion. Preserve counter units, overflow/reset and bit/byte distinctions. |
| delivery_boundary | data delivery | Data quantity | octet | Source/receiver reconciliation must identify the service layer, SDU and header policy, direction/recipient and unique acceptance. Attempted, wire, billed, acknowledged and delivered bytes remain distinct; transport acknowledgement alone does not establish acceptance at a higher application layer. |
| sdu_reference_boundary | delivery ledger and data_delivery | Data quantity | octet | The SDU definition is fixed at the declared customer-facing service access point and layer. Count bytes inside that SDU according to the declared header policy, excluding lower-layer framing, padding, FEC and control overhead from D_oct while retaining their resource burdens. Do not call IP/frame totals application-unique payload without evidence. Deduplicate provider retransmission copies of the same SDU at the receiving handover; customer resubmissions, compression/reconstruction and application duplication require explicit layer-specific linkage rather than a universal conversion. Count two genuinely distinct directions separately, never the same delivered unit once at ingress and again at egress. For fan-out, state whether delivery is per intended recipient; duplicates to the same recipient are not additional delivery. Report incompatible definitions separately. |
| electrical_units | purchased electricity | Energy | MJ | Convert measured kWh to MJ by multiplying3.6. Whole-site, UPS, cooling and CPE supply losses are counted once; do not repeat distribution/transformer losses already included in purchased electricity. |
| electricity_lv_identity | network_electricity_lv, cpe_electricity, support_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Verified Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` has MJ1 and kWh3.6. This does not verify the medium-voltage flow. |
| asset_calendar | network and CPE assets | Number of items; Length; Mass; Volume | item; m; kg; m3 | Annual equivalents use evidenced total calendar life and installation/retirement dates. Idle, standby, shutdown and repair days held for service remain included. Use measured kg/item, kg/m or kg/m3 where conversion is required; kg stock is not multiplied by mass again. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A defined eligible metered service and annual capacity/usage scenario between declared customer-facing ports, including required CPE and disjoint supplier transmission segments |
| starting_condition_role | Declares transmission handovers and annual supply; equipment and purchased supplier services retain their upstream life cycles |
| product_classification_scope | Usage-charged efficient data transmission under84150 including fixed-site pay-as-you-use satellite; exclude client-exclusive links and distinct mobile/Internet reference services |
| recursive_input_rule | Record each purchased same-category segment at its handover, layer/reference unit and lifecycle boundary; link its supplier dataset and stop recursion at that boundary without re-adding included nodes, power, terminal or manufacture/EOL |
| upstream_dataset_requirement | Matching electricity/material supply, network/CPE manufacture and transport, treatment, and provider transmission/availability inventory with exact reference-unit and boundary reconciliation |
| disclosure | Service rights and tariff type; customer ports/layer; SDU counting; target traffic/SLA/capacity profile; actual route and shared resources; required CPE ownership/package; supplier segments; annual and zero-delivery report; allocation, omissions and identity gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_network | Include required CPE at both service ports and all attributable access, wired/fixed-radio/microwave backhaul, switching/routing/control, power/cooling, support infrastructure, manufacture, transport, operation, maintenance and end-of-life. Additional actual hardware/materials/chemicals/emissions are individual atomic exchanges. The complete result is between the declared service ports; downstream application computers or content processing outside those ports are separately disclosed and cannot be implicitly claimed as covered. | itu-l1410-2024 |
| boundary_satellite | When used, include fixed earth terminals and attributable space, launch and ground segment lifecycle, station/control power and disposal, using one coherent supplier/capacity/life allocation. A terminal dedicated to a fixed customer does not by itself make the communications service an exclusive link. Supplier-included terminals/ground energy are not added again. Upper-atmosphere/re-entry and other missing impact coverage remain explicit. | unsd-cpc30-data-transmission; arcep-ict-gap-2023 |
| boundary_availability | Include annual idle, available/reserved shared-facility capacity, outage/test, unsuccessful delivery, retries, control, FEC, padding and protection resources. None becomes zero merely because it is outside delivered-byte counts. Distinguish one complete bundled supplier inventory from a disjoint availability-hour baseline plus variable-transfer inventory; never sum overlapping baselines. | itu-l1410-2024 |
| boundary_support | Include attributable provisioning, network management, software, billing, offices and field travel; purchased hosting/travel uses its complete declared boundary without duplicate own-site energy/assets. Evaluate cut-offs jointly for mass, energy, environmental significance and cumulative effects; leased/pre-existing equipment and missing data do not establish zero burden. Disclose civil/building scope, including optional data-centre-building exclusions and sensitivities. | itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| network | Metered data access and transmission | required | All eligible routes; exchanges conditional on actual presence | Annual transmission, availability and supplemental delivery output | 1 item1GB service package |
| assets | Network infrastructure provision and retirement | required | Owned/leased assets outside complete supplier services | Calendar-life manufacture/transport and EOL equivalents | Per reference flow |
| cpe | Fixed handover equipment | required | Equipment needed at the declared source/receiving ports | CPE lifecycle and power | Per reference flow |
| support | Service management and maintenance | required | Attributable provisioning/software/billing/field work | Support burdens | Per reference flow |

### Process: Metered data access and transmission (`network`)

#### Inputs

##### Product flows

###### Low-voltage network power (`network_electricity_lv`)

Calculation rules: `normalize_delivery`. Only end-use supply below1kV with actual geographic/year/consumption mix matching. Included MV-LV and terminal distribution losses are not added again. Keep transmission, access/control, cooling/UPS and idle meter pools disjoint. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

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

###### Medium-voltage network power (`network_electricity_mv`)

Calculation rules: `normalize_delivery`. For actual medium-voltage purchase, retaining own transformer boundary; never duplicate the same purchase in the low-voltage row. Identity remains unresolved.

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

Calculation rules: `normalize_delivery`. Include backup testing and outages; upstream fuel supply excludes separately modelled onsite combustion.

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

Calculation rules: `water_balance`; `normalize_delivery`. For actual water-cooled facilities, reconcile liquid input and storage on a common water-mass basis.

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

Calculation rules: `normalize_delivery`. Only for R410A systems; this row is separately purchased bulk make-up refrigerant. Factory precharge already included in a complete equipment LCI is not entered again as bulk make-up; its contained mass is still an external stock-boundary inflow. Other actual refrigerants require separate chemical-specific rows. Purchases do not automatically equal release.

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

###### Purchased terrestrial data segment (`upstream_data`)

Calculation rules: `normalize_delivery`. Use the supplier's exact received-unit layer/header/SLA definition; convert only with measured cross-layer reconciliation. Already included upstream failures/idle/asset stages are not counted again.

- Selected flow: Data transmission segment service, one delivered decimal GB
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_upstream`
- Sources: `itu-l1410-2024`

###### Purchased fixed-site satellite data (`satellite_data`)

Calculation rules: `normalize_delivery`. Conditional on actual usage-charged fixed-site satellite service, with space/launch/ground lifecycle and terminal handovers explicit. Keep the supplier segment disjoint from terrestrial segments and own CPE.

- Selected flow: Fixed-site satellite data transfer service, one delivered decimal GB
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_upstream`
- Sources: `itu-l1410-2024`; `arcep-ict-gap-2023`

###### Reserved shared data-facility access (`reserved_data_access`)

Calculation rules: `normalize_delivery`. Include actual shared-facility access/availability hours at declared port, schedulable capacity, SLA and protection, including zero transfer. This is not a client-exclusive specified-point link. Use either a complete bundled supplier inventory once or this baseline with disjoint variable-only transfer data.

- Selected flow: Reserved shared data transmission access capacity service
- Flow property / unit: Time / h
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_upstream`
- Sources: `itu-l1410-2024`

###### Reserved fixed-site satellite access (`reserved_satellite_access`)

Calculation rules: `normalize_delivery`. Record orbit/beam, band/bandwidth or throughput, fixed handovers, SLA and reserved hours; include the supplier's disjoint space/launch/ground availability baseline at zero delivery. Do not add a baseline already included in a bundled satellite inventory.

- Selected flow: Reserved fixed-site satellite data access capacity service
- Flow property / unit: Time / h
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_upstream`
- Sources: `itu-l1410-2024`; `arcep-ict-gap-2023`

#### Outputs

##### Product flows

###### Supplemental delivered-GB package (`data_delivery`)

Exactly1item is the fixed supplemental reference, supported only by positive measured annual delivery. Keep the basic annual service-function result separate; this fixed output is never allocated or divided again.

- Selected flow: Data transmission service, one delivered decimal GB
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Collection protocol: `cp_delivery`
- Sources: `itu-l1410-2024`; `nist-binary-prefixes`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: item
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R410A for external reuse (`recovered_r410a`)

Calculation rules: `normalize_delivery`. Only separately recovered bulk gas exported as a verified reusable product to an accepting recipient. Internal recovery stays inside the store boundary. Gas remaining inside exported equipment is an equipment-contained exit, not a second bulk product/waste export. Keep waste export separate; no automatic avoided-production credit.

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
  - Lower: min(H_recovered_r410a)
  - Upper: max(H_recovered_r410a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for recovered_r410a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Recovered R410A waste export (`waste_r410a`)

Calculation rules: `normalize_delivery`. Record actual separately exported bulk waste gas kg sent to reclamation/destruction. Deduct it once in the onsite balance. Gas remaining in exported/retired equipment is tracked as equipment-contained exit mass and is not also this bulk waste unless recovered separately before exit; later treatment releases belong to the disjoint treatment dataset.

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

Calculation rules: `water_balance`; `normalize_delivery`. Record wastewater sent to treatment separately from evaporation and drift; it is not a direct elementary water discharge.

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

###### Cooling evaporation (`water_vapour`)

Calculation rules: `water_balance`; `normalize_delivery`. Record this water-only release independently; supported water balance must retain storage, density, other exports and chemicals. Unknown losses are not automatically evaporation.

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
  - Lower: min(H_water_vapour)
  - Upper: max(H_water_vapour)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_vapour
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling liquid drift (`water_drift`)

Calculation rules: `water_balance`; `normalize_delivery`. Record this water-only release independently; supported water balance must retain storage, density, other exports and chemicals. Unknown losses are not automatically evaporation.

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
  - Lower: min(H_water_drift)
  - Upper: max(H_water_drift)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_drift
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel CO2 (`diesel_co2`)

Calculation rules: `combustion_species`; `normalize_delivery`. Use the actual generator/load/control-specific measurement or documented species factor and annual fuel mass; preserve species units and do not add grid-generation emissions.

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

###### Diesel NOx (`diesel_nox`)

Calculation rules: `combustion_species`; `normalize_delivery`. Use the actual generator/load/control-specific measurement or documented species factor and annual fuel mass; preserve species units and do not add grid-generation emissions.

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

###### Diesel PM2.5 (`diesel_pm25`)

Calculation rules: `combustion_species`; `normalize_delivery`. Use the actual generator/load/control-specific measurement or documented species factor and annual fuel mass; preserve species units and do not add grid-generation emissions.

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

Calculation rules: `refrigerant_release`; `normalize_delivery`. Calculate actual species mass from the installed-plus-store boundary release and documented release composition, not a CO2-equivalent flow.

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

Calculation rules: `refrigerant_release`; `normalize_delivery`. Calculate actual species mass from the installed-plus-store boundary release and documented release composition, not a CO2-equivalent flow.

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

### Process: Network infrastructure provision and retirement (`assets`)

#### Inputs

##### Product flows

###### Data-network packet router annual manufacture equivalent (`packet_router_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Actual access/core/router/control configuration; supplier manufacture excludes separately counted operation.

- Selected flow: Data-network packet router
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Copper-pair cable manufacture equivalent (`copper_pair_cable_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Conditional on an actual eligible84150 shared-facility route, not ordinary Internet access or an exclusive private link. Record installed cable metres, pair count/gauge/jacket and measured supplier/weighing kg/m, not conductor-metres. Exclude cable already in a complete supplier segment or asset assembly.

- Selected flow: Twisted-pair copper telecommunications cable
- Flow property / unit: Length / m
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Coaxial cable manufacture equivalent (`coaxial_cable_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Only actual eligible usage-charged non-exclusive data service; a coaxial access technology is not itself scope evidence. Record exact cable specification, installed metres and measured kg/m; complete supplier/assembly inclusion is mutually exclusive.

- Selected flow: Coaxial data transmission cable
- Flow property / unit: Length / m
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Non-IP switch manufacture equivalent (`nonip_switch_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. For actual non-IP data switching, with protocol, model and measured kg/item declared. A multiprotocol device already counted as a router is counted once and shared across functions; do not invent a second device or duplicate a supplier package.

- Selected flow: Non-IP data-network switch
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
  - Lower: min(H_nonip_switch_asset)
  - Upper: max(H_nonip_switch_asset)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for nonip_switch_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Optical fibre cable annual manufacture equivalent (`fibre_cable_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Actual shared wired route length, specification and capacity share.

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

###### Point-to-point microwave radio transceiver annual manufacture equivalent (`microwave_radio_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Shared provider microwave route, not an assertion that the customer owns an exclusive link; keep antenna/site package scope explicit.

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
  - Lower: min(H_microwave_radio_asset)
  - Upper: max(H_microwave_radio_asset)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for microwave_radio_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fixed-wireless data access base station annual manufacture equivalent (`fixed_radio_node_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. For actual fixed-location data access, with generation and capacity declared; a radio technology label does not turn the service into a mobile subscription.

- Selected flow: Fixed-wireless data access base station
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Stationary lead-acid battery annual manufacture equivalent (`lead_battery_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Only this actual backup chemistry; record other actual battery types separately. Kg remains kg in treatment conversion.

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

###### Steel telecommunications tower annual manufacture equivalent (`steel_tower_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Only outside another supplier asset package, with the concrete foundation independently bounded.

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
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_tower_asset)
  - Upper: max(H_steel_tower_asset)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_tower_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reinforced concrete radio-tower foundation annual manufacture equivalent (`concrete_foundation_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Record actual foundation volume and kg/m3, with reinforcing steel included once in its supplier LCI.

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

#### Outputs

##### Waste flows

###### Retired data-network packet router (`waste_packet_router`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Use prospective EOL mass from the same unallocated annual equivalent and the correct item/m/m3/kg conversion; reconcile treatment, collection and retained material, without duplicate supplier EOL.

- Selected flow: Waste data-network packet router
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
  - Lower: min(H_waste_packet_router)
  - Upper: max(H_waste_packet_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_packet_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired twisted-pair copper telecommunications cable (`waste_copper_pair_cable`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. For the same eligible route and same physical asset only. Derive EOL kg from the unallocated annual cable metres times measured kg/m, or equipment count times measured kg/item, as applicable; retain collection, unretrieved material and treatment destinations. Do not repeat supplier/assembly EOL.

- Selected flow: Waste twisted-pair copper telecommunications cable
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
  - Lower: min(H_waste_copper_pair_cable)
  - Upper: max(H_waste_copper_pair_cable)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_copper_pair_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired coaxial data transmission cable (`waste_coaxial_cable`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. For the same eligible route and same physical asset only. Derive EOL kg from the unallocated annual cable metres times measured kg/m, or equipment count times measured kg/item, as applicable; retain collection, unretrieved material and treatment destinations. Do not repeat supplier/assembly EOL.

- Selected flow: Waste coaxial data transmission cable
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
  - Lower: min(H_waste_coaxial_cable)
  - Upper: max(H_waste_coaxial_cable)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_coaxial_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired non-IP data-network switch (`waste_nonip_switch`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. For the same eligible route and same physical asset only. Derive EOL kg from the unallocated annual cable metres times measured kg/m, or equipment count times measured kg/item, as applicable; retain collection, unretrieved material and treatment destinations. Do not repeat supplier/assembly EOL.

- Selected flow: Waste non-IP data-network switch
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
  - Lower: min(H_waste_nonip_switch)
  - Upper: max(H_waste_nonip_switch)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_nonip_switch
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired optical fibre cable (`waste_fibre_cable`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Use prospective EOL mass from the same unallocated annual equivalent and the correct item/m/m3/kg conversion; reconcile treatment, collection and retained material, without duplicate supplier EOL.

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

###### Retired point-to-point microwave radio transceiver (`waste_microwave_radio`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Use prospective EOL mass from the same unallocated annual equivalent and the correct item/m/m3/kg conversion; reconcile treatment, collection and retained material, without duplicate supplier EOL.

- Selected flow: Waste point-to-point microwave radio transceiver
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
  - Lower: min(H_waste_microwave_radio)
  - Upper: max(H_waste_microwave_radio)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_microwave_radio
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired fixed-wireless data access base station (`waste_fixed_radio_node`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Use prospective EOL mass from the same unallocated annual equivalent and the correct item/m/m3/kg conversion; reconcile treatment, collection and retained material, without duplicate supplier EOL.

- Selected flow: Waste fixed-wireless data access base station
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
  - Lower: min(H_waste_fixed_radio_node)
  - Upper: max(H_waste_fixed_radio_node)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_fixed_radio_node
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired stationary lead-acid battery (`waste_lead_battery`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Use prospective EOL mass from the same unallocated annual equivalent and the correct item/m/m3/kg conversion; reconcile treatment, collection and retained material, without duplicate supplier EOL.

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

Calculation rules: `asset_equivalents`; `normalize_delivery`. Use prospective EOL mass from the same unallocated annual equivalent and the correct item/m/m3/kg conversion; reconcile treatment, collection and retained material, without duplicate supplier EOL.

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

Calculation rules: `asset_equivalents`; `normalize_delivery`. Use prospective EOL mass from the same unallocated annual equivalent and the correct item/m/m3/kg conversion; reconcile treatment, collection and retained material, without duplicate supplier EOL.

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

### Process: Fixed handover equipment (`cpe`)

#### Inputs

##### Product flows

###### Fixed-handover customer-premises router annual manufacture equivalent (`cpe_router_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Include actual complete CPE at both service ports and keep integrated modem/power units disjoint from separate equipment.

- Selected flow: Fixed-handover customer-premises router
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cpe_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cpe_router_asset)
  - Upper: max(H_cpe_router_asset)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for cpe_router_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Copper-pair termination manufacture equivalent (`copper_modem_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Only when the declared eligible84150 service actually uses this copper termination; not every DSL/Internet/private-link product belongs here. Record complete modem configuration, actual count and measured kg/item. Exclude a modem integrated in another CPE assembly or supplier service.

- Selected flow: Copper-pair data termination modem
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cpe_assets`
- Sources: `itu-l1410-2024`

###### Coaxial termination manufacture equivalent (`coaxial_modem_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. For an actual coaxial termination of the eligible metered shared-facility data service. State complete model/configuration and measured kg/item; ordinary Internet access or exclusive-link reference services remain excluded. Integrated/supplier-included hardware is not added again.

- Selected flow: Coaxial data termination modem
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cpe_assets`
- Sources: `itu-l1410-2024`

###### Optical network terminal annual manufacture equivalent (`optical_terminal_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Only separately provided optical termination not already included in another complete CPE dataset.

- Selected flow: Optical network terminal
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cpe_assets`
- Sources: `itu-l1410-2024`

###### Fixed-wireless data modem annual manufacture equivalent (`fixed_radio_modem_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Actual fixed-location endpoint modem; record radio configuration and exclude a modem already included in the complete CPE package.

- Selected flow: Fixed-wireless data modem
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cpe_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fixed_radio_modem_asset)
  - Upper: max(H_fixed_radio_modem_asset)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for fixed_radio_modem_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fixed satellite earth terminal annual manufacture equivalent (`satellite_terminal_asset`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Include actual fixed antenna/RF/modem terminal as one complete supplier-defined equipment product; do not re-add its included components or supplier-included terminal lifecycle.

- Selected flow: Fixed satellite earth terminal
- Flow property / unit: Number of items / item
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cpe_assets`
- Sources: `itu-l1410-2024`; `arcep-ict-gap-2023`

###### Fixed CPE electricity (`cpe_electricity`)

Calculation rules: `normalize_delivery`. Use complete socket/input-power measurements at both handovers, including modem/terminal idle and power-supply losses once; disjoint from provider-included ground/CPE power. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cpe_power`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cpe_electricity)
  - Upper: max(H_cpe_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for cpe_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Retired fixed-handover customer-premises router (`waste_cpe_router`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Use prospective EOL mass from the same unallocated annual equivalent and the correct item/m/m3/kg conversion; reconcile treatment, collection and retained material, without duplicate supplier EOL.

- Selected flow: Waste fixed-handover customer-premises router
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cpe_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cpe_router)
  - Upper: max(H_waste_cpe_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cpe_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired copper-pair data termination modem (`waste_copper_modem`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. For the same separately inventoried eligible termination, use its annual item equivalent times measured kg/item and documented collection/treatment fractions. Integrated/supplier-included device and EOL routes remain mutually exclusive.

- Selected flow: Waste copper-pair data termination modem
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cpe_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_copper_modem)
  - Upper: max(H_waste_copper_modem)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_copper_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired coaxial data termination modem (`waste_coaxial_modem`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. For the same separately inventoried eligible termination, use its annual item equivalent times measured kg/item and documented collection/treatment fractions. Integrated/supplier-included device and EOL routes remain mutually exclusive.

- Selected flow: Waste coaxial data termination modem
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cpe_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_coaxial_modem)
  - Upper: max(H_waste_coaxial_modem)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_coaxial_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired optical network terminal (`waste_optical_terminal`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Use prospective EOL mass from the same unallocated annual equivalent and the correct item/m/m3/kg conversion; reconcile treatment, collection and retained material, without duplicate supplier EOL.

- Selected flow: Waste optical network terminal
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cpe_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_optical_terminal)
  - Upper: max(H_waste_optical_terminal)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_optical_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired fixed-wireless data modem (`waste_fixed_radio_modem`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Use prospective EOL mass from the same unallocated annual equivalent and the correct item/m/m3/kg conversion; reconcile treatment, collection and retained material, without duplicate supplier EOL.

- Selected flow: Waste fixed-wireless data modem
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cpe_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_fixed_radio_modem)
  - Upper: max(H_waste_fixed_radio_modem)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_fixed_radio_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired fixed satellite earth terminal (`waste_satellite_terminal`)

Calculation rules: `asset_equivalents`; `normalize_delivery`. Use prospective EOL mass from the same unallocated annual equivalent and the correct item/m/m3/kg conversion; reconcile treatment, collection and retained material, without duplicate supplier EOL.

- Selected flow: Waste fixed satellite earth terminal
- Flow property / unit: Mass / kg
- Amount rule: Calculated attributable quantity per reference flow from the linked collection protocol.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cpe_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_satellite_terminal)
  - Upper: max(H_waste_satellite_terminal)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_satellite_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Service management and maintenance (`support`)

#### Inputs

##### Product flows

###### Support electricity (`support_electricity`)

Calculation rules: `normalize_delivery`. Only separate low-voltage office/software/provisioning/billing power outside network/CPE and purchased compute pools. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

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

###### Field maintenance travel (`field_travel`)

Calculation rules: `normalize_delivery`. Use actual travel of this mode and its complete transport dataset; no separate duplicate fuel/vehicle lifecycle.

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

###### Purchased management compute (`cloud_management`)

Calculation rules: `normalize_delivery`. For actual externally hosted network-management/provisioning/billing compute, with vCPU/RAM, availability and provider energy/hardware scope declared.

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
  - Lower: min(H_cloud_management)
  - Upper: max(H_cloud_management)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_management
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_direct | Directly assign dedicated measured resources first, then create disjoint annual pools with every sharing service/user in the denominator, including non-target traffic. Separate access/control, transport, CPE, cooling and support when their drivers differ. Do not allocate using price or nominal advertised throughput alone. | itu-l1410-2024 |
| allocation_load_idle | For traffic-sensitive shared transmission use measured carried traffic or a validated resource-load model. Separate load-independent availability/idle pools and allocate using evidenced access/capacity-time or another justified physical driver across all sharing services. Include congestion, failed work, retries, protection and active reserve. Validate the driver against power/resource measurements; do not assume a linear universal kWh/GB relationship. | itu-l1410-2024 |
| allocation_cpe | Attribute required CPE by its physical service use and the complete functions/users it supports; single-service dedicated CPE can have share1 even when no data is delivered. Shared standby/manufacture is not charged in full separately to every service. Supplier-included CPE and power are excluded from the duplicate foreground pool. | itu-l1410-2024 |
| allocation_supplier | Reconcile every supplier segment's native unit, layer, receiving criterion, header policy, period and lifecycle boundary. Use one bundled supplier inventory, or disjoint reservation baseline and variable-only transport inputs. A per-delivered-unit factor alone cannot establish zero-use reservation burden. Do not add failed/retry quantities again if already contained in the supplier unit inventory. Missing conversion/baseline evidence requires review, not zero. | itu-l1410-2024 |
| allocation_once | Calculate unallocated annual physical, asset and pollutant quantities first. Apply the target service share once to obtain annual Q_year and only then divide by the same stratum's positive D_GB. Directly target-attributed supplier records use share1. The fixed data_delivery output is1item and is never allocated/divided again. Annual and delivered-GB results use one consistent pool model. | itu-l1410-2024 |
| allocation_support_recovery | Assign support by actual work/time/transactions or another validated compatible physical driver; a justified economic fallback requires complete same-year pools and sensitivity. Record supplier recycling/treatment conventions and physical recovered refrigerant exports, without automatic avoided-production credits or duplicated EOL. Independent recycling/allocation review remains required for material alternatives. | itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_delivery | network | annual function and accepted delivery | contract, source and receiving-port ledgers | service rights; tariffs; source/destination ports; protocol/layer; SDU/header rules; compression/encryption; unique unit/direction/recipient/offset; offered/wire/attempted/accepted/billed octets; duplicate/retry/control; timestamps; corruption/loss/latency/jitter; opening/closing queues; reservations/capacity/SLA/outages | Establish applicability and coherent profile; reconcile source and destination acceptance at the same layer, counter resets and billing; deduplicate same-unit copies per receiver and separate genuine directions/fan-out. Record annual capacity/use function and all in-year resource/delivery events, including carried-in/out work; later follow-up is separate | octet; bit; GB; h; rate; time | Continuous counters with monthly close | Same complete consecutive twelve months; later cohort cutoff separately dated | All declared target service ports and traffic, including zero-use clients sharing annual supply | per reference flow | Contract and topology; counter schema; endpoint acceptance trace; validated layer/unit conversions; quality and unknown-data coverage |
| cp_energy | network | network electricity | calibrated meters and bills | site; voltage; supply delivery/mix; kWh; meter hierarchy; access/core/transport/cooling/UPS/idle boundaries; allocation drivers | Reconcile purchased and submeter totals into disjoint annual raw pools, retaining standby/outage/testing. Convert kWh to MJ and apply annual_allocation and normalize_delivery once; model missing meters only with validation and uncertainty | kWh; MJ | Interval meters and monthly bills | Same complete twelve months | All own/leased included transmission and control sites | per reference flow | Calibration; bills; hierarchy reconciliation; validated model and missing fraction |
| cp_fuel | network | backup diesel and each air species | fuel stock and generator records | opening/closing stock; external receipts/exports; density; mass; engine/load/control/hours; each species measurement or factor/unit Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings. | Reconcile mass consumption with run logs; obtain actual engine/load/control-specific measurements or factors; calculate combustion_species before the sole allocation and normalization Reconcile source-specific releases with the net total on the same boundary. | kg; h; kg pollutant/kg fuel | Each receipt/run and annual balance | Same complete twelve months | Included own-site backup generators only | per reference flow | Stock survey; fuel density; matched engine evidence; factor provenance and uncertainty |
| cp_cooling | network | water/refrigerant inputs, releases and exports | meters, stock and maintenance records | opening/closing water storage; inputs/blowdown/vapour/drift/other exports; density/temperature/water fraction; installed-plus-store refrigerant stock; external bulk receipts/exports; charge contained in new/precharged equipment entering; remaining charge in equipment leaving; bulk versus equipment-contained reconciliation; internal transfers; complete release-species fractions; recovered product/waste classification and recipient; treatment route | Reconcile water_balance with storage and actual water fractions. Refrigerant equipment plus stores is one boundary: internal recovery/charging cancels, only external transfers cross. Obtain finite complete release composition and distinct bulk product/waste versus equipment-contained export masses; do not duplicate factory charge as bulk make-up, then allocate/normalize once | m3; kg | Monthly meters and every maintenance/export event | Same complete twelve months | Included network cooling systems | per reference flow | Calibrated meters; water balance; maintenance sheets; blend evidence; transfer and waste-treatment records |
| cp_upstream | network | purchased transfer and reserved availability | supplier contracts, counters and lifecycle data | supplier and handovers; native unit/layer/header/acceptance; transferred octets and failed/retry status; reserved hours; shared capacity/SLA; tariff; bundled versus variable/baseline scope; own/supplier CPE; manufacture/operation/EOL; satellite orbit/beam/band/space-launch-ground life/capacity scope | Reconcile supplier-native quantities with target units using actual measured cross-layer/GB conversions; no universal overhead ratio. A complete bundle and split baseline/variable modes are mutually exclusive. Collect reserved availability at zero transfer. Already target-attributed raw supplier quantities use share1 before final target D_GB division | item; GB; octet; h; capacity | Monthly plus contract/topology changes | Same complete twelve months | Each disjoint terrestrial/fixed-satellite provider segment and its declared equipment | per reference flow | Provider reference definition; annual/baseline LCI; meter/unit bridge; handover and included-stage map; evidence gaps |
| cp_assets | assets | each network asset and EOL route | topology/GIS, asset register and supplier LCI | model; nominal installed quantity item/m/kg/m3; installation/retirement dates; calendar life; idle/off/repair holding; kg/item,kg/m,kg/m3; sharing drivers; collection/treatment/retention; included stages | Survey actual supporting hardware and civil works, reconcile package scope and dates, evidence lives and mass conversions; derive unallocated annual asset_equivalents then allocate and normalize once, with prospective EOL separate only if not included upstream | item; m; kg; m3; year | Annual survey and replacement events | Same study year; useful-life evidence dated separately | Actual packet/non-IP switching, fibre/copper-pair/coaxial, fixed-radio/microwave, backup and site-support assets | per reference flow | Asset register; supplier complete package and LCI; weighing/drawings; life/retirement evidence; treatment/retention route |
| cp_cpe_assets | cpe | required fixed CPE and EOL | endpoint inventory and supplier package data | port/device ID; router/copper-pair/coaxial/optical/radio/satellite terminal model; complete package and component overlap; quantity; calendar holding/life; kg/item; functions/users; provider inclusion; EOL route | Reconcile both handovers and actual customer/provider ownership; include a complete required device once, including integrated components. Use unallocated calendar asset_equivalents, physical service share and sole normalization; unsupported counterpart scope remains a gap | item; kg; year; h | Annual inventory and changes | Same complete study year with evidenced lives | Required source/receiving fixed CPE and earth terminals not already in provider service | per reference flow | Port inventory; device packages; weighing/life records; overlap audit; supplier and EOL boundaries |
| cp_cpe_power | cpe | CPE and terminal electricity | input/socket power measurements | device/port; socket kWh; actual configuration; traffic and idle state/hours; power-supply boundary; all supported users/functions; provider inclusion | Measure actual complete router/modem/earth-terminal input power over representative states, include standby at zero traffic and supply losses once. Reconcile all functions and supplier overlap; form annual raw pools then allocate/normalize once | kWh; MJ; h | Meter trials with interval/monthly population weighting | Representative of the same complete year and state mix | Required CPE at both handovers | per reference flow | Meter calibration; state sampling; annual extrapolation; standby/load reconciliation and uncertainty |
| cp_support | support | support power/travel/compute | work logs, bills and supplier LCI | work orders; management/software/billing time; low-voltage kWh; travel mode/person-km; VM hours/vCPU/RAM; supplier boundary; all-service drivers | Directly assign target work first, reconcile shared work across all supported services, and keep complete purchased travel/cloud resources disjoint from own-site power and equipment. Form annual pools, allocate then normalize once | kWh; person-km; h | Monthly and each field visit | Same complete twelve months | Operations centres, offices, field routes and external management compute | per reference flow | Time sampling; receipts; bills/configurations; full-pool and boundary reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| delivered_data | data_delivery | Form D_oct from uniquely accepted target SDUs at the declared receiving ports/layer and same-year acceptance timestamps. Count each intended direction/recipient once using validated IDs/offsets; reconcile retries, duplicates, lower-layer overhead, corruption, billing and counter resets separately. D_GB=D_oct/1000000000. Convert a recorded GiB using1073741824bytes/GiB before dividing by10^9. Unknown delivery or layer bridges cannot be guessed from nominal rates. | cp_delivery; accepted SDU octets; layer/header/recipient definition | Same-year D_oct and D_GB with quality and completeness profile | nist-binary-prefixes; itu-l1410-2024 |
| annual_allocation | all inventory rows except data_delivery | For each disjoint annual resource pool, f=target stratum physical-driver total/complete all-service/all-user driver total. Raw annual quantity multiplied by f gives target annual inventory Q_year. Direct target records have f=1; shares across every complete pool sum to1. Split traffic-sensitive and availability/idle resources using evidenced drivers, never make reserved or failed-work burdens disappear at zero delivered traffic. Asset/pollutant methods first produce raw unallocated quantities. | Complete annual raw pools; all sharing users/services; validated drivers; relevant protocols | Annual service-function inventory Q_year before delivered-GB normalization | itu-l1410-2024 |
| normalize_delivery | all inventory rows except data_delivery | Preserve the fixed data_delivery output as1item. For every other exchange, supplemental quantity per1GB service package = Q_year/D_GB, using Q_year already produced by annual_allocation and only a finite positive same-profile D_GB; do not apply shares again in this rule. Preserve the mandatory complete annual facility/capacity/SLA/usage result and Q_year even at zero delivery; per-GB normalization then remains unavailable/inconclusive, not zero or successful. | Q_year; cp_delivery; positive D_GB; annual_allocation result | Supplementary annual-average exchange per reference flow | itu-l1410-2024; nist-binary-prefixes |
| period_quality | data_delivery | Annual-average delivered-GB factors use same-year resource-attribution and receiving-completion events. Retain opening/carry-in and closing/carry-out transfer queues, all their in-year resource use, and later retries/follow-up separately. Do not divide annual Q_year by later-cutoff submission-cohort successes and call it a complete transfer footprint. Report quality by protocol/SLA/direction/route stratum; aggregate only compatible definitions with measured volume weights. | cp_delivery; yearly resource events; acceptance/completion timestamps; queues; SLA metrics | Annual quality/throughput context, distinct from complete-cohort studies | itu-l1410-2024 |
| asset_equivalents | packet_router_asset, copper_pair_cable_asset, coaxial_cable_asset, nonip_switch_asset, fibre_cable_asset, microwave_radio_asset, fixed_radio_node_asset, lead_battery_asset, steel_tower_asset, concrete_foundation_asset, waste_packet_router, waste_copper_pair_cable, waste_coaxial_cable, waste_nonip_switch, waste_fibre_cable, waste_microwave_radio, waste_fixed_radio_node, waste_lead_battery, waste_steel_tower, waste_concrete_foundation, cpe_router_asset, copper_modem_asset, coaxial_modem_asset, optical_terminal_asset, fixed_radio_modem_asset, satellite_terminal_asset, waste_cpe_router, waste_copper_modem, waste_coaxial_modem, waste_optical_terminal, waste_fixed_radio_modem, waste_satellite_terminal | Raw annual asset equivalent=nominal installed quantity multiplied by fraction of study calendar year held for service/evidenced total useful life in years. Include idle/shutdown/repair holding; do not use powered-on hours. EOL kg uses measured kg/item, kg/m or kg/m3; kg stock stays kg. Reconcile collection/treatment/retained fractions; supplier-included EOL is not added again. Apply annual_allocation once then normalize_delivery once. | cp_assets; cp_cpe_assets; dates; calendar lives; quantities; measured mass conversions; EOL fractions | Raw annual asset and disjoint prospective EOL quantities, then annual/per-package results | itu-l1410-2024 |
| combustion_species | diesel_co2, diesel_nox, diesel_pm25 | Fuel mass consumed=opening stock+external receipts-closing stock-external non-generator exports - pre-combustion leakage and discard. Use actual density for volume records. Calculate each pollutant from measured total or matched engine/load/control-specific factor and raw fuel mass; no default factor is supplied. Then annual_allocation and normalize_delivery each occur once. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission. | cp_fuel; fuel mass/density; each species measurement/factor | Individual annual and per-package combustion species masses | itu-l1410-2024 |
| refrigerant_release | hfc32_air, hfc125_air | Equipment plus on-site stores form one boundary. Raw release=opening installed/store mass+external bulk receipts+contained refrigerant in newly entering/precharged equipment-closing installed/store mass-external bulk exports-contained refrigerant in equipment leaving the boundary. These inflow/outflow categories are disjoint, including recovered bulk product/waste actually exported. Factory precharge already in whole-equipment LCI is included in this physical balance but not duplicated as bulk make-up input; charged equipment exit is not counted again as a separate recovered-gas export. Internal charging/recovery cancels and is not subtracted again. Negative balances require investigation. Derive each species mass from actual documented release composition, then allocate/normalize once. All constituent mass fractions are finite, nonnegative, within[0,1] and reconcile to1 for the complete released mixture within documented measurement/rounding uncertainty; add specific rows for actual additional constituents and never renormalize an unknown missing fraction into the known species. | cp_cooling; stock; external movement; actual composition | Individual annual and per-package release masses | itu-l1410-2024 |
| water_balance | cooling_water, cooling_blowdown, water_vapour, water_drift | Opening stored water+external water input=closing stored water+blowdown+vapour+liquid drift+every other water export. Convert liquid volumes with measured density at stated temperature and water mass fraction where materially different from1; chemicals/solids are separate. A vapour residual requires all non-vapour/storage terms supported; otherwise explicitly measure/model and retain the gap. Produce raw annual streams first, then one allocation and normalization. | cp_cooling; volumes; densities; water fractions; storage; all water destinations | Separate annual and per-package water, wastewater, vapour and drift | itu-l1410-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| annual_function | annual service-function report | One actual year of the defined metered facility/service population, geography, non-exclusive service rights, configuration and operating/SLA/availability scenario; retain the basic annual service-use function of ITU-L.1410 where applicable; the1GB package is an additional author-selected exchange reference, not a universal unit mandated by ITU. | cp_delivery; all resource protocols; itu-l1410-2024 |
| annual_supply | annual service-function report | Available/reserved capacity-hours, nominal and achieved throughput, zero-use clients, idle/protection/test/outage conditions and supply restrictions | cp_delivery; all resource protocols; itu-l1410-2024 |
| annual_activity_quality | annual service-function report | Same-period offered/accepted/billed data, attempted/retransmitted/control overhead, loss/integrity/delay/jitter, layer/direction/fan-out and opening/closing work | cp_delivery; all resource protocols; itu-l1410-2024 |
| annual_inventory | annual service-function report | Complete annual attributed Q_year by resource/asset/life stage, including zero-delivery burdens, before division by D_GB | cp_delivery; all resource protocols; itu-l1410-2024 |
| supplemental_conversion | annual service-function report | Actual positive D_GB and Q_year/D_GB only for compatible profiles; at D_GB=0 retain annual result and explicitly withhold the per-GB factor | cp_delivery; all resource protocols; itu-l1410-2024 |
| dq_applicability | service | Establish usage-charged efficient transmission and the actual fixed/shared service rights; price, IP technology, a dedicated terminal or a GB bill alone is insufficient. Preserve exclusions and supplier segment provenance. | cp_delivery; contracts; unsd-cpc30-data-transmission |
| dq_data | measurement | Receiving acceptance, layer/header rule and deduplication are traceable; retain offered/wire/attempted/unique accepted/billed quantities and GB versus GiB. Unknown delivery/layer conversion is explicit and blocks a validated delivered-GB factor. | cp_delivery; counter and unit bridge; nist-binary-prefixes |
| dq_annual | function and period | Retain the complete annual facility/capacity/traffic/SLA result, all annual resources at zero use, and in-year events of carried-in/out work. Disclose extrapolation, gaps and period mismatches; incompatible profiles remain separate. | Annual service-function report; all protocols |
| dq_lifecycle | all stages | Reconcile equipment/CPE package and supplier nodes/power/manufacture/EOL, collection/treatment destinations and every actual additional chemical/waste/emission as an atomic row. Lives/models/factors require traceable support and sensitivity. | cp_assets; cp_cpe_assets; cp_upstream; lifecycle/boundary register |
| dq_identity | all identities | Exact reference service and remaining semantic flow UUIDs remain unresolved until direct verification; a generic telecom/hosting flow cannot substitute for the fixed1GB package. Count/energy support does not establish service applicability or scientific approval. | Manifest identity gaps; direct-read evidence outside canonical content |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validation_scope | Require complete applicability and reference qualifiers. Reject client-exclusive specified-point links, mobile access, ordinary Internet/hosting reference products and unlike-SLA/layer pooling. Verify fixed-site satellite scope and actual CPE/space/launch/ground boundaries when applicable. | unsd-cpc30-data-transmission; itu-l1410-2024; arcep-ict-gap-2023 |
| validation_delivery | Reconcile sending/receiving and supplier counters by declared SDU/layer/header/direction/recipient, preserving retries, failures, control, queue boundaries and billing distinctions. Reject duplicate ingress-plus-egress counts, unsupported application-goodput claims and silent GB/GiB or bit/byte conversion. | nist-binary-prefixes; itu-l1410-2024 |
| validation_supply | Require the basic annual service-function report and Q_year including availability, idle and zero-use burdens. Per-package delivery normalization requires actual same-profile D_GB>0; zero/unknown delivery cannot pass as a usable1GB inventory. Fixed output is1item and is not itself allocated/divided. | itu-l1410-2024 |
| validation_numeric | All amounts, counter deltas, drivers, factors, densities, lives, fractions and metrics must be finite. Quantities and weights are nonnegative. Calendar period, useful lives, densities for volume/mass conversion and applicable complete driver totals are strictly positive. In-service/allocation/retrieval/treatment/water fractions lie in[0,1] and reconcile. Released-mixture species fractions are finite and nonnegative and sum to1 within documented measurement/rounding uncertainty; missing constituents remain review gaps, never silently renormalized. Require D_GB>0 only to calculate the per-GB result; preserve a zero-delivery annual report. Negative fuel/refrigerant/water residuals, missing denominators or incompatible units require error/manual review, never invented zero. | itu-l1410-2024; nist-binary-prefixes |
| validation_overlap | Reconcile annual pools, supplier bundled/split modes, calendar asset conversions, CPE inclusion, water/refrigerant balances and one allocation plus one normalization. No duplicate provider energy, included equipment/components, treatment or automatic avoided-production credit. | itu-l1410-2024 |
| validation_identity | Verify exact flow/property/group identity, units and official bilingual displays before identity-complete delivery. Candidate mechanical pass does not establish scientific approval, complete inventory identity or publication authority. | itu-l1410-2024 |
| verify_fossil_origin | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | itu-l1410-2024 |
| verify_fuel_draw | Reject stock drawdown as a proxy for combustion. Reconcile supply, burner feed and pre-combustion losses. Leave unexplained differences unresolved. | itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional annual metered data-transmission service result plus compatible supplementary delivered1GB package factor, with its full capacity/SLA/interface/usage profile |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Same eligible service rights, handover/layer/header, quality, route/CPE and annual capacity/traffic profile after identity and methodological review |
| excluded_use | Universal Internet/mobile-data or private-link factor; marginal-impact or complete transaction/cohort footprint claim from an annual throughput ratio; unlike SLA/layer pooling; per-GB result at zero/unknown delivery; avoided-carbon claims |
| required_metadata | Annual service-function report and Q_year; D_oct/D_GB and conversion; ports/layer/header/compression/dedup/direction/fan-out; tariff and non-exclusive rights; fixed/terrestrial/satellite route; CPE and supplier scopes; SLA/availability/quality; asset calendar lives; voltage/mix; allocation |
| required_quality_disclosure | Primary meter/receiving data coverage; uncertainty in layer/acceptance and models; zero-use/idle and failed-work accounting; supplier/CPE/EOL overlap; missing life stages and identities; cut-offs, extrapolation and sensitivities |
| update_trigger | Changes in service rights/tariff, protocol/handover/quality/capacity, traffic/failure/retry profile, route/satellite/CPE, equipment lives, power mix, supplier boundaries, material evidence or verified identities |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-data-transmission | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30June2025, printed438:84133/84140/84150, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Usage-charged wired/wireless data facilities; fixed-location satellite cross-reference; customer-exclusive-link and mobile-data distinctions |
| itu-l1410-2024 | standard | ITU-T L.1410 (11/2024), https://www.itu.int/rec/T-REC-L.1410-202411-I/en ; clauses7.2.2.3–7.2.2.4,7.2.3–7.2.5,7.3.1–7.3.3.9 | Annual service function with permitted specific supplementary units; network/CPE lifecycle and allocation/data quality. The fixed1GB reference and site protocols here are author implementations, not universal standard-mandated factors. |
| nist-binary-prefixes | official_guidance | NIST, Definitions of the SI units: The binary prefixes, https://pml.nist.gov/cuu/Units/binary.html | Decimal GB10^9bytes, eight-bit byte, binary GiB2^30bytes; no resource intensity prescribed |
| arcep-ict-gap-2023 | official_guidance | ARCEP/ADEME Technical Experts Committee, Assessment of the environmental impact of the ICT sector: methodological gap analysis, April2023, AppendixIV, https://en.arcep.fr/uploads/tx_gspublication/environment-impact-ICT-sector-methdological-gap-analysis_april2023.pdf | Conditional satellite lifecycle space/launch/ground boundary and method/impact coverage gaps |
