---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.other-telecommunications-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Other telecommunications services

## 1. Scope and Applicability

Cover the full residual telecommunications category: purchasing and reselling wired/wireless/satellite capacity, including capacity-reselling brokers and prepaid calling cards/services; specialised satellite tracking, communications telemetry and radar station operation; satellite terminal stations operationally connected to terrestrial systems; and notification applications such as SMS bank alerts or advertising. This is not an office-services-only category. Routes, physical assets and upstream supply differ materially and must be selected explicitly. Source: `unsd-cpc3-2025` pp.438–439.

Exclude telecommunications intermediation under CPC85820: carrier/MVNO agents and plan sellers acting on behalf of carriers without the capacity-resale service. A broker name, commission or digital storefront does not decide the category; retain purchase/resale versus agency contracts and identify who supplies the telecommunications service. Exclude advertising/content creation, financial banking operations and an entire customer spacecraft/aircraft merely because they trigger an alert or are tracked; any actual service-supplied sensor/communications resource is assessed separately.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.other-telecommunications-services |
| classification_refs | CPC 3.0 84190; `unsd-cpc3-2025` |
| covered_products | Capacity resale; prepaid telecommunications; specialised tracking/telemetry; radar station operation; earth-connected satellite terminal operation; notification applications |
| excluded_products | CPC85820 agency/intermediation; separate creative/banking services; observation target production by default |
| representative_product | One explicitly selected functional service profile and its defined entity-year; no universal representative across profiles |
| production_route | Selected contract/profile → purchased network and/or actual specialised station/application → validated service delivery and support |
| market_state | Delivered service with declared readiness, actual activity, quality, location and observation year |

### Mandatory functional profiles

| profile_id | Service entity | Function and necessary activity/quality |
| --- | --- | --- |
| capacity_resale | One specified resale contract/access account | Declared wired/wireless/satellite capacity, endpoints, prepaid validity, delivered traffic and available reservation hours; card money is not service quantity |
| tracking_telemetry | One specified mission/customer telemetry contract | Named targets/channels, scheduled and actual passes/hours, delivered validated telemetry/position reports and precision/latency |
| radar_operations | One specified radar station operating service | Declared coverage/scan/detection function, availability, duty cycle and validated observations/track reports; not interchangeable with a telecom subscription |
| satellite_terminal | One specified earth-station terminal operating service | Declared terrestrial interconnection, satellite link, transmit/receive capacity, reserved hours and actual throughput/quality |
| notification_application | One specified notification client/service contract | Declared trigger/purpose, recipients/channel, unique notifications, attempts/segments and evidence-defined delivery state/latency; bank alerts and bulk adverts are separate quality profiles |

