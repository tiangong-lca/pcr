---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.performing-arts-event-production-and-presentation-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Touring puppet-theatre production and performance at a host venue

## 1. Scope and Applicability

This PCR covers a touring company commissioned to stage and deliver one live puppet-theatre performance of an existing production in an indoor host theatre. The company supplies and operates the puppets and travelling set, coordinates with venue crew, sets up and rehearses technical cues, and gives the agreed live show. The stage equipment and actual power used in joint delivery are included according to the host-company agreement. The host's publicity, ticketing, audience travel and independently commissioned workshops are outside this production service.

The Réseau Ontario tour report records Théâtre de l’Œil’s 176 pas for presenter MIFO on 19 March 2026 in the Harold-Shenkman hall, with attendance and a company fee that includes one or more travel, lodging or subsistence components. It separately reports a puppet workshop. The company's English 176 Steps technical rider distinguishes touring puppets and set from venue technicians, rigging and sound amplification, and describes truck, setup, blackout, performance and strike requirements. It supports the workflow for that production family. The actual French performance's equipment, personnel, duration, fuel and metered resources require separate records. Do not adopt the rider's planned hours, dimensions, load or lamp ratings as generic service quantities. Sources: `mifo-performance`; `tdo-rider`; `greenbook-tour`.

Frozen UN CPC 3.0 subclass 96220 includes the production and presentation of puppet shows. This method excludes promotion and organization as distinct services (96210), hiring an individual actor or other performer without the delivered company production (96310), independent scenery and lighting design (96320), venue-only hire or operation, and prerecorded or virtual shows. Commissioned transport, lodging and the agreed host production contribution, where relevant, are material staged inputs rather than additional shows. Source: `unsd-96220`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.performing-arts-event-production-and-presentation-services |
| classification_refs | CPC 3.0 96220, narrower. Commissioned production and live presentation of one touring puppet-theatre show. |
| covered_products | Staging and delivering one contracted live puppet-theatre performance in an indoor venue with touring company assets and evidenced host production contributions. |
| excluded_products | Independent promotion, venue-only hire, individual performer engagements, publicity and audience operations, workshops and prerecorded performance. |
| representative_product | One accepted public puppetry show, performed by the touring company with its own puppet/set assembly and agreed venue lighting/sound. |
| production_route | Agree venue and touring plan → transport personnel and gear and assemble → focus lights and check audio/cues → present and confirm show → strike, return or hand off the kit and reconcile. |
| market_state | Completed live presentation of the agreed production in front of the intended audience at the contracted host site, documented as fulfilled by the presenter. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Production and live presentation of the booked existing puppet show at the specified indoor host venue. |
| How much | One completed and accepted performance linked to one performance ID, declared title/version, venue and performance start/end. A multi-show contract records distinct completed show IDs. |
| How well | Confirm the agreed production version, puppet/set operation, safe agreed stage and blackout setup, cue readiness in actual light/sound conditions, contracted duration and live audience delivery, and host confirmation of any approved deviation. Test only actual conditions and client requirements. Attendance and seats describe context. |
| How long or cycle | Include the linked tour dispatch, setup and required rehearsal, the completed performance, strike and the attributable transfer to another stop or back to the agreed base. Each actual leg is shared across its benefiting shows once. |
| reference_flow_link | `accepted_live_puppet_show` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted touring puppet-theatre performance |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Company and host and venue; title and performance ID and version; actual successful show duration and audience context; dated readiness and acceptance; technical rider division and actual substitutes; touring legs and riders and loads; site stage meters and phases; equipment life and treatment; repeats and cancellations and period close. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `completed_performance` | accepted live production | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each documented completed live audience performance once. Rehearsals, aborted runs, ticket sales and workshop enrolments do not count. Record actual stage performance start/end and material pauses in minutes, independent of setup occupancy. |
| `road_and_lodging` | company transport and accommodation | Transport activity and count | vehicle-km; passenger-km; guest-night | Use odometer or verified operator leg distance and actual aboard crew or net cargo, vehicle/fuel and tour/other uses. Passenger-km applies to a separately modelled passenger trip with actual travellers and distance. Use actual contracted guest nights and the provider's matching guest versus room basis. Actual vehicle movement or energy/operation model replaces any duplicate passenger or freight service model on the same vehicle. |
| `stage_energy_and_masses` | venue utility, repairs and retired sets | Energy and mass | kWh; kg | Use metered utility by load and phase, or matched measured W × h divided by 1,000. Record supplier or net physical measurements for distinct items. Tare containers and exclude retained undamaged reusable equipment from waste mass. Rated lighting power and rider request counts do not establish energy or manufactured asset quantities. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Contracted touring show, known cast and current touring set, accepted technical arrangements with an operating indoor venue and defined departure/return or tour legs. |
| starting_condition_role | Identifies the performance ID, kit custody, company/host responsibilities and causal transport. Include the use share of physical equipment already made and separately identify any actual replacement work. |
| product_classification_scope | Live presentation by the touring company with its contracted production inputs and host technical interface. |
| recursive_input_rule | Include additional focus/rehearsal and technical recovery caused by the same show, aborted attempts and return and re-routing within the matched tour ledger. Separate independently booked final shows and workshops. |
| upstream_dataset_requirement | Link actual venue utility, company freight, separated passenger services/lodging, equipment manufacture and restoration, consumed repair materials and actual discarded residues or equipment. |
| disclosure | Declare who supplies, pays and physically operates each item, site and tour periods, loading and stage scope, active/standby state, asset inventory and contracted exclusions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `tour_resource_boundary` | depot and contracted route | Include company crew and stage-kit movements, actual technical inspections or required overnight stays, and the attributable departure and subsequent legs or return. Record any shared or partly empty movements once. Audience travel, unrelated production movements and workshops are separated by actual route and purpose. | `mifo-performance`; `tdo-rider`; `greenbook-tour` |
| `physical_stage_and_host` | venue interface and cues | Keep a responsibility matrix for set and puppets, venue stage and technicians, lighting/control, amplification and actual technical utilities. Include pre-hang, focus, soundcheck and rehearsal, live cues and strike where they cause resource use. Include the venue's real technical contribution once, even when separately supplied or charged. Exclude front-of-house and unrelated house operation. | `tdo-rider`; `mifo-performance`; `unsd-96220` |
| `used_made_and_discarded` | kits, venue apparatus and waste | Include apportioned production assets, actual repairs, distinct replacements and documented provider or venue equipment. Verify reuse/return, retired components and actual disposal. Retained touring kits are carried forward, and only actual irreversible discards enter waste on a compatible boundary. | `tdo-rider`; `greenbook-tour` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `tour` | Touring freight and company travel | required | Use the matching route plan and actual legs or hires to/from the stage site. | logistics | per reference flow |
| `stage` | Load-in, setup and technical rehearsal | required | Verify actual kit, host contributions, stage access, focus and cues. | technical preparation | per reference flow |
| `perform` | Live puppet performance and presenter acceptance | required | Capture actual cues, completed show and presenter confirmation; retain incomplete histories. | reference production and presentation | per reference flow |
| `strike` | Strike, equipment allocation and material disposition | required | Trace load-out and custody return, assets and actual repairs or waste. | support and end of operation | per reference flow |

