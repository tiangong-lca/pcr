---
pcr_id: pcr.community-social-and-personal-services.other-services.physical-well-being-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Visit to a shared public electric dry sauna

## 1. Scope and Applicability

This PCR covers one participant's actually completed non-medical visit to an electrically heated dry sauna open for shared public use. The designated dry room is heated to the site's documented operating conditions by electric elements. Visitor use under this route does not include pouring water over heater stones or generating steam. Include verified admission and actual room use, dry-room preheating, thermostatic running, unoccupied availability, dedicated ventilation, closeout and dry-room care. Include only attributable common facilities and showers where actually supplied. Steam rooms, pools and hot tubs, indoor facilities outside the relevant share, wood-fired or smoke sauna, private hire, separately sold spa products, medical treatment and independent visitor travel are outside this boundary. Sources are `unsd-97230`, `nvrc-pools`, `nvrc-rules` and `nvrc-delbrook`.

North Vancouver Recreation & Culture Commission identifies Delbrook as an existing public aquatic facility with a dry sauna and a separate steam room. Its facility rules identify electrical elements and prohibit adding water to the dry sauna rocks. Its notices distinguish the Delbrook dry sauna remaining open during a hot-tub closure and a separate dry-sauna heater replacement affecting Parkgate. The public aquatics tariff documents facility access via drop-in payments or passes. Track the dry-room access product from actual use, including identified eligible users admitted without a separate sauna charge. Facility entry records and published opening hours do not establish room attendance, room dwell time or heat demand. Sources are `nvrc-pools`, `nvrc-rules`, `nvrc-fees`, `nvrc-delbrook` and `nvrc-parkgate`.

