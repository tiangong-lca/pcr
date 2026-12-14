---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.mobile-data-services-except-text-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Mobile data services, except text services

## 1. Scope and Applicability

This category provides access to a mobile data network so mobile phones, smartphones, tablets, laptops, USB data cards/dongles and similar mobile devices can send and receive data. Cover prepaid, postpaid, metered, allowance and unlimited access; inbound/outbound charging does not alter the physical reference. Include applicable generations of terrestrial mobile radio, including actual 2G/GPRS and later-generation data, managed non-voice/non-SMS data bearers as well as open-Internet access, and genuinely mobile satellite routes. Separate technology, location/roaming and terminal strata when their service or burdens differ. Category scope follows `unsd-cpc3-2025`, not a single operator or device brand.

Exclude separately supplied mobile voice and SMS text products, fixed-location pay-as-you-use satellite data, private point-to-point links and content creation/hosting as the output service. Mobile IP access carrying an application message, image, stream or OTT packet is not the production of that content or a separately sold voice/text service. Keep SMS/control channels and separately supplied MMS messaging distinct from retail packet-data access; where an MMS bearer uses this data service, record its attributable packets once, but do not silently include the separate MMS service output or assume its category from the file format. Document the actual contract/bearer and retain ambiguous service classification for review. Wi-Fi offload carried through a fixed access provider is a separate supplied network segment, not mobile-radio traffic.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.mobile-data-services-except-text-services |
| classification_refs | CPC 3.0 84133; `unsd-cpc3-2025` |
| covered_products | Mobile packet-data access, including dedicated USB/dongle subscriptions and applicable mobile satellite data access |
| excluded_products | Separate mobile voice; SMS text; separate MMS messaging output; fixed-location pay-as-you-use satellite data; private links; content production/hosting |
| representative_product | One mobile data subscription availability-year with measured bidirectional payload and declared performance |
| production_route | Mobile endpoint → terrestrial radio or mobile satellite access → backhaul/gateway → packet core → declared external data interface |
| market_state | Retail mobile data access delivered during the declared observation year, including readiness and actual traffic |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Access to a mobile network for the declared mobile-data service, excluding separate voice/text products |
| How much | One provisioned subscription availability-year and its actual delivered uplink/downlink payload in decimal GB; a shared/tethered SIM remains one subscription, distinct SIMs require disjoint device shares; this complete defined annual SDU is counted as 1 Item(s). |
| How well | Declare mobility/coverage, technology bands, throughput distribution, latency/loss, congestion, availability and service restrictions; offered peak rate is not measured throughput |
| How long or cycle | One specified calendar year; convert partial-year provisioning using actual valid days / actual days in that year |
| reference_flow_link | `mobile_data_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Mobile data network access service, except text services |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | year/geography; subscription and device type; terrestrial/satellite route; technology/roaming; valid subscription days; actual up/down payload GB; counter protocol layer and interface; headers/retransmission treatment; quality/availability; idle occupancy and allocation; owned/provider lifecycle and terminal boundaries |

serviceyear is this declared annual service accounting unit; do not substitute a fixed 365-day time unit for a calendar year. Annual service use with realistic traffic is the primary basis (`itu-l1410-2024` §7.2.2.4). Any per-GB result is a separately labelled average of this same service/period and measured traffic. It cannot describe marginal traffic, zero-traffic access or another load/coverage scenario.

The reference counts one complete already-defined annual service-delivery unit (SDU) as 1 Item(s). serviceyear is only the shorthand for that same entity, functional profile, quality stratum and actual-calendar annual SDU; it is not a generic platform time unit and does not establish cross-profile equivalence. All existing D=eligible entity intervals/actual year duration formulas and temporal windows remain unchanged; fractional D is the equivalent count of that same annual SDU. Every 1 serviceyear in calculation/validation means that same annual SDU, namely 1 Item(s), without a fixed-duration conversion. The official Count property/group verifies only counting scale, not the final product UUID or a serviceyear time identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `service_duration` | mobile_data_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | D = valid provisioned subscription-days / actual days in the declared calendar year. Include provisioned zero-traffic days and separately report outages, suspended service and idle reservation. Tariff validity or a purchased allowance alone does not prove service delivery. |
| `traffic_accounting` | all data counters | Data quantity | GB | 1 GB = 10^9 bytes; 1 byte = 8 bits. Convert GiB using 2^30 bytes and label it explicitly. Record uplink and downlink separately and sum once at one declared end-user access interface/layer. Identify IP-payload versus application-payload counters, included headers and compression. Exclude failed delivery/duplicate lower-layer retransmissions from successful payload; retain those transmissions as network workload. Do not infer payload from billed GB, speed × year or sold allowance. Successful-payload de-duplication and retransmission treatment are this PCR foreground accounting convention, requiring validated counters under cp_service; they are not prescribed by the ITU administrative handbook. |
| `energy_units` | electricity rows | Net calorific value | kWh | The selected electricity identity is AC supply below 1 kV; replace it for other supply tiers. Its native reference unit is MJ; 1 kWh = 3.6 MJ. Convert exactly once when linking native-unit datasets and avoid duplicate grid losses, charger losses or facility overhead. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Verified installed network/terminal stock and actual provider segments used in the observation year |
| starting_condition_role | Foreground activity collection with linked upstream lifecycle burdens |
| product_classification_scope | CPC 3.0 84133 |
| recursive_input_rule | Purchased mobile-data bearer inputs enter once with explicit segment, unit and lifecycle boundary. Do not recursively rebuild the same PCR, count the same roaming/radio segment twice or assume the supplier input burden-free. |
| upstream_dataset_requirement | Compatible electricity, equipment/material manufacture, installation transport, transit/roaming/satellite services, launch and retirement/waste treatment, all with actual scope and unit evidence |
| disclosure | Named end-user and external interfaces, traffic layer, devices, radio/core/space/provider segments, lifecycle stages, software/support, capital life and exclusions |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_lifecycle` | all selected routes | Include attributable goods/material acquisition and production, civil/site works, network/terminal operation, operator/service support, installation/maintenance transport and end-of-life. Assess software development/procurement and data-centre support when material. Record missing data rather than assuming existing equipment or rented infrastructure has zero burden; partial coverage cannot be labelled full lifecycle. | `itu-l1410-2024` |
| `boundary_service` | retail data delivery | Include readiness, radio control/signalling attributable to data, packet core, backhaul, external transit and supplied roaming segments through a named interface. Include actual host device plus a dedicated dongle when used, but allocate device/network shares across mobile data, voice, SMS, Wi-Fi and offline work. Content/application production, remote cloud computation and the separate voice/text service are distinct product systems, not automatically included in access. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `boundary_satellite` | mobile satellite route | Require an actual mobile endpoint/service. Fixed-location satellite pay-as-you-use data falls outside this category. Purchased satellite capacity must supply a compatible manufacture/launch/operation/retirement scope; otherwise retain explicit missing stages. Owned space segment requires spacecraft, actual launch allocation and retirement plan, including evidenced propulsion/disposal inputs. Do not add duplicate provider and owned-space burdens or fictitious orbital grid electricity. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `boundary_atomic` | actual omitted exchanges | Every actual omitted item needs a specific atomic card: each cable/structure/terminal/SIM, construction or support equipment, separate fuel, refrigerant, water, waste, wastewater or elementary emission. Add each retired tablet/laptop/modem/antenna/space-system disposal flow separately where applicable; never combine these as one flow. Existing route-specific cards are conditional on actual technology. Missing or unmeasured relevant exchanges remain gaps, not zero or not_applicable. | `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `terrestrial_access` | Terrestrial mobile radio access | conditional | A terrestrial mobile route is supplied | Foreground activity with linked upstream supply | per reference flow |
| `satellite_access` | Mobile satellite access route | conditional | A genuinely mobile satellite data service is supplied; fixed-location pay-as-you-use satellite data is excluded | Foreground activity with linked upstream supply | per reference flow |
| `packet_core` | Packet core and data delivery | required | All selected routes | Foreground activity with linked upstream supply | per reference flow |
| `user_terminal` | Mobile user equipment | required | Actual terminal type used by the selected service | Foreground activity with linked upstream supply | per reference flow |
| `provider_support` | Provider support and reference service | required | Attributable data service provisioning, billing, engineering and support | Foreground activity with linked upstream supply | per reference flow |
| `maintenance_retirement` | Maintenance, utility backup and retirement | required | Actual relevant operations and retirement | Foreground activity with linked upstream supply | per reference flow |
| `utility_cooling` | Site and data-centre cooling utilities | conditional | Actual network/gateway/data-centre cooling uses water and/or R134a; each chemistry/route applies separately | Foreground utility with explicit whole-system stock balance | per reference flow |

### Process: Terrestrial mobile radio access (`terrestrial_access`)

#### Inputs

##### Product flows

###### Terrestrial mobile site electricity (`radio_electricity`)

Meter all radio modes, backhaul and site cooling/power losses without duplicate overhead; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_radio_electricity)
  - Upper: max(H_radio_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for radio_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mobile radio base station (`radio_base_station`)

Installed baseband/radio configuration and lifetime, including actual technology bands; calc_assets.

- Selected flow: Mobile radio base station
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Mobile base-station antenna (`radio_antenna`)

Actual installed antenna quantity; exclude an antenna already included in the selected base-station manufacture dataset; calc_assets.

- Selected flow: Mobile base-station antenna
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Structural steel for telecommunications tower (`tower_steel`)

Verified tower steel mass and service life; tower route only, not rooftop installation; calc_assets.

- Selected flow: Structural steel for telecommunications tower
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Concrete for telecommunications foundation (`foundation_concrete`)

Actual foundation concrete mass; civil-works route only with construction processes recorded separately; calc_assets.

- Selected flow: Concrete for telecommunications foundation
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Optical fibre backhaul cable (`backhaul_fibre`)

Actual installed fibre backhaul length; fibre backhaul only; calc_assets.

- Selected flow: Optical fibre backhaul cable
- Flow property / unit: Length / m
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Microwave backhaul transceiver (`microwave_radio`)

Installed microwave radio and its declared configuration; microwave backhaul only; calc_assets.

- Selected flow: Microwave backhaul transceiver
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Stationary lead-acid backup battery (`backup_battery`)

Installed battery net mass and evidenced life; only lead-acid chemistry, other chemistries require their own cards; calc_assets.

- Selected flow: Stationary lead-acid backup battery
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Visited-network mobile packet-data access service (`visited_data_access`)

Actual roaming or contracted radio-access traffic with counter layer and supplier scope; only purchased segments, replacing overlapping owned-site inputs; calc_supplier.

- Selected flow: Visited-network mobile packet-data access service
- Flow property / unit: Data quantity / GB
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Visited-network mobile packet-data access reservation service (`visited_access_reservation`)

Conditional on a purchased available/reserved service, including zero-payload periods. Specify supplier segment, endpoints, reserved bandwidth/capacity, availability and native h basis. Covers a whole-service duration input or an explicitly disjoint baseline component; never overlaps a whole GB service or the same expanded owned resource. Use calc_supplier_reservation.

- Selected flow: Visited-network mobile packet-data access reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier_reservation`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Mobile satellite access route (`satellite_access`)

