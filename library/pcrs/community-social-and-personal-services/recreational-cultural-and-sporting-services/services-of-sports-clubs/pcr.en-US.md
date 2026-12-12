---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-sports-clubs
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Club organization of indoor long-course swimming races

## 1. Scope and Applicability

The provider is a member-based swimming club responsible for organizing and managing a scheduled indoor meet in a 50 m pool. The club provides eligible participants the opportunity to start an individually contested event under its declared meet rules. This covers preparing sessions, administering entries and withdrawals, arranging competition and any required warm-up water, marshalling and officiating or coordinating those functions, handling failures, and validating and issuing the official race dispositions. An open meet can accept eligible swimmers from other clubs. The output does not depend on the host club membership of each participant.

The CPC notes identify a swimming club's event organization and management under 96512. The service provider and responsibility distinguish it from independent event promotion and ordinary facility operation or access. The City of Leeds Swimming Club lists itself as the organizer and John Charles Aquatics Centre as venue of an actual 50 m qualifying meet. Its pack describes electronic timing, entry and rejection handling, withdrawal deadlines, warm-up and heat starts. The organizer's event-specific result includes a named final and confirms results were issued. The selected finish sheet alone does not establish all actual starts. These sources provide conditions and practice for one meet, with no transferred count, supplier or utility factor. [unsd-cpc-club-meet, leeds-club-host, leeds-meet-pack, leeds-meet-final]

This method excludes ordinary public and reserved training swim sessions, swimming instruction, swimmers' personal competition preparation and travel, relays, open-water races, independent event promotion, standalone sponsorship campaign/advertising and spectator, catering or broadcast products. Physically attributable facility and timing provision enter as service inputs or their disjoint measured components. Club events bundled with a separate comparable product require documented subdivision before comparison. World Aquatics' swimming rules distinguish a race that proceeds following the starting signal from a disqualification declared before it and give a timing failure procedure. The applicable local meet rules and official evidence identify the actual start and approved status. [wa-swimming-rules, swim-england-licensed, barrow-timing-hire, sport-england-pool-services]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.services-of-sports-clubs |
| classification_refs | CPC 3.0 96512 Services of sports clubs, narrower candidate scope |
| covered_products | Organization and management by a member-based club of a scheduled indoor long-course individual swimming meet |
| excluded_products | Independent event promotion or facility operation, public lap swimming, coaching, athlete services, advertising, relay or open-water competition and spectator, broadcast or catering products |
| representative_product | One verified club-managed participant start in an official individual round with an adjudicated disposition |
| production_route | Meet preparation and registration, competition pool provision, marshalled race start and timing, status verification and issued results |
| market_state | Verified eligible start plus first official availability of the signed-off result or non-ranking status for that round |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide a managed actual start to one eligible swimmer in a declared indoor long-course individual event round, from meet preparation to official status handoff and assigned closeout |
| How much | One qualified participant start in an official conducted round |
| How well | Responsible club, eligible entrant, authorized race conditions and a verified actual start with an adjudicated and accessible disposition. The method includes a DQ or DNF when officials confirm the swimmer actually started in a conducted round and issued that disposition. |
| How long or cycle | Organize the associated meet from project-specific preparations through the later of first official availability of the applicable dispositions and completion of attributable event reset, return and residuals handoff. Include in-window corrections and re-runs. Separate subsequent independent archival and publication work. |
| reference_flow_link | qualified_club_swim_start |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Club-managed qualified start in an indoor individual swimming race |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Responsible club and venue, meet governing rules and eligibility, course and event distances with stroke/round mix, defined participant-event-round key and evidence, timing and referee roles, cancellations and returned or void starts, DQ/DNF and DNS count rules, closure interval and scope, facility/timing obligations and options, common allocation and measured coverage |

