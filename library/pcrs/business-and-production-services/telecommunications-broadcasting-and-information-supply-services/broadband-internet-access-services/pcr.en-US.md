---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.broadband-internet-access-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Broadband Internet access services

## 1. Scope and Applicability

This category supplies a direct fixed broadband connection to the Internet across DSL/copper, cable/coax/HFC, fibre, terrestrial fixed wireless and fixed satellite access. Preserve the CPC3.0 classification wording: downstream speed greater than or equal to256 kbit/s. This historical classification threshold is not replaced by a modern regulatory broadband threshold or a claim about actual moment-by-moment throughput. Record the contract/configuration/measurement basis used for classification and assess actual quality separately. Source: `unsd-cpc3-2025`, PDF440.

Include actual ISP-bundled email, customer webpage space, simple web-design tools, chat, virus protection, spyware protection, firewall software and technical support even when free. Include actual remote access/other Internet access, international roaming and extra email-box upgrades within the declared access package. The word roaming does not override the explicit exclusion of mobile data services84133: distinguish actual fixed/hotspot/remote access from a mobile subscription. A stationary phone/SIM does not by itself prove fixed Internet service; genuine fixed wireless service requires its actual fixed-endpoint entitlement/contract. Separate content production, unrelated hosting/computation and standalone voice/TV/application services unless the selected bundle/function explicitly includes their attributable components.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.broadband-internet-access-services |
| classification_refs | CPC 3.0 84222; `unsd-cpc3-2025` |
| covered_products | Direct fixed broadband Internet access at CPC downstream>=256 kbit/s, all actual fixed routes and stated bundles/upgrades |
| excluded_products | Mobile data84133; below-threshold narrowband access; non-access content/communications production outside the chosen bundle |
| representative_product | One fixed access connection-year in a declared homogeneous service-quality stratum with actual route and bundle |
| production_route | CPE → actual DSL/coax/fibre/fixed-radio/satellite access → core/interconnection → Internet; actual ancillary bundle paths and supplier/owned choices |
| market_state | Access capacity/readiness and actual service use delivered during the declared observation year |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Direct fixed broadband Internet access for one defined connection and actual bundle, with route_dsl/route_coax/route_fibre/route_fixed_radio/route_satellite and bundle_scope rules |
| How much | One connection-year; disclose reserved capacity and observed Internet up/down traffic or explicit unavailability; data allowance is not delivered traffic; this complete defined annual SDU is counted as 1 Item(s). |
| How well | Declare classification speed basis, actual down/up throughput, latency/loss, availability/coverage, contention, fixed endpoint, bundle/terminal boundary and route mix |
| How long or cycle | Declared local calendar year with UTC endpoints and actual elapsed duration; partial-day contracts use clipped per-connection same-quality interval unions |
| reference_flow_link | `broadband_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fixed broadband Internet access service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | year/timezone/geography; connection id and homogeneous quality stratum; fixed versus mobile service entitlement; classification speed basis; route/CPE/core/space/provider scope; bundle/upgrades; valid interval unions; reserved/idle/outage; observed traffic/layer or unavailable flag; quality; capital life/allocation/retirement |

The annual service is primary. serviceyear is a declared actual-calendar connection accounting unit, not fixed365-day time. A supplementary per-GB average is permitted only for credible same-year/same-population/same-interface traffic, with a positive finite denominator and disclosed counting semantics. No universal or marginal kWh/GB factor, no average at zero traffic and no silent traffic imputation.

The reference counts one complete already-defined annual service-delivery unit (SDU) as 1 Item(s). serviceyear is only the shorthand for that same entity, functional profile, quality stratum and actual-calendar annual SDU; it is not a generic platform time unit and does not establish cross-profile equivalence. All existing D=eligible entity intervals/actual year duration formulas and temporal windows remain unchanged; fractional D is the equivalent count of that same annual SDU. Every 1 serviceyear in calculation/validation means that same annual SDU, namely 1 Item(s), without a fixed-duration conversion. The official Count property/group verifies only counting scale, not the final product UUID or a serviceyear time identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `annual_basis` | broadband_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | For each distinct connection e in one quality stratum q, union eligible contract/reservation timestamp intervals and intersect with reporting year Y. D=sum_e duration(union(intervals[e,q]) intersectY)/duration(Y), using consistent actual hours/seconds after timezone-to-UTC conversion. Retain fractions, leap/calendar changes, idle/reserved and contract-valid outages; D is not achieved uptime. Concurrent sessions, home devices or duplicate account records do not add connection-years. |
| `traffic_units` | optional traffic intensity | Data quantity | GB | 1 GB=10^9 bytes;1 byte=8 bits;GiB=2^30 bytes. Count up/down once at a named subscriber WAN/access interface and protocol layer, with original unit, headers/retries, resets, sampling and local-LAN/managed/bundle distinctions retained. Do not sum access/core/wholesale copies, use purchased allowance or claim unique application payload from IP counters alone. |
| `electricity_units` | electricity cards | Net calorific value | kWh | Verified flow is actual AC end-use supply below1 kV only. Native unit MJ;1 kWh=3.6 MJ, converted once on linking. Other supply tiers need their own verified flow. Meter hierarchy and rectifier/charger/cooling losses must not be duplicated. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared fixed access contract, installed/provider stock and actual bundle during the observation year |
| starting_condition_role | Foreground activity boundary linked to actual upstream lifecycle datasets |
| product_classification_scope | CPC 3.0 84222 |
| recursive_input_rule | Purchased same-category access enters once with provider/native unit/segment/stage scope; do not recursively recreate this PCR or add its embedded owned assets again |
| upstream_dataset_requirement | Compatible access/transit/satellite/bundle service, electricity, equipment/cable/civil manufacture, launch where owned, maintenance and actual retirement/treatment |
| disclosure | Fixed premise/service entitlement, all access/core/space/CPE/user/bundle boundaries, ownership, native units, lifecycle stages, idle/allocation and gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_lifecycle` | all routes | Include attributable material/production, civil installation, equipment/network/CPE use, software/operator support, maintenance/transport and retirement. Purchased full services must cover or disclose their real capital/energy/treatment and satellite manufacture/launch/operation/retirement. Existing, rented and idle resources are not zero by assumption. Missing stages block a complete-lifecycle claim. | `itu-l1410-2024` |
| `route_dsl` | DSL | DSL means the actual copper subscriber segment, customer DSL modem and network DSLAM/port configuration, plus real backhaul/core. Shared fixed telephony and civil infrastructure need evidenced allocation. Mixed fibre/copper routes preserve each actual segment; do not force all-FTTH modelling. | `itu-l1410-2024` |
| `route_coax` | coax/HFC | Cable Internet includes the actual cable modem, coax/HFC nodes/amplifiers and CMTS or its actual distributed/virtual hardware. Fibre feeder is included when present. Separate TV/voice and fixed Internet shares; integrated CPE and complete CMTS/node packages are not double-counted. CableLabs supports roles, not a mandatory DOCSIS version or performance default. | `cablelabs-cm-ossi-2025` |
| `route_fibre` | fibre/FTTx | Actual FTTx path includes optical distribution and ONU/ONT, network OLT or actual point-to-point termination, and passive splitter only where used. FTTB/FTTC final copper/Ethernet and powered nodes remain explicit. GPON is one technical topology example, not a requirement for every fibre service or a prescribed split ratio/rate. | `itu-g9841-2008`; `itu-l1410-2024` |
| `route_fixed_radio` | fixed wireless | Actual fixed endpoint radio path includes base/sector, subscriber terminal, antenna/power and backhaul. Classify fixed-service entitlement and physical scope, not merely a cellular chipset or stationary use. Separately purchased mobile fallback retains its mobile identity and must not turn the fixed category into mobile84133 or erase its burden. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `route_satellite` | fixed satellite | Fixed satellite direct Internet access includes actual fixed CPE dish/modem/power, gateway and space link. Use a full purchased satellite lifecycle OR disjoint actual owned gateway/spacecraft/launch/retirement, never both whole inventories. Orbital energy is not fictitious grid kWh; orbital retirement is not assumed municipal e-waste. Distinguish direct Internet access from a different-purpose data link or mobile service. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `bundle_scope` | all actual bundles/upgrades | Include actual email, webpage space, simple web-design tools, chat, virus/spyware/firewall software and technical support, free or paid, plus actual remote/other Internet access, international roaming and extra mailboxes. Record implementation, account/storage/compute and terminal work. Exclude duplicated standalone services or unrelated content/application production. Roaming labels do not waive mobile84133 exclusion. | `unsd-cpc3-2025` |
| `route_completeness` | actual deployment and quality | Select actual route/CPE and a homogeneous quality/bundle stratum; a declared equivalent-function route mix needs complete physical weights and quality disclosure. Add one atomic card for every real omitted pole/duct/active Ethernet/remote node/terminal/chemical/fuel/waste/emission. Whole supplier packages replace embedded owned stock; missing data is not zero. Direct liquid discharge needs separate elementary water/pollutant cards and actual receiving compartment. | `itu-l1410-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `provisioning` | Subscriber provisioning and reference service | required | Every selected fixed broadband service | Foreground/provider supply with lifecycle links | per reference flow |
| `access_network` | Owned terrestrial fixed access network | conditional | Actual owned terrestrial access assets, replacing overlapping purchased access | Foreground/provider supply with lifecycle links | per reference flow |
| `customer_equipment` | Customer premises and declared receiving devices | required | Actual route-specific CPE; end-user devices only within the declared service function | Foreground/provider supply with lifecycle links | per reference flow |
| `supplier_network` | Purchased access, transit and satellite supply | conditional | Actual upstream network services are purchased | Foreground/provider supply with lifecycle links | per reference flow |
| `core_delivery` | Fixed Internet core and interconnection | required | Actual core path and external Internet interface | Foreground/provider supply with lifecycle links | per reference flow |
| `owned_space_link` | Owned fixed satellite gateway and space segment | conditional | Actual owned space/gateway scope not already supplied in a whole purchased service | Foreground/provider supply with lifecycle links | per reference flow |
| `bundled_services` | Actual ISP bundled services and support | conditional | Actual included or upgraded email/web/chat/security/remote/support features exist | Foreground/provider supply with lifecycle links | per reference flow |
| `utilities_retirement` | Infrastructure, utilities, maintenance and retirement | required | Actual infrastructure/utilities and route-specific retirement | Foreground/provider supply with lifecycle links | per reference flow |

### Process: Subscriber provisioning and reference service (`provisioning`)

#### Inputs

##### Product flows

###### Fixed Internet service provisioning electricity (`provisioning_electricity`)

Actual low-voltage supply only; use non-overlapping meter/device records for active, standby and attributable facility losses; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_provisioning_electricity)
  - Upper: max(H_provisioning_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for provisioning_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### ISP subscriber provisioning server (`provisioning_server`)

Actual account, authentication and technical-support hardware, not one physical server per software role. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: ISP subscriber provisioning server
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

###### Fixed broadband Internet access service (`broadband_service`)

One connection-year of the declared fixed Internet access, quality stratum, actual bundle and route or evidenced equivalent-quality route mix; not sold data allowance.

- Selected flow: Fixed broadband Internet access service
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

### Process: Owned terrestrial fixed access network (`access_network`)

#### Inputs

##### Product flows

###### Fixed access network electricity (`access_electricity`)

Actual low-voltage supply only; use non-overlapping meter/device records for active, standby and attributable facility losses; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_access_electricity)
  - Upper: max(H_access_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for access_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Twisted-pair copper telecommunications cable (`dsl_copper`)

DSL/copper segment only, measured installed length and conductor/configuration scope; separate shared telephone use. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Twisted-pair copper telecommunications cable
- Flow property / unit: Length / m
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Digital subscriber line access multiplexer (`dslam`)

Actual DSLAM and installed port/line-card configuration; not mandatory on a fibre-only route. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Digital subscriber line access multiplexer
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Coaxial telecommunications cable (`coax_cable`)

Actual coax segment of cable/HFC access, with fibre nodes and any amplifier added separately when present. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Coaxial telecommunications cable
- Flow property / unit: Length / m
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `cablelabs-cm-ossi-2025`

###### Cable modem termination system (`cmts`)

Actual CMTS/CCAP function implemented by evidenced hardware; virtualized functions share actual servers, not invented extra appliances. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Cable modem termination system
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `cablelabs-cm-ossi-2025`

###### HFC optical access node (`hfc_node`)

Only actual HFC optical node; distinguish node, coax amplifier and CMTS manufacture boundaries. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: HFC optical access node
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `cablelabs-cm-ossi-2025`

###### Coaxial cable network RF amplifier (`coax_amplifier`)

Only actual powered coax amplifier and its meter boundary. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Coaxial cable network RF amplifier
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `cablelabs-cm-ossi-2025`

###### Optical fibre access cable (`access_fibre`)

Actual optical route length, including fibre feeder within hybrid routes if applicable. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Optical fibre access cable
- Flow property / unit: Length / m
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-g9841-2008`

