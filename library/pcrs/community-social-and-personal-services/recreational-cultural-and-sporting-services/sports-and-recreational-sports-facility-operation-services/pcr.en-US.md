---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.sports-and-recreational-sports-facility-operation-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Public drop-in lap swimming in an indoor heated pool

## 1. Scope and Applicability

Apply to a pool operator providing one actual public drop-in lap-swimming visit in an assigned lane of an indoor, heated, recirculating public swimming basin. The lane must be open and in its declared operating condition and the participant must actually swim in it during the visit. General daily admission, use of a pass or reservation, and a documented physical entrance to the building are distinct events. Record the public swimmer once after the qualifying use has ended. Returning to the same or another eligible lane within that visit does not add an item.

Include attributable basin operations, pool hall and changing facilities, operator supervision and cleaning, make-up water, treatment and heating/air systems, and attributable readiness outside public hours. Exclude club-only periods, competition and training provision, swimming lessons, other leisure uses such as a whirlpool or play basin, spectators as outputs, fitness and retail, and access to property alone. Keep physical consumption serving those other uses separate or allocate documented shared loads among all beneficiaries. Do not use a published schedule or the purchase of a pass as measured attendance. (unsd-pool-operation, portland-lap-schedule, portland-heated-config, sport-england-pool-services)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.sports-and-recreational-sports-facility-operation-services |
| classification_refs | CPC 3.0 `96520` Sports and recreational sports facility operation services (narrower). |
| covered_products | Actual public drop-in lane swimming access in an operating indoor heated recirculating pool. |
| excluded_products | Property management, sports event organization, club/team training, instruction, aquatic play, spa use or other facilities without actual public lap swimming. |
| representative_product | Public self-directed swimming in a marked lap lane with monitored water conditions at a municipal indoor pool. |
| production_route | Maintain and prepare basin and facility, allocate open lane space, admit and observe actual swimmers, reconcile operation and closure. |
| market_state | Actual completed individual visit, paid or free including verified redemption of eligible multi-entry passes. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One person actually uses an assigned public drop-in swim lane in one indoor heated pool during one completed visit. |
| How much | One completed actual qualifying swimmer visit. Swum lengths, lane-hours, visitor-hours and issued or scanned passes are recorded separately. |
| How well | Actual lane availability, pool operator release and measured service conditions including water temperature and condition class correspond to declared ordinary public lane swimming. Record the facility's criteria and excursions or closures. No default laps, temperature, time or chemical parameter is prescribed by this PCR. |
| How long or cycle | From the qualifying participant's admission to the declared lap-swim visit to closing of its actual use. Include pre-opening, changing/shower and closing activities attributable to the matching service period, with measured standby and readiness linked to the cohort they support. |
| reference_flow_link | `completed_public_lap_visit` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed public drop-in lap-swimming visit in an indoor heated pool |
| Reference flow property | Number of items (01846770-4cfe-4a25-8ad9-919d8d378345) |
| Reference unit group | Units of items (5beb6eed-33a9-47b8-9ede-1dfe8f679159) |
| Reference unit | item |
| Required qualifiers | Facility and basin ID; indoor heated recirculating basin and actual water temperature and status; declared public lane layout and concurrent uses; actual admission and wet use and deduplication method; actual open hours with swim time and closures; heat source and plant or air and utility boundary; period and treatment and allocation coverage. |

