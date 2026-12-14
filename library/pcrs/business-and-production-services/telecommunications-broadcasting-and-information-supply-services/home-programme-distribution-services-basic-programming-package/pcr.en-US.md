---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.home-programme-distribution-services-basic-programming-package
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Home programme distribution services, basic programming package

## 1. Scope and Applicability

Covers the operator-defined minimum basic range of home programming channels that must be obtained before higher-level packages, supplied on subscription through analogue or digital cable, satellite, MDS or other applicable terrestrial networks. Initial network connection and reconnection belong to this category. The UN definition does not prescribe one channel list, universal duration or technology. Discretionary add-on packages, programme-specific pay-per-view, channel programme assemblies, originals as final products and independent streamed-content/hosting functions are distinct. Assess a converged route by its actual supplied function; a DVB or IP label alone does not decide category (`un-home-basic-package-2025`).

The main profile supplies one actual finite household basic-access period with a specified channel set, quality, geography, household port, concurrency and real calendar. Purchased or prepaid future entitlement, invoice status, a configured receiver and SI/CA metadata are not actual supply. A household may receive functioning access without watching; zero viewing does not prove either zero supply or successful access. Use actual availability, rights, quality, outages and necessary restoration/support records (`cp_fulfilment`).

This is candidate authored methodology. Equations below are the author's operational implementation of declared foreground collection and the cited lifecycle principles, not claims that the sources mandate every equation, threshold or factor. No numerical power, energy/GB, equipment mass, lifetime, channel quality or emission factor is prescribed. Scientific and formal translation reviews remain pending.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.home-programme-distribution-services-basic-programming-package |
| classification_refs | CPC 3.0 84632 |
| covered_products | Operator-defined minimum home programming subscription package and its actual connection/reconnection |
| excluded_products | Discretionary additions; pay-per-view; originals or channel assemblies as final output; standalone streaming/hosting functions; unrelated household use |
| representative_product | Actual finite household basic-programme access period |
| production_route | Content lifecycle → feed/headend/configuration → actual network/household access, with attributable connection and ongoing support |
| market_state | Actually supplied access under a specified real calendar and fulfilled quality/rights/support; not merely sold entitlement |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide an operator-defined minimum basic channel package at one identified household access endpoint |
| How much | One actual homogeneous finite fulfilled household access period; N_K is complete periods with exactly the declared signature |
| How well | Actual specified channels, video/audio/accessibility quality, rights, availability/outage acceptance, region, port and concurrency; mandatory restoration/support closed |
| How long or cycle | Actual start/end, timezone and contractual calendar, including actual month/year length; no universal 30-day month or interchangeable month/year entitlement |
| reference_flow_link | reference_basic_period |


| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Actual household basic-programme access period |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | operator/minimum-package definition; exact channel-set revision; quality and rights; geography; household port; concurrency; route; real calendar/start/end/timezone; actual availability/outages; restoration/support closure; cohort/annual-average profile; connection beneficiary/carry; supplier/native/asset/EOL/content boundary; optional viewing scope |


Missing required qualifiers make the reference flow incomplete. Confirmed Count support does not establish the unverified service product identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_reference | reference_basic_period; supplied stage and event counts | Number of items | Item(s) | One exact qualified period, not a subscriber, channel, promise, viewing or interchangeable month/year. Fixed output 1; resources are attributed and divided by matching N_K once. |
| energy_measurement | AC electricity cards; heat and fuel energy | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | AC identity is use-point unspecified voltage/provider, not a regional supply mix or LV assertion. Energy group `93a60a57-a3c8-11da-a746-0800200c9a66`, MJ reference; kWh converts by 3.6. Do not convert channels/GB/price directly to energy. |
| mass_time_bridge | assets; cables; water; refrigerant; transport | Measured mass and explicit native-unit/time bridges; UUID support unresolved | kg; s; t-km with explicit conversion | Keep measured M, kg/m, density, actual intervals, real durations and full-use denominator. Unverified property/group links remain gaps; no invented mass or time-to-energy factor. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual acquired/owned content and network/household service assets with history and supplier stages disclosed |
| starting_condition_role | foreground_start |
| product_classification_scope | Whole home basic-package distribution category, all applicable analogue/digital routes and connection events |
| recursive_input_rule | Pin upstream basic-package/service identity and included stages; stop recursion at the declared supplied boundary and replace those stages once |
| upstream_dataset_requirement | Compatible actual resource/service LCI for content, transmission, electricity, equipment and treatment, with geography/calendar/quality/stage/EOL and unresolved gaps |
| disclosure | Foreground-only until upstream/native stages demonstrated; full fulfilment and resource completeness are separate gates |


| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_lifecycle | Include actual content production/acquisition and holding, assembly/ingest, encoding where used, conditional access and subscriber administration, programme delivery, household reception equipment and its standby, headend/transmission/distribution/control, power/cooling/support, installation/reconnection, updates, failures/retries, repair, upstream manufacture/initial transport and model end-of-life. Include actual operator office, customer support and other material provider activity. An actual complete supplier LCI replaces its evidenced stages once; otherwise collect native resources below and extend with one atomic card for every actual additional fuel, chemical, material, equipment, waste, emission or support service. A list of cards is not a cut-off licence. Analogue routes need real tuning/quality/rights records without invented digital processing; satellite routes disclose spacecraft, launch, capacity and ground lifecycle; terrestrial/MDS routes include real transmitters and fixed baseline. Uncovered material stages remain unresolved, never zero (`itu-ict-lifecycle-2024`). | un-home-basic-package-2025; itu-ict-lifecycle-2024 |
| boundary_dvb_configuration | For compatible digital DVB routes, preserve actual service/channel identifiers, delivery system and configuration revision; SI/BAT/SDT/PMT/CAT and conditional-access observations may support configuration evidence. ETSI EN 300 468 V1.19.1, scope, definitions, PSI/SI overview and §5.2.2 opening only support this conditional technical context. A bouquet is not the UN minimum basic-package definition. These data prove neither actual subscriber fulfilment, human viewing, energy consumption nor full ETSI conformance (`etsi-dvb-si-2025`). | etsi-dvb-si-2025 |
| boundary_fulfilment | Complete supplied periods require closure of actual mandatory rights, quality, restoration and support for every member. A cutoff date, missing record, refunded bill or supplier LCI cannot declare an unknown or partly fulfilled period complete. A realistically modelled equipment lifetime/end-of-life convention is a separate inventory assumption, not evidence that future support was performed. Optional downstream viewing includes actual display operation and its allocated lifecycle using the same boundary on numerator and denominator; autonomous later viewing is not required to prove access. Never charge a whole household's unrelated viewing to this basic package. | un-home-basic-package-2025; itu-ict-lifecycle-2024 |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| content | Programme production and feed acquisition | required | All actual channel content; native production resources only for owned/uncovered stages | foreground_production | 1 Item(s) |
| connection | Initial connection and reconnection | conditional | Actual historical events attributable to the supplied period; no invented monthly repeat | foreground_production | 1 Item(s) |
| delivery | Network and access delivery | required | Actual analogue/digital cable, satellite, MDS or terrestrial supply route | foreground_production | 1 Item(s) |
| operations | Owned operating resources | conditional | All own or supplier-uncovered support, headend, network and CPE stages | foreground_production | 1 Item(s) |
| capital | Equipment, installation stock and physical end-of-life | conditional | Actual owned or uncovered capital/repair/end-of-life stages | foreground_production | 1 Item(s) |
| viewing | Downstream viewing extension | optional | Only explicitly declared real viewing; never substitute for the basic access supply boundary | foreground_production | 1 Item(s) |
| supply | Qualified household access supply | required | All reference periods with actual fulfilment closure | foreground_production | 1 Item(s) |


