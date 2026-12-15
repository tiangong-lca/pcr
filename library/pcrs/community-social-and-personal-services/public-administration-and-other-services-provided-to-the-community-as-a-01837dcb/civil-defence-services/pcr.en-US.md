---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.civil-defence-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# New Zealand national civil defence exercise delivery

## 1. Scope and Applicability

This PCR measures one completed core delivery event of a New Zealand National Emergency Management Agency (NEMA) national Tier 4 civil defence preparedness exercise for a simulated natural hazard. Include the directly attributable preparation and the initial exercise-specific evaluation and closure activities actually performed by the service providers. The public civil defence service falls within CPC 3.0 subclass 91250. The reference product is the coordinated national event regardless of how many regions, sessions, participating organisations or calendar days it spans.

NEMA's 2024/25 annual report records that Exercise Tahu-nui-a-Rangi commenced on 27 March 2025 and describes a five-day sequence across the exercise with a planned November conclusion. The Otago Civil Defence and Emergency Management Joint Committee paper of 5 March 2026 records that the Tier 4 national space-weather exercise was held on 5–6 November 2025. Rangitīkei District Council's 2025/26 annual report corroborates actual exercise participation under its civil defence performance reporting. The two November days comprise a single national core delivery in the same identified exercise. The five-day description is a wider programme structure and does not establish five completed core deliveries, effort at any location or the participation on each stage. The cited occurrence records do not establish exact work hours, local travel, detailed attendance, actual use of individual venues or tools, or completion of the first closure cycle.

Include only actual physical exchanges caused by delivering the exercise. Simulated resource requisitions, interruptions and deployments convey information and create no physical flow by themselves. Exclude actual emergency response, deployment or recovery, stand-alone readiness education, separate local exercises, public communications campaigns, police or fire protection, and implementation of improvements after the initial closure. Administrative or logistical support commissioned for the exercise remains eligible when the actual activity and boundary are evidenced.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.civil-defence-services |
| classification_refs | CPC 3.0 91250, narrower |
| covered_products | One national Tier 4 civil defence core exercise led by New Zealand NEMA in a natural-hazard scenario with verified delivery, linked actual preparation and attributable initial closure. |
| excluded_products | Exercise plans without core delivery, attendance events as products, independent courses or regional exercises, real emergency response and recovery, police and fire protection, simulated resource transfers, post-exercise improvement delivery. |
| representative_product | The coordinated national Tier 4 core delivery of Exercise Tahu-nui-a-Rangi on 5–6 November 2025. |
| production_route | Event-specific preparation and organiser coordination, observed delivery of the coordinated national core, event-specific evaluation and initial closure where actually performed. |
| market_state | One verified core event delivered, with linked ancillary work and closure evidence or an explicitly disclosed closure coverage gap. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One completed coordinated national Tier 4 natural-hazard civil defence exercise core delivery. |
| How much | 1 item |
| How well | Identify the national organiser, tier, named event, broad hazard class and dated actual core completion evidence. Resolve the participant and supplier accounting boundary and link attributable phases, closure evidence and known gaps. |
| How long or cycle | Start at the earliest documented dedicated preparation supporting the same core event and end at the initial event-specific closure boundary. Where closure evidence is unavailable, report measured coverage to an explicitly dated cut-off while retaining the verified core completion. |
| reference_flow_link | completed_nema_core_exercise |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed NEMA Tier 4 natural-hazard civil defence core exercise |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | national organiser and tier; non-sensitive event identity and broad natural-hazard class; recorded core dates and actual completion basis; earlier phases linked to core delivery; exercise-specific closure or missing coverage with study cut-off; reporting period and authority and participant and supplier coverage; actual exercise delivery media or their unknown status |

