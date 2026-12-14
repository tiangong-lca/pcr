---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.fixed-telephony-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Fixed telephony services

## 1. Scope and Applicability

This category covers access to and use of switched public telephone and IP networks at fixed customer locations and public or semi-public payphones: incoming/outgoing domestic/international calls, fixed-location voice, data and video switching, SMS/MMS, and call-management features. It is independent of operator brand, tariff and copper, fibre, cable or fixed wireless access technology. These are fixed telephony functions; standalone Internet access, mobile services, private lines, wholesale carrier services and separate terminal rental are outside the sale category. Their physical inputs may still be required upstream. Classify by delivered service, not by the radio or IP medium. Source: `unsd-cpc3-2025`.

Produce separate datasets for materially different access routes, endpoint types and service components. A feature-only subscription or public payphone is not assumed equivalent to a residential full-access line. No universal traffic, power, lifetime, availability or emission factor is prescribed.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.fixed-telephony-services |
| classification_refs | CPC 3.0 84120; `unsd-cpc3-2025` |
| covered_products | Fixed telephony access/use and fixed call-management features, including fixed SMS/MMS and video/data switching and public payphones |
| excluded_products | Standalone Internet access; mobile telecommunications; private lines; wholesale carrier sales; separate terminal rental |
| representative_product | One fixed endpoint annual access-and-use telephony service with declared usage |
| production_route | Fixed endpoint/termination → access network → switching or packet core → call/application platform → destination interface |
| market_state | Service delivered over the declared observation year; actual circuit/IP technology and quality specified |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Declared fixed telephony access/use or individually sold fixed calling feature at one fixed endpoint |
| How much | One endpoint serviceyear; declare actual call minutes by direction/destination, SMS/MMS counts and data/video traffic where supplied; this complete defined annual SDU is counted as 1 Item(s). |
| How well | Declare geographic coverage, concurrent channels, codec/quality, availability, emergency calling capability and supplied features; compare only functionally equivalent profiles |
| How long or cycle | One declared calendar year; partial-year connections converted by active provisioned days using the actual days in that year |
| reference_flow_link | `fixed_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fixed telephony service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | observation year and geography; endpoint/customer type; sold component; access/core technology; connection days; channel count; actual traffic and destinations; quality/availability; device and infrastructure boundary; allocation keys; supplier boundary |

A serviceyear is the declared accounting unit for one endpoint annual service, including readiness and actual use. Do not replace the annual reference by a call minute without a separate usage conversion and disclosure of access standby. Annual service use follows `itu-l1410-2024` §7.2.2.4.

The reference counts one complete already-defined annual service-delivery unit (SDU) as 1 Item(s). serviceyear is only the shorthand for that same entity, functional profile, quality stratum and actual-calendar annual SDU; it is not a generic platform time unit and does not establish cross-profile equivalence. All existing D=eligible entity intervals/actual year duration formulas and temporal windows remain unchanged; fractional D is the equivalent count of that same annual SDU. Every 1 serviceyear in calculation/validation means that same annual SDU, namely 1 Item(s), without a fixed-duration conversion. The official Count property/group verifies only counting scale, not the final product UUID or a serviceyear time identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_duration` | `fixed_service` | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | D = sum of valid endpoint connection-days / actual days in observation year; exclude cancelled/unprovisioned periods, retain zero-call active endpoints; collect cp_service. |
| `energy_conversion` | electricity rows | Energy | kWh | Use delivered-meter energy. The selected electricity flow is only for AC end-use supply below 1 kV and its native amount is in MJ: 1 kWh = 3.6 MJ. Replace with a separately verified flow for other supply voltages; convert the kWh inventory to native MJ exactly once on linking. Do not apply facility overhead twice or count line power again at the terminal. |
| `traffic_units` | traffic and supplier records | Duration; data quantity | min; GB | Keep billable and connected minutes distinct; declare byte versus bit and decimal versus binary units, measured transport segment and codec overhead. Do not convert traffic directly to energy with an unevidenced universal factor. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Verified equipment/infrastructure stock and supplier services used to deliver the declared endpoint service in the observation year |
| starting_condition_role | Foreground activity collection boundary, with upstream manufacture and energy supply linked separately |
| product_classification_scope | CPC 3.0 84120 |
| recursive_input_rule | Purchased fixed telephony inputs enter once as supplier-specific service inputs with compatible duration/traffic and non-overlapping network segments; do not recursively recreate the same PCR or treat the input as burden-free |
| upstream_dataset_requirement | Require geographically/technologically compatible electricity, equipment/cable manufacture, transport, carrier/local-loop services and actual waste treatment; record scope gaps |
| disclosure | Report endpoint and far-end boundary, all owned/leased segments, CPE/terminal share, capital life, support activities, exclusions and overlap reconciliation |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_lifecycle` | all service components | Include attributable raw-material/production burdens of deployed ICT goods and outside plant, operation and support, installation/repair transport and end-of-life. Link upstream datasets instead of assuming existing capital has no burden. Civil works/buildings and cooling/power infrastructure require an explicit inclusion decision and sensitivity if omitted; no full-lifecycle claim where material stages remain missing. | `itu-l1410-2024` |
| `boundary_network` | network and endpoints | Include fixed access standby and line powering, core transport/switching, call-control, voicemail and supplied SMS/MMS/video platforms, attributable sales/billing/support and CPE/end-user goods. Include destination/termination through supplier datasets or declare a bounded network segment; never silently omit interconnection. Separate standalone Internet/mobile products at allocation. | `itu-l1410-2024` |
| `boundary_extend` | actual route extensions | Cards below are a minimum disaggregated structure, not an exhaustive bill of materials. Add one specific card for each actual omitted switch/OLT/cable/pole/duct/concrete item, support server, chemical, fuel, battery chemistry, cooling refrigerant, water, wastewater, waste and elementary emission. Use actual names and properties; conditional absence needs evidence, missing data is not zero. Supplier service and expanded exchanges must not overlap. | `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `fixed_network` | Fixed access and switching network | required | Service delivered; individual cards apply only to actual technology | Foreground collection with linked upstream burdens | per reference flow |
| `customer_equipment` | Customer endpoint and termination | required | Service delivered; individual cards apply only to actual technology | Foreground collection with linked upstream burdens | per reference flow |
| `service_delivery` | Call handling and service support | required | Service delivered; individual cards apply only to actual technology | Foreground collection with linked upstream burdens | per reference flow |
| `maintenance_end_of_life` | Installation, maintenance and end-of-life | required | Service delivered; individual cards apply only to actual technology | Foreground collection with linked upstream burdens | per reference flow |