Count each participant, event and official round once using a private pseudonymous record linked to the start signal and lane/judge evidence. Check the same-round re-run or amended result against the original authorized attempt. Cancelled or void attempts do not add output, though their actual covered burden remains. A separate scheduled final and heat can each qualify if actually started with an official disposition. A formal DQ means disqualification, DNF means did not finish, and DNS means did not start as used here. A cut entry, withdrawal, empty lane, early attempt aborted before the authorized start, or warm-up is excluded from the count. DQ and DNF alone do not establish actual participation in a conducted race. Confirm it independently using evidence of a start followed by an issued referee-approved status. Keep start uncertainty explicit if the public sheet only lists finishers or aggregate ranking.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_verified_starts | qualified_club_swim_start | Number of items | item | Use a unique meet, participant, event and round key tied to the actual start and first authoritative disposition. Retain aggregate reconciliation including DNS, started DQ/DNF, full finishes, voids and ambiguity. |
| track_service_windows | pool_hire_service, external_timing_service | Duration | h | Record covered service hours for the declared supplied lane/venue configuration or the timing equipment/operator package. Keep full-lane, warm-up and shared use tagged. Do not substitute booked duration for actual resource quantities. |
| match_energy_meters | registration_grid, timing_grid, results_grid, pool_component_grid, pool_component_heat | Energy | kWh for electricity, MJ for delivered heat | Record energy and cover periods independently. Reconcile club, venue and timing contractor boundaries. Nameplate kW and fees do not measure consumed energy. |
| track_water_and_waste | pool_component_water, backwash_to_sewer, printed_meet_paper, discarded_meet_paper | Volume or mass as listed | m3 or kg as listed | Track water supplied, retained, internally circulated and actually sent to each destination. Tare and weigh physically issued and removed paper and confirm waste recipient. |
| identify_asset_and_travel_basis | timing_console_asset, touchpad_asset, start_signal_asset, club_van_service | Number of items or length as listed | item or km as listed | Preserve physical unit, actual asset duty and lifetime. Log actual vehicle distance under the stated paid van service boundary and retain load and all legs. Use another measured transport basis when applicable. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified club with responsibility for the named meet, competition and warm-up venue, event programme, official rules and commercial/operating role declarations |
| starting_condition_role | The existing club, pool and timing equipment are service-enabling resources attributed where they support actual preparation and operation. |
| product_classification_scope | Scheduling, arranging and operating an individual indoor long-course swimming meet by a member-based sports club |
| recursive_input_rule | Link the actual facility and hired technical contributions or their resolved physical components once, with directly procured assets, materials, energy and waste treatment covered at their true interface. |
| upstream_dataset_requirement | Match energy carriers and geography, supplier package scope, compatible hours and pool area/lane configuration, water withdrawal/backwash route, actual asset use and material quality, transport category and measured basis. |
| disclosure | Declare facility and club responsibilities and actual covered windows, technology and load partition, recorded starts/status, equipment ownership and remaining sourcing or measurement gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_meet_responsibility | prepare_meet, officiate_races | Read evidence of organizers, venue permissions and officiating responsibilities separately. An entry or payment is an administrative milestone. It does not establish a start. Identify the club that approves and delivers meet organization when independent support is purchased. | unsd-cpc-club-meet, leeds-club-host, leeds-meet-pack |
| boundary_pool_use | reserve_pool, pool_hire_service, pool_component_grid, pool_component_heat, pool_component_water, backwash_to_sewer | Document actual competition and warm-up pool windows, changing and poolside scope, lane/water area, ventilation and recovered or discharged water at the operator's boundary. Use a matched facility service input or disjoint component accounting for every resource. Include gate-necessary in-use and readiness costs. Keep general facility operation as a separate provider output. | leeds-meet-pack, sport-england-pool-services, pef-physical-allocation |
| boundary_timing | officiate_races, external_timing_service, timing_grid | Establish whether facility, club or timing supplier provides the starter, equipment, official measurement, reporting, backup operation and power. Assign each element once with all necessary setup, backup/reconciliation and removal. Mere equipment availability or a supplier's published offering does not prove its use at this meet. | leeds-meet-pack, wa-swimming-rules, barrow-timing-hire |
| boundary_results | qualified_club_swim_start, release_results | Establish officials' approved disposition and first availability to authorized users. Meet-end closure is the later of results handoff and attributable event reset, return and waste handoff. Keep necessary corrections through closure, and subdivide later rankings archive, independent broadcast, sponsorship content and spectator operations. | leeds-meet-final, swim-england-licensed, wa-swimming-rules |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `prepare_meet` | Prepare meet, entries and site logistics | required | Organize defined sessions, eligibility decisions, reporting and actual supplier coordination by the host club. | club organization and material preparation | per reference flow |
| `reserve_pool` | Supply competition and warm-up pool windows | required | Use identified booked and served facility windows with physical and contractual responsibility recorded, or reconstruct actual disjoint operating inputs. | venue service and attributable operation | per reference flow |
| `officiate_races` | Marshal and officiate authorized starts | required | Verify lane and start against conducted round and referee adjudication. Record actual club and contractor timing roles. | managed participant-start service and timing | per reference flow |
| `release_results` | Approve and issue result status and close meet | required | Check authoritative result or non-ranking status after race and make it available to authorized recipients. Record setup reversal and supported delayed corrections through closure. | results handoff and verification | per reference flow |

The cards specify representative exchanges. Include each exchange when its stated conditions occur. Verify its actual supplier or recipient.

### Process: Prepare meet, entries and site logistics (`prepare_meet`)

#### Inputs

##### Product flows

###### Delivered grid electricity used for club meet registration and scheduling (`registration_grid`)

Measure actual organizer workstation, printer and room circuits in preparation use. Share residual electricity on observed eligible device duty. Exclude electricity already supplied as a measured service input.