Harvia's thermostat explanation distinguishes actual cycling from nominal power. Its professional electric-heater specification identifies control and stone components. The specified product is an example of equipment that can serve a shared sauna. A household example or commercial nameplate provides no default for visitor conditions, heater consumption or public duty. Vantaa's municipal renovations and operator access rules show staged public electric-room maintenance and a separately ticketed electric offering distinct from smoke sauna. They do not establish Delbrook's installed assets or room humidity practices. Bench and stone maintenance guidance supports specific material categories only when actual use is evidenced. Sources are `harvia-duty`, `harvia-club`, `harvia-care`, `vantaa-repair` and `kuusijarvi-access`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.physical-well-being-services |
| classification_refs | CPC 3.0 97230, narrower. Actual public shared non-medical electric dry sauna visit. |
| covered_products | One participant's completed use of the heated shared dry room with attributable preparation, operation, shower or change-space support and upkeep. |
| excluded_products | Whole aquatic facility admission, use exclusively of a pool or steam room, wet or smoke route, private hire, medical care, leisure programs sold separately and independent visitor travel. |
| representative_product | One participant completes one documented public visit with actual use of a qualifying operating electric dry sauna room. |
| production_route | Confirm room availability and access → preheat and control actual room → receive and observe eligible room use → record exit and operating state → allocate attributable support, care and upkeep. |
| market_state | The operator actually provides the eligible heated dry-room service to a participant who completes the visit. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One actual completed non-medical visit by one participant to a shared, publicly available, electrically heated dry sauna. |
| How much | One item per eligible user per completed visit. Count multiple entries or rounds during the same visit as one output and record their cumulative observed room time. |
| How well | Verify operating electric dry room, locally applicable recorded operating conditions, authorized and actual dry-room use, and documented finish or exit. Classify mere entry to common facilities, uncovered thermal mode, shutdown, canceled visits or unattended room periods separately. |
| How long or cycle | From eligible access and entry through actual dry-room use and final exit of the visit. Record elapsed room dwell, any breaks or re-entry and actual opening, preheat and cleaning periods on separate bases. |
| reference_flow_link | `completed_public_dry_sauna_visit` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed visit to a shared public electric dry sauna |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Facility and dry-room identification; normal public access and actual eligibility; electric heating and dry-room rules; actual room visits and dwell; thermal operating bands and state time; dedicated and allocated common supply; shower and cleaning water scope; equipment life and repairs; actual waste fate and outage coverage. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `actual_completed_dry_sauna_visit` | `completed_public_dry_sauna_visit` | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one person actually using the assessed electric dry room in a conforming interval who completes the visit. Repeated room entries under the same visit hold one unit. Measure participant dwell as a separate quantity. Gate scans, room capacity, theoretical throughput and pool attendance cannot replace the completion denominator. |
| `measure_disjoint_energy` | `dry_sauna_heater_electricity`; `dry_sauna_ventilation_electricity`; `dry_sauna_lighting_electricity`; `dry_sauna_combined_electricity`; `dry_sauna_shared_facility_electricity`; `dry_sauna_shower_electricity`; `dry_sauna_shower_thermal_energy` | Energy | kWh; MJ | Use measured electrical kWh or verified real power and actual hours by state. Use metered thermal MJ or an independently evidenced heat balance on the actual conditioned delivery basis. For energy-unit conversion use 1 kWh = 3.6 MJ. Do not infer electricity from rated heat output or add delivered thermal energy a second time when it describes recorded local electricity. |
| `compatible_material_and_water_basis` | `dry_sauna_shower_mains_water`; `dry_sauna_room_cleaning_water`; `dry_sauna_bench_cleaner`; `dry_sauna_heater_asset`; `replacement_sauna_resistance_element`; `replacement_dry_sauna_heater_stones`; `replacement_dry_sauna_bench_board`; `collected_dry_sauna_wash_wastewater`; `discarded_dry_sauna_heater_stones`; `discarded_dry_sauna_resistance_element` | Volume, mass and number of items | m3; kg; item | Use m3 for independently assessed supply and eligible wastewater, kg by compatible actual product or material basis, and documented fractional unit counts for assemblies. Use product concentration or measured density where relevant, with distinct repair, stock and receiver records. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The operator prepares a defined shared electric dry sauna under a public admission route and makes it available under the documented operating conditions. |
| starting_condition_role | Entitlement permits entry. Reference output requires actual dry-room use and visit completion. Appropriate preparation, idle, shutdown and upkeep count as physical activities even when no participant finishes. |
| product_classification_scope | Non-medical shared dry electric sauna service, a narrower subset of physical well-being. Other booked or freely available aquatic and spa products are separate. |
| recursive_input_rule | Preserve dedicated and allocated common electricity scope, actual wash-room heat and water, site-supported materials, purchased maintenance or its components, attributable equipment and receiving treatment. Link physical coverage once. |
| upstream_dataset_requirement | Use actual local electricity, compatible thermal and water source, identified heater and parts coverage, actual chemistry and material route and verified treatment. |
| disclosure | Record room and control mode, actual visit and sample basis, operating conditions and energy states, common and dry-room flows, maintenance and disposal, coverage and observed uncertainties. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `main_dry_room_gate` | `completed_public_dry_sauna_visit` | Require actual public electric dry-room use, real exit, and match to room operation. Distinguish separate steam room, swimming and hot-tub services, medical care and private room hire. A facility pass records entitlement only. | `unsd-97230`; `nvrc-rules`; `nvrc-pools`; `nvrc-fees`; `nvrc-delbrook`; `kuusijarvi-access` |
| `track_suitable_heat_and_shared_sources` | `dry_sauna_heater_electricity`; `dry_sauna_ventilation_electricity`; `dry_sauna_lighting_electricity`; `dry_sauna_combined_electricity`; `dry_sauna_shared_facility_electricity`; `dry_sauna_shower_electricity`; `dry_sauna_shower_thermal_energy` | Include eligible dedicated heating, actual thermal states and dry-room ventilation, normal opening, closing and care. Count related changing and wash-room support only by evidenced use. Do not attribute steam generation or pool equipment to the dry-room cohort. Document actual heat recovery and allocation only when measured and supported within the study model. | `nvrc-rules`; `nvrc-delbrook`; `nvrc-parkgate`; `harvia-duty`; `harvia-club` |
| `actual_maintenance_and_water_routes` | `dry_sauna_shower_mains_water`; `dry_sauna_room_cleaning_water`; `dry_sauna_bench_cleaner`; `dry_sauna_heater_asset`; `replacement_sauna_resistance_element`; `replacement_dry_sauna_heater_stones`; `replacement_dry_sauna_bench_board`; `collected_dry_sauna_wash_wastewater`; `discarded_dry_sauna_heater_stones`; `discarded_dry_sauna_resistance_element` | Require actual shower and cleaning, identified separate parts or materials, wet-cleaning treatment and destination. Maintain the actual establishment's rule on water on heater stones. For outsourced service use an applicable complete upstream inventory or disjoint physical flows. Count directly discharged material only with verified substance and receiving compartment. | `nvrc-rules`; `nvrc-parkgate`; `harvia-care`; `harvia-duty`; `vantaa-repair` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `room` | Public dry-room operation and completed visit | required | Track paid or otherwise entitled actual visitor use, heater, thermal states and operating-support electricity. | reference service | per reference flow |
| `support` | Attributable common facility and shower services | conditional | Hold separate physical facility, water and thermal quantities only where the operator actually supplies or procures them and can demonstrate the selected share. | common support | per reference flow |
| `care` | Dry sauna asset, upkeep and actual wastewater or solid waste | required | Link installation history, actual components, care tasks and measured separate treatment. | asset, maintenance and care | per reference flow |