Ground a qualifying swim in checks of actual lane use, using a visit-level record or weighted reconciled observation. A no-show, non-swimming attendant or visitor, closure before lane use, or visit only to a lesson, spa, club or fitness activity does not count. Ending earlier than planned still qualifies when the declared public lane was actually used in the required operating condition. Record the duration or range of actual used time as a qualifier.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_wet_visits | Qualifying public swimmer visits | Number of items | item | Count each completed actual wet visit once. Keep scheduled slots, facility entrances, attendance in other activities and actual swimmer-hours separate. |
| m_heat | Electrical supply, useful heat and fuels | Energy | kWh or MJ by carrier | Record grid purchase, fuel on its verified energy basis and purchased heat as distinct inputs. Measure useful heat at the receiving branch and distinguish internally recovered heat. Convert 1 kWh = 3.6 MJ only when changing units. |
| m_water | Fresh make-up, circulation and discharges | Volume | m³ | Meter purchased water and physically distinguish recirculation, backwash, splashes returned to the tank, leakage and atmospheric evaporation, and recoveries. Recirculation is an internal activity, measured once for energy and treatment, not fresh water withdrawal. |
| m_mass_assets | Chemicals, media, reusable assets and waste | Mass or number of items by exchange | kg or attributable item-equivalent | Document actual purchased material and assay where relevant. Weigh discharges when linked inventory requires net mass and account for installed full asset counts via all-user life. Do not equate product solution mass with active chemical mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One declared heated indoor pool and its recirculation system with operator-controlled conditions, assigned public lane space, posted opening window and corresponding observation and physical supply coverage. |
| starting_condition_role | Basin, building and service readiness prerequisites for qualified paid or free public access. |
| product_classification_scope | Actual public drop-in lane-swimming facility operation and access within CPC 96520. |
| recursive_input_rule | Link external energy, water, treatment products, applicable building/plant lifetime burden and downstream disposal once by actual route and beneficiary share. |
| upstream_dataset_requirement | Match actual utility carrier, local supply technology and time, plant equipment, exact aqueous chemical specifications and treatment. Confirm electricity, purchased heat and recovery coverage before linking. |
| disclosure | Disclose actual lane users, pool condition with times, basin and ancillary spaces, service and meter/heat topology, shared baseload and marginal use and omissions/uncertainty. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| b_wet_plant | Basin operation and environmental readiness | Include the attributable pumping and water treatment circulation, disinfectant, make-up water, heat and any shared dehumidification or ventilation that sustains the eligible basin. Include holding heat, routine standby, water-quality control and closing/reset work during the matching cohort even when no swimmer is in the water. Record actual on/off and cover states and physically compatible end-of-life treatment. | sport-england-pool-services; doe-pool-efficiency; seattle-municipal-recovery |
| b_visit_support | Reception, supervision and ancillary services | Include actual designated pool reception and monitoring, lighting, attributable changing and shower or sanitation use, cleaning and applicable plant or structure life share for public lap use. Only the physically supported portion of common building, public lobby and utility resources belongs here, including where supplied by a different facility operator. | portland-lap-schedule; portland-heated-config; ec-pef-pool-allocation |
| b_other_uses | Other pools and operating services at the site | Separate the actual plant and water branches of spa, play and teaching basins, indoor sports spaces, club and event use and spectators. They are distinct beneficiaries of any common water circuit, building heating or ventilation or changing assets. Outside transport and personally owned swimming equipment are excluded. Any onsite treatment, remote washwater treatment and recovery is covered only once. | sport-england-pool-services; portland-pool-refurbishment; ec-pef-pool-allocation |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| condition_public_pool | Condition and maintain water and pool hall | required | Attributable basin, water, thermal and ventilation readiness, including timed standby and replenishment. | foreground_production | Attributed exchanges per eligible completed swim. |
| deliver_public_lap_access | Admit actual swimmers and operate supporting spaces | required | Identify public designated lanes and directly attributable attendant/ancillary facilities and actual visits. | foreground_production | `completed_public_lap_visit` |

The process cards represent each physically distinct exchange separately. For other actual energy carriers, disinfection chemistries, filter media, conditioning equipment and treatment routes, add one documented exchange per material or service. If a purchased utility or maintenance dataset contains the applicable activity, add only verified uncovered components or use a complete disjoint reconstruction. Keep recovered heat, recirculated water and collected on-site condensate as internal balances unless they actually cross the declared boundary under their real identities.