###### Optical line terminal (`olt`)

Actual optical network-side termination and port configuration, PON or actual point-to-point architecture. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Optical line terminal
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-g9841-2008`

###### Passive optical splitter (`optical_splitter`)

Only actual passive split optical network; no assumed splitter on point-to-point Ethernet. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Passive optical splitter
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-g9841-2008`

###### Fixed wireless access base station (`fixed_radio_base`)

Actual fixed-service radio base and bandwidth/sector configuration, not a mobile subscription relabelled by terminal location. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Fixed wireless access base station
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Fixed wireless access sector antenna (`fixed_radio_antenna`)

Actual separate antenna only; exclude it when already inside the selected base-station assembly. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Fixed wireless access sector antenna
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Ethernet access switch (`ethernet_access_switch`)

Actual active Ethernet point-to-point/FTTB access only, with uplink/subscriber port configuration; separate from PON OLT and any already-counted core switch. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Ethernet access switch
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

### Process: Customer premises and declared receiving devices (`customer_equipment`)

#### Inputs

##### Product flows

###### Fixed Internet customer equipment electricity (`cpe_electricity`)

Actual low-voltage supply only; use non-overlapping meter/device records for active, standby and attributable facility losses; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cpe_electricity)
  - Upper: max(H_cpe_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for cpe_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### DSL customer modem (`dsl_modem`)

DSL route only; actual integrated router/Wi-Fi/voice functions must not be counted again as standalone hardware. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: DSL customer modem
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### DOCSIS cable modem (`cable_modem`)

Cable/HFC route only; integrated CPE versus separate router follows actual assembly. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: DOCSIS cable modem
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `cablelabs-cm-ossi-2025`

###### Optical network terminal (`ont`)

Actual ONT/ONU optical termination, including actual FTTx topology rather than assuming FTTH universally. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Optical network terminal
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-g9841-2008`

###### Fixed wireless subscriber terminal (`fixed_radio_terminal`)

Actual fixed radio subscriber antenna/modem configuration; no duplicate complete kit and included antenna. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Fixed wireless subscriber terminal
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Fixed satellite broadband customer terminal (`satellite_cpe`)

Actual fixed-location satellite terminal with specified dish/antenna, modem and power configuration. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Fixed satellite broadband customer terminal
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_satellite_cpe)
  - Upper: max(H_satellite_cpe)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for satellite_cpe
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fixed broadband customer router (`home_router`)

Only actual separate router/Wi-Fi hardware not already included in a complete modem/ONT/satellite CPE. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Fixed broadband customer router
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Customer Ethernet cable (`customer_ethernet`)

Actual separately supplied/used cable length not embedded in the chosen CPE package. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Customer Ethernet cable
- Flow property / unit: Length / m
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_customer_ethernet)
  - Upper: max(H_customer_ethernet)
  - Unit: m
  - Basis: Per reference flow, independently screened by qa_matched_records for customer_ethernet
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Laptop Internet receiving terminal (`customer_laptop`)

Only when declared Internet service function includes the actual laptop; allocate actual fixed-access use, separating offline/mobile-network work. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Laptop Internet receiving terminal
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Smartphone fixed Internet receiving terminal (`customer_smartphone`)

Only actual phone use through this fixed gateway within the declared scope; Wi-Fi use does not turn the ISP connection into mobile84133. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Smartphone fixed Internet receiving terminal
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

### Process: Purchased access, transit and satellite supply (`supplier_network`)

#### Inputs

##### Product flows

###### Wholesale fixed wired access reservation service (`purchased_fixed_access`)

Specified wired local access segment, endpoint, capacity and availability; actual reserved idle intervals retained; replaces overlapping owned access; calc_suppliers.

- Selected flow: Wholesale fixed wired access reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Wholesale fixed wireless access reservation service (`purchased_fixed_radio`)

Actual fixed radio supply and declared sector/geography/capacity; no silent substitution of mobile retail data; calc_suppliers.

- Selected flow: Wholesale fixed wireless access reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Fixed satellite Internet link reservation service (`purchased_satellite`)

Specified fixed satellite Internet supply, band/capacity/coverage and ground/space lifecycle; preserve standby/idle. Whole supplier package excludes duplicate owned gateway/spacecraft/launch/retirement; calc_suppliers.

- Selected flow: Fixed satellite Internet link reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_purchased_satellite)
  - Upper: max(H_purchased_satellite)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for purchased_satellite
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Internet transit capacity reservation service (`transit_reservation`)

Actual reserved Internet transit endpoints/bandwidth/availability with full or disjoint baseline coverage; calc_suppliers.

- Selected flow: Internet transit capacity reservation service
- Flow property / unit: Reservation duration / h
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`

###### Internet transit traffic transport service (`transit_traffic`)

Only actual measured native GB transport at the supplier interface/layer. Variable component is added only if disjoint from a reservation/whole package; internal network copies are not summed as subscriber traffic; calc_suppliers.

- Selected flow: Internet transit traffic transport service
- Flow property / unit: Data quantity / GB
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_suppliers`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_transit_traffic)
  - Upper: max(H_transit_traffic)
  - Unit: GB
  - Basis: Per reference flow, independently screened by qa_matched_records for transit_traffic
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Fixed Internet core and interconnection (`core_delivery`)

#### Inputs

##### Product flows

###### Fixed Internet core network electricity (`core_electricity`)

Actual low-voltage supply only; use non-overlapping meter/device records for active, standby and attributable facility losses; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

###### Internet edge core router (`core_router`)

Actual edge/core hardware and installed port capacity; avoid duplicate router role on one device. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Internet edge core router
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Broadband network gateway server (`bng_server`)

Actual subscriber session/traffic gateway hardware; concurrent sessions do not create extra connection-years. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Broadband network gateway server
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### ISP DNS caching server (`dns_server`)

Actual distinct server only, with shared virtualization/resource allocation. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: ISP DNS caching server
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Optical fibre backhaul cable (`core_fibre`)

Actual owned backhaul segment and measured length; not a second copy of an access or supplier segment. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Optical fibre backhaul cable
- Flow property / unit: Length / m
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

### Process: Owned fixed satellite gateway and space segment (`owned_space_link`)

#### Inputs

##### Product flows

###### Fixed satellite Internet gateway electricity (`gateway_electricity`)

Actual low-voltage supply only; use non-overlapping meter/device records for active, standby and attributable facility losses; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

###### Fixed satellite gateway antenna (`gateway_antenna`)

Actual owned ground gateway antenna and site boundary. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Fixed satellite gateway antenna
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Fixed satellite gateway modem (`gateway_modem`)

Actual owned gateway communication hardware; no duplicate terminal package constituent. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Fixed satellite gateway modem
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gateway_modem)
  - Upper: max(H_gateway_modem)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for gateway_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fixed broadband communications spacecraft (`spacecraft`)

Owned spacecraft/payload only, actual production and solar/power/payload assembly boundary, shared across services as evidenced. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Fixed broadband communications spacecraft
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

###### Orbital payload delivery service (`orbital_launch`)

Owned spacecraft launch only: actual delivered mass, orbit and evidenced shared-launch allocation/lifecycle. Whole purchased space service replaces it; calc_space.

- Selected flow: Orbital payload delivery service
- Flow property / unit: Delivered payload mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_space`
- Sources: `itu-l1410-2024`

###### Spacecraft retirement manoeuvre service (`space_retirement`)

Actual or clearly modelled evidenced orbital retirement/propulsion plan. Do not invent terrestrial spacecraft waste or automatic orbital-debris credit; preserve disposal/emission scope and uncertainties; calc_space.

- Selected flow: Spacecraft retirement manoeuvre service
- Flow property / unit: Number / event
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_space`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_space_retirement)
  - Upper: max(H_space_retirement)
  - Unit: event
  - Basis: Per reference flow, independently screened by qa_matched_records for space_retirement
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Actual ISP bundled services and support (`bundled_services`)

#### Inputs

##### Product flows

###### ISP bundled service processing electricity (`bundle_electricity`)

Actual low-voltage supply only; use non-overlapping meter/device records for active, standby and attributable facility losses; calc_energy. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_bundle_electricity)
  - Upper: max(H_bundle_electricity)
  - Unit: kWh
  - Basis: Per reference flow, independently screened by qa_matched_records for bundle_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### ISP email mailbox server (`mail_server`)

Only actual separate email/extra-mailbox hardware, not duplicated hosted email. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: ISP email mailbox server
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### ISP customer webpage hosting server (`webspace_server`)

Actual customer webspace and simple web-design tool processing/storage hardware. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: ISP customer webpage hosting server
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### ISP bundled chat server (`chat_server`)

Only actual distinct chat platform hardware, or trace its shared server resource instead. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: ISP bundled chat server
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### ISP network security appliance (`security_appliance`)

Actual virus/spyware protection/firewall hardware; endpoint software work uses actual device energy/share, not an invented extra appliance. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: ISP network security appliance
- Flow property / unit: Number / item
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_security_appliance)
  - Upper: max(H_security_appliance)
  - Unit: item
  - Basis: Per reference flow, independently screened by qa_matched_records for security_appliance
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hosted ISP email mailbox service (`hosted_email`)

Only a native mailbox-month provider dataset with specified mailbox/storage/availability and calendar partial-month convention. Retain zero-use mailbox baseline; exclude its embedded owned server/energy; calc_bundle_supply.

- Selected flow: Hosted ISP email mailbox service
- Flow property / unit: Mailbox reservation / mailbox-month
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_bundle_supply`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hosted_email)
  - Upper: max(H_hosted_email)
  - Unit: mailbox-month
  - Basis: Per reference flow, independently screened by qa_matched_records for hosted_email
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hosted customer webpage storage service (`hosted_webspace`)