Use only non-sensitive identifiers in a shared foreground package. Report verified aggregate activity and resource data at a level that avoids exposing detailed response arrangements or non-public participant records.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| national_core_count | reference product | Completed distinct coordinated core events | item | Count one original national event where dated records verify actual core delivery and completion. Do not count a calendar day, site, stage, participating organisation, rehearsal or debrief as another event. Rescheduled or interrupted activities stay linked to the original exercise, with no output if core delivery never completes. |
| phases_and_coverage | ancillary stages and core records | Attributable event activity and physical exchange | recorded date or interval and stated physical unit | Identify actual preparation, linked preliminary activity, core delivery, and event-specific closure independently. Include only observed or supported activity within their boundaries. A programme plan, nominal duration, earlier exercise participant total or hypothetical simulated quantities cannot determine physical use. |
| event_normalization | inventory per completed output | Attributed physical exchange per completed event | physical row unit per item | Divide the distinct in-scope exchanges of a comparable completed-event cohort by its positive evidenced number of distinct core events. Document any unfinished closure coverage and retain cancelled or unmatched work separately. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First documented, directly attributable provider preparation for the specific national core exercise. |
| starting_condition_role | Links event-specific design, coordination and actual supporting phases to the core event. Generic standing planning, calendar listings and independent readiness training cannot initiate the measured inventory. |
| product_classification_scope | Public civil defence preparedness exercise under the New Zealand NEMA national Tier 4 programme and around a simulated natural hazard. |
| recursive_input_rule | Link actual exercise phase records through an event key. Use one compatible purchased profile or its evidenced component flows for a supplied meeting, travel, platform or other task. |
| upstream_dataset_requirement | Match period, service scope, energy and site or provider geography, actual modes, equipment coverage and disposal. Only data for actual exercise work enters the measured supply boundary. |
| disclosure | Report core completion evidence, connected observed stages, coverage dates, unknowns, providers and attribution for regional or other participant contributions. Use aggregated physical activity and avoid operational detail. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| attributable_preparation | initial design and preliminary coordination | Include organiser and commissioned work specifically linked to the identified core event, such as administration, site and participant arrangements, necessary preparation sessions or completed earlier phases shown to support delivery. Keep actual schedules and shared activities separate. Exclude independent courses, standing plans and efforts unrelated to the event. | nema-annual-2024-25, nema-exercise-guideline |
| actual_core_delivery | coordinated national core delivery | Include actual in-scope facilitation, participation and physical services across relevant delivery days and modalities where provider roles and use can be shown. Record scope-relevant real monitoring or observation. Participant activity enters only when delivered as part of the assigned provider boundary, including delegated administrative support and actual participating venue, travel or digital work where attributable. Simulated actions do not contribute their simulated physical quantities. | nema-annual-2024-25, otago-cdem-2026, rangitikei-annual-2025-26, unsd-cpc-3-2025 |
| first_closure | observed evaluation and administrative closure | Include observed event-specific debrief, evidence consolidation, evaluation and initial closure record work where performed and attributable. Document the cut-off and pending activity when incomplete. A recommended change, a public report on the event or subsequent remediation programme does not establish an exercise evaluation or its implementation. Remediation, follow-up training and new preparedness planning remain outside. | nema-exercise-guideline, otago-cdem-2026 |
| actual_supply_boundary | venues, equipment and participants | Collect actual material and energy exchanges of in-scope providers. Assign measured travel, rented rooms, connectivity, equipment, office or venue operation and waste according to observed use. Exclude routine hosting or emergency response capacity except for traced exercise use, personnel commuting, unrelated participant activities and hypothetical incident inventory. | unsd-cpc-3-2025, eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| linked_preparation | Core exercise preparation and co-ordination | required | Work evidenced and linked to the identified core exercise | Arrange and record actual preparation and eligible supporting phases | One linked preparation record supporting the core event |
| national_core | Coordinated national exercise core delivery | required | Actual dated, completed national Tier 4 core exercise delivery | Confirm the national delivery and aggregate resource-linked activities across relevant sessions | One completed NEMA Tier 4 natural-hazard civil defence core exercise |
| exercise_closure | Exercise-specific evaluation and initial closure | conditional | Actual, linked first-cycle evaluation or closeout activity, with incomplete coverage disclosed | Reconcile recorded debrief and closure resources to the same completed national core event | One linked closure record where observed, with no new reference output |
| service_support | Physical and digital support of actual exercise | required | Actual, attributable authority or appointed provider use | Assign ordinary and shared venue, utility, administrative material, system and capital resources | Attributable physical exchanges per completed national core exercise |

Internal record exchanges connect phases without adding a market footprint. The physical cards describe conditional measurement where an activity is documented. Add material evidenced exchanges separately. Do not infer an inventory item or a duration in the representative event from its inclusion as a monitoring card.