### Process: Condition and maintain water and pool hall (`condition_public_pool`)

#### Inputs

##### Product flows

###### Grid electricity for basin plant and pool-hall air (`pool_plant_grid_electricity`)

Use measured kWh for the attributed circulating pumps, filtering or dosing, cover drive, onsite heat pumps and pool-hall air-handling/dehumidification branches. Resolve shared components first and record open, covered and standby modes. Do not count pool heat or air-side recovery as another purchased input.

- Selected flow: Purchased grid electricity for indoor pool plant
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_pool_plant_grid_electricity`
- Sources: sport-england-pool-services; seattle-municipal-recovery; doe-pool-metering

###### Natural gas burned for pool system (`pool_boiler_gas`)

Use when an onsite boiler actually burns metered gas to provide heated pool-system service. Convert to the documented lower heating value basis and allocate actual incoming fuel against heat delivered at receiving branches, including the documented shares of room or other pool duties. Account for boiler losses and direct emissions once.

- Selected flow: Natural gas delivered to indoor pool boiler
- Flow property / unit: Energy / MJ
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_pool_boiler_gas`
- Sources: seattle-municipal-recovery; sport-england-pool-services; ec-pef-pool-allocation

###### Potable make-up water for eligible basin (`pool_makeup_water`)

Capture actual fresh fills and make-up to the eligible basin, attributed to operating, stock and loss terms. Separate automatic recirculation and internal reuse. Treat alternative water sources distinctly if they are actually used.

- Selected flow: Purchased potable make-up water for indoor pool basin
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_pool_makeup_water`
- Sources: sport-england-pool-services; doe-pool-efficiency; doe-pool-metering

###### Purchased sodium hypochlorite solution (`sodium_hypochlorite_solution`)

Record metered, or stock-reconciled, net actual commercial solution used only when the operator verifies this product. Retain supplier concentration and mass-basis data. If reporting active mass, explicitly convert and use compatible inventory; do not count both solution and active content as inputs. A salt/chlorine generator requires its own measured electricity and physical input identities.

- Selected flow: Aqueous sodium hypochlorite solution for pool treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_sodium_hypochlorite_solution`
- Sources: sport-england-pool-services; ec-pef-pool-allocation

###### Installed swimming-pool sand filter asset (`pool_sand_filter`)

Use the equipment record only when the actual plant includes this tank type. Attribute the vessel and included parts by verified full-life service and allocate any shared work by circuits. Cover any replaceable media separately only when absent in the linked full-life inventory. Do not infer the replacement technology from a historical change notice.

- Selected flow: Reusable pressure sand filtration vessel for indoor pool
- Flow property / unit: Number of items / item
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_pool_sand_filter`
- Sources: portland-pool-refurbishment; sport-england-pool-services; ec-pef-pool-allocation

#### Outputs

##### Waste flows

###### Discharged filtration backwash (`pool_backwash_effluent`)

Use measured net discharged backwash from the applicable system. Record service interval, measured mass or volume and characteristics required by the actual treatment supplier. Do not count internally reused washwater or returned flows as discharged. Keep other pool drains or showers separate when they are different supported exchanges.

- Selected flow: Indoor pool water-treatment backwash effluent
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_pool_backwash_effluent`
- Sources: sport-england-pool-services; ec-pef-pool-allocation

###### Spent sand filtration media (`spent_pool_filter_sand`)

Record only verified replacement of exhausted sand and its actual handling. Determine the mass basis used by the receiving dataset and document moisture if required. Do not count treatment twice if included in a matched filter life-cycle or maintenance dataset.