Only actual provider-native stored-data duration for the specified storage class/site and actual calendar month convention, not transferred access GB. No assumed storage-to-traffic conversion; calc_bundle_supply.

- Selected flow: Hosted customer webpage storage service
- Flow property / unit: Stored data duration / GB-month
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_bundle_supply`
- Sources: `itu-l1410-2024`

###### Reserved virtual-machine computing service (`reserved_compute`)

Actual reserved instance-hours with specified vCPU/memory/region/runtime and lifecycle, including idle reservations. Whole hosted packages versus disjoint compute/network components are mutually exclusive; calc_bundle_supply.

- Selected flow: Reserved virtual-machine computing service
- Flow property / unit: Instance reservation duration / instance-h
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_bundle_supply`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Infrastructure, utilities, maintenance and retirement (`utilities_retirement`)

#### Inputs

##### Product flows

###### Structural steel for fixed network sites (`station_steel`)

Actual support structure net stock, not duplicate complete equipment/structure packages. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Structural steel for fixed network sites
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Concrete for fixed network foundations (`station_concrete`)

Actual site/foundation net stock and construction scope. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Concrete for fixed network foundations
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Stationary lead-acid backup battery (`backup_battery`)

Only actual lead-acid battery chemistry and measured net stock; other chemistries require distinct cards. Use measured installed physical quantity and evidenced calendar life; calc_assets.