Separate physical exchanges and matching processes by actual mode, material, ownership and boundary. Transfers between company and host within this service retain both associated usage records while the physical exchange is counted once.

### Process: Touring freight and company travel (`tour`)

#### Inputs

##### Product flows

###### Box truck road transport for touring puppet equipment (`tour_box_truck_operation`)

Use actual vehicle distance, type, energy carrier, load and complete attributable route including linked returns or empty legs. The source's vehicle size does not identify actual powertrain, consumption or payload. Use a compatible vehicle-operation and fuel dataset, or separately model the same stages with supported foreground records. Count vehicle, fuel and applicable operations once.

- Selected flow: Box truck road transport for touring puppet equipment
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_route`
- Sources: `tdo-rider`; `greenbook-tour`

###### Separately operated road passenger transport for touring crew (`separate_crew_road_transport`)

Only when travel occurs on a separately identified vehicle or booked service. Use actual route distance and passengers. Different transport modes are recorded separately; if sharing the freight vehicle, its operation is counted only once.

- Selected flow: Separately operated road passenger transport for touring crew
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_route`
- Sources: `mifo-performance`; `greenbook-tour`

###### Hotel overnight accommodation for touring crew (`tour_crew_accommodation`)

When hotel stays are actual and attributable, use accepted guest-night evidence and verify supplier unit and scope. The contract fee or mention of accommodation does not establish guest nights.