#### Inputs

##### Product flows

###### Mobile satellite packet-data bearer service (`satellite_capacity`)

Purchased mobile satellite segment only; supplier data must cover spacecraft manufacture, launch, operation and retirement or disclose gaps; never combine with duplicate owned-space segment inputs; calc_supplier.

- Selected flow: Mobile satellite packet-data bearer service
- Flow property / unit: Data quantity / GB
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Satellite gateway electricity (`gateway_electricity`)

Terrestrial gateway energy only when operated within this boundary; no fictitious grid electricity is assigned to orbit; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gateway_electricity)
  - Upper: max(H_gateway_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for gateway_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mobile satellite ground gateway terminal (`satellite_gateway`)

Owned gateway quantity and actual operating life; exclude if already in supplier bearer scope; calc_assets.

- Selected flow: Mobile satellite ground gateway terminal
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Mobile communications spacecraft (`spacecraft`)

Owned space segment only; spacecraft-specific production inventory including solar power and payload, evidenced useful life and share; calc_assets.

- Selected flow: Mobile communications spacecraft
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spacecraft)
  - Upper: max(H_spacecraft)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for spacecraft
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Orbital payload delivery service (`orbital_delivery`)

Owned spacecraft launch only; trace actual payload mass, orbit and shared-launch physical allocation and amortize over service life; purchased bearer launch is not added again; calc_launch.