- Selected flow: Stationary lead-acid backup battery
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Light commercial vehicle transport service (`maintenance_transport`)

Collect actual vehicle-km by stage, event date and linked project/asset/cohort, including applicable return/mobilization and actual load/route. Initial capital deployment uses the associated observation-year calendar time/life factor; genuine observed-year repair/maintenance is not amortized again. Retirement/recovery transport follows annual-equivalent or actual-year EOL mode without overlap. A capital replacement deployment is distinguished from a repair journey; no tonne-km without load evidence. Apply calc_transport_stages.

- Selected flow: Light commercial vehicle transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `itu-l1410-2024`

###### Diesel fuel (`backup_diesel`)

For sites with diesel backup, record the supply attributable to actual generator feed plus pre-combustion losses under calc_maintenance. Reconcile stock movements and prior postings. Only metered or reconciled feed enters combustion calculations.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

###### Cooling system make-up water (`cooling_water`)

Actual water cooling only. Flow amount is as-received solution kg; conservation uses evidenced water-component kg, not assumed pure water or fixed density; calc_cooling.

- Selected flow: Cooling system make-up water
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

Actual R134a route only; external gas purchase excludes manufacture embedded in precharged equipment. Track all external charge transfers; internal recovery/reuse is not a second input; calc_cooling.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a) refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

Only external recovered R134a accepted as a usable product with quality/specification and recipient evidence. A batch cannot also be waste; include in external exports with no automatic avoided-production credit; calc_cooling.

- Selected flow: Recovered R134a usable refrigerant product
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

Actual waste solution transfer to an identified external treatment provider only. Direct discharge requires separate elementary water/pollutants and actual receiving body/compartment, never this waste row; calc_cooling.

- Selected flow: Cooling blowdown water to external wastewater treatment
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

###### Waste R134a refrigerant for external recovery (`r134a_waste`)

Actual externally transferred waste R134a only; internal recovery and usable-product returns are not this waste; calc_cooling.