- Selected flow: Delivered grid electricity used for club meet registration and scheduling
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_registration.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_registration`
- Sources: `leeds-meet-pack`

###### Uncoated paper supplied for meet instructions and race records (`printed_meet_paper`)

When physical sheets are required, record issue, returns, retries and tared mass using actual sheet size/stock. Separate other materials and supplied printing, with no duplicated paper or printer inventory.

- Selected flow: Uncoated paper supplied for meet instructions and race records
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_paper.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper`
- Sources: `leeds-meet-pack`

###### Dedicated hired light van transport for swim-meet equipment (`club_van_service`)

Apply only to actual dedicated loaded or attributable return legs on the supplier's vehicle-distance basis. For pooled contractual freight match actual mass and distance to the supplier basis with separately verified flows. Do not layer on fuel already covered.

- Selected flow: Dedicated hired light van transport for swim-meet equipment
- Flow property / unit: Length / km
- Amount rule: Attributable quantity per reference flow from cp_van.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_van`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Separately collected discarded paper from swim-meet organization (`discarded_meet_paper`)

Use actual separately removed paper and documented collection destination. Subdivide event and office waste and exclude forms retained or reused. If mixed residuals are the actual outgoing stream, model it once as mixed residuals.

- Selected flow: Separately collected discarded paper from swim-meet organization
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_paper_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_waste`
- Sources: `pef-physical-allocation`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Supply competition and warm-up pool windows (`reserve_pool`)

#### Inputs

##### Product flows

###### Contracted competition and warm-up pool facility provision (`pool_hire_service`)

Specify actual supplied configuration and exclusive/shared phases for contracted duration. State included pools, lanes, infrastructure, plant, water and staff duties. Link a matching provider process or separately modeled components and record which responsibilities are not covered.

- Selected flow: Contracted competition and warm-up pool facility provision
- Flow property / unit: Duration / h
- Amount rule: Attributable quantity per reference flow from cp_pool_hire.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pool_hire`
- Sources: `leeds-club-host`; `leeds-meet-pack`; `sport-england-pool-services`

###### Delivered grid electricity for allocated pool mechanical and lighting duty (`pool_component_grid`)

Use when disaggregated venue activity is needed and electricity is outside the linked service. Include measured circulation/ventilation/pool lighting, readiness and actual joint components. Remove club timing and independently billed loads already assigned.

- Selected flow: Delivered grid electricity for allocated pool mechanical and lighting duty
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_pool_grid.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pool_grid`
- Sources: `sport-england-pool-services`; `pef-physical-allocation`

###### Delivered heat exchanged into the indoor competition pool facility (`pool_component_heat`)

Apply to actual delivered heat if disaggregated, from matched thermal meters and served facility windows. Distinguish boiler fuel or electric heat produced onsite from purchased delivered heat. Never use multiple energy forms for the same upstream duty.

- Selected flow: Delivered heat exchanged into the indoor competition pool facility
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per reference flow from cp_pool_heat.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pool_heat`
- Sources: `sport-england-pool-services`; `pef-physical-allocation`

###### Mains make-up water supplied to the competition pool (`pool_component_water`)

Record verified net supplied make-up water where disaggregated. Distinguish hot water for separate showers, source and retained inventory. Internal recirculation throughput and pool fill volume are not new make-up water.

- Selected flow: Mains make-up water supplied to the competition pool
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_pool_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pool_water`
- Sources: `sport-england-pool-services`

###### Sodium hypochlorite solution supplied to pool treatment (`pool_hypochlorite`)

Include this product only where the venue confirms an actual separately accounted sodium hypochlorite dose. Record solution mass and active fraction. Keep other disinfectants and dynamic generation systems separate. No dosing rate transfers from design guidance.

- Selected flow: Sodium hypochlorite solution supplied to pool treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per reference flow from cp_pool_dose.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pool_dose`
- Sources: `sport-england-pool-services`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

###### Swimming pool filter backwash wastewater to sanitary sewer (`backwash_to_sewer`)

Apply only if this material transfer and path are evidenced and not covered by a bundled pool operation. Distinguish reused backwash, shower sewage and direct discharge routes. Transfer and receiving wastewater treatment are linked once.

- Selected flow: Swimming pool filter backwash wastewater to sanitary sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity per reference flow from cp_pool_drain.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pool_drain`
- Sources: `sport-england-pool-services`

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Marshal and officiate authorized starts (`officiate_races`)

#### Inputs

##### Product flows

###### Contracted swim meet timing system operation (`external_timing_service`)

When hired, use covered duration and actual bundle scope, whether transport, power, pads, controller, starter, backup, results handoff and crew are included. Verify the event-specific supplier and never infer that the club buys the independent example's package.