### Process: Core exercise preparation and co-ordination (`linked_preparation`)

#### Outputs

##### Product flows

###### National exercise preparation record (`linked_event_prep_record`)

Match the record of actual preparation to the identified core event. Preserve incomplete or unlinked attempts separately.

- Selected flow: National exercise preparation record
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_preparation` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_preparation`
- Sources: `nema-annual-2024-25`, `nema-exercise-guideline`

### Process: Coordinated national exercise core delivery (`national_core`)

#### Inputs

##### Product flows

###### National exercise preparation record (`core_prep_record_input`)

Use the same internal preparation record identifying the core event. This link does not add a separate service impact.

- Selected flow: National exercise preparation record
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_preparation` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_preparation`
- Sources: `nema-annual-2024-25`, `nema-exercise-guideline`

###### Exercise room hire service (`hired_exercise_room`)

Include a purchased room only when actually supplied to the exercise provider. Use the matched booking or use-hours and identify included electricity and capital. Do not count venue-owned components separately if covered by the profile.

- Selected flow: Exercise room hire service
- Flow property / unit: Time / h
- Amount rule: Attributable quantity calculated from `cp_venue` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `nema-exercise-guideline`, `eu-pef-2021`
- Range: Occupied core session time against room supply
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: h/h
  - Basis: Actual room-hours within eligible national-core sessions divided by positive independently evidenced hours supplied under the same booking for the same room. Reconcile amendments, unused time and other users; check each room before summing any quantities.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Domestic passenger air transport (`exercise_passenger_flight`)

Record only real domestic air travel by in-scope provider participants on evidence of actual travel and served sessions. Use passenger distance from actual routes and remove commuting, cancelled trips and hypothetical deployments.

- Selected flow: Domestic passenger air transport
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable quantity calculated from `cp_travel` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `eu-pef-2021`

#### Outputs

##### Product flows

###### Completed NEMA Tier 4 natural-hazard civil defence core exercise (`completed_nema_core_exercise`)

Record one verified completed core event for the identified national exercise. Link all actual delivery sessions without duplicating the reference product. Exactly one item per verified distinct coordinated national core exercise completed. Multiple regions, days and linked preparation or closure activities remain connected to that output.