- Selected flow: Waste R134a refrigerant for external recovery
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_waste)
  - Upper: max(H_r134a_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded ISP subscriber provisioning server (`waste_provisioning_server`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded ISP subscriber provisioning server
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_provisioning_server)
  - Upper: max(H_waste_provisioning_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_provisioning_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded twisted-pair copper telecommunications cable (`waste_dsl_copper`)

For this cable, use measured physical cable metres × evidenced model/construction-specific net kg/m, or mutually exclusive directly weighed net batch kg; do not use item count, route distance or fibre-strand length as cable metres. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded twisted-pair copper telecommunications cable
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_dsl_copper)
  - Upper: max(H_waste_dsl_copper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_dsl_copper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded digital subscriber line access multiplexer (`waste_dslam`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded digital subscriber line access multiplexer
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_dslam)
  - Upper: max(H_waste_dslam)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_dslam
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded coaxial telecommunications cable (`waste_coax_cable`)

For this cable, use measured physical cable metres × evidenced model/construction-specific net kg/m, or mutually exclusive directly weighed net batch kg; do not use item count, route distance or fibre-strand length as cable metres. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded coaxial telecommunications cable
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_coax_cable)
  - Upper: max(H_waste_coax_cable)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_coax_cable
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded cable modem termination system (`waste_cmts`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded cable modem termination system
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cmts)
  - Upper: max(H_waste_cmts)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cmts
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded HFC optical access node (`waste_hfc_node`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded HFC optical access node
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_hfc_node)
  - Upper: max(H_waste_hfc_node)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_hfc_node
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded coaxial cable network RF amplifier (`waste_coax_amplifier`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded coaxial cable network RF amplifier
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_coax_amplifier)
  - Upper: max(H_waste_coax_amplifier)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_coax_amplifier
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded optical fibre access cable (`waste_access_fibre`)

For this cable, use measured physical cable metres × evidenced model/construction-specific net kg/m, or mutually exclusive directly weighed net batch kg; do not use item count, route distance or fibre-strand length as cable metres. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded optical fibre access cable
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_access_fibre)
  - Upper: max(H_waste_access_fibre)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_access_fibre
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded optical line terminal (`waste_olt`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded optical line terminal
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_olt)
  - Upper: max(H_waste_olt)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_olt
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded passive optical splitter (`waste_optical_splitter`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded passive optical splitter
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_optical_splitter)
  - Upper: max(H_waste_optical_splitter)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_optical_splitter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded fixed wireless access base station (`waste_fixed_radio_base`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded fixed wireless access base station
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_fixed_radio_base)
  - Upper: max(H_waste_fixed_radio_base)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_fixed_radio_base
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded fixed wireless access sector antenna (`waste_fixed_radio_antenna`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded fixed wireless access sector antenna
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_fixed_radio_antenna)
  - Upper: max(H_waste_fixed_radio_antenna)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_fixed_radio_antenna
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded Ethernet access switch (`waste_ethernet_access_switch`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded Ethernet access switch
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_ethernet_access_switch)
  - Upper: max(H_waste_ethernet_access_switch)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_ethernet_access_switch
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded DSL customer modem (`waste_dsl_modem`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded DSL customer modem
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_dsl_modem)
  - Upper: max(H_waste_dsl_modem)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_dsl_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded DOCSIS cable modem (`waste_cable_modem`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded DOCSIS cable modem
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cable_modem)
  - Upper: max(H_waste_cable_modem)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cable_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded optical network terminal (`waste_ont`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded optical network terminal
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_ont)
  - Upper: max(H_waste_ont)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_ont
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded fixed wireless subscriber terminal (`waste_fixed_radio_terminal`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded fixed wireless subscriber terminal
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_fixed_radio_terminal)
  - Upper: max(H_waste_fixed_radio_terminal)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_fixed_radio_terminal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded fixed satellite broadband customer terminal (`waste_satellite_cpe`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded fixed satellite broadband customer terminal
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_satellite_cpe)
  - Upper: max(H_waste_satellite_cpe)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_satellite_cpe
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded fixed broadband customer router (`waste_home_router`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded fixed broadband customer router
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_home_router)
  - Upper: max(H_waste_home_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_home_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded customer Ethernet cable (`waste_customer_ethernet`)

For this cable, use measured physical cable metres × evidenced model/construction-specific net kg/m, or mutually exclusive directly weighed net batch kg; do not use item count, route distance or fibre-strand length as cable metres. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded customer Ethernet cable
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_customer_ethernet)
  - Upper: max(H_waste_customer_ethernet)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_customer_ethernet
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded laptop Internet receiving terminal (`waste_customer_laptop`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded laptop Internet receiving terminal
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_customer_laptop)
  - Upper: max(H_waste_customer_laptop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_customer_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded smartphone fixed Internet receiving terminal (`waste_customer_smartphone`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded smartphone fixed Internet receiving terminal
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_customer_smartphone)
  - Upper: max(H_waste_customer_smartphone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_customer_smartphone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded Internet edge core router (`waste_core_router`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded Internet edge core router
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_core_router)
  - Upper: max(H_waste_core_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_core_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded broadband network gateway server (`waste_bng_server`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded broadband network gateway server
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_bng_server)
  - Upper: max(H_waste_bng_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_bng_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded ISP DNS caching server (`waste_dns_server`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded ISP DNS caching server
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_dns_server)
  - Upper: max(H_waste_dns_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_dns_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded optical fibre backhaul cable (`waste_core_fibre`)

For this cable, use measured physical cable metres × evidenced model/construction-specific net kg/m, or mutually exclusive directly weighed net batch kg; do not use item count, route distance or fibre-strand length as cable metres. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded optical fibre backhaul cable
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_core_fibre)
  - Upper: max(H_waste_core_fibre)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_core_fibre
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded fixed satellite gateway antenna (`waste_gateway_antenna`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded fixed satellite gateway antenna
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_gateway_antenna)
  - Upper: max(H_waste_gateway_antenna)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_gateway_antenna
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded fixed satellite gateway modem (`waste_gateway_modem`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded fixed satellite gateway modem
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_gateway_modem)
  - Upper: max(H_waste_gateway_modem)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_gateway_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded ISP email mailbox server (`waste_mail_server`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded ISP email mailbox server
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_mail_server)
  - Upper: max(H_waste_mail_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_mail_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded ISP customer webpage hosting server (`waste_webspace_server`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded ISP customer webpage hosting server
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_webspace_server)
  - Upper: max(H_waste_webspace_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_webspace_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded ISP bundled chat server (`waste_chat_server`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded ISP bundled chat server
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_chat_server)
  - Upper: max(H_waste_chat_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_chat_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded ISP network security appliance (`waste_security_appliance`)

For this native-item equipment, use documented item count × measured/traceable matching model/configuration net kg/item, or mutually exclusive directly weighed net batch kg; no fixed default unit mass. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Discarded ISP network security appliance
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_security_appliance)
  - Upper: max(H_waste_security_appliance)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_security_appliance
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Steel scrap from fixed network structures (`waste_station_steel`)

For this native-kg material/battery stock, use directly measured net kg (or a separately evidenced mass balance in kg), not an item-count conversion. A second net batch weighing is an alternative, never an added quantity. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Steel scrap from fixed network structures
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

###### Concrete rubble from fixed network foundations (`waste_station_concrete`)

For this native-kg material/battery stock, use directly measured net kg (or a separately evidenced mass balance in kg), not an item-count conversion. A second net batch weighing is an alternative, never an added quantity. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Concrete rubble from fixed network foundations
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

###### Waste lead-acid battery (`waste_backup_battery`)

For this native-kg material/battery stock, use directly measured net kg (or a separately evidenced mass balance in kg), not an item-count conversion. A second net batch weighing is an alternative, never an added quantity. Declare annual-equivalent lifecycle EOL using stock net mass × observation-year in-service calendar time/life × evidenced fate fractions, OR the separate actual observation-year retirement-event ledger. A future scenario is not an event this year; no current retirement does not erase lifecycle EOL. Report externally transferred waste separately from usable recovery and nonrecovered/in-situ stock; exclude complete-provider EOL and duplicate assembly/constituent mass. Apply calc_retirement.

- Selected flow: Waste lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_retirement`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_backup_battery)
  - Upper: max(H_waste_backup_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_backup_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Water vapour, to air (`water_vapour`)

Actual evaporative cooling only; water-component mass from measured/reconciled balance, with unknown losses retained as gaps; calc_cooling.

- Selected flow: Water vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

###### Water, liquid, to air (`water_drift`)

Actual cooling drift droplets to the specified air compartment. Report water-component kg, not total solution or vapour; separate each material solute/aerosol pollutant; calc_cooling.

- Selected flow: Water, liquid, to air
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

###### 1,1,1,2-Tetrafluoroethane (R134a), to air (`r134a_leak`)

Actual R134a route only: complete equipment-plus-store chemical stock and external transfers; purchases alone are not leakage; calc_cooling.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a), to air
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `epa-refrigerant-2020`

###### Carbon dioxide, fossil, to air (`fossil_co2`)

Actual fossil generator CO2 measured or derived from evidenced carbon/oxidation; no default fuel factor; calc_carbon.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Annual attributable amount per reference flow using the linked collection protocol and row-specific rule in section 8.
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

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_direct | shared routes and resources | Use direct contracts/meters/assets first. Allocate access standby/coverage, port reservation and idle baseline using evidenced time/capacity, and variable/core traffic with a justified physical load key. Keep fixed telephony/TV/mobile and other services disjoint. Shares reconcile to one resource total; one service share then one division by D. No tariff/revenue or universal GB factor by default. | `itu-l1410-2024` |
| allocation_supplier | owned versus supplied inventory | Choose whole supplied service OR documented disjoint duration baseline/traffic/asset components. Preserve zero-use reserved commitments, mailbox/storage/compute idle and actual space lifecycle. Do not add its embedded local server/equipment electricity/capital, CPE kit constituents or same network segment twice. | `itu-l1410-2024` |
| allocation_calendar | capital and user devices | Annualize physical stock by observation-year in-service calendar intersection/life, including off/sleep/idle, not historical age or active hours. Device activity is a separate evidenced share. Declare the EOL temporal mode per asset/cohort: annual-equivalent lifecycle EOL uses the same stock/time/life basis as manufacture; the actual-year retirement ledger is separate dated evidence and enters lifecycle results only with an explicit coherent manufacturing/cohort temporal reconciliation. Never add the two modes or interpret zero events as zero lifecycle EOL. | `itu-l1410-2024` |
| allocation_no_credit | recovery and environmental claims | Internal recovered refrigerant is not a second external output/input. Classify usable R134a product versus waste once per batch; no automatic avoided-production, recycling, avoided-travel or orbital-debris credit. Comparison requires matched function, quality, bundle, traffic basis and terminal/lifecycle boundaries. | `itu-l1410-2024` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_service` | provisioning | connection time, quality, routes and bundle | contracts, provisioning and performance logs | connection/premise id; fixed-service entitlement; quality/bundle stratum; original downstream classification speed/unit/basis; interval start/end; reporting timezone/year UTC bounds; idle/outage; route/mix; actual throughput/latency/loss; bundle/upgrades; WAN traffic counter/layer/reset/retry/up/down bytes or unavailable | Union same-connection same-stratum valid contract/reservation intervals clipped to local year via UTC, retaining fractional time and outages. Reconcile actual subscriber WAN counters, not allowance, with calibrated quality sampling and bundle implementation | Item(s); h; bit/s; byte; GB | interval/day/event, monthly reconciliation | complete declared observation year, disclosed representative sampling | all selected connections/routes and actual owned/provider resources | per reference flow | original logs, unit definitions, calibration, supplier scope, reconciliations and gap register |
| `cp_energy` | provisioning; access_network; customer_equipment; core_delivery; owned_space_link; bundled_services | actual mode/resource electricity | calibrated meter/device logs | site/device/meter; kWh; mode-hours; standby/idle; charger/rectifier/cooling boundaries; stock and share | Use non-overlapping interval meters and representative mode sampling; reconcile site/device hierarchy and grid versus generator supply; nameplate power is not measured annual consumption | kWh; h | interval/season/mode samples | complete declared observation year, disclosed representative sampling | all selected connections/routes and actual owned/provider resources | per reference flow | original logs, unit definitions, calibration, supplier scope, reconciliations and gap register |
| `cp_assets` | access_network; customer_equipment; core_delivery; owned_space_link; bundled_services; provisioning; utilities_retirement | specific physical stock and calendar life | engineering/asset and supplier records | asset/model/configuration/id; net count/mass/length; installation/retirement dates; calendar life; observation-year in-service intersection; integrated constituent boundary; actual quality/route/share | Reconcile installed engineering inventory, actual configuration/physical measurement and manufacture life evidence; identify the same component once across shared kit, virtual functions and provider inventories | item; kg; m; calendar time | annual stocks and each change | complete declared observation year, disclosed representative sampling | all selected connections/routes and actual owned/provider resources | per reference flow | original logs, unit definitions, calibration, supplier scope, reconciliations and gap register |
| `cp_suppliers` | supplier_network | access/transit/space reservation and traffic | contracts, primary provider inventory and settlement | provider/segment/endpoints; native h/GB and capacity class; actual reserved UTC intervals; traffic layer/up/down; whole/baseline/variable scope; hardware/energy/cooling/launch/retirement coverage; overlap/share | Reconcile actual contract units and reserved zero-use periods with primary provider lifecycle. A bill is not a lifecycle inventory; native bandwidth-time units need a separate atomic card and evidence, no arbitrary conversion | h; GB | reservation/traffic events, monthly | complete declared observation year, disclosed representative sampling | all selected connections/routes and actual owned/provider resources | per reference flow | original logs, unit definitions, calibration, supplier scope, reconciliations and gap register |
| `cp_bundle_supply` | bundled_services | hosted mailbox/storage/compute | native supplier contracts and activity/lifecycle records | provider/region/resource; actual native mailbox-month/GB-month/instance-h; account/storage/vCPU/memory class; actual month/partial-month convention; reservation/usage; included server/storage/network/carrier/energy/cooling/manufacture/retirement; share | Verify provider-native unit and calendar package conditions, preserving idle/no-use baseline. Whole hosted package replaces embedded local/provider compute/energy/capital; hybrid stages/resources must be disjoint. No invented conversion from stored GB to traffic or money to capacity | mailbox-month; GB-month; instance-h | each reservation/month/use record | complete declared observation year, disclosed representative sampling | all selected connections/routes and actual owned/provider resources | per reference flow | original logs, unit definitions, calibration, supplier scope, reconciliations and gap register |
| `cp_space` | owned_space_link | owned launch and orbital retirement | mission, launch and retirement plans | spacecraft/payload/mission; actual delivered kg/orbit; shared launch allocation basis; life; calendar observation intersection; retirement event/propulsion/disposal scope; measured/modelled status; share | Use actual mission/provider documents; exclude space stages already in a whole supplier package. Track explicit scenario uncertainty and actual end-of-life path, not assumed municipal treatment or zero emissions | kg; event; calendar time | each mission/plan change | complete declared observation year, disclosed representative sampling | all selected connections/routes and actual owned/provider resources | per reference flow | original logs, unit definitions, calibration, supplier scope, reconciliations and gap register |
| `cp_maintenance` | utilities_retirement | observed-year backup fuel and combustion | generator meters, fuel/stack records | generator/site; observation dates; diesel opening/receipts/closing/transfers; carbon/oxidation evidence; measured stack mass; service share Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Opening and closing stock by fuel lot, external movements, metered burner feed, measured pre-combustion leakage and discard by destination, prior supply postings. | Reconcile actual observation-year generator stock/meter records and carbon evidence; annual use-phase fuel is not multiplied again by asset T/L Reconcile source-specific releases with the net total on the same boundary.  Reconcile feed and losses by lot, assigning each to its responsible service before normalization. | kg | each event and annual balance | complete declared observation year | actual generator sites | per reference flow | fuel balance, calibrated meters and carbon/stack evidence |
| `cp_retirement` | utilities_retirement | native-unit mass bridge and declared EOL mode | stock/cohort ledger, weighing, treatment plans and actual waste records | asset/cohort/model/configuration; native stock/event unit; mutually exclusive mass bridge; count and net kg/item OR physical cable m and net kg/m OR direct native kg OR net weighed batch kg; calibration/linear-mass evidence; dates; observation-year in-service T and calendar L; EOL mode; fate/recovery/treatment/nonrecovered/in-situ fractions and source/scenario; actual event date/mass/recipient; complete-provider stage coverage; service share | Choose one mass bridge per stock/event, with matched physical configuration and packaging/constituents excluded once. For annual-equivalent lifecycle EOL retain evidenced stock, T/L and future fate scenarios, including nonrecovered/in-situ terms; do not label them current-year events. Keep an independently dated actual-year retirement ledger. Reconcile manufacturing/EOL/cohort scope before using actual events in a lifecycle result, exclude supplier-covered stages, and never sum actual plus annual-equivalent outputs. Unknown fates remain gaps, not assumed recovery | kg; item; m; kg/item; kg/m; calendar time | each stock/event and annual scenario/cohort reconciliation | declared observation year for T/events; lifetime/scenario horizon separately stated | each specific owned/provider-excluded asset/cohort and actual destination | per reference flow | native-unit bridge/calibration, stock/fate evidence, dated event ledger, supplier exclusions and manufacturing/EOL reconciliation |
| `cp_cooling` | utilities_retirement | water component and chemical stock balances | meters, composition, charge and inventory records | system/site; all water inlets/blowdown/drift/other outlets/storage; original m3 or kg solution; actual temperature/composition/density kg/m3; each evidenced water fraction; water-component kg; air/liquid compartment and solutes; opening/closing equipment-plus-cylinder chemical stock; external receipts/precharged equipment imports/exports; waste/usable-product batch specification and recipient; internal recovery; share | Define complete equipment-plus-store boundary. Convert measured m3 to solution kg once with finite positive evidenced temperature-specific density, then water kg=solution kg×evidenced finite fraction[0,1] once. Track all external chemical transfers and actual contained stocks; internal recovery/recharge cancels, never subtract twice. Unknown/unclosed balances remain review | kg | each service/transfer, monthly/annual balance | complete declared observation year, disclosed representative sampling | all selected connections/routes and actual owned/provider resources | per reference flow | original logs, unit definitions, calibration, supplier scope, reconciliations and gap register |
| `cp_transport` | utilities_retirement | deployment, real annual repair and EOL transport | work orders, project/cohort routes and odometer/dispatch records | journey/event id and date; stage; initial deployment versus genuine maintenance/repair versus recovery; project/asset/cohort link; actual vehicle-km with applicable return/mobilization; route/load; physical project-allocation key; associated stock/calendar T/L; annual-equivalent or actual-event EOL mode; fate/route assumptions; provider-included scope; share | Trace each journey once to a stage and linked asset/cohort; partition project journeys by evidenced physical keys. Separate capital replacement deployment from routine repair. Retain full initial-life or EOL-scenario distance before the matching T/L factor, and actual observation-year repair/event distance without re-amortization. Recovery routes use the declared EOL mode. No complete-provider overlap or double return/mobilization | vehicle-km | each journey and annual project/cohort reconciliation | actual observation year plus explicitly identified non-use lifecycle scenario events | each actual project, asset/cohort and service route | per reference flow | dated route/work order, stage/cohort link, native units, allocation/factor and provider-scope evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_service` | broadband_service | D=sum_e duration(union(valid contract/reservation intervals[e,q]) intersect reporting yearY)/duration(Y), for distinct connections in one homogeneous quality/bundle stratum q. Use actual local-calendar boundaries converted to UTC and one consistent time unit; retain fractional periods, reserved idle and contract-valid outages, never duplicate sessions/devices or replace D by achieved uptime. Normalize output to1 serviceyear. | cp_service | annual reference and quality/bundle profile | `itu-l1410-2024` |
| `calc_energy` | provisioning_electricity; access_electricity; cpe_electricity; core_electricity; gateway_electricity; bundle_electricity | Each resource electricity per reference flow=sum(non-overlapping interval kWh×one attributable share)/D. Sampling integrates measured input power by actual modes/population before one share. Include baseline/standby/idle and attributable losses once; grid and generator quantities are disjoint. | cp_energy; cp_service | kWh per reference flow | `itu-l1410-2024` |
| `calc_assets` | provisioning_server; dsl_copper; dslam; coax_cable; cmts; hfc_node; coax_amplifier; access_fibre; olt; optical_splitter; fixed_radio_base; fixed_radio_antenna; ethernet_access_switch; dsl_modem; cable_modem; ont; fixed_radio_terminal; satellite_cpe; home_router; customer_ethernet; customer_laptop; customer_smartphone; core_router; bng_server; dns_server; core_fibre; gateway_antenna; gateway_modem; spacecraft; mail_server; webspace_server; chat_server; security_appliance; station_steel; station_concrete; backup_battery | Asset input per reference flow=sum(installed physical count/net kg/m×in-service calendar time inside the observation-year intersection/evidenced calendar useful life×one service share)/D. Use the same calendar unit; powered-off/sleep/idle within in-service periods remains included, not historical total age or active hours. Reconcile stock changes and complete assemblies/constituents. | cp_assets; cp_service | each physical asset input per reference flow | `itu-l1410-2024` |
| `calc_suppliers` | purchased_fixed_access; purchased_fixed_radio; purchased_satellite; transit_reservation; transit_traffic | Each specific input=actual provider-native reserved instance-hours or actual native GB×one attributable share/D. Preserve endpoint/capacity/layer/lifecycle qualifications. Use whole service OR explicitly disjoint baseline-h plus variable traffic, never duplicate provider/owned stages. Zero traffic retains reserved baseline; foreign native units need their own card and evidence, not arbitrary GB conversion. | cp_suppliers; cp_service | each supplier-native amount per reference flow | `itu-l1410-2024` |
| `calc_bundle_supply` | hosted_email; hosted_webspace; reserved_compute | Each bundle input=actual measured native mailbox-month, stored GB-month or specified instance-hour×one attributable share/D for that specific card. Retain actual month/partial-month and capacity/runtime conventions and idle baseline. Whole hosted packages replace included own/provider server energy/capital/cooling/network; only disjoint components may be added. Money, mailbox-count and access traffic are not interchangeable native units. | cp_bundle_supply; cp_service | each native hosted quantity per reference flow | `itu-l1410-2024` |
| `calc_space` | orbital_launch; space_retirement | Annualized owned launch/retirement input per reference flow=evidenced physical launch kg or disposal events×in-service calendar time clipped to observation year/spacecraft calendar life×one attributable share/D. Match units, payload/mission allocation and actual orbital scenario. Do not duplicate stages inside purchased satellite service or invent municipal spacecraft waste. | cp_space; cp_service | kg orbital delivery or retirement events per reference flow | `itu-l1410-2024` |
| `calc_maintenance` | backup_diesel | Actual observation-year diesel consumed=opening stock+receipts-closing stock-documented transfers - pre-combustion leakage and discard. Supply per reference flow=(attributed annual fuel feed + attributed pre-combustion losses)/D; do not multiply genuine annual operation by asset T/L again. Transport is governed separately by calc_transport_stages. Use disjoint terms on one lot and mass basis. Apply combustion factors only to actual burner feed reconciled to meters. Supply includes feed plus pre-combustion losses, excluding any duplicate upstream posting. Record leakage or waste separately by actual fate. Use measurements or factors once per emission.  For backup_diesel, sum attributed feed and attributed pre-combustion losses before dividing by D once. Exclude losses from the combustion base. | cp_maintenance; cp_service | kg diesel per reference flow | `itu-l1410-2024` |
| `calc_retirement` | waste_provisioning_server; waste_dsl_copper; waste_dslam; waste_coax_cable; waste_cmts; waste_hfc_node; waste_coax_amplifier; waste_access_fibre; waste_olt; waste_optical_splitter; waste_fixed_radio_base; waste_fixed_radio_antenna; waste_ethernet_access_switch; waste_dsl_modem; waste_cable_modem; waste_ont; waste_fixed_radio_terminal; waste_satellite_cpe; waste_home_router; waste_customer_ethernet; waste_customer_laptop; waste_customer_smartphone; waste_core_router; waste_bng_server; waste_dns_server; waste_core_fibre; waste_gateway_antenna; waste_gateway_modem; waste_mail_server; waste_webspace_server; waste_chat_server; waste_security_appliance; waste_station_steel; waste_station_concrete; waste_backup_battery | First establish net stock/event kg with exactly one native bridge: measured net batch kg OR equipment item-count×matched measured kg/item OR measured physical cable m×matched measured kg/m OR directly measured native material kg (including steel/concrete/battery stock). No sum of alternative bridges, strand-length/route-distance substitution, packaging or duplicate constituents. Annual-equivalent lifecycle mode: for each cohort c and fate k, equivalent EOL kg=sum(net stock mass_c×observation-year disjoint in-service calendar T_c/calendar life L_c×evidenced fate fraction_c,k). Use the same stock/T/L basis as annualized manufacture and name future treatment/recovery scenarios as modelled, not events this year. Fate fractions cover external waste, usable recovery, nonrecovered/in-situ and other identified outcomes, with a reconciled total; only the external-waste transfer fate fraction assigned to this specific waste enters this card, labelled as modelled future fate or measured current event. Unknown/in-situ terms are not assumed collected or burden-free. Actual-year-event mode: use only dated actual retirement kg in Y and matched recipients/cohorts; keep this operational ledger separate and enter it in a lifecycle result only with explicit coherent manufacture/EOL temporal reconciliation, otherwise disclose it separately. Never add both modes or erase lifecycle EOL because the event ledger is zero. Exclude supplier-contained EOL. Finally apply one service share and divide by D once. | cp_retirement; cp_assets; cp_service | kg each specific waste under the declared EOL mode per reference flow | `itu-l1410-2024` |
| `calc_cooling` | cooling_water; cooling_blowdown; water_vapour; water_drift; r134a_input; r134a_waste; r134a_product_return; r134a_leak | Liquid solution kg=measured m3×evidenced density kg/m3 at actual temperature/composition once, or directly measured kg. Each water-component kg=solution kg×evidenced finite water fraction[0,1] once, not assumed purity. Evaporation water kg=sum(inlet water kg)-blowdown water kg-liquid drift water kg-other outflow water kg including separately typed direct discharge-net stored water-component increase; solutes have separate material/pollutant cards. R134a loss=opening actual equipment-plus-store stock+all external receipts/precharged imports-closing total stock-all external waste/product/returns/other exports including charged equipment. Internal recovery/recharge cancels; classify every external batch once. Each distinct annual exchange×one share/D. Negative/unclosed balances stay review, no clamping or default leak/evaporation factors; water conservation is authored, EPA supports chemical inventory principles. | cp_cooling; cp_service | kg each distinct water/chemical exchange per reference flow | `epa-refrigerant-2020`; `itu-l1410-2024` |
| `calc_carbon` | fossil_co2 | Fossil CO2=diesel feed kg×evidenced fossil carbon fraction×evidenced oxidation×44/12×one share/D, or attributable measured net fossil CO2/D. The44/12 term is authored CO2/C nominal molar-mass conservation, not an ITU default fuel emission factor. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | cp_maintenance; cp_service | kg fossil CO2 per reference flow |  |
| `calc_optional_intensity` | optional observed traffic average | Observed access GB=(verified same-interface upstream bytes+downstream bytes)/10^9 with counter layer, headers/retries, resets and excluded traffic disclosed. Do not add copies from core/transit or local-LAN traffic. Only if that same-year matched-population traffic is credible, complete for its declared scope and finite positive: average exchange/GB=the same attributable annual exchange/observed annual access GB. Report scope and uncertainty; it is an average including idle baseline, not marginal or universal. If traffic is absent/zero/unreliable, retain annual service inventory and omit the per-GB claim. Handbook fixed-Internet statistics are a narrower open-Internet subset, not a rule excluding actual bundled/managed activity from service inventory. | cp_service; cp_suppliers | optional clearly labelled average only | `itu-admin-handbook-2020`; `itu-l1410-2024` |
| `calc_transport_stages` | maintenance_transport | For each linked project/asset/cohort, separate: (1) initial capital deployment transport, allocate full actual project vehicle-km by evidenced physical keys, then multiply only its matching observation-year T/L; (2) genuine dated observation-year maintenance/repair transport, use actual Y vehicle-km directly with no second T/L; (3) retirement/recovery transport, use evidenced lifetime-scenario vehicle-km×T/L in annual-equivalent EOL mode, OR dated actual Y recovery vehicle-km without T/L in actual-event mode. Lifetime recovery scenario includes collection/treatment fate and routing fractions once, not twice. Distinguish capital replacement deployment from repair. Include applicable loaded/return/mobilization legs once, preserve native vehicle-km and each stage/cohort label, exclude supplier-contained journeys, then apply one service share and divide by D once. Never add actual and equivalent recovery for the same cohort. | cp_transport; cp_assets; cp_retirement; cp_service | stage-resolved vehicle-km per reference flow | `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | service/route and classification | Keep actual fixed entitlement, CPC threshold basis, quality stratum, bundle and each real access/core/space/CPE path. A modern broadband label or stationary device is not sufficient category evidence. | `unsd-cpc3-2025` |
| quality_year | measurements and life | Cover complete declared year or disclose representative sampling/gaps. Reconcile contract interval unions, meters, asset stock, native provider units and non-overlap. Measured/modelled/absent/missing stay distinct with uncertainty. | `itu-l1410-2024` |
| quality_traffic | optional per-GB result | Retain raw subscriber interface counters, interval/reset and up/down semantics and reconcile to same year/population. IP counters alone do not prove unique application payload. Incomplete/unreliable traffic never silently supports a GB intensity or equal-usage comparison. | `itu-admin-handbook-2020` |
| quality_identity | all references and lifecycle claims | Only actual official direct identity/type/property/unit evidence plus local integrity receipt permits UUID selection. Unresolved identities, provider/space gaps, unclosed material balances and unsupported allocations remain explicit; mechanical checks are not scientific approval. | Official direct evidence and original study records |
| quality_eol_transport | retirement and lifecycle transport | Audit each native unit/mass bridge, matched stock/event/cohort and fate budget. Preserve modelled annual-equivalent lifecycle EOL separately from actual dated Y events; require explicit manufacture/EOL temporal coherence and supplier-stage exclusions. Transport stage/date/project linkage and factor must match asset/EOL mode; genuine annual repairs are not re-amortized. Unknown fate, nonrecovered/in-situ material and unsupported kg/m or kg/item remain disclosed review gaps. | `itu-l1410-2024` |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_function | broadband_service | Require one1 serviceyear output, all qualifiers, fixed service/CPC original>=256kbit/s classification evidence, actual route/bundle and homogeneous quality scope. D uses same-connection same-quality valid interval unions, includes reserved idle/outage and never sums sessions. Mobile84133 cannot be selected solely by a bundle roaming label. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| validate_finite | all physical calculations | Raw physical quantities are finite nonnegative; resource shares, water/carbon/oxidation fractions finite in[0,1], with each resource allocation summing to one. D, actual year duration, every calendar useful life, density, allocation total and every divisor must be finite strictly positive. Missing/nonfinite/zero-negative divisors or unsupported weight/unit conversion fail or remain explicit review, never default/pass. | `itu-l1410-2024` |
| validate_accounts | supplier/assets/utility/EOL | Verify one service share/normalization, observation-year capital intersection, no complete/constituent/provider duplication, all actual CPE and access-node retirement with matched net mass, and traceable space retirement. Keep water component versus solution, drift versus vapour, direct discharge versus wastewater transfer, usable refrigerant versus waste and complete chemical balance distinct. Negative/unclosed balances do not pass. | `itu-l1410-2024`; `epa-refrigerant-2020` |
| validate_intensity | annual versus per-GB claims | Annual service is primary. A per-GB result requires positive finite credible same-year traffic and identical population/interface/quality/bundle/lifecycle scope. No observed traffic means no per-GB claim, not invented zero energy. Report identity and material-stage gaps; a PCR check is not TIDAS validation, scientific approval or proof of unmatched study comparability. | `itu-l1410-2024`; `itu-admin-handbook-2020` |
| validate_eol_transport | mass, time and transport stage checks | Reject cable-as-item conversion, default unit/linear weights, double net-weighing/proxy mass and duplicate supplier or assembly EOL. EOL fate fractions are finite in[0,1] with a reconciled sum including nonrecovered/in-situ outcomes; external waste is not all stock by assumption. Require one declared annual-equivalent or actual-event mode and coherent manufacture/cohort/time coverage; future scenarios cannot be labelled current events and a zero event ledger cannot delete lifecycle EOL. Require stage/date/project-linked transport, appropriate once-only T/L for initial/lifetime stages, no second amortization of genuine Y repair/event transport, and no duplicate recovery/return/mobilization. Missing evidence fails or remains explicit review. | `itu-l1410-2024` |
| verify_fossil_origin | fossil_co2 | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | `itu-l1410-2024` |
| verify_fuel_draw | backup_diesel | Reject stock drawdown as a proxy for combustion. Reconcile supply, burner feed and pre-combustion losses. Leave unexplained differences unresolved. | `itu-l1410-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional fixed broadband Internet connection service inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched fixed-access service/quality/bundle and actual route/mix in declared year/geography, or compatible bounded provider segment |
| excluded_use | Mobile-data substitution; modern-threshold redefinition; universal/marginal kWh/GB; mismatched bundle/traffic/terminal boundaries; unsupported complete lifecycle |
| required_metadata | All reference qualifiers, actual interval denominator D, classified speed basis, route/bundle/provider ownership and native units, calendar life, EOL native-mass bridge/mode and transport stage/factor, and actual or unavailable traffic |
| required_quality_disclosure | Measured/modelled/sampled shares, standby/idle, CPE/user/capital/space lifecycle, provider overlaps/gaps, optional GB counting, cooling fractions/stocks, retirement masses and unresolved identities |
| update_trigger | New year, access/core/CPE migration, bundle/provider/native-unit or fixed entitlement change, quality/traffic/idle shift, asset life or retirement change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF440. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Original256kbit/s category threshold, complete actual bundles and mobile exclusion |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.4–7.2.3.5,7.3.2.3,7.3.3.8–7.3.3.9;AppendicesIII–IV. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual ICT service/lifecycle, fixed standby/allocation and example CPE/DSLAM/FTTx/CATV; no universal energy/life factors |
| itu-g9841-2008 | standard | ITU-T G.984.1(03/2008),§§1,3.2.5–3.2.8. https://www.itu.int/rec/dologin_pub.asp?id=T-REC-G.984.1-200803-I%21%21PDF-E&lang=e&type=items | Optical OLT/ONU/ONT/ODN role example only; no prescribed universal PON version, split ratio/rate or life |
| cablelabs-cm-ossi-2025 | standard | CableLabs CM-SP-CM-OSSIv3.1-I27-250219,§1.2.2,PDF11–12. https://account.cablelabs.com/server/alfresco/1519efdc-d9ae-4d0b-a017-9a1e457bcbcb | Cable modem/CMTS/HFC and integrated-versus-separate CPE roles; no DOCSIS generation or numerical factor mandate |
| itu-admin-handbook-2020 | official_guidance | ITU Handbook for collection of administrative telecommunications/ICT data,2020R1,indicator5.17,PDF141–142. https://www.itu.int/dms_pub/itu-d/opb/ind/D-IND-ITC_IND_HBK-2020-R1-PDF-E.pdf | Fixed access-point up/down traffic and scope distinctions; its open-Internet statistics do not define the whole bundled service LCA or application-payload uniqueness |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Chemical stock/transfer record principles; water-component conservation is authored, no default leak/GWP factors |