- Selected flow: Orbital payload delivery service
- Flow property / unit: Delivered payload mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_launch`
- Sources: `itu-l1410-2024`

###### Spacecraft disposal manoeuvre service (`space_retirement`)

Owned spacecraft only when this specific disposal activity occurs or is modelled from an evidenced retirement plan; trace propulsion and disposal boundary, no automatic zero or orbital-debris credit; calc_launch.

- Selected flow: Spacecraft disposal manoeuvre service
- Flow property / unit: Number / event
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_launch`
- Sources: `itu-l1410-2024`

###### Mobile satellite packet-data bearer reservation service (`satellite_capacity_reservation`)

Conditional on a purchased available/reserved service, including zero-payload periods. Specify supplier segment, endpoints, reserved bandwidth/capacity, availability and native h basis. Covers a whole-service duration input or an explicitly disjoint baseline component; never overlaps a whole GB service or the same expanded owned resource. Use calc_supplier_reservation.

- Selected flow: Mobile satellite packet-data bearer reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier_reservation`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Packet core and data delivery (`packet_core`)

#### Inputs

##### Product flows

###### Mobile packet core electricity (`core_electricity`)

Meter core, transport and attributable network data-centre overhead once; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_core_electricity)
  - Upper: max(H_core_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for core_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### IP packet router (`core_router`)

Actual router equipment and port configuration; calc_assets.

- Selected flow: IP packet router
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Mobile packet gateway server (`packet_gateway_server`)

Actual packet gateway, mobility/session and authentication configuration; separate other physical servers when present; calc_assets.

- Selected flow: Mobile packet gateway server
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### IP transit data transport service (`upstream_transit`)

Actual purchased upstream transit across the named interface, excluding duplicate access/roaming segments; supplied network transport only, no content creation; calc_supplier.

- Selected flow: IP transit data transport service
- Flow property / unit: Data quantity / GB
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### IP transit bandwidth reservation service (`transit_capacity_reservation`)

Conditional on a purchased available/reserved service, including zero-payload periods. Specify supplier segment, endpoints, reserved bandwidth/capacity, availability and native h basis. Covers a whole-service duration input or an explicitly disjoint baseline component; never overlaps a whole GB service or the same expanded owned resource. Use calc_supplier_reservation.

- Selected flow: IP transit bandwidth reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier_reservation`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Mobile user equipment (`user_terminal`)

#### Inputs

##### Product flows

###### Mobile terminal charging electricity (`terminal_electricity`)

Measure charger input with active, idle, sleep and charging losses; allocate only mobile-data share and separate Wi-Fi/voice/SMS/offline use; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_terminal_electricity)
  - Upper: max(H_terminal_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for terminal_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Smartphone terminal (`smartphone`)

Smartphone route only; lifecycle share tied to measured service use, not whole handset per subscription; calc_assets.

- Selected flow: Smartphone terminal
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Tablet computer (`tablet`)

Tablet route only; measured mobile-data use share with alternate networks separated; calc_assets.

- Selected flow: Tablet computer
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Laptop computer (`laptop`)

Laptop route only; include host device share alongside any dongle but avoid duplicate modem included in manufacture; calc_assets.

- Selected flow: Laptop computer
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### USB mobile data modem (`usb_modem`)

Dedicated USB card/dongle route only; declaration includes associated host and power source; calc_assets.

- Selected flow: USB mobile data modem
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_usb_modem)
  - Upper: max(H_usb_modem)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for usb_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mobile satellite data terminal (`satellite_terminal`)

Satellite mobile endpoint only; specified antenna/power configuration and actual mobile service; calc_assets.