- Selected flow: Contracted swim meet timing system operation
- Flow property / unit: Duration / h
- Amount rule: Attributable quantity per reference flow from cp_timing_hire.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_timing_hire`
- Sources: `barrow-timing-hire`; `wa-swimming-rules`

###### Delivered grid electricity used for independently counted race timing (`timing_grid`)

Measure all compatible sessions from installation checks through reset, including controller, start signaling, backup gear and board power where due and not counted in the facility meter service. Distinguish externally covered timing.

- Selected flow: Delivered grid electricity used for independently counted race timing
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_timing_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_timing_power`
- Sources: `wa-swimming-rules`; `barrow-timing-hire`

###### Electronic swimming timing console (`timing_console_asset`)

For individually modeled equipment only, allocate supported life shares from actual setup, race and closing duty. Count the independently supplied console and its lifecycle once. Distinguish any additional computer or scoreboard if material.

- Selected flow: Electronic swimming timing console
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_console.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_console`
- Sources: `barrow-timing-hire`; `pef-physical-allocation`

###### Automatic swim timing lane touchpad (`touchpad_asset`)

Use installed and backup touchpads where actual inventory and duty records support them, and age/replace by pad. Exclude once separately counted by a venue or hire provider. No equivalence between a number of lanes and actual pads.

- Selected flow: Automatic swim timing lane touchpad
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_pad.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pad`
- Sources: `leeds-meet-pack`; `barrow-timing-hire`

###### Electronic swimming race start signal unit (`start_signal_asset`)

Disaggregate actual electronic start signal device if service inventory does not already contain it. Track use from setup to reset and documented technical life with distinct asset key.

- Selected flow: Electronic swimming race start signal unit
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity per reference flow from cp_start_unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_start_unit`
- Sources: `wa-swimming-rules`; `barrow-timing-hire`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

###### Club-managed qualified start in an indoor individual swimming race (`qualified_club_swim_start`)

One qualified participant actually starting an authorized conducted round with official issued disposition. Link official lane and signal or an equivalent corroborated start record to the referee-approved final status through closeout.

- Selected flow: Club-managed qualified start in an indoor individual swimming race
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_start_count`
- Sources: `unsd-cpc-club-meet`; `leeds-meet-pack`; `leeds-meet-final`; `wa-swimming-rules`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

### Process: Approve and issue result status and close meet (`release_results`)

#### Inputs

##### Product flows

###### Delivered grid electricity for officiating records and results issuance (`results_grid`)

Meter separable recording, desk review, export and first handoff device work through event closure, removing timing/registration power already included. Subdivide separately supplied hosting and subsequent ranking or unrelated use if material.