- Selected flow: Hotel overnight accommodation for touring crew
- Flow property / unit: Occupancy count / guest-night
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_route`
- Sources: `mifo-performance`; `greenbook-tour`

#### Outputs

### Process: Load-in, setup and technical rehearsal (`stage`)

#### Inputs

##### Product flows

###### Grid electricity for load-in, lighting focus and technical rehearsal (`setup_stage_electricity`)

Measure show-specific stage and sound/lighting commissioning loads including attributable pre-hang and resets. Log circuits and clear cutoff between preparation and performance; additional preparation due to failure remains in the service burden.

- Selected flow: Grid electricity for load-in, lighting focus and technical rehearsal
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_stage_power_stage`
- Sources: `tdo-rider`

###### Replacement vinyl stage floor covering supplied for the show (`replacement_vinyl_floor_covering`)

Measure actual delivered or applied replacement material of identified grade, separate new asset life from patch consumption, and exclude existing floorstock beyond the assigned share. Confirm product composition before matching any polymer dataset.

- Selected flow: Replacement vinyl stage floor covering supplied for the show
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets_stage`
- Sources: `tdo-rider`; `greenbook-tour`

#### Outputs

### Process: Live puppet performance and presenter acceptance (`perform`)

#### Inputs

##### Product flows

###### Grid electricity for live puppet-show stage lighting (`live_stage_lighting_electricity`)

Meter the actual show lighting circuit or evidenced share of an integrated stage meter. Includes identified show lighting and associated control that is otherwise uncounted. Apply cue and duration logs to distinguish standby and active operation.

- Selected flow: Grid electricity for live puppet-show stage lighting
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_stage_power_perform`
- Sources: `tdo-rider`

###### Grid electricity for live puppet-show sound playback and amplification (`live_stage_sound_electricity`)

Record actual stage playback, amplification and clearly associated equipment electricity. Remove any overlap with the light circuit or combined show meter. Include theatre-supplied and touring circuits once.

- Selected flow: Grid electricity for live puppet-show sound playback and amplification
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_stage_power_perform`
- Sources: `tdo-rider`

#### Outputs

##### Product flows

###### Accepted touring puppet-theatre performance (`accepted_live_puppet_show`)

One live production completed and accepted by the host for the identified performance ID. The seating, audience attendance, rehearsals and duplicates are not completed shows.

- Selected flow: Accepted touring puppet-theatre performance
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `generic`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_show_perform`
- Sources: `unsd-96220`; `mifo-performance`; `tdo-rider`

### Process: Strike, equipment allocation and material disposition (`strike`)

#### Inputs

##### Product flows

###### Grid electricity for show strike and load-out (`strike_stage_electricity`)

Meter lighting, hoist/control or other real electrical load used by the strike attributable to the service. Assign once across shows sharing the work and separate any larger facility use.

- Selected flow: Grid electricity for show strike and load-out
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_stage_power_strike`
- Sources: `tdo-rider`

###### Physical touring puppet asset share (`touring_puppet_asset_share`)

Inventory each distinct puppet configuration or verified cohort and its actual full use history. Allocate manufacturing, replacement and retirement on compatible case scope and causal performance or duty use. Do not presume literal puppet counts from the case's rider.

- Selected flow: Physical touring puppet asset share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets_strike`
- Sources: `tdo-rider`; `greenbook-tour`