### Process: Programme production and feed acquisition (`content`)

#### Inputs

##### Product flows

###### Basic-package channel feed supply (`channel_feed`)

Purchased identified feeds with an evidenced original-production, assembly, storage and delivery boundary. Record the actual finite licensed supply and attributed upstream burden; licence expenditure alone is not physical production inventory. Replace only the supplier-covered stages.

- Selected flow: Basic-package channel feed supply
- Flow property / unit: Number of items / Item(s)
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_channel_feed)
  - Upper: max(H_channel_feed)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for channel_feed
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electricity, alternating current (`production_electricity`)

Own or uncovered original production uses its actual historical production window, including pre-production, editing, retries and idle resources. Meter original electricity before allocating content reuse; never use the current household period as the historical equipment window.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `ebu-production-overview-2014`; `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_electricity)
  - Upper: max(H_production_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for production_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Television production camera (`production_camera`)

Own historical production camera manufacture, initial freight and model end-of-life use actual configuration mass and historical equipment service share. Record actual repairs separately. Camera share and content-reuse share apply to different objects, once each.

- Selected flow: Television production camera
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-ict-lifecycle-2024`

###### Diesel fuel (`production_diesel`)

Only actual uncovered production generator or vehicle fuel; split combustion species and do not add fuel already included in a complete transport service.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `ebu-production-overview-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_diesel)
  - Upper: max(H_production_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for production_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger-car vehicle travel service (`production_travel`)

Actual uncovered crew/project travel, with actual route, occupancy and service boundary; no prescribed distance.

- Selected flow: Passenger-car vehicle travel service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `ebu-production-overview-2014`

###### Hotel accommodation service (`production_hotel`)

Actual uncovered production accommodation only, with supplier boundary and real guests/nights.

- Selected flow: Hotel accommodation service
- Flow property / unit: Number of guest nights / guest-night
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `ebu-production-overview-2014`

###### Prepared meal service (`production_meal`)

Actual uncovered production catering with meal specification and physical supplier LCI; price is not an emission factor. Where food carries water across the assessed physical boundary, cp_water separately records its actual native mass bridge and water fraction as a carrier-water transfer; this is neither vapour nor an additional duplicate meal exchange.

- Selected flow: Prepared meal service
- Flow property / unit: Number of meals / meal
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `ebu-production-overview-2014`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_meal)
  - Upper: max(H_production_meal)
  - Unit: meal
  - Basis: Per reference flow, independently screened by qa_matched_records for production_meal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Initial connection and reconnection (`connection`)

#### Inputs

##### Product flows

###### Household programme-network connection service (`connection_service`)

A purchased initial connection or reconnection completed at an actual household port. Keep its historical event resources, failures, visits, required testing and beneficiary carry ledger; do not purchase this whole event again for every later monthly period.

- Selected flow: Household programme-network connection service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_connection`
- Sources: `un-home-basic-package-2025`; `itu-ict-lifecycle-2024`

###### Coaxial cable (`coax_install`)

Actual installed or wasted cable from own connection work, measured by configuration-specific kg/m and length, with removed cable separately. Do not duplicate the same installed cable in the capital stock.

- Selected flow: Coaxial cable
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_connection`
- Sources: `itu-ict-lifecycle-2024`

###### Optical fibre cable (`fibre_install`)

Only actual fibre connection route; use real cable mass including declared sheath, length and scrap. Fibre and coax alternatives are not assumed simultaneously.

- Selected flow: Optical fibre cable
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_connection`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fibre_install)
  - Upper: max(H_fibre_install)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fibre_install
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Light commercial vehicle travel service (`technician_travel`)

Own installation/reconnection/failed visit travel, assigned to its real event and not repeated as current-period maintenance.

- Selected flow: Light commercial vehicle travel service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_connection`
- Sources: `itu-ict-lifecycle-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Network and access delivery (`delivery`)

#### Inputs

##### Product flows

###### Basic-package programme transmission service (`network_service`)

A purchased boundary-matched whole network stage may cover cable, satellite, MDS or other terrestrial distribution. Record channel set, region, capacity calendar, operating/idle load, capital, repair and end-of-life coverage; provider LCI does not prove subscriber fulfilment.

- Selected flow: Basic-package programme transmission service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supply`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_network_service)
  - Upper: max(H_network_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for network_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Satellite transponder transmission service (`satellite_capacity`)

Only actual purchased satellite capacity not covered by network_service. Preserve total utilized/reserved/idle capacity and stage ownership, including disclosed spacecraft/launch/ground support lifecycle.

- Selected flow: Satellite transponder transmission service
- Flow property / unit: Bandwidth-time / MHz-hour
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supply`
- Sources: `itu-ict-lifecycle-2024`

###### Programme access-control software support service (`software_service`)

Actual externally supplied conditional-access, service-information, configuration or required customer support stage, including necessary realised restoration. Exclude if already covered; a future support promise is not completed supply.

- Selected flow: Programme access-control software support service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supply`
- Sources: `itu-ict-lifecycle-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Owned operating resources (`operations`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`operations_electricity`)