### Process: Fixed access and switching network (`fixed_network`)

#### Inputs

##### Product flows

###### Electricity, alternating current, low voltage (`network_electricity`)

Allocated metered electricity including access standby, switching, rectifier losses and site cooling; use calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_network_electricity)
  - Upper: max(H_network_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for network_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Copper telecommunications cable (`copper_cable`)

Annualized installed copper cable length attributed to this service; use calc_assets; copper access only.

- Selected flow: Copper telecommunications cable
- Flow property / unit: Length / m
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Optical fibre telecommunications cable (`fibre_cable`)

Annualized installed optical cable length attributed to this service; use calc_assets; optical route only.

- Selected flow: Optical fibre telecommunications cable
- Flow property / unit: Length / m
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Fixed access telecommunications switch (`access_switch`)

Annualized switch quantity including the declared line-card configuration; use calc_assets; only equipment actually deployed.

- Selected flow: Fixed access telecommunications switch
- Flow property / unit: Number / item
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### IP network router (`ip_router`)

Annualized router quantity allocated to fixed telephony traffic; use calc_assets; packet route only.

- Selected flow: IP network router
- Flow property / unit: Number / item
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Wholesale fixed local-loop access service (`local_loop`)

Measured leased circuit-time with supplier boundary reconciliation; use calc_supplier; leased access only and replace overlapping owned access rows.

- Selected flow: Wholesale fixed local-loop access service
- Flow property / unit: Duration / circuit-year
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Coaxial telecommunications cable (`coax_cable`)

Annualized coaxial cable length; use calc_assets; cable access only.

- Selected flow: Coaxial telecommunications cable
- Flow property / unit: Length / m
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Cable modem termination system (`cable_headend`)

Annualized CMTS quantity and installed channel configuration; use calc_assets; cable telephony only.

- Selected flow: Cable modem termination system
- Flow property / unit: Number / item
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Optical line terminal (`optical_line_terminal`)

Annualized OLT quantity with declared ports; use calc_assets; passive optical access only.

- Selected flow: Optical line terminal
- Flow property / unit: Number / item
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Fixed wireless access radio base station (`fixed_radio_node`)

Annualized actual radio access node quantity; use calc_assets; fixed wireless endpoint service only, with mobile shares separated.

- Selected flow: Fixed wireless access radio base station
- Flow property / unit: Number / item
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Lead-acid stationary backup battery (`backup_battery`)

Annualized installed lead-acid backup battery quantity; use calc_assets; only this chemistry applies and record unit mass for waste reconciliation.

- Selected flow: Lead-acid stationary backup battery
- Flow property / unit: Number / item
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_backup_battery)
  - Upper: max(H_backup_battery)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for backup_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Customer endpoint and termination (`customer_equipment`)