- Selected flow: Completed NEMA Tier 4 natural-hazard civil defence core exercise
- Flow property / unit: Count / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_core`
- Sources: `nema-annual-2024-25`, `otago-cdem-2026`, `rangitikei-annual-2025-26`

### Process: Exercise-specific evaluation and initial closure (`exercise_closure`)

#### Inputs

##### Product flows

###### Initial civil defence evaluation service (`commissioned_initial_evaluation`)

Apply only to a distinct accepted commissioned first-cycle evaluation for this exercise. Count the observed service and verify its boundaries for staff work, travel or ICT, or collect its distinct supported physical components. Routine assurance is outside.

- Selected flow: Initial civil defence evaluation service
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_close` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_close`
- Sources: `nema-exercise-guideline`, `eu-pef-2021`

#### Outputs

##### Product flows

###### National exercise first closure record (`first_closure_event_record`)

Link only documented initial closure to the same completed exercise. It is a supporting record and creates no extra core product. A publication noting the exercise took place is not a closeout record.

- Selected flow: National exercise first closure record
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_close` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_close`
- Sources: `nema-exercise-guideline`

### Process: Physical and digital support of actual exercise (`service_support`)

#### Inputs

##### Product flows

###### Uncoated office copy paper (`exercise_office_copy_paper`)

Count actual paper consumed by exercise planning, delivery or first closure. Weigh or calculate from the observed sheet count, area and grammage. Distinguish paper retained, used and discarded. Use the specified at-plant supply flow for verified uncoated copy stock measured in kg. Account for delivery beyond the plant once when needed. Record other grades separately.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity calculated from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `eu-pef-2021`
- Range: Provisional mass per verified plain office sheet
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: Per whole sheet of confirmed plain uncoated copy stock. Multiply by measured attributable net sheet consumption with actual grade and size; log spoilage without counting discarded stock as a second material input. The provisional conversion multiplies 0.210 × 0.297 m by 70–100 g/m².
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Provider office grid electricity (`provider_office_electricity`)

Use measured provider office electricity or share of the matched occupancy or submeter pool, including exercised venue operation if not separately supplied. Avoid repeating electricity embedded in room hire or contracted services.

- Selected flow: Provider office grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity calculated from `cp_venue` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `eu-pef-2021`
- Range: Allocated quantity against the reconciled parent meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Exercise-attributed office and venue electricity kWh divided by the positive residual kWh of the shared occupied offices and venues with assigned exercise activity. Subtract all separately assigned draws on that same parent meter and period first. Preserve the other compatible shares and the unassigned quantity and close the residual balance within measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Potable tap water (`exercise_venue_tap_water`)

Model actual attributable office or venue water demand only where it is evidenced and outside other supplier coverage. Scenario references to water provide no physical water volume.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable quantity calculated from `cp_venue` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `eu-pef-2021`
- Range: Allocated quantity against the reconciled parent meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m3/m3
  - Basis: Exercise-attributed distinct venue water m3 divided by the positive residual m3 of the venue potable water meter during the eligible event use window. Subtract all separately assigned draws on that same parent meter and period first. Preserve the other compatible shares and the unassigned quantity and close the residual balance within measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Data centre grid electricity (`exercise_host_electricity`)

Use physically measured hosting electricity or an attributed provider share for actual platform activity. Exclude overlaps with whole hosted profiles or room supply and report aggregate resource use only.

- Selected flow: Data centre grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity calculated from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `itu-l1410-2024`, `eu-pef-2021`
- Range: Allocated quantity against the reconciled parent meter
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Electricity allocated to observed linked exercise workload kWh divided by the positive residual kWh of the independently metered shared platform zone serving the identified exercise. Subtract all separately assigned draws on that same parent meter and period first. Preserve the other compatible shares and the unassigned quantity and close the residual balance within measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `itu-l1410-2024`

###### Packet data transmission service (`exercise_data_transmission`)

Measure actual attributed data volume used in an evidenced remote, hybrid or administrative transfer, with compatible operator profile. Report only aggregated use, without endpoints, link architecture or exercise scripts.

- Selected flow: Packet data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Attributable quantity calculated from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `itu-l1410-2024`, `eu-pef-2021`

###### Notebook computer (`exercise_notebook_capital`)

Attribute compatible endpoint asset use over the device's entire evidenced lifetime use denominator, keeping equipment and operating electricity distinct. Include devices actually used for the public exercise only within verified coverage.

- Selected flow: Notebook computer
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`, `eu-pef-2021`
- Range: Per-asset lifetime attribution reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: h/h
  - Basis: Divide device-hours actually linked to eligible exercise stages for one identified exercise notebook by positive whole-life use of the same asset, with the same unit and boundaries and all users covered. Apply the fraction to that one asset and sum across covered assets.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `itu-l1410-2024`

###### Administrative office building (`exercise_office_building`)

Attribute the actual occupied administrative building capital profile using case floor-area-hours and the building's compatible usable lifetime floor-area-hours. Venue or building capacity represented only in simulation is outside.