- Selected flow: Delivered grid electricity for officiating records and results issuance
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity per reference flow from cp_results.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_results`
- Sources: `leeds-meet-final`; `swim-england-licensed`

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

#### Outputs

##### Product flows

Add each actual measured exchange in this group as its own flow.

##### Waste flows

Add each actual measured exchange in this group as its own flow.

##### Elementary flows

Add each actual measured exchange in this group as its own flow.

## 7. Allocation and Multifunctionality

| rule_id | Applies to | Rule | Evidence | source_ids |
| --- | --- | --- | --- | --- |
| assign_organizer_and_suppliers | prepare_meet, reserve_pool, officiate_races, release_results | Directly assign meet preparation, operated rooms, competition/support time and supplies by event code, affected spatial boundary and meter. Resolve overlaps across contracts before attribution. Distinguish distinct outputs and setups in the same building, including ordinary swimming and separate ticketed activities. | Contract responsibility scope, disjoint meters, actual lane and time logs, equipment ownership and supplier inclusions | unsd-cpc-club-meet, leeds-club-host, pef-physical-allocation |
| allocate_pool_loads | pool_hire_service, pool_component_grid, pool_component_heat, pool_component_water, pool_hypochlorite, backwash_to_sewer | Separate actual dedicated facility loads first. For shared residuals use measured physical service to the joint users, on the same measurement basis and over the same intervals. Options include effectively served area-time for comparable room lighting, documented equivalent circulation loads for the same controlled water body, or thermal energy delivered to each branch for heat. Do not apply one lane-hour ratio to all loads. Use actually verified dosing, backwash events and water transfer paths over windows that include all beneficiaries. | Venue supply boundaries, heat/circuit water meters, load testing, coverage across sports and general operation, actual treatment work | sport-england-pool-services, pef-physical-allocation |
| allocate_timing_and_logistics | external_timing_service, timing_grid, timing_console_asset, touchpad_asset, start_signal_asset, club_van_service | Apportion timing suppliers and equipment according to actual exclusive operation or verified common technical duty among all users of the same resource, including any common standby attributable to the meet. Attribute hired late/empty transport legs only if tied to the dedicated job and otherwise use the correct common load basis. Preserve asset manufacture, repairs and end-of-life once. | Supplier package, attributable load and use logs, asset warranty/use/maintenance, actual transport responsibility and reuse | barrow-timing-hire, wa-swimming-rules, pef-physical-allocation |
| allocate_failed_effort | prepare_meet, reserve_pool, officiate_races, release_results | Keep actual accepted-entry processing, non-starts, referee checks, authorized timing backups, same-round retries and reject work incurred on the studied meet within the contemporaneous burden. A different independent cancelled event is separately identified. An all-cancelled meet with no proved recipient service cannot have a per-start result. If work is transferred to a replacement meet, link the actual reused resources with traceability. | Work orders, revisions and cancellation logs, use of suppliers and accepted status before closeout | leeds-meet-pack, wa-swimming-rules, pef-physical-allocation |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Use one meet key with auditable sessions and process records. Capture anonymized start evidence and official closure, actual timing duties, and meter or delivery windows independently. Inclusion of a scheduled session never indicates actual service use. Declare data gaps and scale limits. Record zero only where an actual observation or confirmed supplier boundary establishes absence.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_registration` | `prepare_meet` | Delivered grid electricity used for club meet registration and scheduling | Club plug/circuit record | Meter or device ID, start/stop kWh, load/activity tags and total office features | Meter actual processing, printing and partial idle periods. Remove separately billed or common office activities before using verified residual duties. | kWh | Per metered active or held block | Meet-specific preparations through last registration use | Assigned organizer desks and circuits | per reference flow | Meter interval and circuit reconciliation with all users |
| `cp_paper` | `prepare_meet` | Uncoated paper supplied for meet instructions and race records | Issue and stock/weight record | Paper formulation and basis, count or measured mass, job ID, opening and ending stocks | Measure issued net sheets by actual weight or verified stock specification. Reconcile retries, returned stock and separately supplied print. | kg | At issue and reconciliation | Actual administrative and results work through closure | Club issue store and print work | per reference flow | Tare and product receipt, documented use and rejection |
| `cp_van` | `prepare_meet` | Dedicated hired light van transport for swim-meet equipment | Supplier route record | Vehicle type, exclusive or pooled, payload, leg trace, km and supplied boundary | Match driven legs and used supplier basis to issued equipment. Verify assignment of the return and empty legs only as applicable. Subdivide other clients or passengers. | km | Per used journey leg | Actual delivery and return through closeout | Club to pool and return destination where covered | per reference flow | Supplier dispatch record and distance reconciliation |
| `cp_paper_waste` | `prepare_meet` | Separately collected discarded paper from swim-meet organization | Waste collection and weight ticket | Net collected weight, sorting, retained paper and actual recipient | Match tared sorted mass to meet and confirm downstream handoff. Determine if the receiving stream remains separate. | kg | By collection event | Meet waste through attributable collection handoff | Venue/club designated collection circuit | per reference flow | Scale check, segregation and actual handler receipt |
| `cp_pool_hire` | `reserve_pool` | Contracted competition and warm-up pool facility provision | Facility service and delivery record | Actual handed-over hours, pool/lanes, warm-up, fixtures, underserved periods, scope of bill | Reconcile reservation terms, actual signed handover and timing of release. Identify circuits and waste treatment already covered. Record provided readiness if caused by this meet. | h | Every actually served segment | Pool readiness, warm-up, racing and return | Competition/warm-up pool and designated venue areas | per reference flow | Facility operator evidence, use log and absence/overlap confirmation |
| `cp_pool_grid` | `reserve_pool` | Delivered grid electricity for allocated pool mechanical and lighting duty | Provider circuit/submeter log | Meter IDs, period kWh, pools/lanes served, flow/light/ventilation load and timing circuit isolation | Record matched branch totals and actual booked/operated sessions. Reconcile unrelated use and include expected start-up only when it was measured. | kWh | By metered interval and session | Relevant periods before and after live races | Supplied facility scope, excluding duplicated club equipment | per reference flow | Meter accuracy, active/idle tags and circuit attribution |
| `cp_pool_heat` | `reserve_pool` | Delivered heat exchanged into the indoor competition pool facility | Thermal meter and mode records | Paired flow/return record, temperatures or enthalpy, overlapping tenants and meter-level losses | Read heat delivered and verify supplier treatment of in-house fuel or heat pump. Partition heating using measured delivered branch demand rather than entry count. | MJ | Per thermal interval | Actual pool operation and confirmed readiness/return duty | Shared heating network at controlled supply boundaries | per reference flow | Matched readings and downstream/upstream heat and energy reconciliation |
| `cp_pool_water` | `reserve_pool` | Mains make-up water supplied to the competition pool | Meter and pool-stock ledger | Make-up supply meter and source, recirculation map, pool stock and coincident bath use | Read net new supply in study window. Separate disjoint shower streams and verified return if present. Keep internal cumulative flow out of external withdrawal quantity. | m3 | Per meter interval | Actual facility supply with matched stock changes | Pool supply and stored water boundary | per reference flow | Calibrated meter, supply identity and mass balance evidence |
| `cp_pool_dose` | `reserve_pool` | Sodium hypochlorite solution supplied to pool treatment | Chemical consumption record | Actual product and mass/batch, active concentration or solution basis, stock and covered process | Reconcile pre/post dosing tank from operator logger or verified dosing receipts. Allocate only to the served pool and avoid duplicate supplier inventory. | kg | Per dosing or stock interval | Matching covered operation and justified shared treatment interval | Actual facility dosing equipment | per reference flow | Actual formulation and reconciled dose, treated users included |
| `cp_pool_drain` | `reserve_pool` | Swimming pool filter backwash wastewater to sanitary sewer | Discharge meter and receiving document | Discharged volume, controller log, physical pathway, water class and treatment operator | Match real backwash event and sewer handoff. Separate reuse/retention and other water operations. Link actual treatment once. | m3 | By event or discharge meter | Covered wash cycles through actual transfer | Treatment subsystem and declared outlet | per reference flow | Discharge permission/recipient evidence and meter reconciliation |
| `cp_timing_hire` | `officiate_races` | Contracted swim meet timing system operation | Timing supplier service record | Provider IDs, covered time, gear/operator scope, included transport/electricity/reporting and overlaps | Verify actual installation/start tests, operation, backup/re-runs and return associated with supplied package. Record missing physical or duplicate component coverage. | h | Per supplier session | Contracted covered active and support windows through release | Named meet and supplier-covered equipment/crew | per reference flow | Checked contract, measured operation and sign-off on a consistent hourly basis |
| `cp_timing_power` | `officiate_races` | Delivered grid electricity used for independently counted race timing | Timing electrical record | Circuit/device energy and load, fallback or downtime and actually covered work | Meter disjoint club timing power. Include checks or aborted rounds. Confirm no overlapping facility or hired package meter allocation. | kWh | Per setup/test/race/reset session | Through demobilization and supported timing corrections | Timing circuit outside linked pools and supplier packages | per reference flow | Meter crosswalk with time/role duty and all beneficiaries |
| `cp_console` | `officiate_races` | Electronic swimming timing console | Timing hardware/duty record | Asset ID, specification, total/eligible usage, technical life, repairs and retirement | Reconcile identical lifetime/use basis, positive service capacity and supplied equipment scope. Count separate manufacture and treatment once. | item | Per event, life check at replacement | Eligible duty through event closure with verified life denominator | Actual stand-alone timing controller | per reference flow | Asset record, supported life and actual duty, supplier duplication check |
| `cp_pad` | `officiate_races` | Automatic swim timing lane touchpad | Lane timing device and replacement file | Permanent/portable panel ID, working lane, deployment, cycles and repair/disposal | Track distinct pads actually supplied and duty until it stops. Under shared equipment account readiness and pool rental boundary on matching use basis. | item | Per deployed pad and event use | Setup, live, standby and teardown for identified sessions | Pool lane installed or hired timing pads | per reference flow | Record working deployment and life basis, not inventory capacity |
| `cp_start_unit` | `officiate_races` | Electronic swimming race start signal unit | Start device ledger | Asset key, equipment role, separately owned/hired state, start and test duty, verified life | Log start and backup/test duty for actual electronic start device with same life basis. Exclude if covered as embedded timing service. | item | Each event and asset configuration | Start preparations through reset and returns | Competition starter installation | per reference flow | Installed-supplier record, no cutoffs by unknown service life |
| `cp_start_count` | `officiate_races` | Club-managed qualified start in an indoor individual swimming race | Private event-section start and referee record | Pseudonymized start key, event and round, lane, actual start evidence, result disposition and official issue | Reconcile chief referee/timing or corroborated manual records with authorized programme and official approved output. Deduplicate re-runs in the same round, remove void and DNS, require actually started DQ/DNF. Report aggregates only. | item | Each authorized round, closeout reconciliation | Relevant completions through approved status and closure | Competition start and official result desk | per reference flow | Status traceability and primary timing/referee evidence, ambiguity ledger |
| `cp_results` | `release_results` | Delivered grid electricity for officiating records and results issuance | Results desk power and handoff log | Circuit ID, meter interval, approved status timestamp, confirmations, in-scope corrections and idle/work tags | Attribute only disjoint results validation/export resources through closure. Separate downstream publication and validate electricity after same workstation registration shifts. | kWh | By session and approved handoff | Observed results work until the end of covered event closure | Own operated device and agreed handoff channels | per reference flow | Meter, overlap and signed-off result traceability |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_round_starts | qualified_club_swim_start | N is the number of distinct eligible participant-event-round keys with independent actual-start evidence and an issued official disposition in the closed meet. Count one even where the official result is non-ranking if the actual start and conducted round are confirmed. Remove empty lanes, DNS, abandoned efforts and duplicate results. Require N greater than zero. | Authorized event rounds, timing or corroborating witness records, official statuses and change log | N actual managed starts | unsd-cpc-club-meet, leeds-meet-pack, leeds-meet-final, wa-swimming-rules |
| normalize_foreground | all inventory rows | For each non-reference exchange, divide verified closed-meet burden attributable to the covered events by N. Keep direct and resolved shared quantity, compatible preparation, failures and necessary post-result return in the numerator. When N is zero or ambiguous, report unresolved coverage and actual incurred activity without a per-start estimate. | N and matched meter, provider, asset, occupancy and residual records | Actual flow quantity per managed start | pef-physical-allocation |
| reconcile_supplier_load | pool_hire_service, external_timing_service, registration_grid, timing_grid, results_grid, pool_component_grid, pool_component_heat | For each pool or technical supply record place each actual covered element in a mutually exclusive package or component mode. Deduct direct or separately identified other loads from each compatible meter pool. Attribute any common remainder as residual times eligible physical driver divided by total positive physical driver on the same basis. Reconcile direct, allocated, excluded and unknown quantities to the complete total. Base any area/time or load model on observations of served circuits and actual use. | Supplier scope and linked inventory, measured meter total and disjoint branch/duty records across all users | Nonoverlapping attributable pool and timing activity | barrow-timing-hire, sport-england-pool-services, pef-physical-allocation |
| reconcile_water_and_materials | pool_component_water, pool_hypochlorite, backwash_to_sewer, printed_meet_paper, discarded_meet_paper | Match outside intake and closing/opening water stock to verified discharge, overflow, treatment reuse and significant vapour or other losses when applicable. Internal circulation is tracked for process energy, without adding fresh intake. Account for actual dosing and verify discharge type and recipient. Reconcile club paper received and held, useful outputs, waste and reused stock to relevant recipient/environmental pathways. Add separate actual significant direct releases or distinct material/treatment exchanges when measured. | Actual source, gate readings and water stock ledger, formulation and waste records | Net makeup and treatment inputs, independently attributed residuals by verified route | sport-england-pool-services, pef-physical-allocation |
| allocate_service_assets | timing_console_asset, touchpad_asset, start_signal_asset | Multiply each documented actual supplied item's asset inventory by eligible device-duty over its supported lifetime duty on an identical basis. Require a positive denominator. Keep repeated hire components, venue capacity or pooled pads separate from observed use. Align manufacture, maintenance and retirement responsibility without duplicate burdens. | Identified item, comparable life denominator, actual duty and repair/retirement schedule | Asset units attributed to study period before normalization | barrow-timing-hire, pef-physical-allocation |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| organization_and_eligibility | organizer role and approved programme | Verify club organization responsibility, actual consulted provider, rules and eligibility, started classes/rounds and course characteristics. State any independently contracted common work. | Actual programme and licensing, organizer agreements and role records |
| start_quality_and_closure | start records and dispositions | Preserve private race/athlete keys, round and start reconciliation, separate DQ/DNF/DNS/finish/void status, timing backup or documented appeals and first result availability. Record event teardown/return, time overlap and held work. | Signed-off results sheets/status, referee logs, data privacy and audit aggregate |
| supply_and_use | meters, packages and hosted capacity | Ensure utility coverage and temporal match to operated windows, direct and residual drivers for all users, qualified affected areas, installed equipment and the provider life boundary. | Contracts, meter scope/certification, map of use and detailed allocation |
| actual_residuals | residual substances and processing | Distinguish documented sealed waste or drainage route from uncertainty, recycled/retained assets and material and water types. Source rates cannot replace primary wastewater, treatment or quantity evidence. | Consistent storage and discharge logs, weight records, supplier confirmation and uncertainty notes |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_club_product | prepare_meet, officiate_races | Identify the club with actual organizing and management responsibility. Require indoor 50 m course and covered individual events. Do not use this reference for separately supplied promotion, coaching, facility admission or a ticketed spectacle. | unsd-cpc-club-meet, leeds-club-host, leeds-meet-pack |
| verify_counted_starts | qualified_club_swim_start, release_results | Require actual starts, conducted rounds and communicated official results or statuses. Reject DNS, warm-up, cancelled or void departures and duplicate exports. A DQ/DNF label, membership card, start list, payment, awards table or result totals alone cannot establish delivery count. Record lane-level corroboration without publishing private records. | leeds-meet-pack, leeds-meet-final, wa-swimming-rules, swim-england-licensed |
| verify_measurement_partitions | reserve_pool, pool_hire_service, external_timing_service, timing_grid | Confirm shared circuit, heat, water and timing allocation covers all relevant supplied areas or sessions. Reconcile package and foreground elements, including common pre-operation, stock changes, waste treatment, transport scope and asset lives where applicable. Reject duplicates and unsupported assumed zeros. | sport-england-pool-services, barrow-timing-hire, pef-physical-allocation |
| verify_closeout | release_results, results_grid | Trace to the later of first official results/status availability and actual attributable reset, return and material handoff. Show any incomplete work and exclude later independent archive/rankings duties when they follow closure. | leeds-meet-final, swim-england-licensed, leeds-meet-pack |
| verify_comparison | results | Before comparison require a compatible provider scope, long-course facility and event stroke/distance/round mix, actual managed starts, warm-up and venue service windows, comparable approved timing dispositions and sensitivity to facility and timing boundary differences. | unsd-cpc-club-meet, leeds-meet-pack, sport-england-pool-services, pef-physical-allocation |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Club's foreground indoor long-course individual swimming meet organization service |
| downstream_use | Attribute an identifiable club-organized competition service component or model compatible provided actual starts under known conditions |
| allowed_use | Real agreed club management, declared competition course and qualifying conditions, auditable actual starts and comparable measured supplier burdens |
| excluded_use | Whole venue subscription or meet ticket, ordinary swimming, unrelated leisure or multi-event promoter, competitor's personal footprint and spectator products |
| required_metadata | Provider and controlled scope, start criteria, closure and disjoint venue/timing interface, supplier and meter coverage, end uses and allocation drivers |
| required_quality_disclosure | Incomplete timings and unsupported status, amount/identity gaps, failed work, allocation and time differences and technology boundaries |
| update_trigger | Meet delivery changes in roles or course, eligibility, equipment, facility or other common resources and data quality |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-club-meet | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, PDF p. 528 (96511, 96512, 96520). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Swimming club event organization and management, distinguish independent promotion and operating or providing access to swimming facilities. |
| leeds-club-host | literature | City of Leeds Swimming Club, “City of Leeds National Qualifier Meet (50m)”, Details, Organizer and Venue. https://www.swimleeds.org.uk/meet/city-of-leeds-national-qualifier-meet-50m/ | Identifies the club organizer and separately names the venue. It gives no equipment supplier or electricity terms. |
| leeds-meet-pack | literature | City of Leeds Swimming Club, “National Qualifier 2026” official information pack, Facilities PDF p. 2, conditions 6–8 and 11 PDF p. 5, and conditions 15 and 24 PDF p. 6. https://www.swimleeds.org.uk/wp-content/uploads/2026/02/city-of-leeds-national-qualifier-meet-2026-info-pack.pdf | Actual meet configuration, separate entry/rejection and withdrawal handling, warm-up and actual authorized heat structure. No accepted entry count is a start count. |
| leeds-meet-final | literature | City of Leeds Swimming Club results, SPORTSYSTEMS, “Open/Male 400m Freestyle – Final”, published event result page. https://liveresults.swimleeds.org.uk/events/2026/city-of-leeds-national-qualifier-meet-2026/RB4F301.HTM | Actual event's results publication and round context. The selected sheet does not establish complete starts, DNS/DQ/DNF or applicant coverage. |
| swim-england-licensed | official_guidance | Swim England, “Licensed Meets”, licensing and official result submissions. https://www.swimming.org/sport/licensed-meets/ | Competition validation and distinct downstream ranking workflow. No event size, energy use or start coverage. |
| wa-swimming-rules | standard | World Aquatics, Competition Regulations, February 2026 edition, Part Two §§4.4–4.4.2 PDF p. 60 and §11.1 PDF p. 64. https://resources.fina.org/fina/document/2026/02/18/e6815ecc-06d9-4f0b-98e9-4c441cf5e6a3/2026-02-18_World-Aquatics_CR-Final.pdf | Technical distinction of pre- and post-signal disqualification and backup timing/results checks. Use actual governing meet rules and actual status evidence. |
| barrow-timing-hire | literature | Barrow Amateur Swimming Club, “Swimming Timing System Hire / Support”, system and operator offering. https://www.barrowasc.co.uk/contact-us/timing-system-hire-support/ | Actual independently offered timing bundle, physical assets and optional results. Leeds use of this supplier or scope is unverified. |
| sport-england-pool-services | handbook | Sport England, Swimming Pools Design Guidance Note, revised 2011, physical PDF p. 58 (building services) and p. 61 (filtration). https://sportengland-production-files.s3.eu-west-2.amazonaws.com/s3fs-public/swimming-pools-design-2011-rev3.pdf | Utility, filtration, backwash and physical facility service routes. Guidance is not venue operational load data. |
| pef-physical-allocation | method_factor | European Commission Recommendation (EU) 2021/2279 corrected consolidated text, Annex I §4.5, PDF pp. 87–88. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Subdivide and assign common resource operations on a measured or justified physical basis. |