- Selected flow: Discarded swimming-pool filtration sand
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_spent_pool_filter_sand`
- Sources: sport-england-pool-services; portland-pool-refurbishment; ec-pef-pool-allocation

##### Elementary flows

###### Fossil CO₂ from fuel used in an onsite pool boiler (`pool_boiler_fossil_co2`)

Include only verified attributable direct fossil combustion emissions, using applicable measured or derived fuel carbon evidence. Use the same verified support split as the fuel. If a linked combustion inventory contains the same release, use it once and retain this row as an observation without adding a duplicate exchange.

- Selected flow: Carbon dioxide, fossil, emission to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_pool_boiler_fossil_co2`
- Sources: seattle-municipal-recovery; ec-pef-pool-allocation

###### Net pool water vapor leaving to air (`evaporated_pool_vapor`)

As a physical water balance, record measured or validated evaporation and distinguish actual net vapor released from captured condensate and liquid drains. If the chosen inventory represents atmospheric water, apply only the verified outflow once. Never treat evaporation as the entire unexplained make-up difference without testing leaks, staff use and stock levels.

- Selected flow: Water vapor released to ambient air from heated pool
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_evaporated_pool_vapor`
- Sources: doe-pool-efficiency; seattle-municipal-recovery; sport-england-pool-services

### Process: Admit actual swimmers and operate supporting spaces (`deliver_public_lap_access`)

#### Inputs

##### Product flows

###### Electricity for attributable admission and ancillary space (`lap_support_electricity`)

Use attributable access lighting, operations and changing-room loads on branches not yet represented in the basin plant inventory. Include shares of shared spectator or lobby facility demand only as evidenced. Separate district heat or fuel where used and track delivered heat by consumer as an internal record.

- Selected flow: Purchased grid electricity for indoor pool access and changing facilities
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_lap_support_electricity`
- Sources: sport-england-pool-services; portland-heated-config; doe-pool-metering

###### Potable water in public swim changing facilities (`changing_mains_water`)

Measure and attribute shower, restroom and assigned cleaning supply once. Keep this measure disjoint from tank make-up and divide shared fixtures using measured duty or use when applicable. Equivalent hot water receives its own heat through the actual plant records.

- Selected flow: Municipal potable water supplied to pool changing facilities
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_changing_mains_water`
- Sources: sport-england-pool-services; portland-heated-config; doe-pool-metering

#### Outputs

##### Product flows

###### Completed actual public lap swim (`completed_public_lap_visit`)

Report one for a person actually swimming in an open designated lap lane during one visit. Verify operator access, actual swim and completion; repeated scans or lanes do not add an item.

- Selected flow: Completed public drop-in lap-swimming visit in an indoor heated pool
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_completed_public_lap_visit`
- Sources: unsd-pool-operation; portland-lap-schedule; portland-heated-config

##### Waste flows

###### Changing-room sanitary wastewater (`changing_sanitary_effluent`)

Use actual drain or balanced eligible changing space sewer volume, excluding evaporation, recovery or spills directed to another route. Keep treatment separate from backwash unless joining a verified combined boundary while retaining component balances.