Select exactly one profile and entity definition for a dataset. Split heterogeneous contracts/sites/functions or retain separately labelled joint outputs and unresolved allocation; never sum station-years, account-years and notification-client-years into one denominator or compare their per-serviceyear results.

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Exactly one profile-specific service entity bound to its normative profile_capacity_resale, profile_tracking_telemetry, profile_radar_operations, profile_satellite_terminal or profile_notification_application rule, with profile_homogeneity enforced |
| How much | One profile-specific entity-year with actual service activity and available/reserved capacity disclosed separately; this complete defined annual SDU is counted as 1 Item(s). |
| How well | Profile-specific coverage, accuracy, detection/latency, throughput, delivery state and availability; only equivalent functional profiles may be compared |
| How long or cycle | One specified calendar year in the declared timezone; clipped per-entity same-quality interval unions retain actual hours/fractional days, including reserved idle and contract-valid outages |
| reference_flow_link | `other_telecom_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Other telecommunications service, specified functional profile |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | one profile id and entity definition; year/geography/timezone and homogeneous quality stratum; contract/resale/agency role; function and quality; valid days; available/reserved and active hours; actual traffic/observations/notification state; carrier/asset boundaries; capital life; allocation; exclusions |

serviceyear is this PCR accounting unit for the selected entity; it is not a generic hour, card, message or fixed365-day unit. Annual ICT service use is the framework; actual quantities/quality are mandatory. Supplemental per-minute, per-GB, per-observation or per-notification averages must keep the same profile/population/year and a positive observed denominator; no universal conversion between those functions is allowed.

The reference counts one complete already-defined annual service-delivery unit (SDU) as 1 Item(s). serviceyear is only the shorthand for that same entity, functional profile, quality stratum and actual-calendar annual SDU; it is not a generic platform time unit and does not establish cross-profile equivalence. All existing D=eligible entity intervals/actual year duration formulas and temporal windows remain unchanged; fractional D is the equivalent count of that same annual SDU. Every 1 serviceyear in calculation/validation means that same annual SDU, namely 1 Item(s), without a fixed-duration conversion. The official Count property/group verifies only counting scale, not the final product UUID or a serviceyear time identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `service_basis` | other_telecom_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | D is the sum, over distinct entities in one selected profile and homogeneous quality stratum, of the duration of the union of eligible contract/reservation timestamp intervals clipped to the declared calendar year, divided by that actual year duration. Use consistent hours or fractional days, an explicit reporting timezone and UTC endpoints. Include reserved idle and outages within contract validity; D is not achieved uptime. Parallel sessions or duplicate reservations never create additional entity-time. Keep actual activity separate; unredeemed prepaid credit is not a physical output and unused purchased capacity is not burden-free. |
| `traffic_state_units` | purchased bearers and activity records | Duration; data quantity; number | h; min; GB; count | Keep reserved h, active h, connected/billable min, unique logical notifications, actual SMS segments/attempts and validated observations distinct. 1 GB =10^9 bytes; 1 byte =8 bits, GiB =2^30 bytes. Declare interface/layer, uplink/downlink, headers/retries and duplicates; no billed allowance, peak RF power or card price is converted to delivered quantity or kWh by assumption. |
| `electricity_identity` | electricity cards | Net calorific value | kWh | Selected verified flow is AC supply below1 kV only; other supply levels need their own verified identity. Native reference is MJ; 1 kWh =3.6 MJ. Convert once on linking, and do not double-count meter hierarchy, standby, rectifier/charger or cooling losses. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Selected service contract/profile, installed stock and actual upstream network commitments in the observation year |
| starting_condition_role | Foreground collection linked to compatible upstream lifecycle inventories |
| product_classification_scope | CPC 3.0 84190 |
| recursive_input_rule | Purchased same-category service enters once with provider, native unit, network segment and stage coverage. Do not recursively rebuild this PCR or add duplicate owned/provider stock. |
| upstream_dataset_requirement | Network lifecycle including infrastructure/equipment/energy/retirement; satellite manufacture/launch/operation/retirement where supplied; physical cards, utilities, transport and treatment with matching units |
| disclosure | Chosen profile/entity and quality, carrier/terrestrial/space/target boundaries, all capital/support/utility stages, reservation/idle share and exclusions |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_lifecycle` | all profiles | Include attributable raw-material/manufacture, civil/site installation, network/station/application operation, software/service support, maintenance/calibration/travel and retirement/treatment. A reseller must include purchased network service lifecycle, not only its office. Existing/rented capital and unused reserved capacity are not assumed zero; missing stages stay explicit and block full-lifecycle claims. | `itu-l1410-2024` |
| `boundary_profiles` | actual specialised service | Tracking/telemetry includes actual scheduling, receiving/decoding, validated measurement and distribution; transmit only when supplied. Radar includes actual transmit/receive, scan, processing, calibration and delivery, with duty cycle and standby. Satellite terminal operation includes actual space/terrestrial interfaces. Observation targets are not automatically consumed assets; trace actual service-provided sensing/communications resources. NASA/FAA examples support functions, not universal equipment dimensions or factors. | `unsd-cpc3-2025`; `nasa-dsn-functions`; `faa-asr11` |
| `boundary_notifications` | notification profile | Include trigger ingestion, actual template/queue/send/retry/status handling, carrier bearers and attributable receiving terminal energy/hardware where within declared service function. Distinguish provider acceptance, delivery, processing/display and unknown states; no evidence means no human-read claim. SMS bearer segments are inputs, not the logical alert output. Keep bank/advertising purpose and quality profiles separate; creative campaign or banking transaction production is not inferred from an alert. | `unsd-cpc3-2025`; `ietf-rfc5438` |
| `boundary_complete` | route-specific exchanges | Each card is one physical/service exchange. Add an atomic card for every actual omitted receiving terminal, sensor, cable, RF/cooling equipment, chemical, fuel, water, waste or emission. Distinct chemistry/battery/cooling routes cannot be collapsed into a generic collection flow. Direct environmental liquid discharge requires separate elementary water/pollutants and receiving compartments. Missing data is not zero or proven absence. | `itu-l1410-2024` |
| `profile_capacity_resale` | capacity_resale | For profile capacity_resale, the service entity is: One specified resale contract/access account. Declare wired/wireless/satellite capacity, endpoints, bandwidth/class, prepaid validity and actual delivered traffic, available/reserved hours and quality. Card money is not physical service output. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `profile_tracking_telemetry` | tracking_telemetry | For profile tracking_telemetry, the service entity is: One specified mission/customer telemetry contract. Declare target/channel scope, scheduled and actual passes/hours, delivered validated telemetry/position reports and precision/latency; command transmission applies only when actually supplied. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `profile_radar_operations` | radar_operations | For profile radar_operations, the service entity is: One specified radar station operating service. Declare coverage/scan/detection function, quality/availability, duty cycle and validated observations/track reports. This entity is not interchangeable with a telecommunications account or subscription. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `profile_satellite_terminal` | satellite_terminal | For profile satellite_terminal, the service entity is: One specified earth-station terminal operating service. Declare terrestrial interconnection, satellite link, transmit/receive capacity, reserved hours, actual throughput and quality, including the actual owned/provider space boundary. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `profile_notification_application` | notification_application | For profile notification_application, the service entity is: One specified notification client/service contract. Declare trigger/purpose, recipient/channel, unique logical notifications, actual attempts/technical segments, evidence-defined delivery state and latency. Bank alerts and bulk adverts need separate homogeneous quality/purpose strata; SMS segments are bearer inputs rather than logical alert output. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `profile_homogeneity` | all functional profiles | Select exactly one profile, entity definition and homogeneous quality stratum per dataset. Split heterogeneous functions/contracts/sites or retain distinct named joint outputs with unresolved allocation. Never sum station-years, resale-account-years and notification-client-years into one D or compare their per-serviceyear results. D uses same-entity same-quality eligible timestamp interval unions; concurrent sessions/reservations are not additional entities. | `unsd-cpc3-2025`; `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `service_management` | Service contracting, provisioning and reference delivery | required | Every selected service profile | Foreground/service supply with upstream lifecycle links | per reference flow |
| `network_procurement` | Purchased network capacity and bearer supply | conditional | Actual purchased capacity, transport or message bearer is used | Foreground/service supply with upstream lifecycle links | per reference flow |
| `tracking_telemetry` | Satellite tracking and communications telemetry | conditional | A tracking/telemetry application profile is supplied | Foreground/service supply with upstream lifecycle links | per reference flow |
| `radar_operations` | Radar station operation | conditional | A radar station operations profile is supplied | Foreground/service supply with upstream lifecycle links | per reference flow |
| `satellite_terminal` | Earth-connected satellite terminal station | conditional | A transmitting/receiving satellite terminal station is actually operated | Foreground/service supply with upstream lifecycle links | per reference flow |
| `notification_platform` | Notification application and status processing | conditional | A notification service such as bank alerts or advertising is supplied | Foreground/service supply with upstream lifecycle links | per reference flow |
| `utilities_retirement` | Station infrastructure, utilities, maintenance and retirement | required | Actual applicable infrastructure and utilities; individual flows are conditional | Foreground/service supply with upstream lifecycle links | per reference flow |

### Process: Service contracting, provisioning and reference delivery (`service_management`)

#### Inputs

##### Product flows

###### Telecommunications service management electricity (`management_electricity`)

Applicable actual low-voltage supply only; collect non-overlapping site/device energy including attributable standby, conversion and cooling losses; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_management_electricity)
  - Upper: max(H_management_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for management_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Telecommunications provisioning server (`management_server`)

Actual dedicated/shared provisioning, billing and account system hardware. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Telecommunications provisioning server
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Printed paper prepaid telecommunications card (`paper_prepaid_card`)

Only a physical paper prepaid card used to deliver resold capacity; measured net card mass and issue/activation/unused stocks; no material input for a purely digital token; calc_cards.

- Selected flow: Printed paper prepaid telecommunications card
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cards`
- Sources: `unsd-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_prepaid_card)
  - Upper: max(H_paper_prepaid_card)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_prepaid_card
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Printed polyvinyl chloride prepaid telecommunications card (`pvc_prepaid_card`)

Only actual PVC cards; material-specific net mass, separate from paper and packaging; card face value is not physical mass or reference output; calc_cards.

- Selected flow: Printed polyvinyl chloride prepaid telecommunications card
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cards`
- Sources: `unsd-cpc3-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pvc_prepaid_card)
  - Upper: max(H_pvc_prepaid_card)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pvc_prepaid_card
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Other telecommunications service, specified functional profile (`other_telecom_service`)

One declared profile-specific service entity-year with the prescribed capacity, activity, availability and quality metadata; profiles are never mixed into a common comparable service.

- Selected flow: Other telecommunications service, specified functional profile
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_service`
- Sources: `unsd-cpc3-2025`; `itu-l1410-2024`

##### Waste flows

##### Elementary flows