- Selected flow: Mobile satellite data terminal
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_satellite_terminal)
  - Upper: max(H_satellite_terminal)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for satellite_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Provider support and reference service (`provider_support`)

#### Inputs

##### Product flows

###### Data service support electricity (`support_electricity`)

Meter attributable billing, customer support and engineering energy; software development/support allocation included where material, not content production; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_electricity)
  - Upper: max(H_support_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for support_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Telecommunications support application server (`support_server`)

Actual support server quantity and production scope; exclude servers already counted in core; calc_assets.

- Selected flow: Telecommunications support application server
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Mobile data network access service, except text services (`mobile_data_service`)

One subscription availability-year with the declared actual delivered bidirectional payload, technology/coverage and quality profile; not purchased GB allowance.

- Selected flow: Mobile data network access service, except text services
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_service`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

### Process: Maintenance, utility backup and retirement (`maintenance_retirement`)

#### Inputs

##### Product flows

###### Light commercial vehicle transport service (`maintenance_transport`)

Actual installation/repair/recovery vehicle distance and route allocation; no tonne-km without load measurement; calc_maintenance.

- Selected flow: Light commercial vehicle transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `itu-l1410-2024`

###### Diesel fuel (`backup_diesel`)

For sites with diesel backup, record the supply attributable to actual generator feed plus pre-combustion losses under calc_maintenance. Reconcile stock movements and prior postings. Only metered or reconciled feed enters combustion calculations.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_backup_diesel)
  - Upper: max(H_backup_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for backup_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Discarded mobile radio base station (`waste_radio`)

Measured retired station mass, on actual or annualized matched cohort basis with treatment destination; calc_maintenance.

- Selected flow: Discarded mobile radio base station
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_radio)
  - Upper: max(H_waste_radio)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_radio
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded smartphone terminal (`waste_smartphone`)

Measured or evidenced cohort retirement mass and service share, smartphone route only; other terminal wastes need separate atomic cards; calc_maintenance.

- Selected flow: Discarded smartphone terminal
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_smartphone)
  - Upper: max(H_waste_smartphone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_smartphone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lead-acid battery (`waste_battery`)

Weighed retired lead-acid batteries with actual treatment; match selected capital life method and do not count retirement twice; calc_maintenance.

- Selected flow: Waste lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_battery)
  - Upper: max(H_waste_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded tablet computer (`waste_tablet`)

Conditional on this terminal route and actual/evidenced matched-cohort retirement. Weigh net retired equipment or multiply documented retired count by measured model/configuration-specific net unit mass; no fixed default mass. Match terminal data-service share and actual treatment. Use calc_terminal_retirement.

- Selected flow: Discarded tablet computer
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_tablet)
  - Upper: max(H_waste_tablet)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_tablet
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded laptop computer (`waste_laptop`)

Conditional on this terminal route and actual/evidenced matched-cohort retirement. Weigh net retired equipment or multiply documented retired count by measured model/configuration-specific net unit mass; no fixed default mass. Match terminal data-service share and actual treatment. Use calc_terminal_retirement.

- Selected flow: Discarded laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_laptop)
  - Upper: max(H_waste_laptop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded USB mobile data modem (`waste_usb_modem`)

Conditional on this terminal route and actual/evidenced matched-cohort retirement. Weigh net retired equipment or multiply documented retired count by measured model/configuration-specific net unit mass; no fixed default mass. Match terminal data-service share and actual treatment. Use calc_terminal_retirement.

- Selected flow: Discarded USB mobile data modem
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_usb_modem)
  - Upper: max(H_waste_usb_modem)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_usb_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded mobile satellite data terminal (`waste_satellite_terminal`)

Conditional on this terminal route and actual/evidenced matched-cohort retirement. Weigh net retired equipment or multiply documented retired count by measured model/configuration-specific net unit mass; no fixed default mass. Match terminal data-service share and actual treatment. Use calc_terminal_retirement.

- Selected flow: Discarded mobile satellite data terminal
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_satellite_terminal)
  - Upper: max(H_waste_satellite_terminal)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_satellite_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Carbon dioxide, fossil, to air (`fossil_co2`)

Measured fossil generator stack CO2 or fuel carbon mass balance using documented carbon content and oxidation fraction; other pollutants and refrigerant releases remain separate exchanges; calc_carbon.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fossil_co2)
  - Upper: max(H_fossil_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fossil_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Site and data-centre cooling utilities (`utility_cooling`)

#### Inputs

##### Product flows

###### Cooling system make-up water (`cooling_makeup_water`)

Only when a network site/gateway/data centre actually uses water cooling. Meter make-up at the declared whole-cooling-system boundary; never use electricity as a water proxy. Use calc_cooling.

- Selected flow: Cooling system make-up water
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_makeup_water)
  - Upper: max(H_cooling_makeup_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_makeup_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane (R134a) refrigerant (`r134a_makeup`)

Only equipment actually containing R134a. Record separately purchased external refrigerant received/charged and reconcile stock; precharged equipment inflows belong in the mass balance but must not duplicate refrigerant manufacture already embedded in the equipment input. Other chemicals/blends need their own cards, not substitution. Internal recovered refrigerant returned to the same boundary is not another purchased input. Use calc_cooling.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a) refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Cooling system blowdown water (`cooling_blowdown`)

Water-using cooling only: measured blowdown/drainage transferred across the boundary to an identified external wastewater-treatment provider. This waste-flow card does not represent direct environmental discharge. If direct discharge occurs, add separate elementary water and individual pollutant cards with the actual receiving compartment/body specified; do not put that discharge in this waste row. Use calc_cooling.

- Selected flow: Cooling system blowdown water to external wastewater treatment
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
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
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_blowdown
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste R134a refrigerant for external recovery or treatment (`r134a_recovered_out`)

R134a route only: weigh recovered refrigerant actually crossing out of the whole system to the named receiver. Internal recovery remaining in equipment/cylinders is inside stock and is not subtracted again as external recovery. Use calc_cooling.

- Selected flow: Waste R134a refrigerant for external recovery or treatment
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_recovered_out)
  - Upper: max(H_r134a_recovered_out)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_recovered_out
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Water vapour, to air (`cooling_evaporation`)

Evaporative cooling only: measured or reconciled evaporation after blowdown, drift/other liquid losses and storage change. Missing loss terms cannot be silently assigned to evaporation. Use calc_cooling.

- Selected flow: Water vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_evaporation)
  - Upper: max(H_cooling_evaporation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_evaporation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane (R134a), to air (`r134a_leak`)

R134a route only: derive actual loss from the complete equipment-plus-storage inventory boundary and all external transfers, not just annual purchases or nominal charge. Negative/unreconciled residuals remain review gaps. Use calc_cooling.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a), to air
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow, derived from the linked collection protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct` | all shared resources | Use direct dedicated meters/activity first. For each shared resource define disjoint physical allocation shares across all products, users and reserved/idle capacity with a reconciled total. Apply the service share once before dividing by D; nested node/provider/terminal shares must be demonstrably non-overlapping and not repeated. Do not use tariff/revenue, purchased allowances or a universal GB factor as a default physical key. | `itu-l1410-2024` |
| `allocation_radio` | radio/core and standby | Separate measured load-independent/site readiness energy from load-dependent energy where the data support it. Allocate the baseline by evidenced time/reservation/available capacity and variable energy by measured traffic/load relationships. Capture sleep/off modes, cell loading, congestion, coverage and temporal/spatial differences; packet transport traffic may include headers/retransmissions as workload but cannot inflate delivered payload. Zero-data provisioned subscriptions retain their evidenced share of baseline/idle burdens. | `itu-l1410-2024` |
| `allocation_terminal` | devices, support and capital | End-user goods use measured active service use time, with a justified alternative and sensitivity if time alone is misleading; distinguish other networks/offline work. CPE may use use time, traffic or reserved bandwidth. Service platforms/support may use subscriptions/users or attributable transactions. Annualize each asset over its evidenced calendar useful life and in-service calendar time, including powered-off/idle periods; do not assign a complete device to each subscription or charge new production on every GB. | `itu-l1410-2024` |
| `allocation_retirement` | launch and retirement | Use a single declared lifetime/cohort approach for production, launch and end-of-life, with documented shared-launch payload/mission allocation where owned. Supplier lifecycle coverage replaces corresponding expanded inputs. No duplicate actual and annualized retirement for the same stock, no automatic recycling, deorbit or avoided-content credits. Disclose missing stages and test material alternate keys. | `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_service` | provider_support | annual availability and payload | provisioning, traffic and quality counters | subscription id; validity days; outages; terrestrial/satellite/roaming; up/down bytes; interface/layer; headers; duplicate/retry/drop bytes; quality | Reconcile pseudonymized subscription/provisioning logs with validated network/end-user counters and sampled quality tests; distinguish delivered payload from billable volume and internal workload | Item(s); byte; GB; ms | interval/day counters, monthly reconciliation | complete observation year; sample gaps and representative periods disclosed | all declared routes, owned/provider sites and matched subscriber/device population | per reference flow | original records, counter definitions, calibration, supplier boundaries and reconciliation/gap log |
| `cp_energy` | terrestrial_access; satellite_access; packet_core; user_terminal; provider_support | electricity by mode/resource | metering and device logging | meter id; site/device; kWh; mode-hours; load/traffic; sleep schedule; charger/overhead boundary; share | Use calibrated interval utility/submeters, non-overlapping meter hierarchy and representative device power logging; retain sample weighting and uncertainty | kWh; h | interval reads and seasonal/usage sampling | complete observation year; sample gaps and representative periods disclosed | all declared routes, owned/provider sites and matched subscriber/device population | per reference flow | original records, counter definitions, calibration, supplier boundaries and reconciliation/gap log |
| `cp_assets` | terrestrial_access; satellite_access; packet_core; user_terminal; provider_support | equipment and civil/material stock | asset ledger and supplier inventory | asset id/model; count/net mass/length; commissioning/retirement; useful life; configuration; manufacture scope; in-service calendar dates/duration including powered-off idle; share | Reconcile installed engineering stock, device-use studies and supplier-specific lifecycle data; verify physical quantity and life evidence, not cost-to-mass assumptions | item; kg; m; year | annual stocks plus installation/retirement events | complete observation year; sample gaps and representative periods disclosed | all declared routes, owned/provider sites and matched subscriber/device population | per reference flow | original records, counter definitions, calibration, supplier boundaries and reconciliation/gap log |
| `cp_suppliers` | terrestrial_access; satellite_access; packet_core | roaming/transit/satellite supply | settlement and provider activity records | provider; exact segment; byte layer/interface; traffic by direction; service share; lifecycle stages; included equipment/energy | Reconcile interconnect/roaming settlement with primary provider inventory; bridge different counter layers using evidenced overhead, preserve exclusions and map each segment once | byte; GB | monthly and annual settlement | complete observation year; sample gaps and representative periods disclosed | all declared routes, owned/provider sites and matched subscriber/device population | per reference flow | original records, counter definitions, calibration, supplier boundaries and reconciliation/gap log |
| `cp_launch` | satellite_access | owned launch and disposal | mission and retirement-plan evidence | spacecraft/mission id; delivered payload mass; orbit; shared launch mass/mission basis; launch/disposal scope; calendar useful life; in-service calendar duration; share | Use actual launch and mission manifests and evidenced retirement/propulsion plan; retain supplier stage coverage, uncertainties and physical allocation rationale | kg; event; year | each mission and plan update | complete observation year; sample gaps and representative periods disclosed | all declared routes, owned/provider sites and matched subscriber/device population | per reference flow | original records, counter definitions, calibration, supplier boundaries and reconciliation/gap log |
| `cp_maintenance` | maintenance_retirement | transport, fuel, retirement and emissions | work orders, stock balances and waste records | job/route; vehicle-km; diesel stock/receipts/transfers; waste item/model/configuration/count; measured net unit mass or batch net mass, excluding packaging; treatment; fossil carbon; oxidation; stack mass; share Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings. | Reconcile odometers/work orders, generator meters and fuel inventory, calibrated weighing or traceable model-matched net weighing records and signed waste manifests; match lifetime/cohort basis Reconcile source-specific releases with the net total on the same boundary.  Reconcile feed and losses by lot, assigning each to its responsible service before normalization. | vehicle-km; kg | each event with annual reconciliation | complete observation year; sample gaps and representative periods disclosed | all declared routes, owned/provider sites and matched subscriber/device population | per reference flow | original records, counter definitions, calibration, supplier boundaries and reconciliation/gap log |
| `cp_supplier_reservation` | terrestrial_access; satellite_access; packet_core | purchased reserved/available access | contracts, reservations and provider inventory | provider; segment/endpoints; reserved instance; UTC start/end; bandwidth/capacity and unit; h; service share; whole/baseline/variable scope; included stock/energy | Reconcile actual reservation calendars and native supplier duration unit, including zero-usage intervals. Document component partition; bills alone do not prove environmental scope. | h | each reservation, monthly/annual reconciliation | complete observation year | all purchased reserved segments | per reference flow | reservation logs, capacity qualifiers, upstream scope and non-overlap reconciliation |
| `cp_cooling` | utility_cooling | water and R134a material balance | calibrated meters, charge/service and stock records | system/site id; opening/closing equipment and cylinder stocks by chemical; water inlet/blowdown/drift/other transfers; evaporation; original meter unit/volume; measured water temperature; evidenced density in kg/m3; converted water mass in kg; external refrigerant receipts/precharged equipment imports; recovered external shipments/exports; internal recovery; returns; service share | Define one complete equipment-plus-contained-storage boundary; weigh/record all external material transfers and inventory changes. Express every water inlet, storage change, evaporation, drift and liquid outlet in kg before balancing. Convert m3 meter readings once using evidenced water temperature/composition and a finite strictly positive density in kg/m3; retain the original reading and density evidence, with no fixed assumed density. Reconcile internal recovery/recharge within the boundary without treating it as external outflow. Retain unresolved balances, measurement uncertainty and actual wastewater/recovery destinations. | kg | each service/transfer and monthly/annual stock balance | complete observation year with matched stock endpoints | all applicable cooling systems and associated cylinder stores | per reference flow | meter calibration, weighing tickets, chemical identification, service logs and mass-balance reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_service` | mobile_data_service | D = sum(valid provisioned subscription-days) / actual year days. Annual service output is normalized to 1 serviceyear; report actual valid up/down payload GB per D, idle days and quality together. | cp_service | reference output and traffic/availability profile | `itu-l1410-2024` |
| `calc_payload` | service traffic metadata | Delivered GB = (successful uplink payload bytes + successful downlink payload bytes) / 10^9 at the same declared interface/layer, with each payload counted once. Retain internal header/retry/signalling byte totals separately. Do not add core and access copies or home/visited views of the same payload. Distinct roaming traffic and narrowband/managed/satellite classes need explicit reconciliation; the ITU Internet-traffic indicator is a narrower statistical subset, not a substitute for this PCR category. | cp_service; cp_suppliers | decimal GB and counter bridge | `itu-admin-handbook-2020` |
| `calc_energy` | radio_electricity; gateway_electricity; core_electricity; terminal_electricity; support_electricity | Energy per reference flow = sum(resource interval kWh × attributable service share) / D. If modes are sampled, integrate measured input power over observed mode-hours and evidenced population before applying one service share. Include baseline and workload-dependent parts with their documented distinct keys, without a second share after normalization. | cp_energy; cp_service | kWh per reference flow | `itu-l1410-2024` |
| `calc_assets` | radio_base_station; radio_antenna; tower_steel; foundation_concrete; backhaul_fibre; microwave_radio; backup_battery; satellite_gateway; spacecraft; core_router; packet_gateway_server; smartphone; tablet; laptop; usb_modem; satellite_terminal; support_server | Asset input per reference flow = sum(installed physical quantity × in-service calendar time / evidenced calendar useful life × attributable service share) / D. Calendar time includes powered-off, sleep and idle periods while the asset remains in service, up to documented retirement; it is not powered-on hours. Numerator and lifetime use the same calendar unit. Active use time is a separate allocation key only. Distinguish net device/material stock from packaging or supplier-complete assemblies; no duplicate full assemblies and constituents. | cp_assets; cp_service | physical asset amount per reference flow | `itu-l1410-2024` |
| `calc_supplier` | visited_data_access; satellite_capacity; upstream_transit | Supplier input per reference flow = actual supplier delivered GB × attributable share / D. This GB card applies only to a supplier dataset actually quantified in GB; a bandwidth-time/capacity-time contract requires its own specific atomic service card, native unit and evidenced allocation, not an invented GB conversion. When provider units use network traffic rather than retail payload, use an evidenced layer/overhead bridge; do not assume the quantities equal or reuse the same traffic on overlapping segments. | cp_suppliers; cp_service | GB supplier service per reference flow | `itu-l1410-2024` |
| `calc_launch` | orbital_delivery; space_retirement | Annualized launch/disposal input per reference flow = actual or evidenced planned physical service quantity × in-service calendar time / spacecraft calendar useful life × attributable service share / D. In-service calendar time includes standby/idle and uses the same calendar unit as spacecraft useful life; active use is a separate share, not the amortization clock. The launch dataset must preserve actual payload/mission allocation and orbit; a retirement plan is a modelled scenario and must be identified as such in the produced dataset. | cp_launch; cp_service | kg launch delivery or disposal events per reference flow | `itu-l1410-2024` |
| `calc_maintenance` | maintenance_transport; backup_diesel; waste_radio; waste_smartphone; waste_battery | Each separate physical exchange per reference flow = sum(actual matched annual quantity × attributable share) / D. Fuel used = opening stock + receipts - closing stock - documented transfers - pre-combustion leakage and discard. Waste totals must use the selected lifetime/cohort method, with no duplicate retirement credit/burden. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission.  For backup_diesel, sum attributed feed and attributed pre-combustion losses before dividing by D once. Exclude losses from the combustion base. | cp_maintenance; cp_service | physical exchange per reference flow | `itu-l1410-2024` |
| `calc_carbon` | fossil_co2 | Fossil CO2 per reference flow = diesel feed kg × documented fossil carbon mass fraction × documented oxidation fraction × 44/12 × attributable share / D, or attributable measured net fossil CO2 / D. The 44/12 ratio is this PCR stoichiometric carbon mass-balance derivation using nominal CO2/C molar masses, not an ITU fuel emission factor. Missing carbon content or oxidation is a gap, not a default. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | cp_maintenance; cp_service | kg fossil CO2 per reference flow |  |
| `calc_per_gb` | optional derived average | Only if delivered payload GB is finite and strictly positive: average exchange per GB = total attributable annual exchange / delivered annual payload GB, using the same population, period, interface/layer and quality profile. This is an average including allocated baseline, not a universal or marginal kWh/GB factor. A zero-traffic service retains its annual inventory and has no per-GB result. | cp_service; cp_energy; cp_assets; cp_suppliers | separately labelled per-GB average | `itu-l1410-2024` |
| `calc_supplier_reservation` | visited_access_reservation; satellite_capacity_reservation; transit_capacity_reservation | Reserved input per reference flow = sum(actual reserved instance-hours × attributable share) / D, preserving the specified bandwidth/capacity, endpoints and availability. Use either one whole-duration service dataset OR explicitly disjoint baseline-h and variable-GB components; never add a whole GB inventory and duration inventory for the same burden. A zero-payload reserved period retains its h input and evidenced baseline. Native capacity-time units require their own card and physical conversion evidence. | cp_supplier_reservation; cp_service | h of specified reserved service per reference flow | `itu-l1410-2024` |
| `calc_cooling` | cooling_makeup_water; cooling_blowdown; cooling_evaporation; r134a_makeup; r134a_recovered_out; r134a_leak | Each external cooling exchange per reference flow = measured/reconciled annual exchange × one attributable share / D. All water balance terms are mass in kg. For an original m3 reading, water mass in kg = measured volume in m3 × evidenced density in kg/m3 at the documented water temperature/composition; density must be finite and strictly positive, and conversion occurs exactly once. Water evaporation = external make-up/inlets - external blowdown sent to wastewater treatment - measured drift/other liquid outflows (including separately represented direct environmental discharge) - net water stock increase. A direct discharge requires its own elementary water and individual pollutant cards with the actual receiving compartment/body, not the blowdown waste card. R134a loss = opening total equipment-plus-storage stock + all external receipts (including precharged equipment imports) - closing total stock - all documented external recovery/return/other exports (including refrigerant in exported equipment). Internal recovery/recharge cancels inside the boundary and is not subtracted again. Do not equate purchases with leakage or clamp negative/unclosed residuals to zero. Separate material identities and record actual downstream wastewater/refrigerant treatment. These are explicit PCR foreground conservation balances; EPA supports refrigerant record/stock principles only, not the authored cooling-water equation. No default leak/evaporation factor is used. | cp_cooling; cp_service | kg of each distinct cooling exchange per reference flow | `epa-refrigerant-2020`; `itu-l1410-2024` |
| `calc_terminal_retirement` | waste_tablet; waste_laptop; waste_usb_modem; waste_satellite_terminal | For each terminal model/configuration: retired mass = calibrated measured net batch mass, or documented retired count × measured/traceable model-matched net unit mass. Exclude packaging and avoid counting a separate modem/battery already contained in the weighed assembly twice. Apply the matched retirement cohort and one data-service share, then divide by D. No invented fixed device mass, unmatched manufacturer mass or item-to-kg conversion without evidence. | cp_maintenance; cp_service | kg retired terminal per reference flow | `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_coverage` | all records | Cover a complete declared year, seasonal load/quality, actual route and all material provider segments. Separate primary measurement, representative sampling and modelled estimates, with uncertainty and excluded population/stages. Missing data and demonstrated absence are distinct. | `itu-l1410-2024` |
| `quality_counter` | traffic and service denominator | Retain counter definitions and matched subscriptions, interfaces and times. Encrypted application payload cannot be claimed from IP byte counters alone. A payload-layer mismatch, unknown retry treatment or provider overlap remains unresolved until evidenced. | `itu-admin-handbook-2020` |
| `quality_identity` | all references | Use a UUID only after direct identity/type/property/unit and local response-integrity verification. Category-compatible reference service and all unverified exchanges require explicit unresolved records. Scientific review and actual study qualification remain separate. | Official direct-read evidence and primary activity records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_function` | mobile_data_service | Require all reference qualifiers, one 1 serviceyear output and a positive finite D. Actual year days, every useful life, observation-time conversion and allocation-weight total divisor must be finite and strictly positive; missing, zero/nonpositive or nonfinite divisors fail or remain explicitly pending review. Never silently default or report a pass. Preserve zero-traffic availability-years rather than dividing by zero. | `itu-l1410-2024` |
| `validate_accounting` | traffic and shared inventory | Require finite nonnegative raw physical quantities and finite shares in [0,1], summing to one per resource under the disclosed allocation scope. Carbon/oxidation fractions must be evidenced and in [0,1]. Reject duplicate up/down counts, retransmission-inflated payload, billed-allowance substitution, repeated service share/normalization, duplicated terminal/roaming/provider stock and incompatible protocol layers or decimal/binary units. Missing or nonfinite values cannot pass. Require reserved supplier hours for evidenced zero-use commitments; whole-service and baseline/variable provider inputs must be mutually exclusive or explicitly disjoint. Require water and chemical stock balances, external transfers and matched net terminal weights; missing/negative/unclosed residuals or unverified item-to-kg conversions fail or remain pending review. | `itu-l1410-2024`; `itu-admin-handbook-2020` |
| `validate_scope` | completed data package | Verify mobile location and category, data versus separately sold voice/SMS/MMS/content, all required lifecycle/provider boundaries and actual route cards. At least one evidenced terrestrial or genuinely mobile satellite access route must deliver the selected service. Per-GB averages need positive finite delivered payload and the same annual basis. Unresolved reference identity, missing material stages or unreviewed classification/allocations remain explicit. Mechanical checks do not establish scientific approval, complete TIDAS schema validity or comparative equivalence. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| verify_fossil_origin | fossil_co2 | PCR-defined check. Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. |  |
| verify_fuel_draw | backup_diesel | PCR-defined check. Reject stock drawdown as a proxy for combustion. Reconcile supply, burner feed and pre-combustion losses. Leave unexplained differences unresolved. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional mobile data network access supply inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matching mobile data access with declared route, observation year, quality and payload profile; bounded data-transport segment composition |
| excluded_use | Universal/marginal kWh per GB; voice/SMS/MMS service substitution; fixed satellite category substitution; content creation impacts; unlike quality/load/coverage comparisons |
| required_metadata | All reference qualifiers, denominator D, decimal GB and payload layer, provider/device stock boundaries, allocation/life evidence and source year/geography |
| required_quality_disclosure | Measured/sampled/modelled shares, idle/baseline treatment, radio mode/load coverage, supplier/space lifecycle gaps, uncertainty and unresolved identities |
| update_trigger | New observation year, radio/core migration, major traffic/coverage/sleep-mode or device mix change, roaming/space provider boundary change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `unsd-cpc3-2025` | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp.437–438. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Mobile data category, supported mobile devices and explicit exclusions; not an environmental factor source |
| `itu-l1410-2024` | standard | ITU-T L.1410 (11/2024), §§7.2.2.4, 7.2.3.4–7.2.3.5, 7.3.2.2–7.3.2.3, 7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual service, ICT lifecycle and technology/usage allocation; PCR protocols operationalize the method without operator-specific numeric defaults |
| `itu-admin-handbook-2020` | official_guidance | ITU Handbook for the collection of administrative data on telecommunications/ICT, 2020 edition R1, indicators 5.18–5.19, PDF pp.143–144, printed pp.127–128. https://www.itu.int/dms_pub/itu-d/opb/ind/D-IND-ITC_IND_HBK-2020-R1-PDF-E.pdf | End-user access-point upload/download traffic and roaming separation. Its mobile broadband open-Internet statistical scope is narrower than CPC84133; not an LCA energy factor, full payload-layer definition or rule excluding all managed/narrowband/satellite data |
| `epa-refrigerant-2020` | official_guidance | U.S. EPA, Greenhouse Gas Inventory Guidance: Direct Fugitive Emissions from Refrigeration, Air Conditioning, Fire Suppression, and Industrial Gases, December 2020, §§2.3 and 3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Refrigerant inventory, purchases, equipment charge and external recovery accounting. PCR uses an explicit whole-boundary physical stock balance; no screening leak rate or GWP table is adopted. |