- Selected flow: Administrative office building
- Flow property / unit: Area / m2
- Amount rule: Attributable quantity calculated from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`

###### Rack-mounted compute server (`exercise_host_server`)

Use an actual, separable data centre asset profile allocated by the observed event share of compatible total service-hours over its life. Do not repeat capital already in a complete supplier service profile.

- Selected flow: Rack-mounted compute server
- Flow property / unit: Count / item
- Amount rule: Attributable quantity calculated from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Segregated waste office paper (`exercise_office_waste_paper`)

Use measured relevant segregated office-paper waste and documented resulting treatment. Where actual records do not identify a paper stream or its treatment, retain the unknown quantity or coverage status.

- Selected flow: Segregated waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity calculated from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `eu-pef-2021`
- Range: Provisional mass per verified plain office sheet
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.00436
  - Upper: 0.00624
  - Unit: kg/sheet
  - Basis: Per dry whole-sheet equivalent of identified plain office stock in the recorded discard stream. Use actual tared weight for mixed grades, altered moisture, attachments or other material, and verify the receiving route separately. The provisional conversion multiplies 0.210 × 0.297 m by 70–100 g/m².
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_actual_roles | provider and participant roles | Assign actual resource uses to the organiser, commissioned supplier, delegated host or other in-scope participation role once. Trace dedicated work to the event first. Retain separate actor and supplier scopes so that duplicate agency reporting or a bundled venue or ICT inventory does not add the same resource twice. | nema-exercise-guideline, eu-pef-2021 |
| common_resource_users | facility, transport, communications and administrative support | Allocate residual shared physical support by a causal driver with matching time, unit, service and participating users. Include every benefiting use, such as other programme events, general agency work and failed, rescheduled or undelivered exercises, in the relevant pool denominator. Keep failed or unassigned work in the status ledger. Include earlier retries only when demonstrably part of the same event lineage, and carry confirmed open work forward once. | eu-pef-2021, itu-l1410-2024 |
| asset_lifetime_boundary | facility and equipment capital | Use comparable attributable area-hours over all usable lifetime area-hours for an administrative building. Use attributable service-hours over all compatible lifetime service-hours for endpoints or servers. Include capital, replacement and retirement once on the appropriate scope. Keep any unresolved asset-use basis explicit and test sensitivity to documented alternative service-life assumptions. | eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_preparation | linked_preparation | Event-specific preparation | Organizer planning and activity record | Non-sensitive event identifier, core event link, actual dates, organiser or contractor role, stage status, earmarked time, exclusions and consumed item references | Match documented completed preparation and prior supporting stages to the same national event. Separate look-alike standalone training and unresolved events, co-ordinate usage boundaries and record only aggregate timing or item use. | item, h and dates | Per actual preparation activity | First attributable resource use through core delivery handoff | NEMA and authorized exercise providers | per reference flow | Planning and actual activity register and evidence of link |
| cp_core | national_core | Actual completed core | Event delivery record and provider activity ledger | Event key, national tier, broad hazard, recorded actual core dates and completion status, observed modality and authorized provider scope, non-sensitive activity totals | Reconcile the national event register with actual completion evidence. Link each constituent day and participating activity to one national event. Trace only attributable real use. Separate earlier relevant phases, estimates based on plans and hypothetical quantities from actual delivery. | item, h and event dates | Each core event and logged actual session | Actual national core days | National organiser and documented participating provider scope | per reference flow | Dated national or official participant completion records and aggregate event boundary |
| cp_close | exercise_closure | Initial closure and commissioned assessment | Actual evaluation, debrief or official closeout record | Event key, activity or accepted commissioned job, organiser linkage, actual scope and duration where known, initial closure or declared study cut-off, evidence and pending balance | Review actual records created to evaluate or close the event. Distinguish confidential contents from quantities, known actual closure from public recognition of the exercise, and any subsequent improvement implementation. Report unresolved cover rather than treating intended debriefs as performed. | item, h and dates | Per recorded closure activity | From end of core delivery to initial closure cut-off | NEMA or delegated and commissioned providers only | per reference flow | De-identified debrief or evaluation activity record and separately dated closeout status |
| cp_venue | service_support | Real venue hire and measured utilities | Booking, meter and occupancy records | Site and window, room booking and actual use, kWh and m3, compatible room hours or use area-hours, other beneficiaries and included service elements | Use approved and actual records of use. Match directly metered or shareable heating/electricity/water exchanges to compatible area or use indicators. Identify room-hire coverage and avoid overlap when utilities or capital are provided by a supplier. | h, kWh, m3 and compatible usage units | Each usage and metering interval | Relevant windows of each eligible activity | NEMA, delegated host and actual supplier space | per reference flow | Meter/booking, usage scope and reconcilable pool totals |
| cp_travel | national_core | Exercise-specific business travel | Booking and evidence of trip occurrence | Aggregated travel mode and passenger distance, trip actually taken, provider roles and stage purpose, included connecting legs and overlap | Use traveled passenger-kilometres attributed to actual work and reconcile shared purpose and freight bundled by supplier. Preserve distinct passenger modes only where verified. Suppress routes or schedules where sensitive. | passenger-km | Per actual attributed journey | Only preparation, core or closure travel with evidence | In-scope organiser or delegated provider | per reference flow | Journey record and aggregate transportation evidence |
| cp_ict | service_support | Measured hosting and transmission | Aggregate provider meter or session resource accounting | Aggregate non-sensitive recorded workload, service/timing, actual modality, data transferred in bytes or GB, matched kWh and measure of all users, embedded equipment and transmission | Collect aggregate actual resource measures. Where relevant, convert bytes to decimal GB by dividing by 10^9. Identify compatible provider metrics and reconcile platform, network and device boundaries without collecting credentials, endpoints or response arrangements. | kWh, GB and actual compatible activity unit | Each case window or provider metering interval | All bounded actual preparation, core and initial closure | Actual system or provider aggregate scope | per reference flow | Meter or service ledger, aggregation method and scope certification |
| cp_assets | service_support | Event-attributed buildings and equipment | Capital and actual utilization register | Asset class and original area or items, service life, use and total use, retirement and replacement, operating and capital coverage | Identify actual event-linked administrative or hosted assets from records. Match case area-hours or service-hours to all comparable lifetime use. Test any plausible service-life scenario separately and reconcile scope already borne by landlord or hosting provider. | item, m2, h and m2 h | Asset and actual consumption windows | Complete service lifetimes relevant to event work | Authority and relevant purchased support | per reference flow | Asset registry, all-use and agreement coverage |
| cp_media | service_support | Administrative paper and waste | Paper stock log, job data and waste weights | Scope, count, size and actual grammage or mass, stock/delivered/discarded status, collection and treatment | Verify actual print and disposal work. When weighing is unavailable, compute count × area in m2 × grammage in g/m2 ÷ 1000, then reconcile consumption separately from discarded mass and destination. | kg | Per observed use and collection batch | Actual work through initial closeout | Authority or identified commissioned sites | per reference flow | Stock records, job logs, actual waste weight and destination |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| completed_event_count | recorded completed national core | N is the count of uniquely identified, actually completed in-scope national core events. Link all sessions, sites and time windows of the same coordinated exercise to one event key. | cp_core actual dated delivery and completion with national event identifier and scope | eligible completed event count N | nema-annual-2024-25, otago-cdem-2026 |
| linked_phases_one_total | stage aggregation | For each physical flow i sum eligible distinct direct use in preparation, core delivery and evidenced closure. Reconcile participant and provider boundaries and carry confirmed earlier or open uses once. Keep future planned activities and simulated quantities outside the sum. | cp_preparation, cp_core, cp_close directly measured stage and physical records | direct Q_i by event | nema-exercise-guideline, eu-pef-2021 |
| allocate_observed_use | ordinary physical pool k | A_event,k = Q_k × d_event,k / D_all,k. Split out direct uses and their drivers before allocating the residual. Use a positive, documented D over all compatible uses from the same pool. Unresolved measures or driver bases remain visible in absolute balances. | cp_venue, cp_ict and cp_travel pool exchanges, event-attributed and total use | attributable physical exchange | eu-pef-2021, itu-l1410-2024 |
| lifetime_share | actual in-scope assets | C_event = C_asset × U_event / U_life on a matching physical inventory unit and compatible use basis with U_life greater than zero. Remove capital overlaps already included in upstream profiles. | cp_assets physical asset amount, event use and all lifetime use | attributed area or items by event | eu-pef-2021, itu-l1410-2024 |
| normalized_inventory | completed event cohort | Sum direct and allocated distinct exchanges attributed to the same verified completed event cohort, and divide each row once by N where positive. With N = 0 report the absolute workload and no per-event result. Keep cancellation, undelivered and pending closure balances and flags visible. | eligible completed core N, direct and allocated inventory by stage, open and excluded ledger | physical flow per delivered event | nema-exercise-guideline, eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| verified_core_only | event identity and output count | Corroborate actual tier, organiser, natural-hazard category and core delivery completion. Distinguish scheduled structure from actual delivery and from verification of the exercise's effectiveness. | National and participant completion records or authoritative equivalents |
| actual_stage_resources | actual event activities and suppliers | Report the verified provider scope, stage, physical mode and resource coverage. Treat missing activity, no physical use, simulated use and excluded work as different states. Only document non-sensitive and aggregated use. | Stage time or facility record, booked actual travel, provider quantities, and closure and waste evidence |
| coverage_status | event stage and shared facilities | Cross-check the full beneficiary driver, archived ending boundary, status of any unfinished closure and cumulative resources. Disclose unsupported timing, overlaps, data holes and plausible uncertainty bounds for measured inputs. | Resource reconciliation, declared closure cut-off, supplier coverage matrix and documented sensitivity |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| one_national_event | reference count | Require a completed Tier 4 national core exercise for the defined organizer and natural-hazard scope. Reject separate counts for days, hosts, courses, supporting phases, attendance or debriefs. | nema-annual-2024-25, otago-cdem-2026, unsd-cpc-3-2025 |
| quantified_real_use | physical inventory | Require measured or adequately evidenced exercise resource use. Reject simulated physical quantities, resources for real emergency response, and estimates inferred solely from an earlier exercise or unverified headcounts. | nema-exercise-guideline, rangitikei-annual-2025-26, eu-pef-2021 |
| reconcile_coverage | case chronology and shared burdens | Reject normalization if documented phases or physical units mismatch, relevant pool users are omitted, allocations overlap or the eligible count is nonpositive. Disclose gaps in closure or resource evidence. | nema-exercise-guideline, eu-pef-2021, itu-l1410-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Upon publication, `secondary_dataset` for one completed New Zealand national Tier 4 civil defence core exercise with disclosed supporting phases. |
| downstream_use | Use one completed exercise as a civil defence preparedness input in a downstream programme LCA. Check overlap with preparation and debrief already modelled elsewhere. |
| allowed_use | Reuse only for NEMA-led natural-hazard exercises with comparable tier, core delivery and documented coverage of attributable preparation, closure and participating providers. |
| excluded_use | Real emergency response, preparedness training courses, routine service metrics, simulated physical operations, post-event remediation and plant or infrastructure resilience claims. |
| required_metadata | National event, tier, broad hazard class, core dates, supporting actual phases and closure status, supplier and participation coverage, evidence and allocation. |
| required_quality_disclosure | Missing use data, relevant actual modalities, excluded states, shared and independent activities and capital and closure assumptions. |
| update_trigger | Changes in programme tier, core completion criteria, ongoing and closure boundaries or material resource and operating arrangements. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| nema-annual-2024-25 | official_guidance | https://www.dpmc.govt.nz/sites/default/files/2025-11/dpmc-annual-report-2025-v2.pdf | NEMA 2024/25 annual report in the DPMC volume, physical pp. 36 and 39 (NEMA pp. 34 and 37). Dates the identified exercise's commencement and describes the linked five-day structure with November conclusion. No measured participant inventory or complete closure is established. |
| otago-cdem-2026 | official_guidance | https://www.orc.govt.nz/media/aaedbogy/20260305-agenda-cdem-joint-committee.pdf | Otago CDEM Joint Committee 5 March 2026 report item, PDF p. 63. Retrospectively confirms the 5–6 November 2025 Tier 4 core was held. No support for the particular closure mode or physical quantities. |
| rangitikei-annual-2025-26 | official_guidance | https://www.rangitikei.govt.nz/files/meetings/council-meetings/2026-10-29/RDC-Annual-Report-2025_26-FINAL.pdf | Rangitīkei District Council annual report, physical p. 57 (printed p. 53), exercise performance row. Corroborates actual local participation in the named coordinated exercise and distinguishes it from separate emergency activation reporting. |
| nema-exercise-guideline | official_guidance | https://www.civildefence.govt.nz/assets/Uploads/documents/publications/guidelines/directors-guidelines/10/19-exercises/DGL-10-19-CDEM-exercises.pdf | March 2019 CDEM Exercises Director’s Guideline DGL 10/19, section introductions on physical pp. 25 and 60, and evaluation and first closure scope on pp. 65–69. Supports generic planning, conduct, debrief and reporting stages. Case-specific timing and resources require actual records. |
| unsd-cpc-3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | CPC 3.0 explanatory notes PDF p. 496, confirms emergency preparedness exercises involving civilian institutions under subclass 91250 and separates police and fire protection. |
| eu-pef-2021 | method_factor | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Recommendation (EU) 2021/2279 Annex I §§4.4.3–4.5. General physical transport, capital and shared resource allocation basis. |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T Recommendation L.1410 November 2024 §§7.1.5, 7.2.3.5 and 7.3.3.9. ICT use, matching service boundaries and lifetime attribution. No event-specific communications or energy is determined. |