### Process: Purchased network capacity and bearer supply (`network_procurement`)

#### Inputs

##### Product flows

###### Wired telecommunications capacity reservation service (`wired_capacity`)

Specified wired segment/endpoints, bandwidth/capacity and availability; preserve reserved zero-use periods; whole-service duration input or disjoint baseline only; calc_supplier_duration.

- Selected flow: Wired telecommunications capacity reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Wireless telecommunications capacity reservation service (`wireless_capacity`)

Specified wireless access/transport resource, geography and capacity, including reserved idle occupancy; do not infer physical capacity from money or unused prepaid credit; calc_supplier_duration.

- Selected flow: Wireless telecommunications capacity reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Satellite telecommunications capacity reservation service (`satellite_capacity`)

Specified satellite link/bandwidth/coverage and ground/space boundary; supplier lifecycle must cover or disclose spacecraft manufacture, launch, operation and retirement; calc_supplier_duration.

- Selected flow: Satellite telecommunications capacity reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Carrier voice transmission service (`voice_bearer`)

Only measured purchased voice transport/termination used by the chosen resale profile, with direction/destination and billable versus connected minutes reconciled; calc_supplier_variable.

- Selected flow: Carrier voice transmission service
- Flow property / unit: Duration / min
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### IP data transport service (`data_bearer`)

Only actual purchased data transport at a named interface/layer; distinguish payload, headers and retransmission workload and avoid duplicated network segments; calc_supplier_variable.

- Selected flow: IP data transport service
- Flow property / unit: Data quantity / GB
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Carrier SMS segment transmission service (`sms_bearer`)

Notification SMS route only: actual transmitted segments including multipart splitting, chargeable retries and status traffic according to supplier scope; not one segment per logical alert by default; calc_supplier_variable.

- Selected flow: Carrier SMS segment transmission service
- Flow property / unit: Number / segment
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `unsd-cpc3-2025`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Satellite tracking and communications telemetry (`tracking_telemetry`)

#### Inputs

##### Product flows

###### Tracking and telemetry station electricity (`tracking_electricity`)

Applicable actual low-voltage supply only; collect non-overlapping site/device energy including attributable standby, conversion and cooling losses; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tracking_electricity)
  - Upper: max(H_tracking_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for tracking_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tracking station radio antenna (`tracking_antenna`)

Tracking route; actual antenna configuration and shared-station use, not a standard NASA dish size. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Tracking station radio antenna
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `nasa-dsn-functions`

###### Telemetry radio receiver (`telemetry_receiver`)

Receiving/decoding route, excluding hardware embedded in a separately counted complete terminal. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Telemetry radio receiver
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `nasa-dsn-functions`

###### Tracking station RF transmitter (`tracking_transmitter`)

Only actual uplink or two-way tracking; one-way receive-only service does not require an invented transmitter input. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Tracking station RF transmitter
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `nasa-dsn-functions`

###### Communications telemetry acquisition unit (`telemetry_acquisition`)

Actual remote telemetry acquisition hardware belonging to service delivery; disclose any customer-supplied sensing boundary. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Communications telemetry acquisition unit
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Tracking and telemetry processing server (`tracking_processor`)

Actual mission scheduling, telemetry processing and distribution hardware. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Tracking and telemetry processing server
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `nasa-dsn-functions`

###### RF calibration signal generator (`calibration_generator`)

Only actual calibration equipment used for this station, with logs and shared-use allocation. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: RF calibration signal generator
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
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

### Process: Radar station operation (`radar_operations`)

#### Inputs

##### Product flows

###### Radar station electricity (`radar_electricity`)

Applicable actual low-voltage supply only; collect non-overlapping site/device energy including attributable standby, conversion and cooling losses; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_radar_electricity)
  - Upper: max(H_radar_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for radar_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Radar RF transmitter (`radar_transmitter`)

Actual active radar transmitter; distinguish operating duty cycle from installed calendar life. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Radar RF transmitter
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `faa-asr11`

###### Radar receiver (`radar_receiver`)

Actual receive chain for echo or cooperative replies, separately identified from the transmitter. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Radar receiver
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `faa-asr11`

###### Radar antenna (`radar_antenna`)

Actual primary/secondary or other station antenna; do not impose an airport radar architecture on all radar services. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Radar antenna
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `faa-asr11`

###### Radar signal processing computer (`radar_processor`)

Actual detection/track processing and service output delivery hardware. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Radar signal processing computer
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `faa-asr11`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Earth-connected satellite terminal station (`satellite_terminal`)

#### Inputs

##### Product flows

###### Satellite terminal station electricity (`terminal_electricity`)

Applicable actual low-voltage supply only; collect non-overlapping site/device energy including attributable standby, conversion and cooling losses; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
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

###### Satellite earth-station antenna (`terminal_antenna`)

Actual earth-station aperture/mount and transceiver boundary; share with tracking assets only once if physically identical. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Satellite earth-station antenna
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Satellite uplink RF power amplifier (`terminal_amplifier`)

Only actual transmit route; exclude complete-terminal embedded duplication. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Satellite uplink RF power amplifier
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_terminal_amplifier)
  - Upper: max(H_terminal_amplifier)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for terminal_amplifier
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Satellite communications modem (`satellite_modem`)

Actual modulation/demodulation configuration linked to named terrestrial systems. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Satellite communications modem
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Terrestrial interface IP router (`terrestrial_router`)

Actual terrestrial network interconnection port/configuration and external carrier boundary. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Terrestrial interface IP router
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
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

### Process: Notification application and status processing (`notification_platform`)

#### Inputs

##### Product flows

###### Notification platform electricity (`notification_electricity`)