#### Inputs

##### Product flows

###### Electricity, alternating current, low voltage (`endpoint_electricity`)

Measured endpoint and termination electricity including standby, allocated to this service; use calc_energy; do not add mains electricity for a line-powered passive telephone. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_endpoint_electricity)
  - Upper: max(H_endpoint_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for endpoint_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fixed telephone terminal (`telephone`)

Annualized telephone quantity allocated by attributable service use; use calc_assets; includes public payphone terminal when in scope.

- Selected flow: Fixed telephone terminal
- Flow property / unit: Number / item
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Optical network terminal with telephone port (`ont`)

Annualized installed terminal quantity; use calc_assets; optical route only, with voice versus broadband share declared.

- Selected flow: Optical network terminal with telephone port
- Flow property / unit: Number / item
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Cable modem with telephone port (`cable_modem`)

Annualized cable modem quantity; use calc_assets; cable telephony only, allocated between voice and broadband.

- Selected flow: Cable modem with telephone port
- Flow property / unit: Number / item
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Fixed wireless access customer terminal (`fixed_wireless_terminal`)

Annualized fixed-location radio customer terminal quantity; use calc_assets; fixed wireless only, with actual antenna and terminal configuration.

- Selected flow: Fixed wireless access customer terminal
- Flow property / unit: Number / item
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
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

##### Waste flows

##### Elementary flows

### Process: Call handling and service support (`service_delivery`)

#### Inputs

##### Product flows

###### Electricity, alternating current, low voltage (`platform_electricity`)

Metered service-platform and attributable support electricity including cooling overhead exactly once; use calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_platform_electricity)
  - Upper: max(H_platform_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for platform_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Telecommunications application server (`voice_server`)

Annualized server quantity used for call control, voicemail, SMS/MMS or video signalling; use calc_assets; actual functions only.

- Selected flow: Telecommunications application server
- Flow property / unit: Number / item
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Carrier call termination service (`termination`)

Measured billable termination minutes by destination class; use calc_supplier; off-net calls only, never substitute the invoice monetary amount for minutes.

- Selected flow: Carrier call termination service
- Flow property / unit: Duration / min
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Fixed telephony service (`fixed_service`)

1 serviceyear of the declared fixed endpoint and service component, with declared actual annual usage and quality.

- Selected flow: Fixed telephony service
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

### Process: Installation, maintenance and end-of-life (`maintenance_end_of_life`)

#### Inputs

##### Product flows

###### Light commercial vehicle transport service (`maintenance_transport`)

Attributable installation, repair and recovery vehicle distance; use calc_maintenance; record occupancy and route, not tonne-km conversion without a load basis.

- Selected flow: Light commercial vehicle transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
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
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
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

###### Discarded fixed telephone terminal (`discarded_phone`)

Weighed discarded telephones allocated to the same service population; use calc_maintenance; link actual waste treatment.

- Selected flow: Discarded fixed telephone terminal
- Flow property / unit: Mass / kg
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_discarded_phone)
  - Upper: max(H_discarded_phone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for discarded_phone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lead-acid battery (`discarded_battery`)

Weighed retired lead-acid backup batteries; use calc_maintenance; only if this battery chemistry is used.

- Selected flow: Waste lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_discarded_battery)
  - Upper: max(H_discarded_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for discarded_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Carbon dioxide, fossil, to air (`diesel_co2`)

Calculated from actual generator feed, documented fossil carbon content and oxidation fraction, or measured net fossil stack CO2; use calc_combustion.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Allocated annual amount per reference flow, derived from the linked collection protocol and the calculation rule applicable to this row in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_co2)
  - Upper: max(H_diesel_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_separate` | shared networks | First separate dedicated meters, assets and activities. Shared resources use documented physical usage relationships with all service shares summing to one. Circuit access uses attributable access/active time; packet transport uses measured data traffic; CPE uses active use time, traffic or allocated bandwidth as appropriate. Attribute the load-independent fixed access baseline rather than making zero-call active lines burden-free. | `itu-l1410-2024` |
| `allocation_components` | service components and platforms | Use platform subscriptions/users or measured transactions for call-feature/data-centre support where causally appropriate. Isolate feature-only products and bundled voice/data/video/SMS/MMS shares without counting the full access network for each component. Disclose active-time definition, traffic overhead and excluded services; do not use a universal GB intensity or revenue split by default. Test alternative keys when material. | `itu-l1410-2024` |
| `allocation_capital` | assets and retirement | Allocate production by documented physical lifetime and the service share over the observation period; report uncertainty and refurbishment. Allocate end-of-life on the same declared lifetime basis or an explicitly reconciled cohort basis. Do not count both annualized retirement and actual retirement for the same asset. No automatic avoided-production or recycling credit. | `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_service` | service_delivery | reference service | provisioning and usage records | endpoint id; active dates; component; minutes; destinations; messages; bytes; quality; outages | Reconcile provisioning, billing and switching logs, anonymized at source | Item(s); min; count; GB | daily records, monthly reconciliation | complete observation year and disclosed representative sampling | all owned/leased network sites and endpoints in the declared service population | per reference flow | raw logs, calibration, reconciliation, supplier scope and gap register |
| `cp_energy` | fixed_network; customer_equipment; service_delivery | electricity | meter and device measurement | meter id; kWh; interval; voltage; device modes; site overhead; service share | Read calibrated utility/submeters; representative endpoint power logging covers active and standby modes; reconcile meter hierarchy | kWh | interval readings, monthly totals | complete observation year and disclosed representative sampling | all owned/leased network sites and endpoints in the declared service population | per reference flow | raw logs, calibration, reconciliation, supplier scope and gap register |
| `cp_assets` | fixed_network; customer_equipment; service_delivery | equipment and outside plant | asset register and supplier records | asset id/model; installed count/length; supplier boundary; service life; use dates; refurbishment; service share | Reconcile engineering inventory and installed asset ledger; verify measured dimensions, specific configuration, actual retirement and manufacturer data | item; m; year | annual stock and event updates | complete observation year and disclosed representative sampling | all owned/leased network sites and endpoints in the declared service population | per reference flow | raw logs, calibration, reconciliation, supplier scope and gap register |
| `cp_supplier` | fixed_network; service_delivery | leased access and termination | supplier activity and boundary records | supplier; segment; circuit-days; minutes; destination; included life stages; service share | Reconcile contracts, traffic settlement and supplier primary inventory; map every network segment once | circuit-year; min | monthly | complete observation year and disclosed representative sampling | all owned/leased network sites and endpoints in the declared service population | per reference flow | raw logs, calibration, reconciliation, supplier scope and gap register |
| `cp_maintenance` | maintenance_end_of_life | support transport, diesel and waste | work orders, stock balances, waste manifests | job id; route vehicle-km; diesel opening/purchases/closing stock; waste mass/chemistry; treatment; fuel carbon; oxidation; share Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings. | Reconcile work orders, odometers, generator meters and signed waste transfer records; verify fuel certificates or measured emissions Reconcile source-specific releases with the net total on the same boundary.  Reconcile feed and losses by lot, assigning each to its responsible service before normalization. | vehicle-km; kg | each event, annual reconciliation | complete observation year and disclosed representative sampling | all owned/leased network sites and endpoints in the declared service population | per reference flow | raw logs, calibration, reconciliation, supplier scope and gap register |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_service` | fixed_service | D = sum(endpoint active provisioned days) / days in declared year; normalize the service output to 1 serviceyear. Retain declared traffic profile per D. | cp_service | reference output and traffic profile | `itu-l1410-2024` |
| `calc_energy` | network_electricity; endpoint_electricity; platform_electricity | Electricity per reference flow = sum(metered interval kWh × attributable service share) / D. For sampled devices integrate measured power by observed mode-hours, scale to evidenced endpoint population, and document sampling uncertainty. | cp_energy; cp_service | kWh per reference flow | `itu-l1410-2024` |
| `calc_assets` | copper_cable; fibre_cable; access_switch; ip_router; telephone; ont; voice_server; coax_cable; cable_headend; optical_line_terminal; fixed_radio_node; backup_battery; cable_modem; fixed_wireless_terminal | Asset input per reference flow = sum(installed physical quantity × observation service time / evidenced physical lifetime × attributable share) / D. Use the same time unit; do not convert asset cost to physical quantity. Lifetime and supplier manufacture/end-of-life boundary are mandatory records, not PCR defaults. | cp_assets; cp_service | item or m per reference flow | `itu-l1410-2024` |
| `calc_supplier` | local_loop; termination | Supplier input per reference flow = attributable circuit-years or destination-specific termination minutes / D; ensure supplier and local inventories have disjoint segments and stages. | cp_supplier; cp_service | supplier units per reference flow | `itu-l1410-2024` |
| `calc_maintenance` | maintenance_transport; backup_diesel; discarded_phone; discarded_battery | For each separate exchange, amount per reference flow = sum(actual annual exchange × attributable share) / D. Diesel consumption = opening stock + receipts - closing stock - documented transfers - pre-combustion leakage and discard; reconcile capital retirement to the selected cohort/lifetime method. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission.  For backup_diesel, sum attributed feed and attributed pre-combustion losses before dividing by D once. Exclude losses from the combustion base. | cp_maintenance; cp_service | physical amount per reference flow | `itu-l1410-2024` |
| `calc_combustion` | diesel_co2 | Fossil CO2 per reference flow = attributable diesel feed kg × documented fossil carbon mass fraction × documented oxidation fraction × 44/12 / D, or attributable measured net fossil CO2 / D. The 44/12 ratio is the PCR carbon mass-balance derivation from nominal molar masses of CO2 (44) and C (12), not an ITU emission factor. Retain carbon source, biogenic share and missing pollutant gaps; no default numerical fuel factor. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | cp_maintenance; cp_service | kg fossil CO2 per reference flow |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_coverage` | all records | Cover one complete declared observation year and all material routes/providers; disclose estimated and sampled shares, representativeness and exclusions. Separate absence, missingness and measured zero. | `itu-l1410-2024` |
| `quality_reconcile` | network, energy and traffic | Reconcile meter hierarchy, subscriptions, call and message counts, traffic direction, asset stock and carrier boundaries; distinguish endpoint energy from line power. | `itu-l1410-2024` |
| `quality_identity` | all exchanges | Verify actual technology, flow identity, unit and upstream scope before a UUID is used. Unresolved identities and missing supplier data remain explicit limitations and block claims of fully verified inventory. | Direct flow/property/unit read and foreground records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_function` | fixed_service | Require all reference qualifiers and one reference output. D and the actual days in the declared observation year must be finite and strictly positive. Reject scope mixing of fixed telephony, standalone Internet, mobile service or private lines; feature-only and payphone profiles must be separately declared. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `validate_accounts` | inventory and allocation | Require a consistent per-reference-flow denominator, finite nonnegative physical quantities, traced conversion units and finite shares in [0,1] summing to one for each shared resource. Every divisor, including D, physical lifetime, days in the observation year and each allocation-weight total, must be finite and strictly positive. A missing or nonfinite quantity, missing allocation evidence, or zero/nonpositive lifetime or divisor must fail validation or remain explicitly pending review; never substitute a default or report a pass. Reconcile network segments and capital/waste accounting; missing data must not be encoded as measured zero. | `itu-l1410-2024` |
| `validate_completion` | data package | Require original activity evidence, supplier boundaries and disclosed lifecycle/identity gaps. A mechanical PCR check does not establish scientific approval, numerical plausibility, complete TIDAS schema validation or comparability of unlike service profiles. | `itu-l1410-2024` |
| verify_fossil_origin | diesel_co2 | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | `itu-l1410-2024` |
| verify_fuel_draw | backup_diesel | Reject stock drawdown as a proxy for combustion. Reconcile supply, burner feed and pre-combustion losses. Leave unexplained differences unresolved. | `itu-l1410-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional fixed telephony service production inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Declared fixed endpoint service supply with matching component, route, quality and usage; explicit segment composition |
| excluded_use | Unqualified mobile/Internet proxies, universal per-GB or minute factors, avoided-travel claims, comparisons without equivalent service functions |
| required_metadata | All reference qualifiers; source year/geography; foreground/provider scope; lifetime and allocation evidence; unit conversions |
| required_quality_disclosure | Data coverage, capital and destination boundaries, sampled CPE share, uncertainty, exclusions and unresolved flow identities |
| update_trigger | Access migration, platform/codec change, major traffic or power-mode shift, supplier boundary change or new observation year |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `unsd-cpc3-2025` | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p.437. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Category inclusions/exclusions; not an environmental factor source |
| `itu-l1410-2024` | standard | ITU-T L.1410 (11/2024), §§7.1.2, 7.2.2.4, 7.2.3.4–7.2.3.5, 7.3.2.3, 7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT lifecycle/service boundary and annual functional basis; conditional physical allocation; PCR operationalizes with foreground protocols and supplies no numerical defaults |