Own headend, encryption, playout, transmitters, networks, operator support, cooling and CPE metered AC use, including standby, reservation, updates, failures and restoration. Split non-overlapping meters/stages; compatible unspecified-voltage use-point identity gives no regional electricity LCI.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_operations_electricity)
  - Upper: max(H_operations_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for operations_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased district heat (`purchased_heat`)

Only actual metered purchased heat; do not also count the supplier fuel or boiler emissions.

- Selected flow: Purchased district heat
- Flow property / unit: Energy / MJ
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_purchased_heat)
  - Upper: max(H_purchased_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for purchased_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Natural gas (`natural_gas`)

Actual own heating/backup gas, with measured composition, calorific basis and gas volume-to-mass conversion where needed.

- Selected flow: Natural gas
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_natural_gas)
  - Upper: max(H_natural_gas)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for natural_gas
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel fuel (`backup_diesel`)

Actual own backup generator diesel, including tests and outage operation. Generated electricity is internal, not purchased AC a second time.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_backup_diesel)
  - Upper: max(H_backup_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for backup_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water (`tap_water`)

Meter supplied water by stage and window; preserve source and upstream boundary. Keep the actual native supplied full-stream kg exchange. If starting from volume, obtain native kg with evidenced actual stream density once. Derive component-water kg for the balance using that mass times evidenced f_water, or directly volume*rho_stream*f_water once; never reconvert or replace the native exchange with its water fraction.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tap_water)
  - Upper: max(H_tap_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tap_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane (R134a) (`refrigerant_makeup`)

Only actual R134a bulk addition to cooling, not an assumed refrigerant. Factory precharge already in equipment LCI is a stock crossing, not another purchased makeup input. Add each other actual chemical in its own card.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a)
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_refrigerant`
- Sources: `itu-ict-lifecycle-2024`

##### Waste flows

##### Elementary flows

###### Water, groundwater (`groundwater`)

Actual direct abstraction only, with basin and compartment; distinguish supplied product water. State whether native mass measures water alone or the full solution; cp_water derives component-water kg from the actual stream and evidenced fraction without presuming purity.

- Selected flow: Water, groundwater
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_groundwater)
  - Upper: max(H_groundwater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for groundwater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

##### Waste flows

###### Wastewater for treatment (`wastewater`)

Actual wastewater to a technosphere treatment service, by source and receiving route. Preserve its full native solution mass kg as the waste exchange; use a separate evidenced f_water to derive water-component kg for the water balance only. Do not relabel all supply water or material/food-bound water as wastewater, and do not count this exchange twice.

- Selected flow: Wastewater for treatment
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater)
  - Upper: max(H_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Water, vapour, to air (`water_evaporation`)

Only actual evidenced water vapour released to the actual receiving air compartment from owned operation or production, expressed as component-water kg rather than total moist-air mass. Material/food/product/waste-carried water, stock changes and internal transfers are distinct balance terms, not vapour. Unknown balance residuals cannot be assigned to evaporation, zero or default freshwater.

- Selected flow: Water, vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_evaporation)
  - Upper: max(H_water_evaporation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_evaporation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Water, liquid, to river (`water_discharge`)

Only evidenced actual direct liquid discharge to a river, with component-water kg separated from any native solution mass and separately recorded actual solutes. Other receiving compartments need separate correctly named rows; unknown compartment or water fraction is unresolved, never default freshwater or assumed purity.

- Selected flow: Water, liquid, to river
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_discharge)
  - Upper: max(H_water_discharge)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_discharge
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane, to air (`r134a_release`)

Actual R134a release from records and reconciled stock balance, including unauthorized or accidental releases. Permission/compliance is separate metadata and never a physical filter.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_refrigerant`
- Sources: `itu-ict-lifecycle-2024`

###### Carbon dioxide, fossil, to air (`fossil_co2`)

Only own actual combustion or other evidenced direct fossil CO2; use actual fuel/carbon evidence. Do not duplicate upstream electricity emissions.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_releases`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fossil_co2)
  - Upper: max(H_fossil_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fossil_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen oxides, to air (`nox`)

Actual direct combustion NOx under declared measurement/speciation convention; no invented default factor or zero for unmeasured emissions.

- Selected flow: Nitrogen oxides, to air
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_releases`
- Sources: `itu-ict-lifecycle-2024`

### Process: Equipment, installation stock and physical end-of-life (`capital`)

#### Inputs

##### Product flows

###### Broadcast headend server (`headend_server`)

Include actual headend/conditional-access/storage configuration. Use real item mass or measured configuration-specific kg/m bridge, actual stock-change slices and the intersection of each owned/service interval with its assessment window. Supplier-covered stages are excluded once.

- Selected flow: Broadcast headend server
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`

###### Programme encoder (`programme_encoder`)

Include actual digital encoding configuration; no analogue presumption. Use real item mass or measured configuration-specific kg/m bridge, actual stock-change slices and the intersection of each owned/service interval with its assessment window. Supplier-covered stages are excluded once.

- Selected flow: Programme encoder
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`

###### Terrestrial broadcast transmitter (`terrestrial_transmitter`)

Include actual MDS/terrestrial transmitter configuration. Use real item mass or measured configuration-specific kg/m bridge, actual stock-change slices and the intersection of each owned/service interval with its assessment window. Supplier-covered stages are excluded once.

- Selected flow: Terrestrial broadcast transmitter
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`

###### Coaxial cable (`network_coax`)

Include actual existing distribution cable stock, excluding connection cable already counted. Use real item mass or measured configuration-specific kg/m bridge, actual stock-change slices and the intersection of each owned/service interval with its assessment window. Supplier-covered stages are excluded once.

- Selected flow: Coaxial cable
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`

###### Optical fibre cable (`network_fibre`)

Include actual existing fibre network stock, excluding connection fibre already counted. Use real item mass or measured configuration-specific kg/m bridge, actual stock-change slices and the intersection of each owned/service interval with its assessment window. Supplier-covered stages are excluded once.

- Selected flow: Optical fibre cable
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`

###### Satellite dish antenna (`satellite_antenna`)

Include actual ground or household antenna stock. Use real item mass or measured configuration-specific kg/m bridge, actual stock-change slices and the intersection of each owned/service interval with its assessment window. Supplier-covered stages are excluded once.

- Selected flow: Satellite dish antenna
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`

###### Communications satellite payload (`satellite_payload`)