###### Touring aluminium scenery support assembly share (`touring_aluminium_set_support_share`)

Use the actual comparable installed and travelling assembly and remaining life. Do not count steel reinforcement or other components separately if already in the assembly dataset.

- Selected flow: Touring aluminium scenery support assembly share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets_strike`
- Sources: `tdo-rider`; `greenbook-tour`

###### Host venue stage luminaire asset share (`host_stage_light_share`)

Define actual luminaire type and stage use hours across all venue users. Split different observed devices; meter energy separately only if excluded by asset inventory.

- Selected flow: Host venue stage luminaire asset share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets_strike`
- Sources: `tdo-rider`; `greenbook-tour`

###### Host venue stage loudspeaker asset share (`host_stage_sound_share`)

Use independent actual speaker configuration. Subdivide stage devices where physically separate from speaker, and avoid reusing one device/type as a proxy for all equipment.

- Selected flow: Host venue stage loudspeaker asset share
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets_strike`
- Sources: `tdo-rider`; `greenbook-tour`

#### Outputs

##### Waste flows

###### Discarded vinyl stage floor covering from touring repairs or retirement (`discarded_vinyl_stage_covering`)

Only record actual discarded material, net of reusable portions and tare. Identify composition, verified receiver/treatment and whether already in a capital inventory. No claim of recycling from possibility alone.

- Selected flow: Discarded vinyl stage floor covering from touring repairs or retirement
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable quantity per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets_strike`
- Sources: `tdo-rider`; `greenbook-tour`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `tour_and_venue_shares` | tour legs and shared host resources | Assign direct stage circuits, venue occupations and direct travel legs first. For shared legs, establish all benefiting stops and non-show users, use physically justified vehicle/payload or person activity when portions can be separated, and distribute indivisible tour operation once across the matched completed-show cohort. Keep cancellation-related mileage and adjust return/deadhead at the itinerary level. Allocate common pre-hang, set-up and strike once across the shows actually supported using measured physical activity, with equal allocation only for materially equivalent shows sharing that work. Separately hired venue inventory replaces its included components only on a documented boundary. A performance fee, ticket proceeds and passenger headcount alone cannot allocate fuel or stage energy. | `mifo-performance`; `tdo-rider`; `greenbook-tour` |
| `attempts_and_assets` | cancelled, repeated and unfinished shows and durable equipment | Record failed rehearsals, repeat setup and abandoned/replaced attempts. Assign cancelled work to the matching eligible route cohort through reconciled actual tour records but do not count it as a performance. Use opening/closing work-in-progress records and transfer accumulated burden once at closure. For each puppet, scenery unit or technical asset multiply a matched lifecycle inventory by attributable duty divided by whole-life duty across all uses. Keep prior use, current use and evidenced remaining use and sum shares to one at retirement. Preserve reuse/return and separate retirement from service operations, with no unsupported avoided-production or recycling credits. | `tdo-rider`; `greenbook-tour`; `mifo-performance` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_show_stage` | stage | Actual setup window, stage plan and rider, preparation attempts, and provider handovers | Setup and technical responsibility log | Event and contract IDs, approved rider, setup times, actual technical checks, preparation attempts, host/producer roles and handover | Verify actual setup and tests against agreed responsibilities. Join to performance by engagement ID while retaining all actual attempts without implying delivered shows. | min; record | At each load-in, setup attempt, technical test or repeat, and readiness handover. | From arrival and access for load-in through cue rehearsal and actual readiness or aborted setup, including any carried-over preparation. | The host's load-in and stage areas, with the touring crew and venue technicians at their actual handover points. | per reference flow | Dated stage book, approved rider or documented change, division of technical duties, and actual crew checks and readiness sign-off where recorded. |
| `cp_show_perform` | perform | accepted_live_puppet_show | Performance and accepted show record | Event ID, actual show window and audience access, venue and programme, interruption/attempts, client acknowledgement | Compare actual delivered audience-facing performance to the commissioned programme, resolve material interruptions and count the eligible accepted event once. Link setup and strike by engagement ID. | item; min | For every scheduled show attempt, record actual delivery or interruption and any presenter acceptance. | From the first actual live cue through the end of the show or stoppage, and through confirmation of completion, a rerun or unresolved status. | The named indoor host stage and audience-facing auditorium for the contracted programme. | per reference flow | Actual run sheet and cue/incident records tied to the performance ID, with signed or equivalent presenter acknowledgement and evidence of approved deviations. |
| `cp_show_strike` | strike | Actual strike, technical hand-back and remaining exceptions under the same engagement | Strike and return-to-venue record | Event and site IDs, actual strike window, holdover and equipment return, technical hand-back and open exceptions | Trace actual strike and residual responsibilities to the same event. Record hand-back where required while linking to the performance acceptance instead of counting another show. | min; record | Record each actual teardown, equipment return or technical hand-back, including any follow-up for a held item. | From switch to strike after the show or after an aborted attempt through load-out, custody transfer and closure or carry-forward of unresolved exceptions. | The host stage, load-out point and actual handover between venue crew, touring company and any receiving party. | per reference flow | Strike and crew logs, equipment return or custody receipts, and linked hand-back or open-exception records matched to the same engagement and show outcome. |
| `cp_route` | tour | touring freight, separately purchased passenger and overnight activity | trip and lodging record | dates, origin/destination, stops, routing, mode and fuel or transport contract, actual distance, crew, loaded net freight, purpose and shared/empty segments, guest vs room nights | Map actual linked legs and evidence by contract/vehicle. Reconcile shared equipment and people movements to the same vehicle, including multipurpose stops and return. Confirm actual sold lodging basis. | vehicle-km; passenger-km; kg; guest-night | every segment or actual overnight stay | whole relevant tour, actual depot-origin and return to defined boundary | provider, company, receiving venue and accommodations | per reference flow | odometer, travel records, invoices or other activity evidence and itinerary matching. |
| `cp_stage_power_stage` | stage | setup_stage_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for actual setup, technical tests and venue/company stage equipment, standby and supplier boundary | Record actual electricity for actual setup, technical tests and venue/company stage equipment using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. Distinguish the required baseline and supplementary technical equipment and log actual device and dimmer settings during setup tests. Verify any show-specific heating or cooling during setup only from measurements or other documented evidence, and keep it separate from stage equipment electricity. | kWh; W; h | At phase boundaries and each metered interval or representative measured operating state during setup and testing. | From first attributable energization during load-in to readiness handover, including actual tests, repeat checks and standby. | Host technical supplies used during setup and the touring gear connected to them or separately metered. Identify any evidenced show-specific heating or cooling at its actual supply boundary. | per reference flow | Calibration records, time-aligned technical checks and meter readings or measured state power with durations and sampling coverage. Reconcile allocated loads and other uses to the matching parent interval. |
| `cp_stage_power_perform` | perform | live_stage_lighting_electricity; live_stage_sound_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for disjoint live performance lighting and sound circuits and cue times, standby and supplier boundary | Record actual electricity for disjoint live performance lighting and sound circuits and cue times using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. Use actual dimmer and device settings and keep required baseline and supplementary technical loads distinct. Verify show-specific heating or cooling only from measurements or other documented evidence. Record it at its own supply boundary, outside lighting and sound kWh. | kWh; W; h | At the live-phase meter boundaries and each recorded interval or representative measured lighting or audio state. | From the start of performance-phase readiness or preset loads through live cues, interruptions and attributable standby to the transition to strike. | Separate attributable lighting and audio circuits in the host stage and auditorium, with touring devices mapped to their actual supply. Identify any evidenced show-specific heating or cooling separately from those circuits. | per reference flow | Calibrated, timestamped readings or measured state loads, cue and dimmer/device logs, and parent/branch reconciliation over the same clock window, with bundled loads identified. |
| `cp_stage_power_strike` | strike | strike_stage_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for actual strike, close-down and return checks, standby and supplier boundary | Record actual electricity for actual strike, close-down and return checks using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. Log actual equipment and any dimmer settings through shutdown and distinguish required baseline equipment from additional equipment used in strike. If measurements or other documented evidence attribute heating or cooling to strike, record it separately at its own supply boundary. | kWh; W; h | At handover into strike, on measured strike intervals or relevant power-state changes, and at release of the supply. | From post-show or abort handover through teardown, any attributable hold or return check and final power-down. | Host stage and load-out circuits and the connected touring gear used for dismantling, close-down and technical hand-back. Identify any evidenced show-specific heating or cooling still in use during strike at its own supply boundary. | per reference flow | Calibration record and timed meter or operating-state log aligned to teardown and release; reconcile any common supply with other phases and verify provider coverage. Check phase handovers and venue bundle coverage for any verified thermal load so it enters the inventory at most once. |
| `cp_assets_stage` | stage | replacement_vinyl_floor_covering | Stage covering issue and replacement record | Job and material lot, installed vinyl and replaced portion, measured tared kg, supplier coverage, stock returns | Weigh or reconcile actual replacement covering supplied for setup by stock lot. Link removed flooring by material and job to strike, and separate repair inputs from the long-life equipment supplier inventory. | kg | For every actual issue, partial replacement, repair or return of a covering lot during setup. | From initial issue and installed quantity through actual replacement and stock return, with removed pieces followed by lot into strike. | The touring or host stock issuing the vinyl, the actual stage-floor installation and the point of return to stock. | per reference flow | Lot-matched issue and return records, tared scale reading or reconciled stock quantities, and a repair record distinguishing this material from the supplier's asset inventory. |
| `cp_assets_strike` | strike | touring_puppet_asset_share; touring_aluminium_set_support_share; host_stage_light_share; host_stage_sound_share; discarded_vinyl_stage_covering | Shared equipment closeout and stage waste register | Event, persistent asset/part and provider IDs, actual in-use intervals by stage, all-user lifetime activity, remaining use, discarded covering tared kg and receiver | Close partner and touring hardware shares against the same lifetime ledger, reuse and repair records. Weigh actual discarded flooring and match receiver and source lot to setup; avoid counting returned covering or already included treatment. | item; h; cycle; kg | Record each allocated use or repair and update at asset closeout, life-estimate change or retirement; record each actual covering return or discard. | Match the current engagement across setup, performance and strike to actual prior, current and evidenced remaining use over the asset life, and follow removed vinyl to return or actual receipt. | Identified touring puppets and set supports, host lighting and audio equipment, and real stock or waste receiving points. | per reference flow | Owner or supplier asset and lifecycle records, all-user duty and repair/reuse logs, disclosed remaining-life basis, and lot-matched tared waste weights and receiver receipts where discarded. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_accepted_shows` | all attributable inventory | Divide actual assigned activities by the positive count of unique, accepted, completed shows in the matched cohort. Include attributable failed/retried activity and residual pooled setup. Transfer opening accumulated activity once at the matching outcome; keep open shows out of output. | cp_show_stage; cp_show_perform; cp_show_strike; matched tour and technical activity | exchange per reference flow | `mifo-performance`; `tdo-rider`; `greenbook-tour` |
| `route_and_energy_reconcile` | vehicle, independent passenger and stage use | Sum actual distinct vehicle-path loads, with linked return and empty segments and no duplicate co-riders. Multiply actual separate passenger count by the applicable distance when that mode is used. For stage phases integrate measured W × hours divided by 1,000 or sum disjoint metered kWh. Sum assigned operation shares once against each actual parent pool. | cp_route; cp_stage_power_stage; cp_stage_power_perform; cp_stage_power_strike; actual shared pools | vehicle-km, compatible passenger-km, and kWh by phase, together with provenance | `tdo-rider`; `greenbook-tour` |
| `whole_life_allocation` | durable assets and separate waste | Multiply observed asset unit/inventory or retirement mass by assigned duty over matching whole-life duty. For venue lighting use actual corresponding stage duty; for puppets and sets include all uses that cause applicable wear, capacity or replacement. Reconcile users, periods and retirements before normalization. | cp_assets_stage; cp_assets_strike; cp_show_stage; cp_show_perform; cp_show_strike; cp_stage_power_stage; cp_stage_power_perform; cp_stage_power_strike | attributable asset items or material mass per reference flow | `greenbook-tour` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `verified_live_delivery` | eligibility and denominator | Confirm commissioned existing production, company and host responsibilities, actual venue show start/end and completed outcome. Record any aborted events, customer-approved changes and acceptance. | performance agreement, matching technical, run and completion records. |
| `operating_coverage` | foreground and allocation | Match transport distance and mode, separately measured venue and company activities, equipment and actual material use and return or disposal. Record gaps and assumptions for open tours or ongoing asset life. | meters, driver logs, actual venue list and stage responsibilities, equipment registers and treatment receipts. |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_show_and_scope` | production and venue gate | Reject venue hire or promotion alone, single artist supply, workshop/recording, missing actual live performance and presenter acceptance, or treating tickets or rehearsal as the reference. Verify service with actual stage configuration and host contribution. | `unsd-96220`; `mifo-performance`; `tdo-rider` |
| `validate_ledger_and_comparison` | resource proof and comparability | Reject nonpositive completed-show count, unsupported use of rider quantities, duplicated host and bundled inputs, missing failure or route legs, mismatched transport units, and lifetime shares not reconcilable. Compare matched production title/scale, duration, travel distribution, facility and stage scope, technical duties and acceptance. | `tdo-rider`; `greenbook-tour` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Model a commissioned indoor touring puppet-theatre performance with contracted production and host technical services. |
| allowed_use | Attributional study of a validated completed show and demonstrated transport, stage, share and material boundaries. |
| excluded_use | Audience footprint, promotion or venue operation, standalone artist pay, rehearsal-only, or general benchmark across performing arts. |
| required_metadata | Actual run and acceptance, tour/location, company-host roster, technical stages, meters and asset assumptions. |
| required_quality_disclosure | Shared trips and performances, unresolved facilities, failed work, partial utility and lifetime evidence, and real material reuse/treatment. |
| update_trigger | Material change in production version, touring/tech route, hardware ownership or duty, site or data comparability. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-96220 | official_guidance | UN Statistics Division, Central Product Classification 3.0 Explanatory Notes, 30 June 2025, pp. 525–526, 96210, 96220, 96310 and 96320. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Puppet-show production and presentation, distinct promotion and organisation and performing-artist or design services. |
| mifo-performance | dataset | Scènes francophones / Réseau Ontario, Théâtre de l’Œil – 176 pas – MIFO (2026-03-19), touring report fields for presentation, venue, audience, expense and separate workshop. https://scenesfrancophones.ca/node/75/spectacles/rapports/12751 | Records actual named presenter, company, venue, audience and fee, and distinguishes the workshop. No meter, travel route, precise engineering or lifetime data. |
| tdo-rider | handbook | Théâtre de l’Œil, 176 Steps Technical Rider (Quebec), pp. 1–4, venue/route; timing and staffing; set and lighting; sound, unloading and truck. https://www.theatredeloeil.qc.ca/wp-content/uploads/2023/08/Tech-Rider-176-Steps.pdf | Producer’s documented English production-family route and touring-versus-host responsibilities. Planned equipment ratings, room dimensions, durations and truck size are not the observed French performance or general defaults. |
| greenbook-tour | handbook | Theatre Green Book v2, Sustainable Productions, June 2024, chapter 6, Show Management and chapter 11, printed pp. 11–12 and 17–18. https://theatregreenbook.com/wp-content/uploads/2024/03/TGB_v2_Productions.pdf | Operational guidance for physical sets, reuse, show management, distinct freight and people movements and receiving-venue stock. No prescribed environmental intensities or representative case measurements. |
