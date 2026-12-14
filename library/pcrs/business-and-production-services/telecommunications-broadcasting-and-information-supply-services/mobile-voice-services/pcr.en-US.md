---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.mobile-voice-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Mobile voice services

## 1. Scope and Applicability

This PCR covers mobile voice telephony and its call-management functions across brands, tariffs and operators, including cellular circuit-switched voice, packet voice such as VoLTE/VoNR, and satellite-phone voice. Incoming, outgoing, national, international, roaming, prepaid and subscription routes are included when declared. It does not impose a universal codec, bitrate, network generation or energy intensity. Classification scope follows `unsd-cpc3-2025`; life-cycle resource accounting follows the specified clauses of `itu-l1410-2024`.

The modular reference is one subscriber-side mobile access leg to a declared handoff interface. A leg inventory is a partial background service, not a complete end-to-end call footprint. End-to-end studies must connect all disjoint access/termination/transit modules, both endpoints and any space segment, stating exactly what each supplier covers. Bundled call waiting, forwarding and voicemail allocate to voice availability and usage; forwarding legs have actual separate resource paths. Stand-alone management/availability with zero connected duration is reported per annual subscriber service and cannot be forced into the minute denominator.

SMS, non-voice mobile data, hardware sales, exclusive private links and wholesale satellite facilities sold to another carrier are different outputs, even when their resources are shared. Shared burdens must be apportioned rather than silently included wholly in voice.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.mobile-voice-services |
| classification_refs | CPC 3.0: 84131 |
| covered_products | Cellular and satellite mobile voice telephony; access and call management; all declared charging models |
| excluded_products | Text and non-voice data; terminal sales; wholesale network facility output; private dedicated links |
| representative_product | Connected mobile subscriber voice-access leg; actual annual service profile retained |
| production_route | Radio access or satellite gateway/space segment; backhaul; circuit/packet voice core; optional external termination and roaming; support; declared terminal module |
| market_state | Delivered telecommunications service, not handset manufacture or an unused tariff entitlement |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide interactive voice telephony to one mobile subscriber over one declared access leg |
| How much | 1 min connected voice-leg duration, derived from the annual service inventory and observed traffic; never billed rounded minutes |
| How well | Declare bearer/codec, coverage and geography, connection success, drop rate, delay and voice-quality metric/protocol; equivalence requires comparable measured quality, no invented minimum threshold |
| How long or cycle | Connected interval for the reference minute; underlying service and resource inventory cover one specified continuous year, including standby and unsuccessful attempts |
| reference_flow_link | mobile_voice_minute |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Mobile voice access service |
| Reference flow property | Time / Duration (h) `8f403f24-ce42-5081-a667-f8af0b830254` |
| Reference unit group | Units of time `6a7100d5-6bfe-5fc4-90ca-ff048fe9cf4e` |
| Reference unit | min |
| Required qualifiers | annual service period; annual subscriber-service count; connected leg-minutes; direction; leg/interface definition; call deduplication key; technology and codec; geography; quality metrics; idle/failed attempt burden; voice/data allocation model; terminal inclusion; roaming/termination/space-segment coverage; upstream completeness |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_time | mobile_voice_minute | Time / Duration (h) `8f403f24-ce42-5081-a667-f8af0b830254` | min | 1 min = 60 s = 1/60 h connected time; the Time property has primary unit h and its verified unit group supports min. Q = sum of reconciled subscriber-leg connected seconds / 60 in the annual period; Q must be positive. Preserve annual service and subscriber totals alongside the minute result. |
| electricity_unit | Electricity inputs | Net calorific value | MJ | Convert measured kWh to MJ using 3.6 MJ/kWh. The selected flow is provider/voltage/geography unspecified at point of use; connect a separately qualified supply dataset with declared losses, never infer its generation mix from the flow identity. |
| traffic_basis | Packet voice and circuit voice | Traffic and time | bytes; s | Use comparable encoded bearer bytes, including required signalling and overhead, for packet resource shares; document counters and direction. Never turn a voice minute into bytes with an assumed universal bitrate. Circuit occupancy uses measured time/capacity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Specified operating network and annual subscriber-service population with explicit owned/purchased asset and handoff boundaries |
| starting_condition_role | Annual service resource pool, then normalization to connected leg-minute; not a cut-off of upstream manufacture |
| product_classification_scope | Mobile voice and call-management output; separate text, non-voice data and wholesale facility outputs |
| recursive_input_rule | Purchased roaming, access or termination is a bounded supplier module with known interfaces. Stop recursion at that documented module and retain its upstream life-cycle inventory; an unresolved same-category supplier module is a completeness gap, not zero burden. |
| upstream_dataset_requirement | Compatible electricity supply, fuel, equipment manufacture/transport and treatment datasets; satellite module discloses payload, launch and ground segment. Record period, geography, allocation and stage coverage. |
| disclosure | Report modular versus end-to-end boundary, terminal inclusion, facility construction decision, excluded stages and missing supplier data; a partial module must not claim complete call footprint |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_resources | Annual voice service | Include operating access, backhaul/core, signalling, call management, data centres and operator/service support; include allocated equipment manufacture, transport, maintenance and retirement. Retain idle, failed-call, handover and redundancy loads. Meter overlap must be removed. | `itu-l1410-2024` |
| sb_modules | Cellular, satellite and roaming | Choose actual radio/space and routing paths. Purchased complete access substitutes owned access inventory for that leg. Identify every satellite/ground segment and off-net interface; do not substitute a cellular base station for a satellite payload or omit launch upstream. | `itu-l1410-2024` |
| sb_extensions | Physical completeness | Cards below are concrete common exchanges, not a permission to omit actual flows. Add separate atomic cards and protocols for each actual fibre cable, antenna, SIM, tower material, other fuel/refrigerant, travel service, cooling discharge, equipment waste and generator emission species (including fossil CO2 and NOx) not already covered by a documented supplier package. Facility-building construction may be excluded only with explicit scope and sensitivity disclosure. | `itu-l1410-2024` |
| sb_endpoints | Modular assembly | The default leg ends at its declared interconnection point; terminal_use is a separately reported addition. An end-to-end call adds the far-side access, missing transit/termination and both endpoint life cycles exactly once. On-net two-leg service output is two subscriber-leg minutes but one call-minute; never sum leg totals as unique calls or duplicate one annual resource pool. | `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| mobile_access | Mobile radio or satellite access | required | Owned cellular access or contracted satellite access; visited-network access substitutes this module when roaming | Foreground service resource module | 1 min |
| voice_core | Voice switching and control | required | Actual circuit switch, IMS or non-switched voice path and call management | Foreground service resource module | 1 min |
| interconnection | Interconnection and roaming | conditional | Off-net, international or roaming services falling inside the declared interface | Foreground service resource module | 1 min |
| service_support | Operation and service support | required | Actual supporting activities and site utilities not already in core/access meters | Foreground service resource module | 1 min |
| terminal_use | Subscriber mobile-terminal use | conditional | Explicit terminal-inclusive service module; excluded terminal module is disclosed | Foreground service resource module | 1 min |
| voice_delivery | Voice service delivery | required | All counted subscriber-leg service outputs | Foreground service resource module | 1 min |

### Process: Mobile radio or satellite access (`mobile_access`)

#### Inputs

##### Product flows

###### Access-site electricity (`access_electricity`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Use metered radio or satellite gateway AC electricity, including idle availability, power losses and actual cooling within the meter; apply calc_energy and calc_normalize.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_access_electricity)
  - Upper: max(H_access_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for access_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Backup-generator diesel (`diesel_fuel`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Include only actual diesel generation, exercise tests and stock-balanced consumption; do not add generated electricity as a second purchased input. Apply calc_normalize.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuels`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_fuel)
  - Upper: max(H_diesel_fuel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_fuel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cellular base-station manufacture share (`cellular_base_station`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Cellular route with owned equipment: apply calc_asset to each documented model; no satellite route substitution. Manufacture and transport only when end-of-life is represented separately.

- Selected flow: Cellular base station
- Flow property / unit: Number of items / item
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Purchased satellite voice access (`satellite_access`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Satellite route: supplier activity for the contracted gateway-space-segment share; apply calc_normalize. Require orbital payload manufacture, launch, gateway operation and end-of-life coverage disclosure; add missing stages explicitly.

- Selected flow: Satellite voice network access service
- Flow property / unit: Time / min
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wholesale`
- Sources: `itu-l1410-2024`

#### Outputs

##### Elementary flows

###### Diesel fossil CO2 emission (`diesel_co2_air`)

Applicable to actual diesel combustion. Under cp_fuels collect calibrated CO2 mass-flow rates by load state and matched running durations, including tests and starts/stops; calc_combustion forms the annual quantity. Fuel purchases are not direct CO2 mass and no emission factor is invented.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuels`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_co2_air)
  - Upper: max(H_diesel_co2_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_co2_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Voice switching and control (`voice_core`)

#### Inputs

##### Product flows

###### Core-network electricity (`core_electricity`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Core switching, IMS voice processing, signalling and voicemail server electricity; apply calc_energy and calc_normalize, excluding separately metered support energy.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_core_electricity)
  - Upper: max(H_core_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for core_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Core voice-server manufacture share (`core_server`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Apply calc_asset by model and actual voice-resource share; software development is assessed in service support, never presumed embodied in hardware.

- Selected flow: Telecommunications server
- Flow property / unit: Number of items / item
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Backhaul router manufacture share (`network_router`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Apply calc_asset to owned routers carrying the voice traffic; purchased transmission already covering this asset is not also booked as an owned asset.

- Selected flow: Network router
- Flow property / unit: Number of items / item
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

### Process: Interconnection and roaming (`interconnection`)

#### Inputs

##### Product flows

###### Purchased voice termination (`call_termination`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Include off-net termination only when inside the contracted boundary; reconcile actual connected minutes and interface. Apply calc_normalize; no second input for an on-net leg produced within the same resource pool.

- Selected flow: Voice call termination service
- Flow property / unit: Time / min
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wholesale`
- Sources: `itu-l1410-2024`

###### Purchased roaming mobile access (`roaming_access`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. When the visited network supplies this mobile leg, use its complete access module and retain home-network routing resources only once; apply calc_normalize.

- Selected flow: Roaming mobile voice access service
- Flow property / unit: Time / min
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wholesale`
- Sources: `itu-l1410-2024`

### Process: Operation and service support (`service_support`)

#### Inputs

##### Product flows

###### Service-support electricity (`support_electricity`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Allocated operations centres, billing, software development, customer support and separately metered cooling; apply calc_energy and calc_normalize. Site-total electricity and its submeters are alternatives, not additive.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_electricity)
  - Upper: max(H_support_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a refrigerant recharge (`r134a_charge`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Only equipment actually using R134a: collect charge balance and apply calc_normalize. Other refrigerants require separate chemically specific cards and balances.

- Selected flow: 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`

###### Purchased cooling make-up water (`cooling_water`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Only actual evaporative or water-cooled systems: measured make-up, with withdrawal source and discharge destinations; apply calc_normalize.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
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

###### Stationary backup-battery manufacture share (`backup_battery`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Only lead-acid route; apply calc_asset by capacity and chemistry. Lithium-ion replacements require their own flow card, not this identity.

- Selected flow: Lead-acid stationary battery
- Flow property / unit: Number of items / item
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Spent lead-acid battery (`spent_battery`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Allocated actual retirement mass and documented treatment route; apply calc_normalize. Omit foreground treatment burdens if the selected complete battery life-cycle package already includes them.

- Selected flow: Spent lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_battery)
  - Upper: max(H_spent_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling blowdown sent to treatment (`cooling_blowdown`)

Include actual cooling blowdown sent to treatment. Meter volume and destination, reconcile make-up and evaporation under calc_water, and avoid duplicate treatment. Direct environmental discharge requires separately matched receiving-compartment and pollutant elementary-flow cards.

- Selected flow: Cooling-water blowdown
- Flow property / unit: Volume / m3
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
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

###### R134a leak to air (`r134a_air`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Only actual R134a losses: the charge/recovery balance under calc_refrigerant gives the final amount per reference flow with voice attribution and Q normalization exactly once; refrigerant purchases are not automatically all emissions.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`

###### Cooling-water evaporation to air (`water_evaporation`)

Applicable only to actual evaporative cooling. Determine annual evaporated mass from the cooling-water balance and documented temperature/density conversion under calc_water; do not assume all make-up water evaporates.

- Selected flow: Water, to air
- Flow property / unit: Mass / kg
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_evaporation)
  - Upper: max(H_water_evaporation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_evaporation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Subscriber mobile-terminal use (`terminal_use`)

#### Inputs

##### Product flows

###### Mobile-terminal charging electricity (`terminal_electricity`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. When terminal module is included: use wall-plug charging energy attributable to this subscriber leg, including charger losses, then calc_energy and calc_normalize.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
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

###### Smartphone manufacture share (`smartphone`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Cellular smartphone route only: measured active voice-use share of complete terminal life cycle under calc_terminal; feature phones require their own concrete card.

- Selected flow: Smartphone
- Flow property / unit: Number of items / item
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_terminal`
- Sources: `itu-l1410-2024`

###### Satellite handset manufacture share (`satellite_handset`)

This atomic exchange crosses the declared module boundary only when its stated route applies; retain the annual measured amount and allocation evidence. Satellite handset route only: use manufacturer life-cycle evidence and actual active use under calc_terminal; never substitute smartphone manufacturing data silently.

- Selected flow: Satellite telephone handset
- Flow property / unit: Number of items / item
- Amount rule: Annual attributed quantity of this atomic exchange divided by Q; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_terminal`
- Sources: `itu-l1410-2024`

### Process: Voice service delivery (`voice_delivery`)

#### Outputs

##### Product flows

###### Delivered mobile voice access leg (`mobile_voice_minute`)

The accepted service output represents the declared subscriber access leg; reconcile annual connected duration before normalization.

- Selected flow: Mobile voice access service
- Flow property / unit: Time / min
- Amount rule: 1 min
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_calls`
- Sources: `itu-l1410-2024`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: min
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| al_hierarchy | Shared operations | First separate directly metered/subdivided voice processes. Otherwise partition by demonstrated physical use; use economic/organizational shares only when physical allocation is infeasible and justify sensitivity. Apply the same pool partition consistently to its inputs, outputs and emissions. No avoided-impact credit for replacing travel is included. | `itu-l1410-2024` |
| al_network | Circuit and packet networks | Use access occupancy time for circuit service and a measured traffic-aware model for packet/mobile load-dependent resources; retain load-independent availability separately: documented enabled voice-subscriber time or reserved capacity may be physical drivers, with the relationship and sensitivity to the ITU active-service-time option explained. Do not equate availability directly with actual conversation time and thereby discard zero-call subscribers. End-user active-use shares remain separate under al_support. Backhaul transport shares use comparable traffic. Voice, text, data and other service shares sum to one for every pool; byte-only variable-power modelling must not discard standby. | `itu-l1410-2024` |
| al_support | Service support and terminals | Data-centre/service-provider activities use documented subscriptions/users or transactions; end-user goods use active service time with total terminal use including other networks/offline work. Allocate annual asset life-cycle burden over documented useful service life and observed service share; a monetary depreciation period is not automatically physical lifetime. | `itu-l1410-2024` |
| al_recycling | Retirement and material recovery | Retain the selected upstream recycling convention and declare its compatibility with the service inventory. For ITU L.1410 alignment evaluate its clause7.3.3.6 split; fallback100/0 is allowed there when input LCI cannot separate primary acquisition from recycling. Never add a second recovery credit to a full-life-cycle supplier asset package; retain actual treatment and disclose methodological deviations. | `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_calls | voice_delivery | Accepted leg duration and annual service | CDR/event and subscriber registers | subscriber pseudonym; call/leg ID; direction; handoff; answer/release timestamps; failed attempts; subscriber-active intervals; codec; drops; network route | Reconcile switch, IMS and billing counters; remove duplicate log events, preserve distinct subscriber legs and reconcile to annual unique calls separately | s; min; subscriber-year | Event logs/time slices; monthly reconciliation | One continuous declared year; sampling and extrapolation disclosed | All represented sites/suppliers/subscribers in the declared routes | per declared reference flow | Retain raw annual totals and resource-share workings under the calculation rules; meter calibration, signed records, counter definitions and coverage audit |
| cp_energy | mobile_access; voice_core; service_support | Pool electricity and allocation | Meter and network counter | meter IDs and hierarchy; kWh; site; time slice; idle load; traffic bytes; circuit occupancy; power-save state; voice and total service drivers | Meter top-down annual supply totals, reconcile nonoverlapping submeters and stratified load/technology/site samples, retain missing coverage weights | kWh; bytes; s | Event logs/time slices; monthly reconciliation | One continuous declared year; sampling and extrapolation disclosed | All represented sites/suppliers/subscribers in the declared routes | per declared reference flow | Retain raw annual totals and resource-share workings under the calculation rules; meter calibration, signed records, counter definitions and coverage audit |
| cp_fuels | mobile_access | Generator fuel and emissions | Fuel stock and emissions records | diesel opening, purchases and closing stock; density and temperature if litres; measured or certified fossil carbon mass fraction c; carbon in unburnt residue, CO, CH4 and soot; calibrated fossil CO2 mass-flow rate by load state, matched running hours and startup/test records; other species-specific tests/factors and abatement | Stock balance including tests; measured mass or traceable volume-to-mass conversion; attach specific emissions measurement/factor methods rather than invent factors | kg; h | Event logs/time slices; monthly reconciliation | One continuous declared year; sampling and extrapolation disclosed | All represented sites/suppliers/subscribers in the declared routes | per declared reference flow | Retain raw annual totals and resource-share workings under the calculation rules; meter calibration, signed records, counter definitions and coverage audit |
| cp_assets | mobile_access; voice_core; service_support | Infrastructure life-cycle share | Asset register and supplier LCI | model; count; capacity; installation/retirement dates; lifetime L; stage coverage; transport; voice-allocation evidence; documented annual embodied share | Reconcile installed stock and replacement history; supplier manufacture-only or full-life-cycle scope declared per asset; no default mass or lifetime | item; year | Event logs/time slices; monthly reconciliation | One continuous declared year; sampling and extrapolation disclosed | All represented sites/suppliers/subscribers in the declared routes | per declared reference flow | Retain raw annual totals and resource-share workings under the calculation rules; meter calibration, signed records, counter definitions and coverage audit |
| cp_wholesale | mobile_access; interconnection | Supplier access, termination and roaming | Supplier activity and boundary records | supplier; country; visited/home network; segment; interface; connected min; tariff basis; life-cycle completeness; satellite payload/launch/ground coverage | Reconcile interconnect and roaming logs to annual supplier statements; tariff values are not physical minutes; verify whether other cards overlap | min | Event logs/time slices; monthly reconciliation | One continuous declared year; sampling and extrapolation disclosed | All represented sites/suppliers/subscribers in the declared routes | per declared reference flow | Retain raw annual totals and resource-share workings under the calculation rules; meter calibration, signed records, counter definitions and coverage audit |
| cp_cooling | service_support | Water and refrigerant balances | Meter, maintenance and stock records | make-up water volume; blowdown volume to treatment; direct-discharge destination; evaporated water mass and density/temperature conversion evidence; opening/closing storage change; leaks/transfers; source; R134a opening/closing charge; additions; recovered mass; equipment; service share | Reconcile actual cooling technology and chemical identity; use signed maintenance and recovery documents; investigate negative losses | m3; kg | Event logs/time slices; monthly reconciliation | One continuous declared year; sampling and extrapolation disclosed | All represented sites/suppliers/subscribers in the declared routes | per declared reference flow | Retain raw annual totals and resource-share workings under the calculation rules; meter calibration, signed records, counter definitions and coverage audit |
| cp_waste | service_support | Battery retirement | Weigh ticket and transfer manifest | spent lead-acid mass; chemistry; destination; treatment; asset link; recycling allocation | Weigh each chemistry separately and retain qualified treatment records; mark package overlap before aggregation | kg | Event logs/time slices; monthly reconciliation | One continuous declared year; sampling and extrapolation disclosed | All represented sites/suppliers/subscribers in the declared routes | per declared reference flow | Retain raw annual totals and resource-share workings under the calculation rules; meter calibration, signed records, counter definitions and coverage audit |
| cp_terminal | terminal_use | Subscriber endpoint module | Usage study and charging tests | handset model; route; wall kWh; voice active time; total active time; lifetime; participating count; observed usage coverage | Route-specific representative panel, wall-plug charging tests and manufacturer LCI; include charger losses and disclose representativeness | kWh; s; item; year | Event logs/time slices; monthly reconciliation | One continuous declared year; sampling and extrapolation disclosed | All represented sites/suppliers/subscribers in the declared routes | per declared reference flow | Retain raw annual totals and resource-share workings under the calculation rules; meter calibration, signed records, counter definitions and coverage audit |

### Calculation Rules

All observations, annual totals and shares must be finite; investigate negative physical consumption rather than automatically clipping it. Q, S, L_g, L, total terminal active time, total allocation drivers and any density-conversion denominator must be positive and finite. A zero, missing or unproven denominator suspends the affected minute result with a review/failure finding; no default is inserted. Retain annual reporting of zero-use services.

The protocol aggregation field states the final exchange basis; raw annual records remain available before normalization. Annual subscriber service S is the sum of active subscriber days divided by the number of days in that declared year. Q/S reports observed leg-minutes per subscriber-year. A tariff entitlement or provisioned capacity never replaces Q.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_normalize | All exchange rows except reference service output | For a specific atomic row x, first form raw annual quantity X_p, then X_voice = sum over disjoint annual pools p of X_p * a_p,voice; A_x = X_voice / Q. Attribute and normalize each row exactly once. The expanded calc_asset, calc_terminal, calc_refrigerant, calc_combustion and calc_water equations express that same final A_x: do not allocate or divide their results by Q again. The fixed 1 min mobile_voice_minute output is entirely outside this formula. Direct voice-only quantities use a=1; Q from cp_calls is positive. Supplier min are their recorded leg-min, not assumed equal to output. Zero-Q pools remain in annual service results and need aggregation into a compatible positive-Q voice pool or separate availability reporting; do not discard them. | X_p; a_p,voice; Q; cp_calls | A_x per declared reference flow | `itu-l1410-2024` |
| calc_energy | access_electricity; core_electricity; support_electricity; terminal_electricity | X_p = 3.6 * measured kWh_p. Partition base load and load-dependent energy with documented time/traffic drivers; reconcile all service shares to measured total, then apply calc_normalize. | kWh_p; load model; cp_energy; cp_terminal | MJ per declared reference flow | `itu-l1410-2024` |
| calc_asset | cellular_base_station; core_server; network_router; backup_battery | For homogeneous asset group g, annual equivalent manufacture count = N_g * T_g / L_g, where T_g is represented years within this one-year inventory and L_g is documented useful lifetime in years. Multiply by the demonstrated voice share and divide by Q; allocate full life-cycle burden using the same stock/lifetime assumptions. Retirements use actual waste records and no second end-of-life burden. | N_g; T_g; L_g; cp_assets; Q | item per declared reference flow | `itu-l1410-2024` |
| calc_refrigerant | r134a_air | Annual leak mass = opening installed charge + additions - recovered mass - closing installed charge, corrected for transfers with retained records; investigate imbalance, allocate service share, then divide by Q. Refrigerant purchases and direct leaks are separate inventory roles. | cp_cooling; charge balance; Q | kg per declared reference flow | `itu-l1410-2024` |
| calc_combustion | diesel_co2_air | Annual fossil CO2 mass = sum of measured state-specific CO2 mass-flow rate (kg/h) times matched operating duration (h), including tests/startups and confirmed fossil diesel provenance. Attribute using the same pool shares as calc_normalize and divide by Q once only. Unmeasured intervals are not zero: require coverage evidence or report them missing/pending review. | cp_fuels; mass-flow rates; operating hours; Q | kg per declared reference flow | `itu-l1410-2024` |
| calc_water | cooling_water; cooling_blowdown; water_evaporation | Annual volume balance V_makeup = V_blowdown + V_evap + delta_storage + V_other; document transfers, leaks and direct discharge. Evaporated mass m_evap = V_evap * rho, with rho supported for the declared temperature/water composition. Apply voice shares and Q normalization only once to the raw annual quantities of the same resource pool; make-up, blowdown and evaporation remain separate exchanges. | cp_cooling; measured volumes; storage change; rho; Q | m3 or kg per declared reference flow, per row unit | `itu-l1410-2024` |
| calc_terminal | smartphone; satellite_handset | Annual terminal-equivalent count = N * T/L; attribute by mobile-voice active time / all relevant terminal active time from cp_terminal, then divide by Q. Time and lifetime are measured/documented, with non-voice and offline time retained in the denominator. Charging energy is measured separately and not included twice. | N; T; L; active time; cp_terminal; Q | item per declared reference flow | `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_annual | All modules | Use matched year and geography for activity and denominators; disclose extrapolation, roaming countries, seasonality and load variation. Annual subscriber service and unique-call reconciliation accompany Q. | cp_calls; cp_energy; cp_wholesale |
| dq_identity | Each flow and supplier | Resolve each concrete atomic identity before production use; UUID alone is not a supply process. Document units, supplier scope and unresolved chain. No numeric default or category-wide range is supplied without matching evidence. | cp_assets; cp_wholesale; cp_terminal |
| dq_quality | Voice functional performance | Retain codec/bearer, answer success, drops, delay and voice-quality measurement with methods and coverage. Compare only compatible interfaces, terminal scope and quality; tariff price does not establish equivalence. | cp_calls |
| dq_complete | Actual physical exchanges | Report measured, estimated, missing and not-applicable separately. A conditional row is absent only with route evidence; missing emission factors, space-segment evidence or equipment LCIs make full life-cycle completeness unresolved. | cp_fuels; cp_assets; cp_wholesale; cp_cooling; cp_waste |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| vr_denominator | Reference output | Require Q > 0 finite connected subscriber-leg minutes and exactly 1 min reference output. Reconcile unique-call versus subscriber-leg counts; exclude billing rounding, duplicate events and failed durations from Q while preserving their resource burdens. Zero-use annual service cannot pass minute normalization. | `itu-l1410-2024` |
| vr_finite | All calculations | Q, S, L_g, L, total terminal active time and total allocation drivers must be positive and finite; all annual quantities and shares finite. Unknown, zero or negative denominators stop the affected result with review/failure; no default replacement is allowed. | `itu-l1410-2024` |
| vr_balance | Every resource pool | Shares must be finite in [0,1] and sum to one across all services. Reconcile energy meters, assets, supplier inputs and end-of-life coverage; prevent duplicate battery treatment, terminal charging, satellite access and on-net paths. | `itu-l1410-2024` |
| vr_boundary | Applicability and completeness | Require all qualifiers, atomic identities, annual data and supplier boundaries. Missing unresolved UUIDs or required foreground evidence remain explicit and block claims of a production-ready complete inventory. A partial leg module cannot be labelled full end-to-end voice or ITU full conformity without an independent scope/compliance assessment. | `itu-l1410-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Annual mobile voice-service resource inventory with normalized subscriber access-leg minute; terminal module separately identified |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Explicitly matched mobile voice leg within a larger telecommunications product system; annual service reporting with disclosed usage |
| excluded_use | Unqualified global average; complete call footprint from a partial leg; marginal emissions from an average allocation; billed entitlement as delivered voice; avoided travel credit |
| required_metadata | All reference qualifiers; S and Q; interfaces; voice technology; annual resource totals; allocation; supplier stage matrix; terminal/space-segment inclusion; exact upstream dataset pins |
| required_quality_disclosure | Measurement coverage, service quality, estimates, UUID gaps, life-cycle omissions, allocation/lifetime sensitivity and uncertainty; no scientific approval inferred from structural checks |
| update_trigger | Network/codec migration; changed traffic/idle/energy mix; roaming or satellite supplier/boundary change; major subscriber usage or asset-lifetime change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p.437, subclass84131; p.438 adjacent mobile-data exclusions. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category boundary, cellular/satellite routes and call-management inclusion; no quantitative inventory factors |
| itu-l1410-2024 | standard | ITU-T L.1410 (11/2024), Methodology for environmental life cycle assessments of information and communication technology goods, networks and services; clauses7.2.2.4,7.2.3.4–7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.6,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual service basis, ICT service life-cycle items, network load variation, physical allocation and endpoint/network/support distinctions. PCR equations implement annual inventory accounting; no universal energy intensity, bitrate, lifetime or certification claimed. |