### Process: Public dry-room operation and completed visit (`room`)

#### Inputs

##### Product flows

###### Electricity for the dry sauna heater (`dry_sauna_heater_electricity`)

Use actual disjoint heater circuit kWh including preheat, cycling, unoccupied availability and evidenced fault recovery. Where net meter observations do not separate device and support, use the combined dry-room electricity row. Use actual temperature traces for changes in state.

- Selected flow: Electricity for the dry sauna heater
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `nvrc-rules`; `harvia-club`; `harvia-duty`

###### Electricity for dedicated dry sauna mechanical ventilation (`dry_sauna_ventilation_electricity`)

Only use actual electrically driven dry-room fan energy if separately measured or disaggregated. Observe pre-opening, room use, idle and drying. Independently measure common ventilation before allocating it, and count the same circuit once.

- Selected flow: Electricity for dedicated dry sauna mechanical ventilation
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `nvrc-rules`; `vantaa-repair`

###### Electricity for dedicated dry sauna lighting (`dry_sauna_lighting_electricity`)

Identify installed fixtures, circuit and actual light operation including during cleaning. Distinguish room, shower and pool lighting. Use separately evidenced loads only when the circuit is outside an already inventoried combined meter.

- Selected flow: Electricity for dedicated dry sauna lighting
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `nvrc-pools`; `vantaa-repair`

###### Electricity for combined dry sauna circuits (`dry_sauna_combined_electricity`)

Use the measured dry-room feed as one exchange when individual circuits are inseparable. List the included heat, control, lighting and ventilation loads as applicable. Include additional disjoint plug or circuit amounts only with measured coverage.

- Selected flow: Electricity for combined dry sauna circuits
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_power`
- Sources: `nvrc-rules`; `harvia-club`

#### Outputs

##### Product flows

###### Completed visit to a shared public electric dry sauna (`completed_public_dry_sauna_visit`)

Count a qualified participant only once within the same visit when they actually use the heated dry room in a conforming operating interval and leave. Verify access and completion and record re-entry rounds separately. Bookings, aquatic admission, pool-only or steam-only use, unsuccessful entry and care work are not completed visits.

- Selected flow: Completed visit to a shared public electric dry sauna
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_visit`
- Sources: `unsd-97230`; `nvrc-rules`; `nvrc-pools`; `nvrc-delbrook`

### Process: Attributable common facility and shower services (`support`)

#### Inputs

##### Product flows

###### Electricity for shared amenities serving the dry sauna (`dry_sauna_shared_facility_electricity`)

Use only an evidenced allocation of shared access, ventilation, changing or other actual ancillary electric loads. Exclude electricity already measured for the dry room and for independently modeled water heating. Pool water circulation and steam equipment belong to their own services.

- Selected flow: Electricity for shared amenities serving the dry sauna
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_shared`
- Sources: `nvrc-pools`; `nvrc-delbrook`; `nvrc-rules`

###### Mains water for showers attributable to the dry sauna (`dry_sauna_shower_mains_water`)

Count actual eligible shower water, covering actual warm and cold water independently of heater energy. Allocate where showers serve multiple functions and record mixed and heated volumes separately. Do not duplicate water in a separately purchased hot-water process.

- Selected flow: Mains water for showers attributable to the dry sauna
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water_support`
- Sources: `nvrc-rules`; `nvrc-pools`

###### Electricity for separately measured sauna shower-water heating (`dry_sauna_shower_electricity`)

If the site supplies hot water with verified electric equipment, use attributed actual energy including evidenced storage and distribution loss. Document the water plant scope. Use separately purchased thermal energy for its demonstrated disjoint share only.

- Selected flow: Electricity for separately measured sauna shower-water heating
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water_support`
- Sources: `nvrc-rules`; `harvia-duty`

###### Purchased thermal energy delivered for sauna shower-water heating (`dry_sauna_shower_thermal_energy`)

Use the actual independently metered compatible delivered heat of an upstream thermal supplier when present. Use the declared hot-water temperature and supply basis for a documented thermal reconciliation. No local electric or fuel loads are added for supplier-covered heat.

- Selected flow: Purchased thermal energy delivered for sauna shower-water heating
- Flow property / unit: Energy / MJ
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water_support`
- Sources: `nvrc-rules`; `harvia-duty`