Include actual owned satellite route, with spacecraft/launch lifecycle gaps disclosed. Use real item mass or measured configuration-specific kg/m bridge, actual stock-change slices and the intersection of each owned/service interval with its assessment window. Supplier-covered stages are excluded once.

- Selected flow: Communications satellite payload
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`

###### Set-top receiver (`receiver`)

Include actual analogue/digital household receiver stock. Use real item mass or measured configuration-specific kg/m bridge, actual stock-change slices and the intersection of each owned/service interval with its assessment window. Supplier-covered stages are excluded once.

- Selected flow: Set-top receiver
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`

###### Network router (`network_router`)

Include actual converged network/CPE route only. Use real item mass or measured configuration-specific kg/m bridge, actual stock-change slices and the intersection of each owned/service interval with its assessment window. Supplier-covered stages are excluded once.

- Selected flow: Network router
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`

###### Air-conditioning unit (`cooling_unit`)

Include actual cooling/support equipment stock. Use real item mass or measured configuration-specific kg/m bridge, actual stock-change slices and the intersection of each owned/service interval with its assessment window. Supplier-covered stages are excluded once.

- Selected flow: Air-conditioning unit
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`

###### Printed circuit board assembly (`repair_board`)

Actual replacement board manufacture and transport for repairs in the relevant window, separate from initial capital freight and lifetime model.

- Selected flow: Printed circuit board assembly
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`

###### Road freight transport service (`capital_freight`)

Only uncovered actual initial equipment freight and actual repair freight, held in separate event ledgers. Use measured shipped mass and route; no universal distance.

- Selected flow: Road freight transport service
- Flow property / unit: Mass-distance / t-km
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Recovered R134a for reclamation (`recovered_r134a`)

Only separately extracted bulk refrigerant sent as a product for reclamation. Charged equipment leaving the boundary carries its own charge; do not also output the same charge as bulk. Waste refrigerant requires its own waste card.

- Selected flow: Recovered R134a for reclamation
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_refrigerant`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_recovered_r134a)
  - Upper: max(H_recovered_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for recovered_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Waste set-top receiver (`waste_receiver`)

Observed receiver disposal with actual mass and recipient; separate from lifetime-model end-of-life for that same asset and stage.

- Selected flow: Waste set-top receiver
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_receiver)
  - Upper: max(H_waste_receiver)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_receiver
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste coaxial cable (`waste_coax`)

Actual removed/wasted coaxial cable only; preserve recycling/treatment route and avoid automatic avoided-burden credits.

- Selected flow: Waste coaxial cable
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_coax)
  - Upper: max(H_waste_coax)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_coax
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste optical fibre cable (`waste_fibre`)

Actual removed/wasted fibre cable with composition and destination, separate from coax and equipment.

- Selected flow: Waste optical fibre cable
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_fibre)
  - Upper: max(H_waste_fibre)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_fibre
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste corrugated cardboard (`waste_cardboard`)

Actual packaging discarded in the declared event/window; packaging production remains in its stated supplier or separate upstream inventory.

- Selected flow: Waste corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cardboard)
  - Upper: max(H_waste_cardboard)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cardboard
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Downstream viewing extension (`viewing`)

#### Inputs

##### Product flows

###### Television display (`display`)

Optional disclosed downstream viewing extension, measured actual all-use asset sharing. This device is not mandatory proof that access was supplied; no invented viewer or viewing time.