Applicable actual low-voltage supply only; collect non-overlapping site/device energy including attributable standby, conversion and cooling losses; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_notification_electricity)
  - Upper: max(H_notification_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for notification_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Notification application server (`notification_server`)

Actual trigger handling, template rendering, queue, send/retry and status-log hardware; shared software roles do not multiply one physical server. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Notification application server
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Notification receiving terminal electricity (`notification_receiving_electricity`)

Applicable actual low-voltage supply only; collect non-overlapping site/device energy including attributable standby, conversion and cooling losses; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_notification_receiving_electricity)
  - Upper: max(H_notification_receiving_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for notification_receiving_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Smartphone notification receiving terminal (`notification_smartphone`)

Only when the declared notification function includes an actual smartphone receiver; use evidenced notification share and state, not a whole phone per alert or assumed reading. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Smartphone notification receiving terminal
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Desktop computer notification receiving terminal (`notification_computer`)

Only an actual desktop receiver inside the declared function; distinguish active display/processing evidence from server acceptance and do not duplicate any provider-embedded device scope. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Desktop computer notification receiving terminal
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Feature phone SMS receiving terminal (`notification_feature_phone`)

Actual non-smartphone SMS receiver inside the declared service function; use its evidenced message/standby share, never assume smartphone manufacture or whole-device mass. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Feature phone SMS receiving terminal
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Hosted notification dispatch platform service (`hosted_notification_platform`)

Only a provider contract actually quantified in platform-account hours, with specified throughput/account capacity, availability and scope. Retain idle/zero-alert reservations and provider lifecycle. Whole platform replaces its embedded compute, owned server/energy and included carrier scope; calc_outsource.

- Selected flow: Hosted notification dispatch platform service
- Flow property / unit: Platform reservation duration / platform-h
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_outsource`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hosted_notification_platform)
  - Upper: max(H_hosted_notification_platform)
  - Unit: platform-h
  - Basis: Per reference flow, independently screened by qa_matched_records for hosted_notification_platform
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reserved virtual-machine computing service (`outsourced_reserved_compute`)

Only actual reserved instance-hours with defined vCPU/memory/region/service level and native provider inventory. Preserve idle baseline; exclude duplicate hosted-platform or owned-server burdens; calc_outsource.

- Selected flow: Reserved virtual-machine computing service
- Flow property / unit: Instance reservation duration / instance-h
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_outsource`
- Sources: `itu-l1410-2024`

###### Serverless notification function execution service (`outsourced_function_execution`)

Only actual provider-native execution requests with specified memory/runtime/duration class and evidenced included infrastructure. Do not replace reserved service readiness by zero requests; include disjoint actual reservation baseline where required, not a second whole service. No arbitrary hours-to-requests conversion; calc_outsource.

- Selected flow: Serverless notification function execution service
- Flow property / unit: Execution count / request
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_outsource`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Station infrastructure, utilities, maintenance and retirement (`utilities_retirement`)

#### Inputs

##### Product flows

###### Structural steel for telecommunications station (`station_steel`)

Actual station steel stock; preserve embodied manufacture and do not duplicate complete station datasets. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Structural steel for telecommunications station
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Concrete for telecommunications station foundation (`station_concrete`)

Actual foundation stock and civil construction work; operation-only depreciation cannot omit material capital by assumption. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Concrete for telecommunications station foundation
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Stationary lead-acid backup battery (`lead_battery`)

Only actual lead-acid chemistry and measured net installed mass; other battery chemistries have separate cards. Annualize evidenced installed physical stock by in-service calendar time/life, not active hours; calc_assets.

- Selected flow: Stationary lead-acid backup battery
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Light commercial vehicle transport service (`maintenance_transport`)

Actual installation, calibration, repair and recovery vehicle distance with route allocation; no tonne-km conversion without load evidence; calc_maintenance.

- Selected flow: Light commercial vehicle transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `itu-l1410-2024`

###### Diesel fuel (`diesel_backup`)

For sites with diesel backup, record the supply attributable to actual generator feed plus pre-combustion losses under calc_maintenance. Reconcile stock movements and prior postings. Only metered or reconciled feed enters combustion calculations.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_backup)
  - Upper: max(H_diesel_backup)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_backup
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling system make-up water (`cooling_water`)

Only actual water-using cooling; meter complete system input and storage. Inventory amount is as-received solution mass. For conservation use water-component kg = solution kg × evidenced water mass fraction; measured m3 first converts once by evidenced temperature/composition-specific density; calc_cooling.

- Selected flow: Cooling system make-up water
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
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
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane (R134a) refrigerant (`r134a_input`)

Actual R134a systems only; external purchased gas input excludes manufacture already embedded in precharged equipment. Include all charge transfers in stock balance; internal recovery/reuse is not a second purchase; calc_cooling.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a) refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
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

###### Recovered R134a usable refrigerant product (`r134a_product_return`)

Only actual external transfer accepted as usable R134a product with quality/specification and recipient evidence, distinct from waste recovery. Classify each batch once, include its mass in external chemical exports and grant no automatic avoided-production credit; calc_cooling.

- Selected flow: Recovered R134a usable refrigerant product
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_product_return)
  - Upper: max(H_r134a_product_return)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_product_return
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Cooling blowdown water to external wastewater treatment (`cooling_blowdown`)

Actual waste transfer to a named external wastewater-treatment provider only. Direct environmental discharge requires separate elementary water/pollutant cards and the actual receiving compartment/body; calc_cooling.

- Selected flow: Cooling blowdown water to external wastewater treatment
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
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

###### Waste R134a refrigerant for external recovery (`r134a_recovered`)

Only actual external R134a recovery/treatment transfer, not internal recovered stock; weigh external shipments and receiver scope; calc_cooling.

- Selected flow: Waste R134a refrigerant for external recovery
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_recovered)
  - Upper: max(H_r134a_recovered)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_recovered
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded telecommunications provisioning server (`waste_management_server`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded telecommunications provisioning server
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_management_server)
  - Upper: max(H_waste_management_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_management_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded tracking station radio antenna (`waste_tracking_antenna`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded tracking station radio antenna
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_tracking_antenna)
  - Upper: max(H_waste_tracking_antenna)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_tracking_antenna
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded telemetry radio receiver (`waste_telemetry_receiver`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded telemetry radio receiver
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_telemetry_receiver)
  - Upper: max(H_waste_telemetry_receiver)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_telemetry_receiver
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded tracking station RF transmitter (`waste_tracking_transmitter`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded tracking station RF transmitter
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_tracking_transmitter)
  - Upper: max(H_waste_tracking_transmitter)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_tracking_transmitter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded communications telemetry acquisition unit (`waste_telemetry_acquisition`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded communications telemetry acquisition unit
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_telemetry_acquisition)
  - Upper: max(H_waste_telemetry_acquisition)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_telemetry_acquisition
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded tracking and telemetry processing server (`waste_tracking_processor`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded tracking and telemetry processing server
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_tracking_processor)
  - Upper: max(H_waste_tracking_processor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_tracking_processor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded rF calibration signal generator (`waste_calibration_generator`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded rF calibration signal generator
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_calibration_generator)
  - Upper: max(H_waste_calibration_generator)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_calibration_generator
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded radar RF transmitter (`waste_radar_transmitter`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded radar RF transmitter
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_radar_transmitter)
  - Upper: max(H_waste_radar_transmitter)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_radar_transmitter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded radar receiver (`waste_radar_receiver`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded radar receiver
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_radar_receiver)
  - Upper: max(H_waste_radar_receiver)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_radar_receiver
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded radar antenna (`waste_radar_antenna`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded radar antenna
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_radar_antenna)
  - Upper: max(H_waste_radar_antenna)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_radar_antenna
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded radar signal processing computer (`waste_radar_processor`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded radar signal processing computer
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_radar_processor)
  - Upper: max(H_waste_radar_processor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_radar_processor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded satellite earth-station antenna (`waste_terminal_antenna`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded satellite earth-station antenna
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_terminal_antenna)
  - Upper: max(H_waste_terminal_antenna)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_terminal_antenna
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded satellite uplink RF power amplifier (`waste_terminal_amplifier`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded satellite uplink RF power amplifier
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_terminal_amplifier)
  - Upper: max(H_waste_terminal_amplifier)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_terminal_amplifier
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded satellite communications modem (`waste_satellite_modem`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded satellite communications modem
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_satellite_modem)
  - Upper: max(H_waste_satellite_modem)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_satellite_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded terrestrial interface IP router (`waste_terrestrial_router`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded terrestrial interface IP router
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_terrestrial_router)
  - Upper: max(H_waste_terrestrial_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_terrestrial_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded notification application server (`waste_notification_server`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded notification application server
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_notification_server)
  - Upper: max(H_waste_notification_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_notification_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded smartphone notification receiving terminal (`waste_notification_smartphone`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded smartphone notification receiving terminal
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_notification_smartphone)
  - Upper: max(H_waste_notification_smartphone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_notification_smartphone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded desktop computer notification receiving terminal (`waste_notification_computer`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded desktop computer notification receiving terminal
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_notification_computer)
  - Upper: max(H_waste_notification_computer)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_notification_computer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded feature phone SMS receiving terminal (`waste_notification_feature_phone`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Discarded feature phone SMS receiving terminal
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_notification_feature_phone)
  - Upper: max(H_waste_notification_feature_phone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_notification_feature_phone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Steel scrap from station structures (`waste_station_steel`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Steel scrap from station structures
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_station_steel)
  - Upper: max(H_waste_station_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_station_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Concrete rubble from station foundations (`waste_station_concrete`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Concrete rubble from station foundations
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_station_concrete)
  - Upper: max(H_waste_station_concrete)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_station_concrete
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lead-acid battery (`waste_lead_battery`)

Actual or evidenced matched-cohort retirement of this specific item. Measure net waste mass or documented count × measured model/configuration-specific net unit mass; no fixed default weight. Match calendar lifetime, service share and actual treatment; calc_retirement.

- Selected flow: Waste lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_lead_battery)
  - Upper: max(H_waste_lead_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_lead_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded paper prepaid telecommunications card (`waste_paper_card`)

Only the actual physical card route; trace retired/unused card net mass and evidenced treatment scenario, separate from digital-token activity. Do not invent customer disposal data; calc_retirement.

- Selected flow: Discarded paper prepaid telecommunications card
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_paper_card)
  - Upper: max(H_waste_paper_card)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_paper_card
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded PVC prepaid telecommunications card (`waste_pvc_card`)

Only the actual physical card route; trace retired/unused card net mass and evidenced treatment scenario, separate from digital-token activity. Do not invent customer disposal data; calc_retirement.

- Selected flow: Discarded PVC prepaid telecommunications card
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_pvc_card)
  - Upper: max(H_waste_pvc_card)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_pvc_card
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Water vapour, to air (`water_vapour`)

Actual evaporative cooling only; reconcile make-up, blowdown, drift/other outflow and water stock change; unknown terms are not automatically evaporation; calc_cooling.

- Selected flow: Water vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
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

###### 1,1,1,2-Tetrafluoroethane (R134a), to air (`r134a_leak`)

Actual R134a route only: complete equipment-plus-cylinder stock and all external flows, not purchases alone; no invented leak factor; calc_cooling.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a), to air
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`

###### Carbon dioxide, fossil, to air (`fossil_co2`)

Actual generator fossil CO2 measured or calculated from evidenced fuel carbon/oxidation. Other actual pollutants require distinct cards, no automatic grid-generation emissions onsite; calc_carbon.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fossil_co2)
  - Upper: max(H_fossil_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fossil_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Water, liquid, to air (`cooling_liquid_drift`)

Only actual cooling drift droplets emitted to the documented air compartment. Flow amount is water-component mass, not total solution mass or water vapour; determine evidenced water fraction and represent each material dissolved/aerosol pollutant separately. No invented drift factor; calc_cooling.

- Selected flow: Water, liquid, to air
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked protocol and the row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_liquid_drift)
  - Upper: max(H_cooling_liquid_drift)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_liquid_drift
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_profile` | heterogeneous functions | Choose one functional profile first. Use dedicated meters/jobs/contracts/assets before allocation. If a site/platform jointly delivers different profiles, allocate by evidenced causal reservation/active resource time, traffic or specific processing workload and keep each output separately named. Never divide their sum by mixed entity counts, card money or generic revenue without justified method and sensitivity; unresolvable joint outputs remain review. | `itu-l1410-2024` |
| `allocation_idle` | network and station baseline | Allocate standby/coverage, reservations, backup readiness and failed attempts to the service that requires them, including zero-traffic or unredeemed periods. Separate baseline and variable usage only with measured/traceable scope. Use whole-provider service OR explicitly disjoint duration-baseline and variable bearer components; never add two whole inventories. Apply one attributable share then divide by D once. | `itu-l1410-2024` |
| `allocation_assets` | assets, targets and physical cards | Annualize actual installed capital by evidenced in-service calendar time/life including powered-off, sleep and idle, not active hours. Active/reserved use may be a separate service share. Avoid full assembly/constituent, shared antenna/server and provider/owned duplication. Keep purchased cards, unused card stock and customer retirement scenarios consistent; neither prepaid face value nor observed targets create co-product credit. | `itu-l1410-2024` |
| `allocation_retirement` | end-of-life and emissions | Use a documented calendar-life or matched-cohort retirement basis consistent with production, and one service share. Never count the same actual plus annualized retirement twice. Recovery inside a cooling boundary is not an external credit; no automatic recycling, launch-avoidance, orbital-debris or avoided-banking/advertising burden. | `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_service` | service_management; tracking_telemetry; radar_operations; satellite_terminal; notification_platform | profile, valid time and service delivery | contracts and operational logs | profile/entity id; homogeneous quality stratum; resale/agency role; interval ids and actual start/end timestamps; reporting timezone and local-year/UTC boundaries; overlap/session deduplication; reservation/active/outage time; mission/pass/scan/coverage; telemetry/track outputs; notification id/trigger/channel/unique-recipient/state/attempt/segment/latency; quality | Reconcile contract responsibility, commissioning and actual station/application logs; construct per-entity same-quality eligible interval unions, clip to the declared timezone year and retain fractional durations, reserved idle and contract-valid outages; do not substitute uptime or count concurrent sessions twice; retain acknowledged versus unknown states and matched record population, with privacy-safe identifiers | Item(s); h; min; GB; count | each operation/event, monthly reconciliation | complete declared observation year and disclosed representative sampling | all selected-profile entities and actual owned/provider sites | per reference flow | original logs, calibration, contracts, supplier scope, stock reconciliation and gap records |
| `cp_supplier` | network_procurement | reserved and variable upstream service | provider primary inventory and settlement | provider/segment/endpoints; capacity/bandwidth/class; reservation UTC dates/h; actual native min/GB/segments; layer/retries; included baseline/variable stages; manufacture/space launch/operation/retirement scope; share | Reconcile actual wholesale contracts/reservations and carrier records; identify whole versus disjoint component datasets and each physical segment once. Money and plan allowance do not establish physical input or full lifecycle | h; min; GB; segment | reservation/event records, monthly settlement | complete declared observation year and disclosed representative sampling | all selected-profile entities and actual owned/provider sites | per reference flow | original logs, calibration, contracts, supplier scope, stock reconciliation and gap records |
| `cp_energy` | service_management; tracking_telemetry; radar_operations; satellite_terminal; notification_platform | resource/mode electricity | calibrated meter and power logs | meter/site/device; kWh; operating mode; duty cycle; standby/idle; interval; cooling/rectifier boundary; share | Use non-overlapping interval meters and representative actual-mode power sampling; peak RF transmitter ratings alone cannot determine wall electricity | kWh; h | interval/season/mode measurements | complete declared observation year and disclosed representative sampling | all selected-profile entities and actual owned/provider sites | per reference flow | original logs, calibration, contracts, supplier scope, stock reconciliation and gap records |
| `cp_assets` | service_management; tracking_telemetry; radar_operations; satellite_terminal; notification_platform; utilities_retirement | installed physical stock and calendar life | asset register and supplier lifecycle records | asset/model/configuration; physical count/net mass; installation/retirement dates; in-service calendar duration including off/idle; calendar useful life; assembly boundary; shared role; share | Reconcile engineering stock, measured dimensions/mass and manufacturer/provider scope; retain evidence for useful life, replacement/refurbishment and physically identical shared components | item; kg; year | annual inventory and each stock event | complete declared observation year and disclosed representative sampling | all selected-profile entities and actual owned/provider sites | per reference flow | original logs, calibration, contracts, supplier scope, stock reconciliation and gap records |
| `cp_cards` | service_management | physical prepaid card materials | procurement, issue, activation and stock records | paper/PVC identity; card count; measured net unit/batch mass; beginning/received/issued/unused/rejected stock; valid service linkage | Weigh actual cards excluding packaging or use traceable matched net weighing records; separate paper/PVC and digital credentials; retain unused/rejected material and its actual destination | kg; count | each lot/issue, monthly stock balance | complete declared observation year and disclosed representative sampling | all selected-profile entities and actual owned/provider sites | per reference flow | original logs, calibration, contracts, supplier scope, stock reconciliation and gap records |
| `cp_maintenance` | utilities_retirement | transport, diesel and combustion | work orders, stock and emissions records | job/route; vehicle-km; diesel opening/receipts/closing/transfers; fossil carbon/oxidation; measured stack CO2; share Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings. | Reconcile odometers, installation/repair/calibration work and generator fuel balance; fuel carbon/oxidation requires actual evidence, not a PCR numeric default Reconcile source-specific releases with the net total on the same boundary.  Reconcile feed and losses by lot, assigning each to its responsible service before normalization. | vehicle-km; kg | each event and annual balance | complete declared observation year and disclosed representative sampling | all selected-profile entities and actual owned/provider sites | per reference flow | original logs, calibration, contracts, supplier scope, stock reconciliation and gap records |
| `cp_retirement` | utilities_retirement | each specific retired item/card | cohort ledger, weighing and waste manifests | item/model/configuration; retired count; calibrated net unit/batch mass; date; lifetime/cohort method; contained components; treatment destination; service share | Measure net waste mass or retired count times traceable measured matching net unit mass, exclude packaging and avoid separate contained battery/modem duplication. Record actual or clearly modelled treatment, not invented customer disposal | kg; count | each retirement and matched annual cohort | complete declared observation year and disclosed representative sampling | all selected-profile entities and actual owned/provider sites | per reference flow | original logs, calibration, contracts, supplier scope, stock reconciliation and gap records |
| `cp_outsource` | notification_platform | hosted platform and compute inputs | provider contracts and primary activity/lifecycle records | provider/resource/region; native platform-h/instance-h/request; account capacity or vCPU/memory/runtime class; actual reserved UTC intervals; actual requests; idle baseline; included compute/storage/network/carrier/energy/hardware/cooling/manufacture/retirement; share | Verify native provider unit and lifecycle/overlap scope. Whole hosted platform, its embedded compute/carrier components and corresponding owned-server energy/capital are mutually exclusive; hybrid models require disjoint resource/time/stage ledgers. Retain actual reserved idle baseline and measured executions; bill totals do not prove lifecycle coverage or a conversion between requests and hours | platform-h; instance-h; request | each reservation/execution, monthly reconciliation | complete declared observation year and disclosed representative sampling | all selected-profile entities and actual owned/provider sites | per reference flow | original logs, calibration, contracts, supplier scope, stock reconciliation and gap records |
| `cp_cooling` | utilities_retirement | water and R134a balances | meter, chemical stock and service records | site/system; all water inlets/blowdown/drift/other outlets/storage; raw m3; measured water temperature/composition; evidenced density kg/m3; converted kg; water mass fraction for each inlet/outlet/drift/storage solution and composition evidence; air/liquid receiving compartment and pollutant speciation; chemical opening/closing equipment-plus-cylinder stocks; external receipts/precharged imports/exports/recovery/returns; external batch ids and usable-product specification/purity/recipient acceptance or waste manifests; internal recovery; share | Declare complete equipment-plus-storage boundary. Retain total solution mass for product/waste flows, but express every water conservation term as kg of water component using an evidenced finite water mass fraction in[0,1] for each stream and storage. Convert original m3 to solution kg once with finite positive evidenced density at actual temperature/composition, then multiply by water fraction once; do not assume a brine or additive solution is pure water. Measure all external chemical transfers and stock changes; internal recovery/recharge cancels, never subtract it twice; retain unclosed balances | kg | each service/transfer, monthly/annual balances | complete declared observation year and disclosed representative sampling | all selected-profile entities and actual owned/provider sites | per reference flow | original logs, calibration, contracts, supplier scope, stock reconciliation and gap records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_service` | other_telecom_service | For each distinct entity e in one selected profile and homogeneous quality stratum q, form the union of eligible contract/reservation intervals, intersect it with reporting year Y, and take its actual elapsed duration. D = sum_e duration(union(intervals[e,q]) intersect Y) / duration(Y). Define Y by local calendar-year boundaries in the declared reporting timezone, convert endpoints to UTC and use the same hours/seconds throughout, including leap years or clock changes. Preserve fractional days/hours; do not round up short events or count parallel sessions/overlapping reservations twice. Eligible reserved idle and contract-valid outages remain inside D, not achieved uptime; report activity/quality separately. Split different quality strata and preserve disjoint intervals. Normalize to 1 serviceyear; no heterogeneous entity sum. | cp_service | one profile-specific reference output | `itu-l1410-2024` |
| `calc_supplier_duration` | wired_capacity; wireless_capacity; satellite_capacity | Input per reference flow = sum(actual reserved instance-hours × one attributable service share) / D, retaining endpoints/bandwidth/coverage/availability. Preserve zero-use commitments. A whole-duration supplier dataset replaces overlap; only demonstrably disjoint baseline-h plus variable bearer inputs may be added. Native bandwidth-time or other units need their own atomic flow and evidenced conversion. | cp_supplier; cp_service | h specified supplier service | `itu-l1410-2024` |
| `calc_supplier_variable` | voice_bearer; data_bearer; sms_bearer | Input per reference flow = measured actual native minutes/GB/segments × attributable share / D. Declare whether the provider dataset is whole-service or only disjoint variable burden; do not double baseline/duration. For notification SMS use actual multipart/retry/status segment records, not logical delivered-alert count. For data, reconcile layer and duplicate segment boundaries. | cp_supplier; cp_service | each native bearer unit per reference flow | `itu-l1410-2024` |
| `calc_energy` | management_electricity; tracking_electricity; radar_electricity; terminal_electricity; notification_electricity; notification_receiving_electricity | Energy per reference flow = sum(non-overlapping interval/device kWh × one attributable service share) / D. Sampling integrates measured wall power over observed modes and an evidenced population; include standby/idle/failed operations and site losses once. Peak RF ratings or messages × assumed kWh cannot replace measurements. | cp_energy; cp_service | kWh per reference flow | `itu-l1410-2024` |
| `calc_assets` | management_server; tracking_antenna; telemetry_receiver; tracking_transmitter; telemetry_acquisition; tracking_processor; calibration_generator; radar_transmitter; radar_receiver; radar_antenna; radar_processor; terminal_antenna; terminal_amplifier; satellite_modem; terrestrial_router; notification_server; notification_smartphone; notification_computer; notification_feature_phone; station_steel; station_concrete; lead_battery | Asset input per reference flow = sum(installed net physical quantity × in-service calendar time / evidenced calendar useful life × one attributable share) / D. The numerator includes only in-service calendar time inside the observation year: intersect installation-to-retirement intervals with that year, not historical total asset age. Include powered-off/sleep/idle periods within that clipped interval; numerator/life use the same unit. Active or reserved use is a separate allocation key, never the amortization clock. No cost-to-mass or invented equipment life. | cp_assets; cp_service | physical asset quantity per reference flow | `itu-l1410-2024` |
| `calc_cards` | paper_prepaid_card; pvc_prepaid_card | Each material mass = measured net batch mass or card count × measured matching net unit mass; reconcile input/issued/unused/rejected stocks. Attribute actual annual material and upstream/end-of-life once to the chosen resale-service cohort and divide by D; no price-based physical conversion. | cp_cards; cp_service | kg of each card material per reference flow | `unsd-cpc3-2025` |
| `calc_maintenance` | maintenance_transport; diesel_backup | Each physical exchange per reference flow = actual matched annual quantity × attributable share / D. Diesel used = opening stock + receipts - closing stock - documented transfers - pre-combustion leakage and discard; retain calibration/travel and backup readiness even when service activity is zero. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission.  For diesel_backup, sum attributed feed and attributed pre-combustion losses before dividing by D once. Exclude losses from the combustion base. | cp_maintenance; cp_service | each physical amount per reference flow | `itu-l1410-2024` |
| `calc_retirement` | waste_management_server; waste_tracking_antenna; waste_telemetry_receiver; waste_tracking_transmitter; waste_telemetry_acquisition; waste_tracking_processor; waste_calibration_generator; waste_radar_transmitter; waste_radar_receiver; waste_radar_antenna; waste_radar_processor; waste_terminal_antenna; waste_terminal_amplifier; waste_satellite_modem; waste_terrestrial_router; waste_notification_server; waste_notification_smartphone; waste_notification_computer; waste_notification_feature_phone; waste_station_steel; waste_station_concrete; waste_lead_battery; waste_paper_card; waste_pvc_card | For each specific item: net retired kg = measured net batch kg OR documented retired count × traceable measured model/configuration-matched net unit kg. Apply the chosen matched calendar-life/cohort basis and one service share, then divide by D. Packaging and contained components are not counted twice; no default unit mass or automatic recovery credit. | cp_retirement; cp_assets; cp_service | kg each specific waste per reference flow | `itu-l1410-2024` |
| `calc_cooling` | cooling_water; cooling_blowdown; water_vapour; cooling_liquid_drift; r134a_input; r134a_recovered; r134a_product_return; r134a_leak | Separate solution kg from water-component kg. For each liquid stream/storage, solution kg = measured m3 × evidenced density kg/m3 at actual temperature/composition, exactly once (or directly weighed solution kg); water kg = solution kg × evidenced finite water mass fraction in[0,1], once. Pure-water identity/fraction must be supported rather than assumed. Evaporation water kg = sum(inlet water kg) - wastewater-treatment blowdown water kg - liquid-drift water kg - other outflow water kg (including separately typed direct environmental discharge) - net stored water-component increase. Dissolved/aerosol solutes have their own material/pollutant cards; they are not converted to water or vapour. R134a loss = opening actual equipment-plus-cylinder stock + all external receipts/precharged-equipment inflow - closing total stock - all external waste recovery, usable-product returns and other exports including charged equipment. Each external batch is exclusively a usable product or a waste transfer, never both; no automatic substitution credit. Internal recovery/recharge cancels inside the boundary, not a second subtraction. Purchases are not leakage. Each distinct annual exchange × one share / D; negative/unclosed residuals remain review, not zero. Water balance is authored conservation; EPA supports refrigerant record/stock principles, no default factors. | cp_cooling; cp_service | kg each distinct water/chemical exchange per reference flow | `epa-refrigerant-2020`; `itu-l1410-2024` |
| `calc_carbon` | fossil_co2 | Fossil CO2 per reference flow = diesel feed kg × evidenced fossil carbon mass fraction × evidenced oxidation fraction ×44/12 × attributable share / D, or attributable measured net fossil CO2 / D. 44/12 is the PCR carbon mass-balance derivation from nominal CO2/C molar masses, not a fuel emission factor supplied by ITU. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | cp_maintenance; cp_service | kg fossil CO2 per reference flow |  |
| `calc_outsource` | hosted_notification_platform; outsourced_reserved_compute; outsourced_function_execution | Each provider input per reference flow = actual measured native platform-hours, specified instance-hours or execution requests × one attributable share / D, for that one specific service card. Preserve capacity/runtime qualifiers, reserved zero-use/idle baseline and all included lifecycle stages. Whole hosted platform OR explicitly disjoint platform/compute/carrier components are permitted; never additionally count corresponding embedded owned-server electricity, hardware or cooling. Other provider-native units require their own atomic card and evidenced calculation, not an assumed conversion. Missing provider lifecycle or baseline allocation remains a gap | cp_outsource; cp_service | each provider-native amount per reference flow | `itu-l1410-2024` |
| `calc_activity` | other_telecom_service | Retain unique validated profile-specific activity separately from attempts, technical segments and reserved time. Notification success = unique notifications in an explicitly evidenced delivery state; accepted/unknown/displayed states cannot be silently equated. Any supplementary per-activity average = the same attributable annual exchange / positive finite actual activity; it includes allocated idle/failed work and cannot be treated as a marginal or cross-profile conversion. RFC5438 applies to CPIM/IMDN: processed/stored is not delivered, and displayed does not prove a human read. It is conceptual or conditional technical evidence here, not a universal SMS acknowledgement protocol; ordinary SMS bank alerts must use their actual carrier/application evidence. | cp_service; cp_supplier | activity and clearly labelled averages | `ietf-rfc5438`; `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_profile` | functional identity | One chosen profile/entity, actual role and contract; matched quality, location/year and activity. A coarse CPC code or broad telecom UUID does not establish applicability. | `unsd-cpc3-2025` |
| `quality_coverage` | whole service inventory | Cover all actual owned/purchased material stages and standby/idle, calibrated measurements and representative sampling. Keep measured/modelled/missing/absent separate, with uncertainty and exclusions. No complete-lifecycle claim from reseller bills or station operation logs alone. | `itu-l1410-2024` |
| `quality_states` | telemetry/radar/notification delivery | Validate reports against declared observation/latency and confirmation-state definitions. Keep retries, duplicates, calibration/test and failed attempts visible; service output success is not inferred from RF power, provider acceptance or invoices. | `nasa-dsn-functions`; `faa-asr11`; `ietf-rfc5438` |
| `quality_identity` | all flow references | Only verified official direct response plus local integrity receipt permits UUID selection. Unresolved reference/service/property/unit identities and unreviewed classification/allocation remain explicit. Mechanical checks do not imply scientific approval. | Official direct records and study evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_function` | other_telecom_service | Require exactly one profile/entity definition, all qualifiers and one1 serviceyear reference output. Reject mixed profile denominators, unexplained agency/resale role or absent specialised-station/application route. D, actual year days, every calendar life, all allocation-weight totals, conversion densities and every other divisor must be finite and strictly positive; missing/nonfinite/zero or negative values fail or remain explicitly pending review, never default/pass. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `validate_accounting` | physical, supplier and utility accounting | Raw physical quantities must be finite/nonnegative; shares, carbon/oxidation fractions and each liquid water mass fraction finite in[0,1], with reconciled service shares summing to one for each resource. Preserve reserved zero-use inputs, single share/normalization, non-overlapping provider/owned assets, kg water/chemical balances and measured item-to-kg retirement. Unclosed/negative balances and missing measurements do not pass. No duplicate internal refrigerant recovery or waste-versus-elementary discharge typing. Distinguish usable refrigerant product returns from waste batches, solution mass from water-component mass, liquid drift from vapour, and hosted-provider from embedded owned energy/capital. D requires same-entity same-quality interval unions and must retain contract-valid idle/outage without duplicate parallel sessions. | `itu-l1410-2024`; `epa-refrigerant-2020` |
| `validate_claims` | delivery and reuse claims | Notification success needs evidenced state, not just submitted/accepted count. Supplementary per-activity denominators must be positive finite and functional-profile consistent; zero-activity annual services have no per-activity average. Missing upstream space/network stages, identities and scientific decisions remain disclosed. A PCR check is not TIDAS schema approval or proof that different profile-years are comparable. | `ietf-rfc5438`; `itu-l1410-2024` |
| verify_fossil_origin | fossil_co2 | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | `ietf-rfc5438`; `itu-l1410-2024` |
| verify_fuel_draw | diesel_backup | Reject stock drawdown as a proxy for combustion. Reconcile supply, burner feed and pre-combustion losses. Leave unexplained differences unresolved. | `ietf-rfc5438`; `itu-l1410-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional inventory for one explicitly named other-telecommunications functional profile |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Functionally matched selected-profile service and declared physical upstream segments with compatible quality/year/region |
| excluded_use | Cross-profile universal service factors; agency substituted for resale; generic office-only network footprint; acceptance/read equivalence; invented per-GB/message/RF energy factors |
| required_metadata | Profile/entity and all reference qualifiers; contract/resale/agency role; actual reservations/activity/states; whole lifecycle supplier/stock/cooling/retirement boundaries and unit evidence |
| required_quality_disclosure | Measured/modelled shares, calendar life, standby/idle allocation, supplier and space-stage gaps, chemical balances, net retirement weights, uncertainty and unresolved identities |
| update_trigger | Profile/contract role, network supplier/capacity, station/application technology, quality/delivery definition, asset life/retirement or observation year changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `unsd-cpc3-2025` | official_guidance | UNSD CPC3.0 Explanatory Notes, 30 June 2025, PDF pp.438–439 and456 (84190 and85820). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Complete category and reciprocal intermediation exclusion; not an environmental factor |
| `itu-l1410-2024` | standard | ITU-T L.1410 (11/2024), §§7.2.2.4,7.2.3.4–7.2.3.5,7.3.2.3,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual ICT service/lifecycle and physical allocation framework; profile design and collection formulas are explicit PCR operationalization without numeric defaults |
| `nasa-dsn-functions` | official_guidance | NASA, What Does the DSN Do?, accessed2026-12-04. https://www.nasa.gov/directorates/somd/space-communications-navigation-program/dsn-functions/ | Tracking, telemetry acquisition/decoding/distribution and conditional command functions; one technical example, no universal station dimensions or quantities |
| `faa-asr11` | official_guidance | FAA, Airport Surveillance Radar (ASR-11), updated2025-09-22, accessed2026-12-04. https://www.faa.gov/air_traffic/technology/asr-11 | Representative primary/secondary radar transmit/receive/antenna/processing functions; no mandatory airport architecture, power or coverage factor adopted |
| `ietf-rfc5438` | standard | IETF RFC5438, Instant Message Disposition Notification (IMDN), February2009, §§3–5. https://www.rfc-editor.org/rfc/rfc5438.txt | Distinction between IM delivery/processing/display/unknown and state evidence; not an SMS bearer delivery specification or a universal reading proof |
| `epa-refrigerant-2020` | official_guidance | U.S. EPA, Direct Fugitive Emissions from Refrigeration, Air Conditioning, Fire Suppression, and Industrial Gases, December2020, §§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Refrigerant inventory/stock/transfer principles; no default leak or GWP factors. Water balance is authored conservation, not an EPA equation |