#### Outputs

### Process: Dry sauna asset, upkeep and actual wastewater or solid waste (`care`)

#### Inputs

##### Product flows

###### Mains water for actual dry sauna surface cleaning (`dry_sauna_room_cleaning_water`)

Use measured or reconciled wet cleaning water explicitly assigned to dry-room or attributable adjoining areas. Keep water for swimming pools or deck maintenance separate. Do not invent water applied onto the heater during visitor use.

- Selected flow: Mains water for actual dry sauna surface cleaning
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `nvrc-rules`; `harvia-care`

###### Cleaning product for dry sauna bench surfaces (`dry_sauna_bench_cleaner`)

Identify actual product and concentration where used, record net formulated kg and return or dose evidence. Report actual work only. Record separately any documented different surface product if material to the study.

- Selected flow: Cleaning product for dry sauna bench surfaces
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_care`
- Sources: `harvia-care`; `nvrc-rules`

###### Installed professional electric dry sauna heater (`dry_sauna_heater_asset`)

Allocate the matched professionally installed cabinet, document covered stones or control unit and as-built scope. Keep verified historical usage and real partial replacement records. No brand or listed nameplate is assumed for Delbrook.

- Selected flow: Installed professional electric dry sauna heater
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `harvia-club`; `nvrc-parkgate`; `vantaa-repair`

###### Replacement electric sauna resistance element (`replacement_sauna_resistance_element`)

Use only verified installed parts with separate procurement scope and useful period. Record covered predecessor or successor components and avoid repeating the installed heater package. An outage or equipment quote alone does not prove a replacement occurred.

- Selected flow: Replacement electric sauna resistance element
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `nvrc-rules`; `nvrc-parkgate`; `harvia-club`

###### Replacement stone charge for the verified dry sauna heater (`replacement_dry_sauna_heater_stones`)

Identify actual mineral type and mass added or replaced. Distinguish re-stacking and reuse from stock purchase and installation. Use compatible duty or care period and avoid overlap with initial installed charge.

- Selected flow: Replacement stone charge for the verified dry sauna heater
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `nvrc-rules`; `harvia-club`; `harvia-duty`

###### Replacement timber bench board for dry sauna (`replacement_dry_sauna_bench_board`)

Use evidenced timber grade, measured weight and installed portion from an actual task. Track reused components with their own continuity. Distinguish purchased finishing and separate discarded timber if observed.

- Selected flow: Replacement timber bench board for dry sauna
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `harvia-care`; `vantaa-repair`

#### Outputs

##### Waste flows

###### Collected wastewater from dry sauna showers and cleaning (`collected_dry_sauna_wash_wastewater`)

Trace the actual applicable shower and care wastewater to the documented sewer or receiver. Reconcile separately measured streams or supported water balance and carryover losses. Retain different premises discharge, separate collected concentrate and any supported direct species release outside this identified mixed drainage exchange.

- Selected flow: Collected wastewater from dry sauna showers and cleaning
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water_care`
- Sources: `nvrc-rules`; `harvia-care`

###### Discarded stones from a dry sauna heater (`discarded_dry_sauna_heater_stones`)

Use actual mass of stones discarded or received for treatment by known material class. Preserve intact retained or reused stones in stocks, with observed transfers. Do not assume that all original stone mass is discarded at each replacement.

- Selected flow: Discarded stones from a dry sauna heater
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `harvia-duty`; `harvia-care`

###### Discarded dry sauna resistance element (`discarded_dry_sauna_resistance_element`)

Identify the withdrawn resistance element, actual scaled mass and documented final recipient. Separate a returned part for repair from discard, and include treatment only where not already covered by replacement or maintenance inventory.