- Selected flow: Domestic-style wastewater from public pool changing facilities
- Flow property / unit: Volume / m³
- Amount rule: Attributed measured or calculated exchange amount per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_changing_sanitary_effluent`
- Sources: sport-england-pool-services; doe-pool-metering

## 7. Allocation and Co-product Handling

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| a_tank_controls | Distinct basins, tanks and building circuits | Assign directly measured potable fills, filtration cycles and treatments to their actual basin/service. Keep separately piped whirlpools, teaching or play basins, closed competition or clubs and building uses out of public lane inputs. At shared plants first isolate disjoint branch loads and then allocate only the reconciled residual to supported beneficiaries. Keep first-hand coverage of facility and outsourced assets, and use a supplier model plus verified omissions or a complete disjoint reconstruction of the service. | portland-lap-schedule; portland-pool-refurbishment; sport-england-pool-services; ec-pef-pool-allocation |
| a_shared_baseline | Idle and concurrent use and support loads | Use tank-specific heat and flow or airflow measurements to isolate standby and occupied duties. In a shared tank, operating readiness serving simultaneous uses can be assigned by actually reserved water area-time or usable lane capacity-time with a documented physical relationship. Where differently heated tanks or room loads share a system, use measured delivered heat, ventilation flow and performance or verified matched plant weights. Allocate use-driven increment such as shower water or bather-related replenishment by observed actual behavior and a validated physical driver such as bathers or swimmer-hours by user class. Keep closed and plant start-up intervals in the measured readiness cohort, with each service and non-lap use maintaining its documented contribution. Do not use ticket counts for all mixed loads. | sport-england-pool-services; portland-lap-schedule; doe-pool-metering; ec-pef-pool-allocation |
| a_cohort | Reporting windows, brief closures and lost admissions | Log actual prep and reset, closure readiness, failed operations and repairs by basin and mode. Record zero eligible swims for no-use visits or blocked sessions. Include attributable routine work in the same comparable service cohort when served. Carry unfinished work by job to the cohort or asset life receiving it once. Separate unrelated exceptional restoration, unserved activities or other facility reassignments. If no completed eligible visits occur, report activity and unavailable normalization. Do not use a paid reservation or wrong season as its denominator. | portland-lap-schedule; seattle-municipal-recovery; ec-pef-pool-allocation |
| a_life | Building, basin and plant life-cycle portions | Record physical supports by asset, ownership, use, actual service life to date and supported remaining life. Assign matched meaningful service units such as allocated vessel capacity or use hours, surface- or conditioned area-time and actual circulation or air-handling capacity, depending on the asset's causal function. Include all beneficiaries across time, allocate maintenance/refurbishment and treatment once and disclose future residual share and sensitivity. At confirmed retirement all assigned life shares across beneficiaries and periods sum to 1. A replacement project or facility cost is not an operating factor. | portland-pool-refurbishment; sport-england-pool-services; ec-pef-pool-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_pool_plant_grid_electricity | condition_public_pool | pool_plant_grid_electricity | Interval meter or matched device state | Meter/submeter kWh, actual basin and HVAC service scope, machine state/power and recovery source, covered and operating intervals | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_pool_boiler_gas | condition_public_pool | pool_boiler_gas | Traceable order or supplier record | Gas meter/read and energy basis, boiler run, delivered heat branches, efficiency scope and any other beneficiaries | Reconcile original site/activity or supplier measurements with the unique job and boundary. | MJ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_pool_makeup_water | condition_public_pool | pool_makeup_water | Traceable order or supplier record | Fill/make-up connection, initial/closing water level, actual fill m³ and periods, known leaks, overlap and reuse | Reconcile original site/activity or supplier measurements with the unique job and boundary. | m³ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_sodium_hypochlorite_solution | condition_public_pool | sodium_hypochlorite_solution | Traceable order or supplier record | Chemical role/batch, as-supplied assay and density if needed, feed meter or opening/closing amounts and receipts, assigned basin | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_pool_sand_filter | condition_public_pool | pool_sand_filter | Traceable order or supplier record | Asset identifier and design, circuits and service period, actual materials and included media, elapsed service and remaining life by beneficiary | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Job window and all-user life | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_pool_backwash_effluent | condition_public_pool | pool_backwash_effluent | Traceable order or supplier record | Backwash job/time, measured volume and tank line, chemical condition, receiving route, recaptured fraction and treatment coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | m³ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_spent_pool_filter_sand | condition_public_pool | spent_pool_filter_sand | Traceable order or supplier record | Filter change order, actual media and damp/dry measured mass, collection and destination, linked treatment coverage | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_pool_boiler_fossil_co2 | condition_public_pool | pool_boiler_fossil_co2 | Traceable order or supplier record | Actual fuel reporting and heat split, direct emission/fuel carbon basis and confirmation of emissions in linked inventory | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_evaporated_pool_vapor | condition_public_pool | evaporated_pool_vapor | Traceable order or supplier record | Humidity/airflow or validated basin mass balance, cover condition and water level, condensation recovered/removed and leakage detection | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kg | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_lap_support_electricity | deliver_public_lap_access | lap_support_electricity | Interval meter or matched device state | Front and back branch IDs, intervals and kWh, ancillary or joint load scope and physical allocation, assurance of no shared duplication | Reconcile original site/activity or supplier measurements with the unique job and boundary. | kWh | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_changing_mains_water | deliver_public_lap_access | changing_mains_water | Traceable order or supplier record | Municipal supply meter, changing fixture or branch usage and limits, organization of pool-shower shared support, actual cohort | Reconcile original site/activity or supplier measurements with the unique job and boundary. | m³ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_completed_public_lap_visit | deliver_public_lap_access | completed_public_lap_visit | Traceable order or supplier record | Visit and lane time/id, actual observed swim entry/completion, public use category rather than club/lesson, deduplication and closures | Reconcile original site/activity or supplier measurements with the unique job and boundary. | item | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |
| cp_changing_sanitary_effluent | deliver_public_lap_access | changing_sanitary_effluent | Traceable order or supplier record | Drain or measured supply balance, sanitary routing, service periods and actual downstream treatment | Reconcile original site/activity or supplier measurements with the unique job and boundary. | m³ | Each sustained interval, activity or asset event | Effective service boundary including covered closure | Actual service site, operator or supplying facility | per reference flow | Timestamped and traceable evidence and no overlap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_actual_visit | Actual public lane swim count | N is the sum of distinct completed actual public lap visits across mutually exclusive venue/basin and operating session strata. Reconcile entry or redemption, actual public lane use and visit completion through protected session-level records or a representative joint sample of actual venue entrants and observed swimming. Deduplicate repeat scans and lane changes. For sample estimation, use verified actual eligible session entrants and mutually exclusive observation weights for who actually swam and completed, including free users. Do not multiply independently assumed shares or infer dry-to-wet participation from pass counts. When N > 0 divide each attributed exchange from the same service cohort by N. | Documented eligibility and physical use, anonymous visit/pass observations, sport calendar/facility conditions and reporting horizon | item of actual qualifying public lap swimming per defined site/period, and N for normalization | unsd-pool-operation; portland-lap-schedule; portland-heated-config |
| c_energy_split | Electricity, fuel and branch heat | Use separately measured delivered branch heat where available. A calibrated water-side heat meter may integrate fluid mass rate × specific heat × inlet–outlet temperature difference over the actual operating time for each delivered branch. Use applicable fluid properties and a consistent flow direction. For each actual external energy carrier, reconcile its measured input with the receiving branches it serves. Allocate conversion and distribution losses once to those branches by their metered heat delivery or a calibrated physical model. Keep each heating source and its auxiliaries separately traceable to its beneficiaries. Net out internal recovery only in gross-versus-net heat accounting, never again from already measured grid, fuel or purchased heat. Add actual heat-pump power, auxiliary HVAC and cover drive only when outside a mapped meter. Sum disjoint site intervals, separate all external carriers and normalize using N. | Meters, timestamps and branch coverage, actual temperatures and fluid flow, validated operating modes and evap/condensation and recovered heat, separately measured carrier supply | kWh or MJ of external energy by carrier per eligible visit, with separate direct emissions as applicable | sport-england-pool-services; doe-pool-metering; seattle-municipal-recovery; nist-pool-energy |
| c_water_balance | Basin and facility water balance | At each basin reconcile opening water plus metered inflows with closing water plus mutually exclusive liquid releases, gross evaporation and other losses. Include a confirmed return of washwater or condensate only if it crosses the basin accounting boundary. Then reconcile the whole facility with external inflows and net exports. A returned splash or other internal reuse does not count as new purchased water. Track backwash separately by discharge and recovered fraction. In a facility-wide water balance count liquid discharges and net vapor exiting the boundary, keeping evaporation and condensation terms consistent. Verify loss estimates from interval moisture/airflow or calibrated water balance with leak, water level and maintenance records. Allocate separately actual showers, toilets and cleaning by supported duty. Divide each distinct flow by N. | Opening and closing water levels, make-up and actual discharges, backwash and reuse/recovery, valid evaporation measure, observed fixture uses and treatment route | m³ or measured converted mass by separate supply, evaporation or discharge per eligible visit | sport-england-pool-services; doe-pool-efficiency; doe-pool-metering |
| c_media_life | Actual chemicals, wasted media and capital coverage | Reconcile chemical opening stock plus receipts with verified dosing, transfers, ending stock and losses. Convert measured volume to product mass using the supplied or measured density. When matching an active-ingredient basis, multiply by the actual verified mass fraction once and disclose what the linked solution dataset includes. Match measured spent media and treatment to the actual route. For assets multiply each supported all-user life share by its verified physical inventory using the actual configuration, then sum distinct exchanges and divide by N. Remove overlaps in separately linked supplier services, retrofit, maintenance, and waste inventories. | Chemical stock/assay and actual density, measured dosing, applicable disposal and service invoices, actual asset class and lifetime inputs | kg of each actual mass exchange, or item-equivalent per visit | sport-england-pool-services; portland-pool-refurbishment; ec-pef-pool-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_wet_event | Use, facility and swimmer evidence | Confirm who receives the public lap service by verified session/attendance records or validated joint samples. Exclude only-entry, spectators, lessons, club and warm pool categories from N. Record mixed-use overlap, actual openings and water conditions, zero-output periods, sensor/sampling coverage and uncertainty. | Operator schedule and actual log, access and observed lane records, water status and attendance by eligible or other uses |
| dq_plant | Thermal and water coverage | Record actual temperatures, circulation modes and plant/runtime, water status, actual heating and recovery paths and verifiable source-meter boundaries. Keep both water and useful heat balances across overlapping activities. Do not substitute literature settings, percentages or site retrofit savings for measured values. | Hydraulic and meter diagram, thermal and ventilation logs, tank conditions, external supplies and overlap audit |
| dq_stock | Plant lifetime, stock and treatment | Use reporting periods that include representative actual site operation and closed-period duties. Keep actual solution/chemical substitution and counts separate, confirm removed media and treatment destination and assets' supported lifetime. Report sensitivity when recovery, assets or shared resources rely on an estimate. | Supply ledger/assay, operator job and treatment records, plant and building use ledger, baseline report and uncertainty flags |

## 9. Validation Rules

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| v_lap_visit | Use of N in the declared unit | Check the qualifying session, actual public lane entry and completion of swimming, without counting no-shows, dry entrants or separately provided activities. Avoid repeated swimmer counting across lanes or gates. Include actual allocated failed or empty routine support in the matching cohort, preserving N = 0 periods. | portland-lap-schedule; unsd-pool-operation |
| v_heat_water | Balanced carrier, heat and water reporting | Reconcile disjoint meter and supplier boundaries by actual basin and time, energy carriers, heat delivered and internally recovered, and use distinct backwash, drains and makeup. Reject an unexplained negative residual, double recovery credit or unverified classification of a balance gap as evaporation. | doe-pool-metering; sport-england-pool-services; doe-pool-efficiency |
| v_comparability | Inventory and applicable comparison | Test consistency of same eligible service period and denominator, heated pool geometry/use, wet plant/air profiles, full asset lifetimes and known shared recipients. Report no comparative claim while key measured bounds or compatible flow/coverage are unresolved. | ec-pef-pool-allocation; portland-heated-config; portland-pool-refurbishment |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate unit process covering an actual public indoor lap-swimming visit. |
| downstream_use | Use in a compatible aquatic facility study with actual indoor heated basin and lap-use reference. |
| required_metadata | Site and operator, actual basin and wet visit qualifiers, treatment and branch heat, opening windows/closures, actual meter coverage and shares, asset bases. |
| required_quality_disclosure | Disclose local measured values versus modeled allocations, water and heat coverage, admission/wet-use matching, treatment limits and uncertainty/identity gaps. |
| allowed_use | Public drop-in use of comparable physically heated pool lane access with the relevant baseload and visitor-support boundary. |
| excluded_use | Spectator services alone, club training, facility-only entry, public bath/spa or event operation inventory. |
| update_trigger | Change in actual swimming access, pool thermal/water route, heat recovery, other basin use, facility sharing or substantial renovation. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-pool-operation | official_guidance | [UNSD CPC 3.0 Explanatory Notes, PDF p. 528](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 96520 includes indoor sports facilities including pool operation and access. |
| portland-lap-schedule | official_guidance | [Portland Parks & Recreation, Matt Dishman Indoor Pool, schedule and operating notes](https://www.portland.gov/parks/matt-dishman-indoor-pool) | Operator offering of drop-in lap swims and separate activities, shared or limited lanes and pass entitlement. Actual participants are not published by activity and visit. |
| portland-heated-config | official_guidance | [Portland Parks & Recreation Summer 2025 Activities Guide, PDF p. 122, Matt Dishman features](https://www.portland.gov/parks/documents/ppr-summer-2025-activities-guide/download) | Actual designated heated indoor lap basin and separately identified whirlpool and changing support. No numerical design features used as defaults. |
| portland-pool-refurbishment | literature | [Portland Parks & Recreation, Matt Dishman Pool renovation complete and reopening, October 2016](https://www.portland.gov/parks/news/2016/10/19/renovations-complete-second-parks-replacement-bond-project-matt-dishman-pool) | Executed filter and shell work distinctions between the swimming pool and spa. No new filter media claim, period allocation or transferable operating estimate. |
| sport-england-pool-services | extension_guidance | [Sport England, Swimming Pools Design Guidance Note, 2011 rev. 003, §5, PDF pp. 58–64](https://sportengland-production-files.s3.eu-west-2.amazonaws.com/s3fs-public/swimming-pools-design-2011-rev3.pdf) | System coverage for water heating, pumps, filtration, backwash, dose and ventilation required in the model where present. No performance, utility or setpoint design coefficients adopted. |
| seattle-municipal-recovery | literature | [City of Seattle, Energy-saving upgrades to indoor and outdoor public pools, September 2025, pool covers and ventilation systems](https://parkways.seattle.gov/2025/09/18/city-of-seattle-makes-a-splash-with-energy-saving-upgrades-to-indoor-and-outdoor-public-pools/) | Actual cover and ventilation operating modes, and separately reported heat recovery design/commissioning stages. No results transferred to the specific modeled basin. |
| doe-pool-efficiency | official_guidance | [U.S. DOE Better Buildings, Pool Efficiency, PDF p. 1, Technical Solutions](https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/Pool%20efficiency__0.pdf) | Directly links evaporation to the basin heat and air dehumidification load at an indoor pool. Numerical savings and temperature ranges are not used. |
| ec-pef-pool-allocation | official_guidance | [EC Recommendation (EU) 2021/2279, corrected Annex I §§3.2.1, 4.4.4 and 4.5, PDF pp. 32, 59 and 87](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230) | Adapted functional basis, material equipment and physical shared-load allocation hierarchy. |
| doe-pool-metering | official_guidance | [U.S. DOE FEMP O&M Best Practices Guide, Chapter 8, §§8.3–8.4 and 8.8](https://www1.eere.energy.gov/femp/pdfs/OM_8.pdf) | Site meter and submeter hierarchy, keeping allocated physical supplies and overlaps traceable. |
| nist-pool-energy | official_guidance | [NIST SP 811, Appendix B.9, Energy](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) | Conversion of kWh to MJ. |