- Selected flow: Television display
- Flow property / unit: Mass / kg
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_viewing`
- Sources: `itu-ict-lifecycle-2024`

###### Electricity, alternating current (`viewing_electricity`)

Only actual downstream display/viewing electricity when the extension is declared; household receiver standby is already in access supply and cannot be dropped when viewing is zero.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Collect actual row-specific resources under the linked protocol. Apply matching historical/calendar/pool share once, then divide by the matching complete N_K once; no default quantity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_viewing`
- Sources: `itu-ict-lifecycle-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_viewing_electricity)
  - Upper: max(H_viewing_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for viewing_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Qualified household access supply (`supply`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Actual household basic-programme access period (`reference_basic_period`)

The fixed reference output is exactly 1 specified homogeneous finite household basic-access period whose actual channel/quality/rights/endpoint calendar and necessary restoration/support are fulfilled. It is neither a sold subscription nor a viewing event.

- Selected flow: Actual household basic-programme access period
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `product_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_fulfilment`
- Sources: `un-home-basic-package-2025`; `itu-ict-lifecycle-2024`

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_pools | Avoid allocation by separating meters and supplier stages first; otherwise use demonstrated causal physical relationships, and disclose justified alternatives if those cannot be established. Decompose each non-overlapping calendar resource pool into variable work and fixed holding/standby/reservation where supported. Partition the entire pool to the basic-package cohort, add-on/PPV/broadband/other functions and unresolved residual. For every pool, fractions are nonnegative and sum to one including residual; reconcile physical totals. The allocated basic-package numerator includes its causal fixed idle baseline even when traffic/viewing is zero. A residual cannot disappear by dividing only active traffic. Capacity-time may suit a broadcast multiplexer, occupied port-time a fixed household connection, and measured work/data a variable stage; justify each and include the complete all-use denominator. Channel count, price, account count or GB alone cannot make unequal functions comparable (`itu-ict-lifecycle-2024`, §§7.3.3.1, 7.3.3.8–9). | itu-ict-lifecycle-2024 |
| allocation_historical_content | Historical production first builds complete original resource inventory in its actual production window, including production equipment manufacture/transport/end-of-life share, operation, staff travel and other real material stages; production outside the present delivery calendar is not zero. Allocate equipment to that production once and the resulting content inventory to evidenced versions, channels and finite beneficiaries once. Distinguish original content share, network resource share and final normalization. Opening content stock, renewals, content holding between periods and unassigned historical burdens remain in a bridge ledger; no infinite future reuse or invented audience can erase them. | ebu-production-overview-2014; itu-ict-lifecycle-2024 |
| allocation_connection_beneficiaries | For each actual initial connection/reconnection event, retain complete historical own/supplier event resources, including unsuccessful attempts, visits, testing and disposal. Map these to its finite evidenced beneficiary household periods using weights with a complete beneficiary/carry/residual ledger. Include the selected period's event share once; do not repeat full installation every month or divide historical installation by unrelated current-period completions. An unresolved future-beneficiary share remains explicit carried inventory, not a fulfilled service. An optional connection-only module may report one actually completed event with its own complete matched resource window; it excludes continuous basic-access resources and must not be presented as the whole basic package. | un-home-basic-package-2025; itu-ict-lifecycle-2024 |
| allocation_asset_windows | For each asset, integrate actual stock-change slices over the intersection of its held/service interval and its relevant production, connection or operating window. Divide by its evidenced real or justified model lifetime in the same time unit; use configuration mass M measured from a bill of materials or weighing, and cable kg/m from actual construction. No fixed asset weight/lifetime is supplied. Separate capital initial transport from actual repair/replacement in each event window. Choose and disclose one compatible end-of-life convention: lifetime-model end-of-life and observed disposal of the same asset/stage are not added together; annual observed waste may be a separate non-additive disclosure. Retain supplier recycling conventions and actual treatment routes, without invented credits. | itu-ict-lifecycle-2024 |
| allocation_physical_balances | Refrigerant balances include opening/closing bulk and equipment charges, purchased makeup, factory-precharged equipment entering, charged equipment leaving, separate bulk recovery/waste, releases and cancelling internal transfers. Precharge already covered in equipment manufacture is not another makeup purchase. Charged equipment exit and separately extracted bulk cannot represent the same charge. Include evidenced authorized, unauthorized and accidental physical releases; unknown quantity, species or receiving compartment remains a gap. Every term of the water balance is component-water kg, not an unlike mixture of solution mass and water mass: S_water,open + supplied-water component + direct-abstraction component + carrier-water inputs = S_water,close + wastewater-water component + actual water vapour + direct-discharge water component + exported-water component + carrier-water outputs. Source and receiving compartments are retained. For each distinct native stream or stock slice, water kg = native stream kg*f_water, or volume*rho_stream*f_water once, using the actual evidenced stream density and water mass fraction; f_water is finite within [0,1] and an actually used density is finite positive. If native kg already includes a volume-density conversion, do not apply it again. Native tap-water supply keeps its actual full-stream exchange and wastewater treatment keeps its full native solution kg waste output; component conversion is a separate balance ledger, not a second exchange or replacement of native mass. Individually identify all actual food/material/product/waste-carried water and their stocks/transfers by native row and event; these carrier terms are not vapour or an extra duplicate product exchange. Include all aqueous and material-bound water in opening/closing stocks, with internal reuse/transfers cancelling by matched IDs and without duplicating stocks as transfers. Mutually exclusive transfer terms prevent counting the same water twice. Only evidenced actual water vapour to air is evaporation. Unknown/unclosed residuals, missing fractions or destinations stay unresolved and cannot be assigned to evaporation, zero or default freshwater; no default all-water-to-wastewater assumption. | itu-ict-lifecycle-2024 |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fulfilment | supply | Actual household supplied periods | Contract plus performance/closure record | channel set/revision; quality; rights; geography; port; concurrency; start/end/timezone/calendar; outages; restoration; mandatory support; complete/failed/partial/unknown | Join actual network/CPE/rights/quality records and contractual calendar; independent invoice reconciliation does not replace performance evidence. Attribution procedure: Count only same-signature fulfilled N_K; retain failed/partial resources and bridge WIP/carry | Item(s); s | Per household period and event | Every actual member and mandatory support terminal window | All actual supplier/owned sites, networks and household ports within the stage; historical production sites retained | per declared reference flow | Calibrated records, source/coverage/terminal-state checks and complete all-use reconciliation; unsupported entries remain unresolved |
| cp_content | content | Acquired and own channel resources | Feed manifest; historical production and stock record | feed/version; original H window; raw resources; equipment; reuse/beneficiaries; holding; opening/closing stock; supplier stage coverage | Read supplier physical LCI or meter full native production in its true historical window; actual travel/water/waste and additions are atomic. Attribution procedure: Apply calc_content then pool attribution; final division by N_K once only | Native unit per atomic row | Per version, historical production and holding interval | Complete actual production plus content holding/beneficiary calendars | All actual supplier/owned sites, networks and household ports within the stage; historical production sites retained | per declared reference flow | Calibrated records, source/coverage/terminal-state checks and complete all-use reconciliation; unsupported entries remain unresolved |
| cp_connection | connection | Actual initial connection and reconnection | Historical work order and materials/event record | event/household/port; original times; initial/reconnect; attempts; travel; cable/item mass; tested quality; beneficiary/carry ledger | Trace actual event through finished/failed state and required follow-up; supplier complete stage or native resources once. Attribution procedure: Keep all event resources; calc_connection attributes finite beneficiary shares before N_K division | Item(s); kg; m; vehicle-km | Each event and actual follow-up | Its actual historical event window, not each later month | All actual supplier/owned sites, networks and household ports within the stage; historical production sites retained | per declared reference flow | Calibrated records, source/coverage/terminal-state checks and complete all-use reconciliation; unsupported entries remain unresolved |
| cp_supply | delivery | Externally supplied physical stages | Supplier physical inventory and delivered-stage record | provider/stage; actual route; calendar; complete/partial LCI; capital/operation/repair/EOL; included utilities; rights/support closure | Obtain compatible physical LCI, full resource denominator and evidence of actual stage supply; unavailable coverage remains a gap. Attribution procedure: Replace exactly evidenced stages once; no inference of fulfilled household output from LCI | Stage-specific actual native unit | Each supplier stage and coverage change | Actual supplied calendar with required support closure | All actual supplier/owned sites, networks and household ports within the stage; historical production sites retained | per declared reference flow | Calibrated records, source/coverage/terminal-state checks and complete all-use reconciliation; unsupported entries remain unresolved |
| cp_energy | operations | Owned electricity, heat and fuel | Meter/submeter, stock and mode log | stage/meter; start/end; mode; standby/reservation; kWh/MJ/fuel mass; overhead scope; all-use totals | Calibrated whole-scope readings or measured power-time integration; separate self-generation and supplier-included resources. Attribution procedure: Reconcile totals; calc_energy then calc_pool, complete N_K once | MJ; kg; W; s | Each measured mode/window and stock change | Full actual calendar, including idle, failures and historical windows where relevant | All actual supplier/owned sites, networks and household ports within the stage; historical production sites retained | per declared reference flow | Calibrated records, source/coverage/terminal-state checks and complete all-use reconciliation; unsupported entries remain unresolved |
| cp_assets | capital | Capital, actual repairs and waste | Asset register, weighing, transport and disposal record | serial/configuration; stock slices; held/service intervals; M; measured kg/m; L evidence; use denominator; initial freight; repair; EOL convention | Match each actual asset to own historical/current window, real mass bridge and lifecycle stages; retain separate observed waste disclosure. Attribution procedure: Use calc_asset and calc_mass_bridge; same asset/stage model and observed EOL not additive | kg; m; s; t-km | Each stock/repair/disposal event and inventory interval | Intersection of real owned/service interval and relevant W | All actual supplier/owned sites, networks and household ports within the stage; historical production sites retained | per declared reference flow | Calibrated records, source/coverage/terminal-state checks and complete all-use reconciliation; unsupported entries remain unresolved |
| cp_water | operations | Each water source, stock and destination | Meter, tank, composition and transfer/discharge record | native row/event and unit; source/receiving compartment; actual window; opening/closing stock composition; native full-stream mass or volume; actual rho_stream with unit/temperature/composition/evidence; f_water and measurement basis/evidence; derived component-water kg; food/material/product/waste-carried water inputs/outputs/stocks; supplied water; abstraction; actual vapour; wastewater full solution kg; direct/exported water; matched internal-transfer/reuse IDs; residual and uncertainty | Measure each actual stream and stock slice across owned operating and uncovered production windows. Derive water kg=native kg*f_water or volume*rho_stream*f_water once, with evidenced finite f_water in [0,1] and actually used finite positive density. Keep native tap-water and full wastewater solution kg exchanges; the separate component ledger is not another exchange. Individually record actual carrier-water and stock/transfers, cancel internal transfers, and distinguish actual air vapour. Unknown inputs or unclosed residuals block complete balance; never allocate residual to evaporation/zero/default freshwater. Preserve real basin/destination.. Attribution procedure: Component-water kg calc_balances separate from native exchanges; attribute once; unresolved composition/destination/residual blocks complete balance | Native full-stream kg or m3; separate component-water kg | Each window and actual stream | All actual water-containing stages and stock intervals | All actual supplier/owned sites, networks and household ports within the stage; historical production sites retained | per declared reference flow | Calibrated records, source/coverage/terminal-state checks and complete all-use reconciliation; unsupported entries remain unresolved |
| cp_refrigerant | operations; capital | Each actual refrigerant species | Equipment/bulk stock, charge, recovery and release record | species; opening/closing bulk/charge; factory precharge in/out; makeup; transfers; charged exit; extracted bulk; releases; compartment Equipment ID, recovery lot, handoff time, recipient and mass by route. | Reconcile measured or evidenced species mass at equipment and site boundaries; retain unauthorized/accidental releases. Attribution procedure: Apply calc_balances with internal transfers cancelling and no double output/purchase Link operations and capital by one handoff ID. Post extracted product sent for reclamation once as recovered_r134a in capital, excluding charge in departing equipment, waste and on-site recharge. | kg | Each service/charge/transfer/exit/release | Complete actual stock window with historical precharge boundary | All actual supplier/owned sites, networks and household ports within the stage; historical production sites retained | per declared reference flow | Calibrated records, source/coverage/terminal-state checks and complete all-use reconciliation; unsupported entries remain unresolved |
| cp_releases | operations | Each actual elementary release | Measurement or applicable factor calculation | substance/speciation; source; quantity; compartment; time; method/factor evidence; permit status separately | Measure or derive from actual fuel/process with applicable evidence; add each actual substance/medium card, irrespective of authorization. Attribution procedure: Reconcile to source activity; include once, keep unknown quantity/compartment gaps | kg per substance | Each actual release/window | Same actual resource calendar, including faults and accidents | All actual supplier/owned sites, networks and household ports within the stage; historical production sites retained | per declared reference flow | Calibrated records, source/coverage/terminal-state checks and complete all-use reconciliation; unsupported entries remain unresolved |
| cp_viewing | viewing | Optional actual display viewing | Measured use-mode and asset sharing record | actual viewing/display time; mode power; all uses; mass/lifetime; boundary | Only declared real downstream extension; measure all-use denominator and keep access-CPE baseline in core supply. Attribution procedure: Use calc_asset, calc_energy and calc_pool; do not infer viewing from access or charge unrelated uses | MJ; kg; s | Each actual mode and asset slice | Declared real viewing scenario calendar | All actual supplier/owned sites, networks and household ports within the stage; historical production sites retained | per declared reference flow | Calibrated records, source/coverage/terminal-state checks and complete all-use reconciliation; unsupported entries remain unresolved |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_period | reference_basic_period; fulfilled cohort | Define a signature K=(channel-set revision, picture/audio/accessibility quality, rights, geography, household port, concurrency, real start/end/timezone/calendar). N_K counts only actual complete periods meeting K and all mandatory support. Different actual month lengths or years are not equal 1 Item(s); do not rewrite months into a fixed day count. If subdividing, demonstrate the same actual function and use measured fulfilled duration, never label partial supply a complete period. | Actual household calendars, availability, outages, rights and restoration/support closure | N_K in homogeneous complete periods; disaggregated partial/failed/unknown ledger | un-home-basic-package-2025; itu-ict-lifecycle-2024 |
| calc_pool | all calendar resources | For each pool R_b, R_b = R_basic,b + R_other,b + R_residual,b. Partition all fixed and variable subpools with nonnegative fractions summing to one. Reconcile traffic-zero/idle/reserved intervals and failed work into the actual unit numerator or explicit non-completeness; allocation and final division occur once each. Numeric gate: relevant raw quantities, masses, stocks and durations must be finite nonnegative; every actually used N_K (or N_K,Y), L, all-use allocation denominator, density and unit-conversion factor must be finite strictly positive. Every fraction must be finite in [0,1], with complete conserved partitions. An empty held-window intersection may have zero duration. Unknown/nonfinite/negative inputs, unsupported units or unclosed balances require unresolved/manual review and block the affected unit intensity/completeness; no invented substitute values. N_K=0 retains resource totals but provides no unit intensity. | Nonoverlapping meters, calendar intervals, total and per-function capacity/port-time/work | Conserved attributed resource totals, including residual | itu-ict-lifecycle-2024 |
| calc_closed_cohort | complete household cohort | q_r,K = R_r,K / N_K only after the entire declared finite cohort has actual terminal fulfilled/failed states and required support closure, with full matched resources over all relevant calendars. Keep failed/partial work in R_r,K; they are not successful periods in N_K. Bridge opening WIP, cross-period retries, historical creation/connection and ending carry; unknown members block the complete-cohort label. N_K=0 gives no complete-period unit result, never zero burden. Numeric gate: relevant raw quantities, masses, stocks and durations must be finite nonnegative; every actually used N_K (or N_K,Y), L, all-use allocation denominator, density and unit-conversion factor must be finite strictly positive. Every fraction must be finite in [0,1], with complete conserved partitions. An empty held-window intersection may have zero duration. Unknown/nonfinite/negative inputs, unsupported units or unclosed balances require unresolved/manual review and block the affected unit intensity/completeness; no invented substitute values. N_K=0 retains resource totals but provides no unit intensity. | Closed cohort ledger, all resource windows, N_K | Complete-cohort per-period inventory or explicit incomplete status | itu-ict-lifecycle-2024 |
| calc_calendar | calendar operational average | A_r,Y = R_r,Y / N_K,Y is only a same-window operational throughput average with same-signature actual complete periods. Include all in-window failed/idle work and disclose opening/ending carry. It is not a complete lifecycle/cohort result if past/future resources lie outside Y; do not divide a one-year numerator by multi-year completions. | Actual Y, matching N_K,Y and R_r,Y, carry ledger | Labelled calendar average and separate annual-service-use scenario | itu-ict-lifecycle-2024 |
| calc_content | channel_feed; native historical production | For original/version v, first build H_v from actual full production resources in historical window H. Equipment share belongs inside H_v. Then R_v,K=H_v*a_v,K with evidenced finite reuse fractions including other beneficiaries/carry/residual that sum to one. Add actual content-holding pools; do not allocate H_v by an invented future audience. | Historical production inventory, versions, actual reuse/holding and beneficiary ledger | Content resource share for K, before one final N_K division | ebu-production-overview-2014; itu-ict-lifecycle-2024 |
| calc_connection | connection resources | For each completed or failed actual event e, retain full C_e in its real event window. Attribute C_e*a_e,K using finite beneficiary/carry/residual weights summing to one. Carry unresolved future shares and actual event outcomes. A connection-only module uses complete event resources and its own actual completed-event denominator, not household-period N_K. | Historical event/visit/material/testing ledger, finite actual beneficiary periods | Once-attributed connection resources; bounded module separately | un-home-basic-package-2025; itu-ict-lifecycle-2024 |
| calc_asset | all owned capital including production_camera | For stock slice j of asset a, m_service,a,W = sum_j(n_a,j*M_a,j*duration(W intersect held_a,j)/L_a,j)*s_a,W. W is the actual historical production/event/current operating window for that asset use, L shares the same time unit, s uses the complete all-use denominator. Initial manufacture/freight/model-EOL coverage and actual repair are separate; do not add observed EOL to model EOL for the same asset/stage. Numeric gate: relevant raw quantities, masses, stocks and durations must be finite nonnegative; every actually used N_K (or N_K,Y), L, all-use allocation denominator, density and unit-conversion factor must be finite strictly positive. Every fraction must be finite in [0,1], with complete conserved partitions. An empty held-window intersection may have zero duration. Unknown/nonfinite/negative inputs, unsupported units or unclosed balances require unresolved/manual review and block the affected unit intensity/completeness; no invented substitute values. N_K=0 retains resource totals but provides no unit intensity. | Real stock intervals, measured configuration M, lifespan evidence, full-use shares | kg of attributed asset service before final normalization | itu-ict-lifecycle-2024 |
| calc_energy | electricity; heat; fuels | E_MJ=3.6*E_kWh. For sampled power integrate each actual mode over its measured interval, including standby; W*s/1000000 gives MJ. Metered whole-facility electricity replaces included submeters once; PUE never multiplies an already whole-facility meter. Fuel energy needs real composition/density/calorific data. | Meter readings/mode times, inclusive boundaries, fuel evidence | Conserved MJ and separate actual fuel mass | itu-ict-lifecycle-2024 |
| calc_mass_bridge | equipment; cable; freight | M_a=measured configuration net mass; cable kg=measured installed/scrap m*applicable measured kg/m. freight t-km=(shipped kg/1000)*actual km. Keep manufacture-installed-waste mass bridges and no assumed per-device weight. Numeric gate: relevant raw quantities, masses, stocks and durations must be finite nonnegative; every actually used N_K (or N_K,Y), L, all-use allocation denominator, density and unit-conversion factor must be finite strictly positive. Every fraction must be finite in [0,1], with complete conserved partitions. An empty held-window intersection may have zero duration. Unknown/nonfinite/negative inputs, unsupported units or unclosed balances require unresolved/manual review and block the affected unit intensity/completeness; no invented substitute values. N_K=0 retains resource totals but provides no unit intensity. | Weighing/BOM, lengths, construction, actual routes | Traceable kg and t-km | itu-ict-lifecycle-2024 |
| calc_balances | water; refrigerant; releases | Close the §7 water balance entirely in component-water kg: for each actual stream/stock, use native kg*f_water or volume*rho_stream*f_water once; never mix full solution kg with water kg. Keep native full-stream tap supply and full wastewater solution kg exchanges unchanged. Evidence f_water in [0,1] and any used density as finite positive; track all food/material/product/waste-carried water and stocks/transfers individually, not as vapour. Only actual evidenced water vapour to air is evaporation; unknown/unclosed residuals cannot become evaporation, zero or default freshwater. Close refrigerant balances separately by actual species, cancel internal transfers and separate precharge stocks, makeup and recovery. Estimate direct combustion only with applicable evidenced species factors or measurement; unknowns remain gaps regardless of permit status. | Native stream/stock quantities and units; measured mass or volume; actual stream density/f_water evidence; food/material/product/waste water transfers; actual vapour; source/receiving compartments; refrigerant and emission records | Separate conserved component-water kg and refrigerant-species balances; native exchanges retained; explicit residuals | itu-ict-lifecycle-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |


### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_fulfilment | reference_basic_period | Validate actual supplied calendar/quality/rights and all necessary restoration/support for each member; metadata, prepayment or complete LCI cannot replace it. | Actual availability/outage/rights/support terminal records joined by household/port/period |
| dq_equivalence | reference; aggregation | Same signature and real duration/calendar only; do not collapse months/years, channel sets, quality, household ports or concurrent access. | Versioned package manifest and actual calendar signature K |
| dq_resource_closure | every native/supplier resource | Reconcile holding, standby, idle/reservation and failed work to actual unit numerators, other functions or explicit residual; material residuals prevent full completeness. | Conserved nonoverlapping pool ledger and complete denominators |
| dq_history | content; connection; assets | Historical windows, finite beneficiary/carry and actual asset-service intervals must match; no current-month installation repeat or zero historical creation. | Historical raw-resource inventory and stock/event/beneficiary bridges |
| dq_supplier | channel_feed; network_service; satellite_capacity; software_service | Accept only actual compatible stage supply and explicit lifecycle coverage; remove exactly overlapping stages once and retain uncovered native resources. | Stage matrix, original supplier inventory and actual supply/support evidence |
| dq_physical | water; refrigerant; fuel; emissions; waste | Close water in component-water kg with evidenced native-mass/volume, density and f_water bridges once, retaining native full-stream supply/wastewater exchanges. Individually track food/material/product/waste-carried water and all stocks/transfers; only actual evidenced vapour is evaporation. Unknown/unclosed residuals cannot become evaporation, zero or default freshwater. Close refrigerant-species stocks separately; include unauthorized/accidental releases. Unknown quantity/composition/compartment remains a gap. | Native exchange ledger plus separate water-component stock/transfer balance, evidenced stream density/water fraction and actual vapour; species/compartment records with permit metadata separate |
| dq_identity | all UUID-bearing rows | Use verified native names/properties/units; service product and other atomic identities remain unresolved unless exact original records apply. | Identity records for Count/energy/AC, project-specific applicability and missing-identity disclosure |
| dq_scope | published dataset claim | Distinguish complete-cohort lifecycle, calendar average, bounded connection module and optional viewing extension. Apply the finite/nonnegative quantity, finite-positive used denominator/conversion and finite [0,1] conserved-fraction gates; invalid/unknown inputs or unclosed balances block affected unit intensity/completeness. Structural pass does not establish scientific approval or full standard conformity. | Explicit profile/boundary/completeness statement, numerical validity/unit/balance evidence, review status and uncertainty |


## 9. Validation Rules

Reject an incomplete reference signature, purchased/future entitlement masquerading as actual supply, unmatched outage/rights/support closure, heterogeneous period aggregation, a failed/partial period counted as a full success, or zero-burden inference from N_K=0/zero viewing. For complete-cohort claims, require every member's real terminal state plus matched complete resource calendars; unknown states and cutoff-only closure fail. Validate every inventory card's atomic identity and actual applicability, common bases, complete all-use denominators, historical resource/beneficiary bridges, asset intersections, actual mass conversions, supplier overlap removal, stock/release balances and optional viewing boundary. Water must close in component-water kg using evidenced native mass or volume/density and water fraction once, preserving full native tap/wastewater exchanges and separately tracking all carrier-water stocks/transfers. Food/material/product/waste-bound water and unknown residuals are not evaporation; only actual evidenced water vapour to the actual air compartment is. Unknown composition/quantity/compartment or unclosed balance requires unresolved/manual review and blocks the affected complete claim, never a fabricated vapour, zero or freshwater substitute. Check metadata-only/DVB evidence is not used to assert fulfilment or conformity. Missing material resources, identities, unit support or quantities remain explicit review gaps and block the corresponding completeness claim. Numeric gate: relevant raw quantities, masses, stocks and durations must be finite nonnegative; every actually used N_K (or N_K,Y), L, all-use allocation denominator, density and unit-conversion factor must be finite strictly positive. Every fraction must be finite in [0,1], with complete conserved partitions. An empty held-window intersection may have zero duration. Unknown/nonfinite/negative inputs, unsupported units or unclosed balances require unresolved/manual review and block the affected unit intensity/completeness; no invented substitute values. N_K=0 retains resource totals but provides no unit intensity.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate methodology for a qualified actual household basic-access period; not an identity-complete or scientifically approved dataset |
| downstream_use | Model complete basic-package access under explicit route/calendar/content/connection/asset scope; include realistic annual-service-use scenario |
| allowed_use | Complete-cohort lifecycle result only with full closure; labelled calendar operational average or bounded connection module separately; actual optional viewing extension separately |
| excluded_use | Interchangeable arbitrary packages/months/years; sold/future entitlements as actual supply; inferred viewers/viewing; add-on/PPV result; full ETSI/ITU conformity or scientific approval |
| required_metadata | K and actual fulfilment evidence; N_K and denominator scope; complete cohort and all historical/current calendars or calendar-average restriction; connection beneficiary/carry; channel/content versions; source/native stage matrix; asset intervals/mass/lifetime/EOL; allocation pools; optional viewing; annual scenario |
| required_quality_disclosure | Actual support/quality/rights closure; failed/partial/unknown states; residual resources and gaps; supplier/native coverage; unverified service/atomic/unit identities; uncertainty and pending scientific/formal translation review |
| update_trigger | Channel/quality/rights/calendar/route/support or supplier boundary changes; new evidence or verified identities; material stock/lifetime/resource/allocation change |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-home-basic-package-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 444–445, 8463 and 84631–84634. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole category, operator-defined minimum basic package, initial connection/reconnection and neighbouring boundaries; not lifecycle factors or proof of fulfilment |
| itu-ict-lifecycle-2024 | standard | ITU-T L.1410 (11/2024), §§7.2.2.4, 7.2.3.5.1, 7.3.2.3, 7.3.3.1, 7.3.3.6, 7.3.3.8–9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Realistic annual service scenario, specific functional units, service/provider/network lifecycle, equipment annualization and allocation context. Author equations implement foreground protocols; not a claim of complete Recommendation conformity or numeric factors |
| etsi-dvb-si-2025 | standard | ETSI EN 300 468 V1.19.1 (2025-02), scope p.10, terms pp.14/16, PSI/SI overview pp.20–21, §5.2.2 opening p.30. https://www.etsi.org/deliver/etsi_en/300400_300499/300468/01.19.01_60/en_300468v011901p.pdf | Conditional compatible digital service/CA/delivery metadata and receiver configuration only; not the UN basic package, analogue requirement, actual subscriber supply/viewing, energy factor or full conformance |
| ebu-production-overview-2014 | official_guidance | EBU Tech 3367, Sustainable Production Overview (November 2014), scope p.5, §2.2 opening p.7 and §3.1 p.8. https://tech.ebu.ch/docs/tech/tech3367.pdf | Dated upstream programme production resource/measurement checklist only; explicitly excludes broadcast/distribution and supplies no universal resource factors |
