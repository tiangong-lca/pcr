---
pcr_id: pcr.community-social-and-personal-services.education-services.sports-and-recreation-education-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# YMCA of Greater New York staged adult indoor swimming lessons

## 1. Scope and Applicability

This PCR covers instructor-led, staged adult swimming lessons at YMCA of Greater New York indoor pools. The service is one actually completed coached lesson delivered to one adult participant at the documented branch and stage. Its published adult programme lists six stages from Water Acclimation through Stroke Mechanics, with eligibility age 18 and over and published lesson lengths of 45–60 minutes depending on location. Use actual taught activity and its observed duration. The programme’s published times do not determine measured wet instruction, deck teaching or equipment operation.

The provider’s 2024 aquatics and community reports each record 4,900 adult swim lessons. The community report separates that indicator from youth lesson, participant and school-partnership indicators. It verifies real adult lesson provision and gives neither actual participants per lesson nor participation at a specified facility, stage or cohort. The reports repeat one institutional indicator, which cannot be summed or used as a study denominator.

Separate actual coached instruction from open swim, lap access, recreational admission, pool or lane hire, water exercise or therapy, school instruction and lifeguard tests or credentials. Exclude swimmer time unrelated to the lesson and facility periods without linked delivery or necessary preparation. A shared water circuit or the same person appearing in a membership database does not change the product boundary.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.sports-and-recreation-education-services` |
| classification_refs | CPC 3.0 92912, narrower. Non-academic YMCA adult swimming instruction as a sports education service. |
| covered_products | Actual completed instructor-led YMCA of Greater New York indoor adult swim lesson by the provider’s verified class stage and branch. |
| excluded_products | Open swim and lap lane access, non-instructional pool hire, sports camp accommodation, school curriculum, swim team training, stand-alone certification or testing, therapy and ordinary membership. |
| representative_product | One completed participant-lesson of adult swimming instruction in the documented stage at the actual branch. |
| production_route | Instructor-led staged teaching, with observed in-water and any integrated deck instruction and actual operation supporting the taught lane. |
| market_state | Delivered non-academic swim teaching service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supervised adult swimming instruction in an actual YMCA group lesson at the learner’s applicable stage and declared branch. |
| How much | One participant receiving one actual completed instructor-delivered lesson. |
| How well | Accept a distinct lesson-participant pair with verified full actual applicable participation, instructor instruction and documented stage. Record actual wet and integrated deck duration separately. Do not count no-shows, withdrawals before the applicable lesson end, cancelled slots, independent practice, booked places or swimming proficiency as complete delivery. Accept a separately documented make-up lesson only once for the applicable occurrence. |
| How long or cycle | An observed actual lesson and connected preparation and changeover that enable delivery. Report research period using real basin operation, all-user occupancy and asset life recorded on separately matched time windows. |
| reference_flow_link | `delivered_adult_ymca_swim_lesson` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered YMCA adult swimming participant-lesson |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | branch and pool basin, stage and actual taught duration, instructor and observed participants, wet versus deck time, shared circuits and relevant utility period, source water supply, measured heat source and chemical product, wastewater destination and asset life scope, explicitly separated non-lesson uses |

The count unit item corresponds to the native unit label Item(s) in the referenced unit group.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_participant_lesson` | Completed participant-lesson | Number of items | item | Count only one distinct adult completing one observed eligible taught lesson. Participant-lesson count D is not the number of scheduled classes, attendance registrations, distinct yearly members, or minutes. |
| `measure_water_stock_and_flows` | Make-up, initial fill stock, circulation and wastewater | Volume | m3 | Measure actual fresh water addition and actual discharged water separately in cubic metres. Divide L by 1000. Use actual pool dimensions or validated design stock and change in levels for stock balance, not as make-up amount. Internal pump throughput is a circulation driver, never added to fresh water input. |
| `meter_pool_heat_and_power` | Thermal heat and related electrical operation | Energy | MJ and kWh | Record delivered heating separately from electricity for recirculation, lighting and room conditioning. Measure net heat at the coil or heat exchanger or use documented flow and matched supply-return temperature and physical fluid properties. Use vetted metering units and matched conversion. A heater capacity or thermostat setting is not consumed heat. Avoid double counts when using plant fuel, heat-pump power and delivered heat. |
| `weigh_consumed_treatment` | Pool water treatment product as supplied | Mass | kg | Record actual stock consumed per distinct confirmed product using verified as-supplied mass. Convert metered dosing volume to mass only by actual matched batch density or directly measured density. Document strength or form from supplied material records. Water quality test concentrations establish neither the product nor its use amount. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual eligible instructor’s preparation for a named adult stage and staffed taught space at the observed YMCA branch. Observe utility and material inputs where they support the delivered course. |
| starting_condition_role | Include relevant in-water and deck teaching, assigned preparation, changeover, actual water and heat and conditioning attributable to the served basin, circulation and verified treatment, real disposal and asset shares, and explicitly matched ancillary activity. |
| product_classification_scope | The staged adult YMCA non-academic pool lesson only. A school-partnership swim unit, open admission, therapy, aquatic facility rental and separate lifeguard or swimming certificate are distinct service scopes. |
| recursive_input_rule | Trace qualifying branch water, thermal and electrical supplies, confirmed treatment and cleaning products used, equipment and waste treatment. Match combined supplier, rented facility or drain services to the actual physical operations before adding components; avoid double counting treatment already included. |
| upstream_dataset_requirement | Match water supply and approved discharge location, energy supplier or verified heat generation boundary, commercial form of the real product, actual grade and equipment lifetime, and measured disposal. Use no standard recipe, temperature, loading or chemical consumption as foreground. |
| disclosure | Report branch, basin and common circuits, actual stage and instructor-led session conditions and eligible attendance, covered dates and all users, confirmed utility and product scope, unresolved residual and disposition, and excluded periods with no linked provision. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `verify_staged_activity` | Instructor group, real water and dry deck time | Match unique schedule ID and stage with actual group, attending adult, teaching and wet-use start and end and supervised deck work if part of the lesson. Exclude independently purchased facility access and unrelated use before or after class. Partial participation and declined, no-show or cancelled bookings are logged separately. Do not assign water time from the provider’s typical duration range. | `un-cpc-3-2025`, `ymcanyc-adult-swim`, `ymcanyc-community-2024` |
| `establish_matched_pool_circuits` | Basin, recirculation, heat, hygiene and waste | Use actual pool and equipment topology, shared circuits, meter and heating boundaries and observed all-user profiles. Distinguish replacement, first fill, splash, water retained, wet cleaning and backwash or other waste. Separate required, demonstrably service-linked common readiness from closed or drain-down periods with no linked provision. Track unrelated closures and activities outside the numerator. Shared operation outside lesson clock hours enters only a supported causal matched pool, never a reference lesson count. | `ymcanyc-adult-swim`, `nyc-bathing-health-code`, `eu-pef-2021` |
| `separate_provider_and_personal_scope` | Required operation and optional outside services | Use the actual YMCA branch and the served basin, connected recirculation and filtration, associated showers and hall, and documented supporting utilities and treatment services. Match any contracted treatment to the actual waste stream and destination. Independent participant and staff travel, household resource use, personal food and personal membership use are outside the foreground. Use a compatible upstream dataset for any transport included in a purchased utility or equipment supply and count that transport once. | `ymcanyc-adult-swim`, `nyc-bathing-health-code`, `eu-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `adult_swim_instruction` | Instructor-led adult swimming lesson | required |  | Verify stage-specific instruction actually delivered to each eligible participant and distinguish nontraining use. | 1 item |
| `basin_water_management` | Pool make-up water and wastewater handling | conditional | The basin serving actual teaching received a documented fill or make-up, or produced identified wastewater in the matched operating period. | Track plant and basin stock and replacement, common shower use where applicable, and separately evidenced wastewater fates. | Per reference flow |
| `thermal_and_circulation_operation` | Basin heat, circulation and indoor hall operation | conditional | The delivered lesson contributes to verified basin or hall service operation within a matched resource pool. | Distinguish net basin heating, pump load and hall dehumidification or ventilation electricity without overlapping site supplies. | Per reference flow |
| `verified_water_treatment` | Water treatment product use | conditional | A recorded treatment or cleaning product supports the actual basin’s operation during its assigned window. | Record supplied formulation and measured use and actual material or waste handling without modelling generic water quality readings as dosing. | Per reference flow |
| `pool_and_equipment_lifetimes` | Assigned pool and equipment capital | conditional | Facilities or reusable training equipment materially support the actual service and enter the defined capital boundary. | Allocate using known assets and full life of all pool uses, training, mixed users, maintenance and disposition. | Per reference flow |

### Process: Instructor-led adult swimming lesson (`adult_swim_instruction`)

#### Outputs

##### Product flows

###### Delivered YMCA adult swimming participant-lesson (`delivered_adult_ymca_swim_lesson`)

Count one adult completing actual instructor-led service for its documented stage, time and branch.

- Selected flow: Delivered YMCA adult swimming participant-lesson
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `attendance_and_stage`
- Sources: `ymcanyc-adult-swim`, `ymcanyc-aquatics-2024`, `ymcanyc-community-2024`

### Process: Pool make-up water and wastewater handling (`basin_water_management`)

#### Inputs

##### Product flows

###### Potable water supplied for swimming-pool make-up (`pool_potable_makeup_water`)

Measure water from a verified potable supply used to replenish this basin. Separate intake from internal filter and pipe circulation and other meters. Collect any actual bulk fill under the separate fill flow.

- Selected flow: Potable water supplied for swimming-pool make-up
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `basin_water_period_balance`
- Sources: `ymcanyc-adult-swim`, `nyc-bathing-health-code`
- Range: Fresh make-up branch attribution check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m3/m3
  - Basis: verified lesson share of potable make-up water exclusive of first fill and separate shower use divided by independently measured positive fresh make-up volume on the matching basin circuit and dates, free of internal recirculation. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Potable water supplied for first fill of the pool basin (`pool_potable_first_fill_water`)

Use only for an actual first fill of the installed basin or a separately documented fresh refill following a complete drain. Keep it out of replacement-water quantities. Attribute the evidenced basin level stock and verified supply volume over the actual serving interval and use groups it supports.

- Selected flow: Potable water supplied for first fill of the pool basin
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `basin_water_period_balance`
- Sources: `nyc-bathing-health-code`, `eu-pef-2021`

###### Potable water used for lesson-related showers (`swim_lesson_shower_water`)

Use for actual observed showers directly associated with taught users where material, separating dressing room, personal use and shared facility occupancy. Include only an allocated volume not already captured by basin make-up water.

- Selected flow: Potable water used for lesson-related showers
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `basin_water_period_balance`
- Sources: `nyc-bathing-health-code`, `eu-pef-2021`
- Range: Provisional occupied single shower flow screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 5
  - Upper: 20
  - Unit: L/shower-minute
  - Basis: one observed water-on minute from a single standard shower fitting. Provisional 5–20 L/min spans low-flow to unrestricted fixtures. Apply to actual attributable flow-on times only, excluding adjacent fixtures, recirculation and water left running for cleaning.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

#### Outputs

##### Waste flows

###### Swimming-pool filter backwash wastewater (`pool_filter_backwash_wastewater`)

Enable only for actual filter backwashing and verify physical volume and treatment route. Include separately verified waste streams (such as whole-basin drain water, captured overflow or shower drainage) as distinct exchanges when material. Do not presume a specific installed filter or sewer route from legal documentation.

- Selected flow: Swimming-pool filter backwash wastewater
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `basin_water_period_balance`
- Sources: `nyc-bathing-health-code`, `eu-pef-2021`
- Range: NYC verified sand-filter backwash operating option
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 12
  - Upper: 15
  - Unit: US gal/(min·ft2)
  - Basis: per running minute and square foot of verified sand-filter area during actual backwash under NYC Health Code §165.29(f)(1)(C), where the facility follows that band rather than the alternative manufacturer design rate. Multiply observed backwash rate, active filter area and actual duration, convert US gallons to m3 and check the discharge balance.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: External source (`external_source`)
  - Sources: `nyc-bathing-health-code`

###### Wastewater from lesson-related showers (`lesson_shower_wastewater`)

Use measured or reconciled discharge from verified lesson-associated shower usage. Keep the confirmed sanitary drainage route, and separate shares of other locker room uses and independently modelled treatment. Do not assign shower drainage to the pool backwash stream.

- Selected flow: Wastewater from lesson-related showers
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `basin_water_period_balance`
- Sources: `nyc-bathing-health-code`, `eu-pef-2021`
- Range: Matched sanitary shower outlet balance check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m3/m3
  - Basis: verified shower-only sanitary discharge from actual lesson shower use divided by positive measured shower water supplied to the matching exclusive drain catchment and interval including separately measured cold and hot streams, conditional on no extra inflow or stock release. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Basin heat, circulation and indoor hall operation (`thermal_and_circulation_operation`)

#### Inputs

##### Product flows

###### Heat delivered to the swimming-pool basin (`measured_heat_to_swim_basin`)

Record actual net heat at the basin boundary or match interval flow and temperature difference to that branch circuit. When the same heat is represented by direct conversion and allocation of boiler fuel or heat-pump energy and equipment, use that instead of a duplicate bought heat input.

- Selected flow: Heat delivered to the swimming-pool basin
- Flow property / unit: Energy / MJ
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `pool_heat_metering`
- Sources: `ymcanyc-adult-swim`, `nyc-bathing-health-code`, `eu-pef-2021`
- Range: Provisional clean-water heat-meter coefficient screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 4.12
  - Upper: 4.21
  - Unit: MJ/(m3·K)
  - Basis: per cubic metre and kelvin for verified non-glycol clean water at about 10–45 °C. The provisional water density band 990–1000 kg/m3 times heat capacity 4.17–4.20 kJ/(kg·K), expressed in MJ, gives approximately 4.13–4.20. Use measured delivered heat, or actual loop water properties and synchronized temperature difference and flow.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Grid electricity for the pool recirculation pump (`pool_recirculation_grid_electricity`)

Include verified pump circuit electricity at actual operating loads. Assign necessary service-linked readiness using the same shared pool as its supported operation where relevant. Distinguish shared or separate circulation loops and verify use of filtration-unit power against the meter.

- Selected flow: Grid electricity for the pool recirculation pump
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `pool_power_and_hall`
- Sources: `nyc-bathing-health-code`, `eu-pef-2021`
- Range: Verified circulation electrical circuit check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: eligible lesson recirculation electricity attributed to a measured basin or common pump channel divided by independently metered matched pump circuit electricity over the same actual circulation interval across all served basins and users. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Electricity for pool hall dehumidification (`pool_hall_dehumidifier_electricity`)

Apply for actual indoor dehumidification device use attributed to the basin and shared space. Record recovery and other plant boundaries and exclude any duplicate coil heat delivery or total hall electricity in upstream or building datasets.

- Selected flow: Electricity for pool hall dehumidification
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `pool_power_and_hall`
- Sources: `ymcanyc-adult-swim`, `nyc-bathing-health-code`, `eu-pef-2021`

### Process: Water treatment product use (`verified_water_treatment`)

#### Inputs

##### Product flows

###### Sodium hypochlorite solution for observed pool treatment (`confirmed_sodium_hypochlorite_solution`)

Enable only where the product is confirmed for that basin and study period by the actual operator’s supply record and consumption. Use as-supplied solution mass. Match density, strength and actual delivery form to the lot and exclude unrelated treatment use or spilled stock already accounted separately. Create separate verified exchanges for other products rather than combining chemicals.

- Selected flow: Sodium hypochlorite solution for observed pool treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `treatment_material_by_lot`
- Sources: `nyc-bathing-health-code`, `eu-pef-2021`

### Process: Assigned pool and equipment capital (`pool_and_equipment_lifetimes`)

#### Inputs

##### Product flows

###### Reusable swimming lesson kickboard (`reusable_lesson_kickboard`)

Apply only to an actual recorded item used in taught activity. Match form and construction to the physically verified equipment. Allocate relevant life cycle and maintenance over the entire observed or validated life and all users, separately from pool building, shared equipment and consumables.

- Selected flow: Reusable swimming lesson kickboard
- Flow property / unit: Number of items / item
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `pool_asset_full_life`
- Sources: `ymcanyc-adult-swim`, `eu-pef-2021`

### Applying the inventory

Collect inventory for the verified YMCA branch and basin serving the lesson. Use the operator’s matched meter, circuit, treatment and discharge records to distinguish actual basin water and heat, recirculation and filtration power, related shower use, hall conditioning, treatment materials and each actual wastewater or waste fate. Verify the supplier, receiving location and covered activities for an actual contracted supply or treatment service. Assign directly measured lesson loads first and allocate only supported common operation across the matching all-user pool in section 7. Record each material exchange with its collection protocol and keep household resource use and independent participant or staff journeys outside the inventory. Use the provider offer and bathing code for delivery and operation context, and measured branch or supplier records for quantities.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_group_and_shared_lanes` | Taught group and concurrent or sequential independent pool demand | Assign dedicated teaching and support directly to the actual lesson if known. Split distinct lanes, depth zones and circuits where measured. For a shared facility service use room or lane area-time only where it reflects conditioning, occupation or physical capacity. Allocate wet use-driven load by participant immersion time or verified activity load including all users on the actual circuit. Separate beginner lessons, stroke levels and other swimming activities where conditions differ materially. Do not assign all resources to the staged adult class just because a lane was scheduled. | `ymcanyc-adult-swim`, `nyc-bathing-health-code`, `eu-pef-2021` |
| `allocate_linked_readiness` | Water treatment, circulation, net heat and indoor hall standby | Assign identifiable fill, backwash, chemical issues, heat and circulation to the actual assisted circuit and period directly where possible. Separate measured use-induced and baseline pools when supported. Allocate necessary continuing operation that actually enables documented services over all supported uses under the same physically matched regime. Exclude documented unrelated closure, and retain residual amounts or explain observed unassigned loads. Shared operating circuits can run outside granted classes, which creates no reference units. | `nyc-bathing-health-code`, `ymcanyc-adult-swim`, `eu-pef-2021` |
| `reconcile_capital_unit_life` | Basin, hall, equipment and instructional aids | Check capital relevance under the stated study method. For each included identified asset multiply its physical life-cycle inventory by actual documented use for delivered instruction divided by total corresponding service use across the full useful life. Use evidenced teaching aid use counts or equipment runtime, or appropriate basin area-time for relevant installed assets and all operation branches. Validate partly observed life models and maintenance, replacements, idle and end-of-life. A single season, class, branch’s inspection interval or present membership is not an asset lifetime. | `ymcanyc-adult-swim`, `eu-pef-2021` |
| `treat_cancellations_and_partial_use` | Sessions not completed or supplies separately delivered | Count only completed lesson-participant pairs. Record partial or aborted activity as actual resource use attributable to the coherent teaching pool only when justified. Report canceled or unsupplied sessions separately, accounting for any actual preparation already linked to delivered provision where documented. Do not attribute independent lane access or rental output to the adult instruction. Remove separate supplies with their matched resources before normalizing. | `ymcanyc-adult-swim`, `ymcanyc-community-2024`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `attendance_and_stage` | `adult_swim_instruction` | Taught lesson and actual participation | Branch class schedule, actual instructor report and de-identified session attendance | Unique session, actual date, branch, lane and basin, class stage, instructor, start/end for deck and in-water instruction, attendance and completion, corrections and make-up, all concurrent session uses | Confirm actual taught session, matching participating adult and completed status through instructor and attendance evidence. Separate integrated pool-deck instruction from locker room wait or personal swimming after class. Reconcile held, curtailed, no-show and canceled events. | item, recorded participant minutes and class lane minutes retained as source drivers | Per actual class episode | Declared offered period and actual observing and liability windows | Actual branch pool and integrated deck | per reference flow | Auditable unique pairs and whole basin use roster for the matched period |
| `basin_water_period_balance` | `basin_water_management` | Fresh intake, basin stock and wastewater | Meter and valve operation logs, basin dimensions, water levels, treatment and sewer records | Fresh water and shower meters, exact connection and shared basins, pool volume at beginning and end, first fill and make-up, backwash timing and drained volume, overflow or captured splash water, disposition and loss evidence | Read branch and circuit meters at matched dates. Match operator logs and measured replacement and discharge separately. Identify documented evaporation/transported water or other actual loss and custody flows. Reconcile separate shower line and relevant treatment. For mixed-use circuits use observed bather, pool and facility operation with physically suitable basis. | m3, own-level observations and recirculated m3 separately identified | Daily or operator metering interval with bulk events separated | Same period for stock, use and waste including actual fill and treatment episodes | Actual basin/circuit or shared shower area; locally identified public or contracted treatment | per reference flow | Meter and stock balance, actual disposal destination and measured driver record |
| `pool_heat_metering` | `thermal_and_circulation_operation` | Actual delivered thermal energy | Calibrated heat meter, circuit diagram, actual flow, temperature and utility or plant readings | Basin, heated loop, period, delivered heat, where available synchronized flow and supply/return sensor records, plant fuel or electricity, recipients, recovery and equipment boundaries | Record actual heated circuit, supply conditions and net independently metered output. If no direct meter derive only from observed treated flow/supply-return difference with actual relevant fluid physical data and temporal match. Treat actual additional start-up and relevant thermal losses separately from other basins. Reconcile the plant meter or fuel account and any measured delivery before choosing the model boundary. | MJ, source meter units and temperature difference in K | Per meter interval and actual supply use | Operating span matched to actual provision, supported readiness and unrelated shutdown as separate pools | Actual boiler, heat exchanger or heat-pump boundary and basin location | per reference flow | Electrical and thermal source independence, heat balance and meter coverage |
| `pool_power_and_hall` | `thermal_and_circulation_operation` | Electrical recirculation and hall operation | Submeters, pumps records, room and HVAC meter sheets, pool maintenance reports | Meter map, circuit, attached basins and shared hall areas, interval power and runtime, measured occupied use or flow, controls and idle hours, closed periods, recoveries and separate refrigeration supply | Measure actual facility and end-use electricity. Use matched observed pump required duty, flow or measured load change, and hall conditioned area-time or measured demand only with verified cause. Reconcile totals and subtract explicitly overlapping usage. Identify mandated or actual conditioning and readiness and evidenced causal beneficiaries without generic duty schedules. | kWh, measured kW and h, m3 of internal throughput as driver when appropriate | Per meter interval and actual cycle or zone use | Observed pool use operating periods, closed and standby separated | Actual basin circuits, pump stations and indoor hall service boundary | per reference flow | Verified meter overlaps, actual pool users, electrical time series and shared pool reconciliation |
| `treatment_material_by_lot` | `verified_water_treatment` | Verified supplied water treatment and cleaning chemicals | Actual supplier product sheet, bill, sealed lot, dosing or issue meter and inventory records | Exact product name, grade and batch, measured amount issued or consumption volume and batch density, opening and closing stock, branch/control system, supplied date, source strength record, separate returned or wasted mass | Match actual product and delivery to basin using operator use record. Reconcile actual amount consumed with opening stock, delivered additions, unused or returned volume and other uses. If relevant and measured document wash-off, and avoid using operational concentration in pool water to reverse derive kg. | kg product as supplied, L and batch density if used for conversion | Per qualified product lot and material issue time | All relevant actual duty and use periods within the matching site and utility pool | Actual branch and basin circuit, specified owner/operator | per reference flow | Matched purchase and use, independently reconciled stock and embedded-treatment scope |
| `pool_asset_full_life` | `pool_and_equipment_lifetimes` | Actual basin and teaching equipment capital share | Verified asset/infrastructure register, specifications, usage and retirement records | Original asset or asset class, installation and removal or estimated full life, real stock and upkeep, actual independent activities and full basin user population, unit and physical driver | Use documented facility and equipment scope. Include attributable maintenance and end-of-life separately by component where materially heterogeneous. Confirm causal full-life driver and actual eligible usage. Treat unrelated closed facility and other users as identified distinct conditions, never allocate complete acquisition to one cohort or season. | item, observed uses/h, pool surface area-time, and other verified site-specific lifetime units | Per asset lifetime record and exposed use interval | Full physical service life including installation, useful operation, maintenance, replacement and treatment | Actual programme branch facilities and allocated equipment service sites | per reference flow | Lifetime asset validation, full user reconciliation and no redundant appliance or facility volume |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_adult_lesson` | Reference output and measured flows | D is the positive integer count of distinct complete participant-lesson pairs for the declared eligible stage, site and time stratum. Sum relevant dedicated quantities and supported shared shares for this observed stratum and divide each physical numerator by D once. Verify incomparable stages or periods before aggregation. The 4,900 reported institution figure, registered people, coach hours, scheduled places and course packages are not D. | Actual matched and closed lesson records, actual complete attendance and metered foreground | Quantity in its own unit per participant-lesson | `ymcanyc-adult-swim`, `ymcanyc-aquatics-2024`, `ymcanyc-community-2024` |
| `reconcile_basin_water` | Basin water stock and real waste | For the same basin and time window reconcile actual opening water volume plus first fill, make-up and any independent other verified inflow against closing volume, real sewer/backwash/other discharges and evidenced evaporated, transferred or otherwise lost water. Display any unmeasured residual explicitly and compare with justified uncertainty. Recovered water returned to the same basin is internal to the balance. Assign separately metered locker or shower usage and drain flows without reusing a whole-building total. | Metered and recorded inflows/outflows, stock and verified actual loss or route | m3 by physical flow and receiving route per reference flow | `nyc-bathing-health-code`, `eu-pef-2021` |
| `calculate_net_pool_heat` | Net thermal supply and separate electrical demand | Use difference of cumulative heat meter readings, or sum the mean measured heating circuit flow in m3 per hour multiplied by interval hours, actual fluid density in kg per m3, specific heat in kJ per kg K and actual supply-return difference in K. Divide the resulting kJ by 1000 to obtain MJ. Align each interval and circuit to the attributed activity. If a purchased heat service or its direct heating source inventory already includes an energy input, remove overlap before calculating any other power share. | Actual logged heat or measured synchronized flow, supply/return temperature and verified fluid properties and site scope | MJ net heat per reference flow, electricity kWh separate | `ymcanyc-adult-swim`, `nyc-bathing-health-code`, `eu-pef-2021` |
| `reconcile_actual_treatment_mass` | Verified treatment product use | Assign issued quantity of each confirmed product from actual measured consumption or reconciled lot inventory. Convert actual L times verified density in kg per L if a meter reports volume. Stock change, returns and measured spill or genuine separate disposal stay distinguished. After attribution divide kilograms for each separate used product by D. Residual chlorine or other water testing does not yield a measured dosing amount. | Verified product supplier, batch form and mass or volume with density, usage period, stock and return/disposition | kg as-supplied by individual product per reference flow | `nyc-bathing-health-code`, `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `audit_activity_performance` | Reference lesson delivery record | Use records of actual minutes, site, stage, group and adult eligibility for unit counts. Keep authored published booking duration or number, enrolment, local attendance evidence and pool hour categories distinct. Count participants by stages or comparable durations, and note proposed versus real schedule explicitly. | Facilitator, venue, event and pseudonymous attendance ledger. |
| `document_material_balance` | Water, heat, treatment, wastewater and capital actual scope | Record physical measurement and result geography and period, operational matching, pool sharing, treatment stock and actual supplier and waste case. Preserve real estimated bounds and data quality for material unobserved amounts. Explain water balance above measurement uncertainty and whether appropriate remedial evidence is available. | Submeters, stock reconciliation, documented use, allocation ledger and verified destinations. |
| `qualify_compared_pool_paths` | Comparable training site scope | Document actual swimming stage, class teaching and wet lesson duration, body of water, heat and shared service type, independent consumer activities and exclusions. Do not claim equal training from equal pool hours alone. Distinguish observed absence of use from unavailable measurements, different activity and unverified chemical or treatment routing. | Actual branch scope, matched cohort and modality, underlying physical uncertainty and sensitivity. |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `select_club_instruction` | Scope and claim of provided service | Require real instructor delivery to an eligible adult from the observed YMCA stage identified in records. Reject use for ordinary open access, unsupervised exercise, adult school instruction, sports camp lodging or exams for life-saving credentials. | `un-cpc-3-2025`, `ymcanyc-adult-swim`, `ymcanyc-community-2024` |
| `validate_participant_lesson_denominator` | Observed unit basis and cohorts | Reject zero, missing, negative, nonfinite or fractional D. Reject estimated attendance from institutional impact counts, a scheduled class multiplied by advertised duration, membership records or nominal numbers of swimmers. Check fixed cohort strata, actual complete participants, and removal of duplicated or absent cases. | `ymcanyc-adult-swim`, `ymcanyc-aquatics-2024`, `ymcanyc-community-2024` |
| `validate_basin_cause_and_balance` | Unrelated pool periods and residual balance | Reject unsupported excess discrepancy, unknown material additions and discharge route, shared pools without all served user profiles, unlinked closure charged as taught activity, or estimates of process quantities from internal turnover. Require documented evidence for necessary service-linked operation outside the teaching slot. Where materially unknown closure or common operation cannot be bounded, withhold an audited complete result. | `nyc-bathing-health-code`, `ymcanyc-adult-swim`, `eu-pef-2021` |
| `validate_distinct_plant_and_material` | Energy, treatment identities and asset life | Verify the measured branch, served basin and relevant circuit for each utility exchange, and confirm any external treatment operator and actual receiving route. Keep household resource use and personal journeys outside the foreground. Reject overlapping heat, fuel and electrical boundaries for the same provision, generic estimates of chemical use without a proven product identity and batch, prohibited normalization on partial current asset life, or an unverified disposal stream. Withhold a complete inventory if a material heat, water, chemical or waste uncertainty remains unbounded. | `nyc-bathing-health-code`, `eu-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use the inventory per completed adult participant-lesson as an input to a downstream LCA of compatible staged indoor adult swimming instruction. |
| allowed_use | Match the stage, observed lesson duration, branch and basin conditions, and energy, water, travel and allocation boundaries. Use measured or physically justified pool-resource shares. |
| excluded_use | Open and lap swim, facility rental, academic provision, lifeguard training or credential, therapy, personal travel and unrelated closure. |
| required_metadata | Branch and basin, stage, observation and matching utility period, actual wet and deck times, pupil/instructor actual scope, physical sharing and lifetime model, actual water, verified treatment product and heat boundary or validated alternative, destination and exclusions. |
| required_quality_disclosure | Actual supplied participants, allocation and closure scope, major quantities and uncertainties, real physical destination and uncertainties affecting comparability. |
| update_trigger | Reassess for material changes in class structure or location, duration, heat and water supply, pool treatment, discharge, sharing and asset lifetime. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc-3-2025` | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), PDF p. 505, 92912 and adjacent 92919 | Swimming instruction and distinction from academic instruction and associated services. |
| `ymcanyc-adult-swim` | official_guidance | [YMCA of Greater New York Adult Swim Lessons](https://ymcanyc.org/programs/swimming-ymca/swim-lessons/adult-swim-lessons), Adult Swim Lessons, Stages 1–6 overview and individual stage details | Published coached adult class structure, location-dependent duration and the progression stages. No branch utility quantities or actual attendance. |
| `ymcanyc-aquatics-2024` | official_guidance | [YMCA of Greater New York Aquatics Center for Excellence 2024 results](https://ymcanyc.org/sites/default/files/2025-03/YGNY24_Aquatics_Center.pdf), PDF p. 1, The Y’s Impact in 2024 | Institution’s record of actual adult swim lessons as provider activity. Not a denominator or site record. |
| `ymcanyc-community-2024` | official_guidance | [YMCA of Greater New York 2024 Community Benefit report](https://ymcanyc.org/sites/default/files/2025-03/2024_Community_BenefitAO_FINAL.pdf), PDF p. 2, Teaching New Yorkers to Swim; Training Lifeguards | Cross-checks the repeated adult lesson count and distinguishes participants, youth, school and lifeguard services. |
| `nyc-bathing-health-code` | official_guidance | [New York City Health Code Article 165, Bathing Establishments](https://home4.nyc.gov/assets/doh/downloads/pdf/about/healthcode/health-code-article165.pdf), §§165.29, 165.31, 165.33 and 165.39, PDF pp. 20–24 | Records and operating conditions for circulation, water supply and waste separation. §165.29(f)(1)(C), PDF p. 21, gives the sand-filter backwash flow band or the manufacturer design alternative. Verify the installed equipment, selected operating basis and actual foreground values. |
| `eu-pef-2021` | official_guidance | [European Commission Recommendation 2021/2279 PEF method](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), Annex I PDF pp. 59 and 87 | General capital relevance and physical allocation principles, not swimming pool defaults. |