- Selected flow: Discarded dry sauna resistance element
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `nvrc-rules`; `nvrc-parkgate`; `harvia-club`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `attribute_room_ready_and_failed_periods` | `completed_public_dry_sauna_visit`; `dry_sauna_heater_electricity`; `dry_sauna_ventilation_electricity`; `dry_sauna_lighting_electricity`; `dry_sauna_combined_electricity` | Assign dedicated loads directly by actual room and operating period. Keep opening preheat, controlled operation, empty and occupied intervals, readiness, attributable drying and cleaning, testing, interruptions and service recovery. Link a traceable transferred burden to a later completed visit or matching cohort once and remove it from the original pool. Keep zero-output periods and burden visible without dividing by zero. Where eligible activity is shared among materially different room or operating modes, subdivide by metered use or justified measured duty before normalization. | `nvrc-rules`; `nvrc-delbrook`; `nvrc-parkgate`; `harvia-duty` |
| `apportion_actual_common_uses` | `dry_sauna_shared_facility_electricity`; `dry_sauna_shower_mains_water`; `dry_sauna_shower_electricity`; `dry_sauna_shower_thermal_energy`; `collected_dry_sauna_wash_wastewater` | Isolate actual dedicated circuits and water branches. Allocate residual shared change, shower, entry and climate-control loads by all service beneficiaries and a physical driver suited to the resource, such as observed shower volume or matched occupancy-time or serviced area-time. Record jointly served users without assigning one person's same use to multiple purposes. Check split and explicit unassigned remainder against common totals. Unrelated steam and pool loads remain outside. The admission price, purchased pass quantity and building size alone do not assign use. | `nvrc-pools`; `nvrc-rules`; `nvrc-delbrook`; `nvrc-fees` |
| `allocate_life_and_upkeep` | `dry_sauna_heater_asset`; `replacement_sauna_resistance_element`; `replacement_dry_sauna_heater_stones`; `replacement_dry_sauna_bench_board`; `dry_sauna_room_cleaning_water`; `dry_sauna_bench_cleaner`; `discarded_dry_sauna_heater_stones`; `discarded_dry_sauna_resistance_element` | Use installed asset boundaries, previous and expected use and actual attributable current duty divided by comparable whole-life duty. Assign identified repair components and major renewal over their evidenced effective duty. Keep retained assets and reused stones in the installed inventory and use actual ordinary task quantities over compatible supported operation. Count separate treatment only outside already inclusive equipment or maintenance coverage. | `harvia-club`; `harvia-care`; `harvia-duty`; `nvrc-parkgate`; `vantaa-repair` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_visit` | room | eligible actual shared dry-room visits | de-identified room occupancy observations, authorized program and incident log | room ID, admission entitlement, unique visit match, actual entry and final exit, rounds and dwell, room heat conditions, staff closure, evacuation, failed or changed mode, cancellation and linked continuation | Link anonymous arrival and departure to the same eligible dry-room use and contemporaneous service conditions. Use verified counter or observation and stratified sampled outcomes where complete census is unavailable. Report sampling representation and uncertainty. | item; min; h; °C | each visit or verified representative interval by room/thermal status | cohort and its actual preheat, visit intervals and post-use, with eligible continuation | physical dry room, not aquatic lobby as count boundary | per reference flow | match of actual use and finish, operating log and observation coverage |
| `cp_power` | room | heater and disjoint dry-room power | calibrated interval meter, circuit and actual state register | equipment and circuits, eligible electricity mix, kWh or real W, timestamps, set point and actual temperature, opening, preheat, occupied and unoccupied hold, shutdown, ventilation and light status, maintenance, faults and recovery | Record disjoint meter intervals or real power and elapsed time by verified state. Log thermostat demand separately from actual heat or power and distinguish control, heater, fan and lights. Compare child and parent values and disclose combined whole-room feeds or unassigned residual. | kWh; W; h; °C | each metered interval or demonstrated matched state sample | representative operating, no-output and upkeep intervals | assessed room and actual metered connections | per reference flow | meter scope and calibration, logs for state, room conditions and actual timing |
| `cp_shared` | support | common facility demand actually serving the assessed dry room | utility and load scope, design boundaries and actual utilization measurements | common parent load, separately measured room or steam and pool branches, served zone and actual service roles, measured shared drivers by beneficiary, duration and area, unassigned use | Check floor or mechanical boundary against meters, select causal physical driver, and reconcile eligible shared amounts and scope for all beneficiaries. If relevant ventilation or heat recovery serves other zones, record physically separated flows and matches. | kWh; person-h; m²·h | each applicable period or verified sampled common activity | compatible to actual served dry-room cohort and the shared facility's other service states | demonstrated common aquatic support and other areas only for valid share | per reference flow | actual meters, responsibility drawings, common activity denominator and allocation check |
| `cp_water_support` | support | dry_sauna_shower_mains_water; dry_sauna_shower_electricity; dry_sauna_shower_thermal_energy | Shower supply and heating meter ledger | Shower branch, actual flow and meter/interval IDs, purchased mains water, separate local kWh or heat meter readings, inlet/outlet temperature and users, utility coverage | Measure attributable actual shower supply and electricity or purchased heat. Reconcile parent water/energy branches by meter and interval and count each source once; link discharge to the drainage ledger using the branch and period. | L; kWh; MJ; °C | For each attributable shower use or matched water and heating meter interval. Where use is sampled, verify representation by shower branch and operating state. | From opening to closing for the matched dry-room cohort, including normal operation and closed or cleaning intervals where they affect a shared branch, and material hot-water storage changes | Actual dedicated or shared showers serving the assessed dry room, with mains inlet or branch meters, local electrical supply or metered purchased heat, and inlet and outlet temperature points | per reference flow | Verified source and provider scope, calibrated branch meters and temperature instruments, timed readings and representative observations linked to the served users. Reconcile shared water and heat to the parent readings, distinguish heat delivered from the energy already metered for it, and link the water to the drainage record. |
| `cp_water_care` | care | collected_dry_sauna_wash_wastewater | Collected wastewater and drainage record | Drain/branch ID, observation interval, actual direct and collected discharges, measured volume or evidenced balance, source contributions and final receiver | Trace actual treated or collected discharge to the drainage boundary; reconcile shower and cleaning inputs, retained moisture and losses by matched branch/interval. Exclude unrelated drains and avoid a second record for plumbing-internal transfer. | L; kg | At every recorded shower or cleaning drainage interval and actual collection or receiver handoff. Document coverage and representativeness where discharge is observed by sampling. | Over the same opening-to-closing and cleaning or remedial windows as showers and care, including drainage during closure and any opening or closing retained water that materially changes the balance | Verified shower and dry-room care drains and any causally attributable shared branch, at the actual outfall or collection/transfer boundary and confirmed treatment receiver | per reference flow | Dated drain and interval IDs, calibrated discharge readings or a documented balance matched to shower and cleaning records, stock and loss reconciliation, and verified connection or collection and treatment receipt. Confirm unrelated drains and internal transfers are excluded. |
| `cp_care` | care | measured actual water and cleaners for care | job and stock receipt, dosage verification and care-room schedule | actual room, task timing, chemical identity and safety data sheet, formulated material, water use, dilution water separately accounted once, retained liquid, spills and capture or discharge | Record dated work, measured water and weighed or reconciled material. Cross-check wastewater with cp_water_support; cp_water_care, distinguish unrelated pool and deck cleaning and condition separate concentrated waste or actual species release on physical evidence. | m3; kg; h | each task or representative care event with recorded coverage | cleaning and remedial activities matched to the appropriate reporting interval | assessed room and causally attributable associated shared spaces | per reference flow | job, product and stock record, actual water, treatment and recovery where relevant |
| `cp_asset` | care | installed heater, replaceable elements, stones/bench and treatment | asset procurement and as-built list, work orders and waste recipient | actual cabinet model, initial and current contained parts and stones, commissioned assets, replacements, serial or local ID, historical and forecast comparable lifetime duty, actual hours and repair dates, reused pieces, discarded material weights and destinations | Verify the installed and renewed asset and supplier coverage, assign actual compatible utilization across recorded history and evidenced remaining duty, and reconcile parts stocks. Weigh discarded items or use matched receiving weights with separate treatment and no prior-service duplicate. | kg; item; h; cycles | each installation, repair, change or retirement and reporting reconciliation | full lifetime reference and eligible period duty including historic use | verified dry room or actual repair and receiver locations | per reference flow | site asset and job file, effective duty, stock movements and waste receipts |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_completed_visits` | `completed_public_dry_sauna_visit` and each attributable exchange | N equals unique actual completed participant visits in the matched assessed cohort. Count multi-round use in the same visit once and sum its actual occupied room minutes separately. Stratify any sample by operating conditions and record evidenced expansion and uncertainty. For N positive divide each compatible attributed physical quantity by N. Report zero-output burdens or documented eligible transfer separately. | cp_visit; actual reporting cohort and room histories | one completed dry sauna visit and attributed amounts per completed visit | `nvrc-rules`; `nvrc-pools`; `nvrc-delbrook`; `nvrc-parkgate` |
| `meter_states_and_site_shares` | `dry_sauna_heater_electricity`; `dry_sauna_ventilation_electricity`; `dry_sauna_lighting_electricity`; `dry_sauna_combined_electricity`; `dry_sauna_shared_facility_electricity` | Sum disjoint measured interval kWh or real W times actual state hours divided by 1,000. For shared residuals multiply eligible parent kWh after direct allocations by the ratio of the dry room's measured driver to the same driver summed across all beneficiaries. Reconcile allocated and unassigned heating, fan and lighting once. If heat captured by another service is actually documented, preserve that physical transfer with boundary and meter compatibility. Record no generic energy saving or credit. | cp_power; cp_shared; cp_visit; synchronized operating states | kWh per completed visit with disjoint meter scope and energy reconciliation | `nvrc-rules`; `nvrc-pools`; `harvia-duty`; `harvia-club` |
| `balance_water_thermal_and_care` | `dry_sauna_shower_mains_water`; `dry_sauna_shower_electricity`; `dry_sauna_shower_thermal_energy`; `dry_sauna_room_cleaning_water`; `dry_sauna_bench_cleaner`; `collected_dry_sauna_wash_wastewater` | Use actual hot-water mass times water heat capacity on the declared units times measured temperature increase only for compatible thermal estimation, and document actual losses, storage change, sources and provider scope. Do not add generated heat to the measured energy input for that same heating. As a separate water balance reconcile water supply and opening stock with net wastewater collected, material evaporation and retained/transfer quantities and closing stock at the same physical boundary. Distinguish intermediate user and cleaning use for allocation without subtracting it again. Separate environmental releases only with identified composition, route and quantity. Sum actual eligible cleaner use and divide each attributed quantity by N. | cp_water_support; cp_water_care; cp_care; cp_shared; cp_visit; fluid and meter boundaries and actual receivers | m3, kWh or MJ and formulated kg per completed visit, with verified route and balance | `nvrc-rules`; `harvia-duty`; `harvia-care` |
| `calculate_current_asset_and_treatment_share` | `dry_sauna_heater_asset`; `replacement_sauna_resistance_element`; `replacement_dry_sauna_heater_stones`; `replacement_dry_sauna_bench_board`; `discarded_dry_sauna_heater_stones`; `discarded_dry_sauna_resistance_element` | Multiply verified item or material input by period duty assigned to the service divided by total compatible effective duty across actual and evidenced future uses. Assign routine replacement only on actual installed quantities where life differs from the heater assembly. For separately modeled retirement attribute compatible actual withdrawn and treated mass on the associated equipment's life basis, once outside already inclusive repair or equipment inventories. Reconcile retained and returned material and divide attributed quantities by N. | cp_asset; cp_visit; work orders and source or receiver boundaries | fractional asset items, input and treated material kg per completed visit | `harvia-club`; `harvia-care`; `harvia-duty`; `nvrc-parkgate`; `vantaa-repair` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `actual_qualifying_dry_room_activity` | `completed_public_dry_sauna_visit` | Verify actual dry-room operation and entry/exit of eligible visitors, with matched mode, temperature and use interval, without substituting common admission, steam-room or pool use. Record reruns, failures, sampling and no-output periods. | Site classification and current room rules, observation, occupancy and room state records |
| `scope_matched_utility_and_service_evidence` | room, support and care exchanges | Document distinct submeter coverage, common drivers, actual water and heat balances, maintenance and effective asset life, treatment, and unmeasured or unresolved sources. Verify that home/nameplate and public historical examples are not used as actual values. | Meter and position or room data, facility utility and waste records, stock and operation/work orders |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_room_and_visit` | `completed_public_dry_sauna_visit` | Require identifiable electric dry room, non-medical shared public access, actual entry in eligible room conditions, completed visit and separation of repeat rounds, shutdown and non-output work. Disallow substitution with general facility admissions, any steam-room visit or a private session. | `unsd-97230`; `nvrc-pools`; `nvrc-rules`; `nvrc-fees`; `nvrc-delbrook` |
| `validate_heat_allocation_and_meter_coverage` | `dry_sauna_heater_electricity`; `dry_sauna_ventilation_electricity`; `dry_sauna_lighting_electricity`; `dry_sauna_combined_electricity`; `dry_sauna_shared_facility_electricity`; `dry_sauna_shower_electricity`; `dry_sauna_shower_thermal_energy` | Check state boundaries, avoid same kWh for a whole feed and component, and reject a false displacement credit or assumed shared proportion or seasonal default based solely on ratings. Verify compatibility of district or purchased heat, own electrical heat, and any common fractions before calculating. | `nvrc-rules`; `nvrc-pools`; `nvrc-parkgate`; `harvia-duty`; `harvia-club` |
| `validate_material_receiver_and_waste` | all water, asset, maintenance and waste exchanges | Demand actual identities and applicable equipment lifetimes, separate cleaning from shower flows where metered, document any unknown balance and treatment route, and show separately modeled receiver and reused parts. Reject conjectural cleaning, water ladling values or routine replacement doses inferred from household guidance. | `nvrc-rules`; `harvia-care`; `harvia-duty`; `nvrc-parkgate`; `vantaa-repair` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Attributional physical model of a completed non-medical visit to a shared public electric dry sauna. |
| allowed_use | Comparable use with matched local dry-room conditions and declared public access, real visit duration and occupancy, compatible site and shower support and equipment life. |
| excluded_use | All-facility entry including pools or steam bath, smoke or wet heating, private rental, unrelated spa amenities and clinical therapy. |
| required_metadata | Room and site, actual electrical heat/other circuits and state periods, local use and thermal conditions, uninterrupted or retained failures, metering, shower and common scope, materials and real fate. |
| required_quality_disclosure | Availability and repair states, incomplete visits and major mode changes, use sampling, utility and common allocation and report period, real asset history and conditional material or disposal gaps. |
| update_trigger | Change in tiered access, heating or humidity route, equipment replacement or supply/ventilation, measurement boundary, shared scope or real facility treatment. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-97230 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, p. 532, 97230. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Physical well-being includes sauna and steam bath services, and excludes medical treatment. The selected scope is a public electric dry-room service.  |
| nvrc-pools | extension_guidance | NVRC, Pools, Delbrook and facility table under Waves, lanes, dry saunas, whirlpools & more! https://www.nvrc.ca/pools | Real named public facility with separate dry sauna and steam room rows. Published admission is not visitor use, thermal state or electrical measurement.  |
| nvrc-rules | extension_guidance | NVRC, Follow the rules to keep our aquatic facilities clean & safe, Respect the equipment and Keep it clean and safe. https://www.nvrc.ca/notices-events-blog/whats-new/follow-rules-keep-our-aquatic-facilities-clean-safe | Identifies dry rooms, electric elements and prohibition of water poured over sauna stones, and describes common showers and site sanitation. Pool hosing is not evidence of actual dry-room cleaning water.  |
| nvrc-fees | extension_guidance | NVRC, Fees effective January 5, 2026, swimming and Active/Flex admission. https://www.nvrc.ca/programs-memberships/register-program/fees | Facility-level entitlement. Pool entry and user categories do not establish dry-room use or specific sauna charge.  |
| nvrc-delbrook | extension_guidance | NVRC, Delbrook hot tub closed. https://www.nvrc.ca/notices-events-blog/notices/delbrook-hot-tub-closed | Documented maintenance outage of hot tub while sauna, steam room and pools remain open. Activities and operating states are distinct.  |
| nvrc-parkgate | extension_guidance | NVRC, Parkgate steam room is now open. The sauna remains closed. https://www.nvrc.ca/notices-events-blog/notices/parkgate-steam-room-now-open-sauna-remains-closed | Parkgate sauna heater replacement awaiting delivery, separate steam-room reopening, and Delbrook designated among actual alternative dry-room sites. No equipment model or measured loss assumed.  |
| harvia-duty | extension_guidance | Harvia, FAQ about the energy consumption of sauna bathing, sections 1–2 and 4. https://www.harvia.com/en-US/ideas-and-trends/sustainability-and-safety/faq-about-the-energy-consumption-of-sauna-bathing/ | Thermostatic element cycling, heating of air and fabric, stones and maintenance. Home-duration, duty assumptions, comfort and electrical consumption examples are not public use values.  |
| harvia-club | handbook | Harvia, Club K15G professional heater, HRKG150400, Technical Features and Weights. https://www.harvia.com/en/products/HRKG150400/club-k15g-150-kw-steel | Illustrative commercial electrical heater, external controller and stone inventory. No evidence that Delbrook installed this unit or used its specification values.  |
| harvia-care | extension_guidance | Harvia, 5 sauna maintenance tips, steps 2–5. https://www.harvia.com/en/ideas-and-trends/inspiration/5-sauna-maintenance-tips/ | Examples of actual bench treatment, cleaner, re-stacking or renewal of stones, and bench upkeep. Study task and materials must be recorded.  |
| vantaa-repair | official_guidance | City of Vantaa, Kuusijärvi electric sauna refurbishment, planned scope and superseded schedule. https://www.vantaa.fi/en/topical/news/summer-season-passes-will-not-be-sold-kuusijarvi-electric-saunas-due-renovation | Different public electric site with heater, washroom, ventilation and lighting renewal scope. Verify actually installed assets. Do not transfer the planned reopening date or the equipment quantities.  |
| kuusijarvi-access | extension_guidance | Cafe Kuusijärvi, Saunat, Sähkösaunat. https://www.cafekuusijarvi.fi/saunat/ | Nearby public electric route with distinct ticket, shower and change facilities, and separately accessed smoke rooms. It does not establish NVRC dry-use rules or actual duration.  |
