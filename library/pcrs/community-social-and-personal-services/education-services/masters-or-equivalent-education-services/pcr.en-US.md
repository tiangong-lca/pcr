---
pcr_id: pcr.community-social-and-personal-services.education-services.masters-or-equivalent-education-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# University of Edinburgh part-time online MSc Digital Education delivery

## 1. Scope and Applicability

This PCR covers the University of Edinburgh’s fully online, part-time MSc Digital Education service to one eligible learner. The published programme requires the compulsory Foundations and Methods courses, approved options and an independently researched dissertation with an assigned supervisor. Follow the learner’s governing approved edition, the actual selected taught provision and the applicable guided dissertation research and assessment. The flexible route may deliver recorded material, asynchronous activities, and live sessions when actually offered. Preserve the distinction between part-time and intermittent scheduling and report the actual delivery period.

The Scottish Government maps masters at SCQF level 11 to ISCED level 7. The University’s online learning page identifies actual MSc Digital Education alumni in 2026. The reported outcome establishes operation of the named route. The study’s delivery count, optional courses, activity, technology and any physical quantities must come from records for the actual cohort, without adopting published typical study lengths as measurements.

Exclude a separately supplied PgDip or PgCert, individual non-award modules, doctoral study, independently supplied workplace training or consulting, optional graduation events and independently published or commercial research output. Distinguish the required dissertation as an assessed educational activity from independently funded work and from unrelated use of an employer’s systems. Include only the evidenced share that supplies the taught MSc to the learner.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.masters-or-equivalent-education-services` |
| classification_refs | CPC 3.0 92530, narrower. Scottish SCQF level 11 master’s to ISCED level 7, with actual taught MSc route identified by the University. |
| covered_products | Complete University of Edinburgh fully online, part-time MSc Digital Education teaching, guidance and dissertation assessment under its approved pathway. |
| excluded_products | Separate PgCert and PgDip awards, individual modules as independent supply, doctoral provision, campus-route provision, unrelated employer services, academic publication offered separately and credentials alone. |
| representative_product | One complete taught and assessed Digital Education MSc delivered to one admitted student. |
| production_route | Actual remote content and classes, feedback and guidance, learner self-directed study, university dissertation supervision and assessment. |
| market_state | Delivered online master’s-level education |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | The actual remote taught MSc provision, with compulsory courses and applied options, participation and assessment, and the approved independently researched dissertation with guidance and assessment. |
| How much | One complete instructed, supervised and assessed pathway to one distinct eligible learner. |
| How well | Verify actual assigned and completed taught and dissertation stages, required participation and assessment activity including the submitted applicable dissertation. The degree result and examination mark are separate outcomes. Recognised credit alone cannot substantiate actual instruction. Earlier in-scope MSc module delivery counts once only if actual educational and resource records support it. Report standalone or externally supplied education excluded from the declared MSc delivery path. |
| How long or cycle | Full actual programme cycle for the declared learner pathway and linked attributable preparation, breaks, paused study, guidance, assessment or late close-out. Applicable part-time intermittent gaps need separate reporting and evidence of continuing resources; published recommended or maximum duration remains contextual. |
| reference_flow_link | `delivered_digital_education_msc` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered MSc Digital Education pathway |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | provider and confirmed award edition, pathway terms and cohort coverage, taught and dissertation assessment modes, learner and staff sites, hosting and network boundaries, actual device and asset scopes, optional or separately supplied uses, physical journey conditions, allocation and coverage gaps |

The count unit item corresponds to the native unit label Item(s) in the referenced unit group.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_delivered_msc` | Complete taught MSc pathways | Number of items | item | Count each learner’s complete applicable delivered MSc only once. Require actual course participation, dissertation supervision and assessed submission for the approved delivery path. Hours, course credits, platform access attempts, awards and publications are independent quantities. |
| `measure_remote_electricity` | Endpoint, facility and scoped platform electricity | Energy | kWh | Use metered kWh or actual operating-state measurements and exclusive time intervals, converting watts times hours by division by 1000. When using wall charging data avoid summing matching battery draw. Record site and supply geography. Data transfer, licence seats or enrolled counts cannot be converted to energy without suitable provider-specific physical evidence. |
| `separate_media_drivers` | Media encoding, storage and network traffic | Data volume | GB | Keep actual transferred data volume distinct from stored volume times retention time and from measured compute activity. Identify decimal or binary units and duplicates or cached copies, and convert to an explicitly declared consistent base before applying validated segment-specific relationships. |
| `record_required_journey_distance` | Verified required non-campus journey for an approved MSc activity | Passenger transport | pkm | For each observed leg multiply actual distance in km by the sum of the passengers’ education-purpose shares. Assign a share of 1 for education-only travel, 0 for unrelated travel and a documented fraction only to a passenger with mixed purposes on that leg. Keep vehicle-km and observed occupancy separately where a whole-vehicle dataset is used. Verify actual required activity before assigning travel to the fully online programme. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An eligible enrolled learner starts the applicable Edinburgh fully online Digital Education MSc track. Include attributable digital resource preparation and remote teaching site operation before learner delivery. |
| starting_condition_role | Include actual taught participation, asynchronous work or live delivery, linked feedback, approved dissertation supervision, independent assessed research and assessment close-out. Include actual data retention or archival use supporting the scoped pathway to the bounded verified extent. |
| product_classification_scope | Specific taught MSc pathway with a dissertation under an ISCED level 7 qualification. The home or campus location of the staff or endpoint does not change the programme’s fully online delivery route. |
| recursive_input_rule | Connect actual upstream electricity, campus room operation, endpoint, contracted hosting, network provider and equipment inventories. When a bought service includes electricity, server capital or data network, review decomposition before adding same resources. Add only actual standalone physical materials or necessary approved project travel where applicable. |
| upstream_dataset_requirement | Match actual endpoint, educator and platform electricity mixes to supply sites and observation time. Match hardware by actual asset function and life, and any network by service boundary and geography. Track separately provisioned material and waste by actual identity and fate. |
| disclosure | Report approved editions, actual period and study status, complete cohort definition, study and teaching sites, modes, actual ICT scope and supply geography, resource sharing, and reason for material exclusion, unresolved quantities or absent provider records. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `verify_digital_education_boundary` | Taught study, assessment and actual dissertation | Link coursework, required feedback, supervision and assessment to the official module and dissertation records. Include in-scope data collection, preparation and writing supporting the assessed dissertation. Separate additional company work, research funded or produced for a downstream commissioning service, independent publication, and award or graduation events. Exclude separately supplied PgCert and PgDip provision. Review recognition or exit status against actual educational delivery. | `edinburgh-msc-programme`, `edinburgh-online-alumni-2026`, `edinburgh-digital-msc-dissertation` |
| `bound_modes_and_periods` | Synchronous class, recording, independent study and retained assets | Operate one learning activity ledger using unique event, activity and material identifiers. Separate a live stream, recording and repeated subsequent plays by resource use while counting actual required participation or approved equivalent once. Include verified repeated physical work and actual shared resource standby across the study window, including known pauses, and allocate reusable content when the linked beneficiary and storage life can be evidenced. | `edinburgh-msc-programme`, `eu-pef-2021` |
| `bound_actual_sites` | Learner, teaching, facilities and network location | Inventory actual learner and staff endpoint use, at-home or institutional room energy when causally attributable, and contracted provider assets and load without overlap. Include a non-campus journey only if documented as necessary for the assessed path or delivery-support activity. An optional visit, independent travel, graduation event or personal commute provides no basis to assume a required journey. | `edinburgh-msc-programme`, `eu-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `msc_delivery` | Taught MSc delivery and dissertation assessment | required |  | Trace actual taught courses, academic feedback and supervisor episodes, assessed dissertation or documented approved equivalents; derive the complete delivered output. | 1 item |
| `educator_content` | Educator preparation and media production | conditional | Activities, institutional room operations or staff devices support actual online delivery. | Trace real remote content authoring and segmentation, reuse, captions, seminars, grading and attributable workplace operations. | Per reference flow |
| `learner_endpoint` | Learner digital participation and study | conditional | Material educator-delivered digital or required independent study results in evidenced learner endpoint use. | Observe actual activity and device strata, charging, local session time and physical location for education-attributable energy and use. | Per reference flow |
| `platform_operations` | Hosting, media persistence and network operation | conditional | Actual online course or dissertation uses material platform, media or network service. | Account for authoring transfer, virtual classroom, recording, asynchronous access, storage retention, assessment systems and scope of associated hosting/network operation. | Per reference flow |
| `approved_project_travel` | Required passenger transport for approved delivery activity | conditional | Verify an actual journey necessary for approved dissertation or programme delivery activity which is inside the scope of the fully online route. | Separate observed mode, distance, beneficiary and actual documented requirement. Full online delivery implies no default attendance trips. | Per reference flow |
| `digital_capital` | Programme share of digital capital stock | conditional | A durable device, building or network asset makes a material relevant contribution under the declared scope. | Allocate verified ownership, useful life and actual activity across all programmes, services and uses. | Per reference flow |

### Process: Taught MSc delivery and dissertation assessment (`msc_delivery`)

#### Outputs

##### Product flows

###### Delivered MSc Digital Education pathway (`delivered_digital_education_msc`)

The verified full online taught and dissertation-assessed programme service delivered to one distinct eligible learner.

- Selected flow: Delivered MSc Digital Education pathway
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `msc_path_trace`
- Sources: `edinburgh-msc-programme`, `edinburgh-online-alumni-2026`, `edinburgh-digital-msc-dissertation`

### Process: Educator preparation and media production (`educator_content`)

#### Inputs

##### Product flows

###### Electricity supplied to an educator endpoint (`educator_endpoint_electricity`)

Use measured wall or charging energy for actual attributed preparation, live teaching, supervision or marking. Reconcile devices already covered by a campus or workplace meter. Match grid and study period.

- Selected flow: Electricity supplied to an educator endpoint
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `educator_use_observations`
- Sources: `edinburgh-msc-programme`, `eu-pef-2021`
- Range: Provisional active device energy screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0.008
  - Upper: 0.15
  - Unit: kWh/device-hour
  - Basis: one measured active wall-powered hour of a standalone educator laptop without a separate screen during observed recording, video instruction or supervision, using a provisional 8–150 W wall-input band divided by 1000. Record charge-only and standby separately and use metered energy for actual quantities.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Grid electricity for an institutional teaching workspace (`institution_teaching_space_electricity`)

Assign measured operational room electricity where educators actually prepare, teach and assess. Use site-specific distribution and quantify included, excluded or overlapping endpoint loads. A university site’s availability alone does not establish attributable occupancy.

- Selected flow: Grid electricity for an institutional teaching workspace
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `educator_use_observations`
- Sources: `edinburgh-msc-programme`, `eu-pef-2021`
- Range: Teaching-room residual circuit check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: the programme share of a matched teaching-room circuit after separately reported educator devices are removed divided by the independently metered room-circuit load net of its nonoverlapping device submeter loads for the same operating intervals. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Learner digital participation and study (`learner_endpoint`)

#### Inputs

##### Product flows

###### Electricity supplied to a learner study device (`learner_study_device_electricity`)

Track actual sessions for content, discussions, coursework and dissertation, including offline relevant work when evidenced. Match measured electricity of the actual laptop or other device, charge boundary, location and work allocation.

- Selected flow: Electricity supplied to a learner study device
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `learner_endpoint_observations`
- Sources: `edinburgh-msc-programme`, `eu-pef-2021`
- Range: Provisional active device energy screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0.005
  - Upper: 0.12
  - Unit: kWh/device-hour
  - Basis: one measured active wall-powered hour of a standalone portable laptop or Chromebook-class endpoint during actual online or offline programme study, using a provisional 5–120 W wall-input band divided by 1000. Record charge-only and standby separately and use metered energy for actual quantities.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

### Process: Hosting, media persistence and network operation (`platform_operations`)

#### Inputs

##### Product flows

###### Electricity supplied to educational hosting (`education_hosting_electricity`)

Use an actual host’s attributable facility electricity for evidenced content encoding, compute, storage, discussion or assessment workload. Separate matched server-only and whole-site metering boundaries. If the provided service already includes an energy inventory, do not add the same load again.

- Selected flow: Electricity supplied to educational hosting
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `platform_scope_readings`
- Sources: `edinburgh-msc-programme`, `eu-pef-2021`
- Range: Verified platform tenant-pool check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: electricity attributable to Digital Education workload in a recorded provider host pool divided by positive independently metered electricity in the same provider host pool after deducting independently supplied operations. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Electricity supplied to an access network serving the programme (`education_network_electricity`)

Use distinct, verified network segment electricity where required and available. Segment scope, operated hours, carried traffic and equipment utilization must match. Do not add an access network already covered by a service, endpoint or facility metering boundary.

- Selected flow: Electricity supplied to an access network serving the programme
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `platform_scope_readings`
- Sources: `edinburgh-msc-programme`, `eu-pef-2021`

### Process: Required passenger transport for approved delivery activity (`approved_project_travel`)

#### Inputs

##### Product flows

###### Rail passenger transport for a necessary dissertation activity (`required_dissertation_rail_transport`)

Use only documented actual rail legs necessary for approved assessed dissertation work or documented delivery support. Report at actual route and participant geography. Never infer railway use or default trips from online enrolment; add other modes as distinct verified exchanges when evidenced.

- Selected flow: Rail passenger transport for a necessary dissertation activity
- Flow property / unit: Passenger transport / pkm
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `verified_journey_legs`
- Sources: `edinburgh-msc-programme`, `eu-pef-2021`

### Process: Programme share of digital capital stock (`digital_capital`)

#### Inputs

##### Product flows

###### Laptop used for the programme (`laptop_for_digital_education`)

A verified physical laptop contributes a documented fraction of its full useful-life inventory. Distinguish provider, learner or employer ownership and actual allocation of material course activity, including required dissertation work. Other devices require a separate verified identity.

- Selected flow: Laptop used for the programme
- Flow property / unit: Number of items / item
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `digital_asset_lives`
- Sources: `edinburgh-msc-programme`, `eu-pef-2021`

### Applying the inventory

Activate exchanges only for actual observed activities and resources. Model electricity, endpoints, assets, hosting and networks by actual function, supply site and purchased service coverage. Online access provides no default grid, software, activity amount or commute. Add separately evidenced network segments, facility heat, other assets, printing and waste or other necessary travel modes with actual collection protocols where applicable.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_msc_from_external_work` | Teaching and overlapping employer or research activity | Directly assign MSc-only module and supervision activities first. Split evidenced work used for assessed dissertation learning and independently produced employer, sponsor or academic publication work by verifiable activity, asset use and responsible organization. If both functions use the same research operation, prefer subdivision of distinct tasks. Allocate the remaining shared operation by causal physical activity using all beneficiaries. A published thesis, award, funding amount or continuing employer access alone is insufficient to determine a separate product or share. | `edinburgh-msc-programme`, `eu-pef-2021` |
| `assign_reusable_education_media` | Content preparation, recordings and shared virtual class | Link new content production to documented resource use and beneficiary groups. Allocate reused media over its supported effective life and actual or justified verifiable user activity, incorporating other programmes with access. Distinguish creation, one-time encoding, record copies, retained storage and each stream. Reconcile one original recording to underlying teaching and the single capture event. Attribute multiple views or repeated work only where actual additional service use is recorded. | `edinburgh-msc-programme`, `eu-pef-2021` |
| `reconcile_computing_and_sites` | Shared platform, endpoints and facility operation | Subdivide by physical system and site before allocation. Use actual electricity or matched and calibrated compute, storage retention or traffic drivers within shared loads. Allocate material background load or unused capacity with a documented causal pool. Route actual facility energy and staff or learner endpoint energy once, and do not add separately estimated operations already in host or network service. Do not treat titles, log-ins, nominal cloud fees, or one generic kWh-per-GB relationship as evidence. | `edinburgh-msc-programme`, `eu-pef-2021` |
| `share_durable_ict_and_rooms` | Endpoints, institutional rooms and hosted asset lifecycle | Review relevance of capital under the study method. For each included asset calculate the share of physical inventory from attributed educational activity divided by all corresponding user activity over the complete useful life. Use a verified matching driver for a device, a room or a server. Include relevant maintenance, replacements and treatment. Reconcile residuals and uncertainty across all users, including employer or household uses. The current intake, loan period or study window is not the lifetime denominator. | `edinburgh-msc-programme`, `eu-pef-2021` |
| `assign_open_cohort_work` | Cohort breaks, resubmission or incomplete delivery | Report direct and shared attributable resubmission, cancellations and interruptions once as scoped activity. Include actual residual resource use of a paused or withdrawn learner in a declared shared burden pool when attributable. Where physically separable unrelated or separately supplied partial provision is removed report the excluded numerator basis and its output separately. Do not count incomplete pathways as completed or omit linked resources simply because records span periods. | `edinburgh-msc-programme`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `msc_path_trace` | `msc_delivery` | Degree pathway and dissertation delivery | Approved pathway and module descriptions, attendance and assessment delivery records | Pseudonymous learner and event keys, actual schedule, modules and replacements, accepted prior studies, real participation, dissertation guidance, submission date and assessment status, interruption and late activity | Reconcile observed courses, asynchronous or synchronous participation, supervisor confirmations and assessment delivery including dissertation. Apply approved equivalent activity only with direct delivery records. Distinguish receipt of education from accredited credits, award and any outside activity. | item for pathway, actual hours or completion-event logs when applicable | Each actual module or research activity and at all term or programme closures | Actual prescribed study window, authorised deferrals, and justified resource tail | Named university and actual educator and learner delivery sites | per reference flow | Complete cohort reconciliation with scope, duplicate removals and verified teaching and assessment events |
| `educator_use_observations` | `educator_content` | Preparation, online lecture, supervision and assessing resources | Staff activity event keys, calendar or platform record, power measurement, room account and asset tag | Task, content ID, live/recorded mode, supervision/assessment event, site and actual device use, wall energy or watts, occupied time, room/circuit meter coverage, media beneficiaries and version lifespan | Match preparation and educator activities to actual delivery with task records. Match measured site meter or charging draw to time slots, active and idle profiles, exposed room footprint, recorded load and use. Reconcile overlapping endpoints, room data and content reuse. | kWh or calibrated W and h, room activity and content use records in matched units | Per resource type, actual event and representative metering interval | Actual taught and dissertation terms plus corresponding preparation and close-out | University room or verified educator workplace or home supply | per reference flow | Meter scope, educator activity-site mapping, shared room and staffing reconciliation |
| `learner_endpoint_observations` | `learner_endpoint` | Learner study equipment and electricity | De-identified activity log, actual energy observation, device usage strata, available meter or measured demand | Observed course use, device and supply region, required study task, exclusive awake or idle times, active Watt draw, charger and charge dates, household or employer shared use | Use representative observed study sessions covering live, recorded, asynchronous, offline study and dissertation where applicable. Identify exclusive energy boundaries, actual chargers and participant or equipment categories. Calibrate proxy power by actual typical tasks; never use uncontrolled login times as study durations. | kWh, measured W and h, participant device categories | By observed delivery mode and actual device and region stratum | Cohort study periods, with dissertation, breaks and linked paused loads distinguished | Actual study and charge supply locations or employer or institutional sites | per reference flow | Sample coverage and uncertainty, wall or battery boundary evidence, device activity validation |
| `platform_scope_readings` | `platform_operations` | Hosting, transfer and storage | Actual host/operated data centre or network record and programme telemetry with declared privacy-preserving scope | Service, provider/location and included boundaries, load and time, compute task, actual validated workloads, retained copy and GB of storage or transfer, dwell time, redundancy and cache, known existing lifecycle inventory | Map class, file and assessment IDs to actual virtual classroom, recorded playback, storage and internet segments. Obtain direct resource or supported workload attribution for peak and baseline load. Distinguish actual concurrent server allocation from endpoint participant use. Use storage GB-hour, compute time or transferred GB only where physically validated against the relevant measured or provider load and nonoverlapping pools. | kWh, allocated processor h, transfer GB and retention GB h as distinct drivers only | Timed load observation and aggregate by scoped resource, provider, period and actual site | All assigned activities and retained media from preparation through verified disposal or remaining shared use | Provider hosting and network regions, actual programme software boundary, remote links | per reference flow | Explicit service partition, duplicates test, activity and measured pool reconciliation and missing-provider assessment |
| `verified_journey_legs` | `approved_project_travel` | Required scoped travel | Actual travel observation and approved course or dissertation activity | Unique trip and leg IDs, required activity and participant role, dates, origin and destination, distance and mode, observed occupancy, each passenger’s purposes and education-purpose share, and provider or bundled service coverage. For a relevant empty return or positioning leg, record a separate leg ID, its link to the service, dispatch purpose or shared routing, vehicle-km or route-matched fuel, and whether the selected dataset, utilization factor or bundle already includes it. | Match actual movement, including any attributable return legs, to the required documented activity. Separate personal detours and deduplicate by passenger and leg. Record the reason for a fractional share for a passenger with mixed purposes. Check the operator or vehicle dataset basis and any service coverage. Use direct fuel or electricity only within a complete matching vehicle model that replaces the passenger service for that leg. Compare dispatch and route logs with the carrier or bundle inventory. Reconcile shared attribution and record material unverified routing or coverage as an unresolved gap. | km, pkm or vehicle-km in appropriate supplier basis | Each included substantial trip or representative documented sample | Actual approved activity and dates within the education study boundary | Actual endpoints, route, carrier and country or region | per reference flow | Verified observed route and educational purpose, duplicate leg removals and uncertainty |
| `digital_asset_lives` | `digital_capital` | Capital ownership and allocated service | Asset inventory and retirement records, actual device use and contractual coverage | Actual asset model and site, procurement, replacement and repair, verified availability and use by all users, relevant physical service-life driver, end-of-life route | Match actual asset and owner and function. Collect its relevant full lifecycle before calculating the education share. For hosted or hired service verify any capital share already in the provider inventory. Apply bounded usable life estimates only when evidence and sensitivity match the case. | item, hours, units of matching full-lifetime physical activity | Each material asset and periodically verified user time and lifespan | Full useful life including new or previous users, maintenance and treatment | Learner, staff, building or hosting site registered to each asset | per reference flow | Verified allocation driver, ownership and nonoverlapping asset inventories and complete-user-share reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `compute_msc_denominator` | Complete delivered MSc pathways | D is the integer count of distinct learners with traced complete approved delivery of the applicable courses, independent dissertation work with provided supervision and completed assessment activity within the declared cohort period. Keep the required prior or supplemental pathway components outside D unless actual in-scope provision is verified. Do not count the same component twice or substitute qualifications, credentials or virtual access counts. | Pseudonymous learner record, program edition and taught provision, required participation, dissertation and assessment delivery | Complete delivered count D | `edinburgh-msc-programme`, `edinburgh-online-alumni-2026`, `edinburgh-digital-msc-dissertation` |
| `normalize_attributable_education` | Physical inventory per MSc pathway | For each atomic material flow sum actual direct resource quantities and contributions from reconciled shared pools and divide by D. Resource driver and supply dates, counts, and power must correspond to the same functional scope or be connected to a verified lifetime assignment. Report live, delayed and separately supplied activity on suitable consistent bases and keep identifiable exclusions apart from the normalized result. | Recorded scoped physical amount, verified driver and quantity, resource pool, D | Physical amount specific to resource and supply region per reference flow | `edinburgh-msc-programme`, `eu-pef-2021` |
| `calculate_meter_and_workload` | Endpoint and shared digital operating electricity | For an observed endpoint use direct energy or sum watts times hours of mutually exclusive operating states and divide by 1000. For a shared host or network pool use measured scoped electricity multiplied by verified attributable workload divided by all comparable workload in the matched pool. Do not add a second facility-overhead factor if the source measurement already covers overhead. Reconcile all assigned and residual load before division by D. | Scoped meters, state power and use duration, attributable and total pool activity, existing upstream coverage | Grid- and site-specific kWh per reference flow | `edinburgh-msc-programme`, `eu-pef-2021` |
| `calculate_actual_required_passenger_transport` | Evidenced required scoped journeys | For each distinct observed leg, multiply actual route km by the sum of passenger-specific education-purpose shares. Assign 1 to an education-only passenger, 0 to an unrelated passenger, and an evidenced fraction to a passenger with mixed purposes on that leg. Separate personal detours and deduplicate by passenger and leg. Use education pkm directly with a matching pkm-based passenger service. In a whole-vehicle model, divide education pkm by total actual passenger pkm for the leg only when the denominator is positive and apply the resulting share to the vehicle burden once. A 10 km leg carrying one education-only passenger and one unrelated passenger contributes 10 education pkm and receives one half of the whole-vehicle burden in a direct model. An empty leg contributes zero passenger pkm. Never divide by zero or drop an attributable empty leg from the inventory. When the selected passenger service, utilization factor or bundle already includes the return, do not add it again. Otherwise attribute measured fuel or actual vehicle-km in an appropriate complete vehicle model separately, using the evidenced dispatch and purpose. A 10 km empty return dedicated to the education service adds zero education pkm but the full vehicle burden of that leg when uncovered. For shared positioning, use a documented causal physical split among the services that required it. Record unknown purpose, routing or material coverage as unresolved. Check for overlap by leg and inventory stage. Sum attributable quantities by mode and dataset basis and divide by positive D. | Unique observed legs and activity links, actual distance, mode and occupancy, each passenger’s education-purpose share, dataset unit and coverage, and positive D; empty-leg dispatch, return and dataset coverage, shared routing evidence and uncovered vehicle-km or fuel | pkm by verified mode or compatible vehicle-based quantities, per reference flow | `edinburgh-msc-programme`, `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `audit_actual_completion` | Actual instruction and dissertation assessment | Verify the applicable academic version, completed stages, actual guided research and assessed submission for each counted learner. Evidence of an alumnus cannot certify the counted cohort, the duration of study, or the quantity of any exchange. Minimize personal data and use the data needed to establish aggregate service participation and scope. | Audit trail of stage, curricular role, actual supplied record and path closure. |
| `report_remote_match_quality` | Representative staff and learner sites and providers | Specify which facilities, providers, devices and modes are actually observed. Describe geographic, year, activity and data coverage, sample representativeness, server or network measurement limitations and whether any external employer activity is removed. Test a justified range where estimates or operational contexts vary materially. | Matched direct observations or source documents, records of activity and purpose, allocations per physical region, gaps and sensitivity. |
| `close_scope_and_share` | Completeness of defined life-cycle service | Disclose boundaries for paused or closed cohorts, live and recorded education, separate projects, verifiable necessary journeys, current and earlier media, and ICT acquisitions and retirement. Use a verified distinction between measured zero, immaterial documented exclusion, undefined unobserved and separately reported activity. | Completeness reconciliations, missing data bounds and uncertainty and comparison documentation. |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_named_msc` | Programme applicability | Require verified fully online University of Edinburgh MSc Digital Education with the applicable course and dissertation requirements. Reject substitute PgDip, PgCert, independent modules, a doctoral route, campus taught programs or employer development output offered as the same product. | `un-cpc-3-2025`, `scotland-isced-levels`, `edinburgh-msc-programme`, `edinburgh-digital-msc-dissertation` |
| `reject_invalid_delivery_counts` | Reference flow and measurement scope | Reject zero, negative, nonfinite, fractional or unverified D, missing documented required instruction or dissertation assessment, double counted participation or cross-period duplication of completion. Course completions, actual degree awards and time online cannot determine D. | `edinburgh-msc-programme`, `edinburgh-online-alumni-2026` |
| `validate_no_load_overlap` | Endpoint, electricity, hosted network and shared capital overlap | Reject unsupported use of registered learner counts, study hours, data quantity or cloud spend as direct electricity proxies. Require energy boundary reconciliation and physically matched driver and population, non-overlap of own device, host and room scope and valid full-lifetime denominators. Do not claim a complete result when materially missing external, learner or staff loads cannot be credibly bounded. | `edinburgh-msc-programme`, `eu-pef-2021` |
| `validate_travel_and_separate_outputs` | Separate educational, optional and other outputs or travel | Do not use trips or events as educational inputs without observed required activity. For included travel require measured routes and verified allocation, and reject a passenger service and other fuel or operation of the same trip counted twice. Require independent transaction or disjoint product evidence before assigning a commercial research, training or publishing output to a separate inventory. Verify the passenger-specific shares on each leg and their application once in education pkm. Verify any whole-vehicle allocation applies only to the vehicle burden. Confirm one dataset basis per leg and reconcile overlap with any bundled travel. | `edinburgh-msc-programme`, `eu-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use the published inventory as a secondary input for one complete delivered University of Edinburgh part-time online MSc Digital Education pathway in a downstream education-service LCA. |
| allowed_use | Reuse for the same taught and assessed MSc where the cohort and delivery period, modality, supervised dissertation, device and hosting locations and required travel boundary are comparable. Document and adjust material differences without repeating included burdens. |
| excluded_use | Exclude other online or campus programmes, separate short courses or exit awards, consulting, later publication or doctoral research, and generic online learner footprints. |
| required_metadata | Provider and applicable academic edition, cohort and actual terms, mode mix, study and teaching sites, host and network operator scope, device and content lives, travel and separate service boundary, estimations or exclusions. |
| required_quality_disclosure | Actual count and stage evidence, boundary reconciliation, measured or bounded foreground resource quantities, allocations and material unknowns. |
| update_trigger | Reroute the assessment if official MSc provision, dissertation requirements or major modes, physical infrastructure, host region or shared capital change materially. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc-3-2025` | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), PDF pp. 503–504, subclass 92530 and adjacent tertiary subclasses | ISCED level 7 master’s-level service boundary and adjacent tertiary provision. |
| `scotland-isced-levels` | official_guidance | [Scottish qualifications and equivalent UNESCO ISCED levels](https://www.gov.scot/publications/scottish-qualifications-unesco-isced-levels/), Table, SCQF 11 Masters Degree and ISCED Level 7 | Official Scottish master’s award to ISCED level mapping. |
| `edinburgh-msc-programme` | official_guidance | [University of Edinburgh Digital Education (Online Learning) programme](https://study.ed.ac.uk/programmes/postgraduate-taught/106-digital-education-online-learning), About the degree programme, programme structure, fees/duration routes, study methods | Actual intended online taught provision, compulsory/optional requirement and dissertation. Confirms modes offered, no measured load or technology assumptions. |
| `edinburgh-online-alumni-2026` | official_guidance | [University of Edinburgh Online learning benefits and alumni](https://study.ed.ac.uk/postgraduate/degree-types/taught/online-learning/benefits), Graduate testimony with the named MSc Digital Education, 2026 designation | Public primary evidence of actual award and named programme occurrence. No route-specific quantitative foreground data. |
| `edinburgh-digital-msc-dissertation` | official_guidance | [University of Edinburgh Digital Education MSc dissertation course](https://www.de.ed.ac.uk/course/dissertation), Course description and Learning Resources, assigned supervisor and dissertation submission | University evidence for supervised independent research, feedback, data collection and assessed dissertation as a distinct route stage. No material quantitative defaults. |
| `eu-pef-2021` | official_guidance | [European Commission Recommendation 2021/2279 PEF method](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), Annex I §§4.4.3, 4.4.4 and 4.5, PDF pp. 54, 59 and 87 | General travel scope, capital relevance and verified physical allocation methods. No Edinburgh pathway environmental data. Annex I §4.4.3(4) on PDF p. 54 covers attributable empty-return vehicle-km and asks whether the transport dataset utilization factor already includes the return. |
