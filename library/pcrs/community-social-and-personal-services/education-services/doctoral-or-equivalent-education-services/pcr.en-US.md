---
pcr_id: pcr.community-social-and-personal-services.education-services.doctoral-or-equivalent-education-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# University of Glasgow part-time Doctor of Education (EdD) delivery

## 1. Scope and Applicability

This PCR covers one completed delivery of the University of Glasgow’s part-time professional Doctor of Education (EdD). Glasgow describes this as an online distance-learning programme. Its published course structure specifies six core courses in the taught phase, each with participation and attendance at a study weekend in Glasgow, then supervised research and a dissertation. Apply the approved edition and actual study-weekend mode, supervision and examination arrangements of the eligible candidate. The online description does not establish an exclusively remote pathway or a fixed travel pattern.

The Scottish Government maps doctorates at SCQF level 12 to ISCED level 8. Glasgow postgraduate research regulations set a research project and terminal dissertation or, where the applicable regulations authorize it, a research portfolio and oral examination. A 2026 University thesis repository record identifies an Ed.D thesis (86041) and documents an actual doctoral work in this named award route. It does not establish the examined qualification’s conferral date, attendance, study mode, viva modality or complete pathway quantity for the modeled cohort.

Exclude an MSc route or exit award, isolated modules, further academic study, stand-alone independent research or consulting outputs and unrelated employer activity. Include real work necessary to deliver the approved doctoral project and exam as education, even if performed at a candidate’s workplace, only for the attributable share. A professional practice setting, publicly archived thesis or outside job alone does not establish a second product.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.doctoral-or-equivalent-education-services` |
| classification_refs | CPC 3.0 92540, narrower. Scottish SCQF 12 Doctorate to ISCED 8 and the University’s EdD regulations establish the doctorate award level and professional route. |
| covered_products | One complete taught and supervised University of Glasgow part-time professional EdD with applicable terminal doctoral assessment. |
| excluded_products | MSc study or exit, prior academic or work experience, instruction bought separately, independent research services and publications, fee-based career or consulting service, graduation and later study. |
| representative_product | Actual complete EdD doctoral pathway delivered to one eligible distinct participant. |
| production_route | Eligible part-time entry, actual distance or scheduled study-weekend teaching, supervised research with progression evidence, and examiner-led thesis and viva activities. |
| market_state | Delivered professional doctoral education |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Actual approved part-time EdD education including relevant taught research courses, supervised professional educational research, annual reviews when required, and terminal dissertation or approved portfolio examination with the required oral examination. |
| How much | One complete doctorate pathway supplied to one eligible candidate under the governing regulations. |
| How well | Use contemporaneous course, teaching participation, progression, supervisor logs, assessed submission and required viva records. Link any recognized learning to actual in-scope supply only once. Record outcomes and awards separately. Where applicable follow actual corrections, resubmission and any repeat viva required by the relevant regulations and case, without counting them as extra pathways. |
| How long or cycle | The actual part-time cohort pathway from the governing approved taught and research provision through terminal assessment and attributable close-out. Follow actual approved suspensions, thesis-pending status, exceptions and re-examination. The published normally five-year route and regulatory maximum set academic context, not measured service duration. |
| reference_flow_link | `delivered_professional_edd` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered University of Glasgow professional EdD pathway |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | provider and governing EdD edition, cohort and study period, taught attendance and authorized study-weekend mode, actual supervision and research locality, study and staff sites, thesis and viva form and panel locations, actual travel and materials boundary, additional outputs, physical shares and capital life |

The count unit item corresponds to the native unit label Item(s) in the referenced unit group.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_completed_edd_scope` | Verified complete doctoral education paths | Number of items | item | Count each distinct candidate’s complete documented taught, supervised research and terminal doctoral examination pathway once. Trainee tenure, thesis word count, booked examination sessions, grade or conferral are separate information and cannot be converted to this count. |
| `measure_hybrid_study_power` | Campus, home, professional site and hosting power | Energy | kWh | Use actual location-specific metered kWh or measured state watts times observed hours divided by 1000. Include actual active, sleep or standby electricity and charging on mutually exclusive boundaries. Track concurrent equipment and use building or provider totals without duplication. |
| `measure_required_travel_and_occupancy` | Actual required study weekend, research or exam travel | Passenger transport | pkm | For each observed leg multiply actual distance in km by the sum of the passengers’ education-purpose shares. Assign a share of 1 for education-only travel, 0 for unrelated travel and a documented fraction only to a passenger with mixed purposes on that leg. Keep vehicle-km and observed occupancy separately where a whole-vehicle dataset is used. |
| `measure_thesis_paper` | Printed teaching, approved doctoral study and examination paper | Mass | kg | Weigh issued and discarded paper separately or use verified sheet counts, dimensions and basis weight. Actual duplex settings control sheet count. Distinguish retained record, digital delivery and discarded print. The thesis word count and number of files cannot determine paper mass. |
| `measure_required_room_nights` | Necessary observed hotel stay | Accommodation use | room-night | Use occupied rooms times actual attributable nights. Keep guest-nights distinct. Divide shared rooms or multipurpose nights by evidenced allocation and avoid adding any same bundled stay. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An admitted part-time EdD candidate begins the governing instructional pathway. Follow relevant staff preparation, course delivery and documented candidate research resources. |
| starting_condition_role | Follow published and actually provided taught courses and study weekends, documented independent supervised research, required progress reviews and actual terminal assessment, including viva and subsequently required corrections or electronic deposit when attributable. No ordinary assumption of a printed or bound thesis. |
| product_classification_scope | The named University of Glasgow professional EdD including taught components in one doctoral path. Early MSc and externally supplied advanced study, separate employability activities and subsequent research or publication are outside. |
| recursive_input_rule | Trace actual site electricity, equipment, hosted access and meeting services, programme print or waste, and required travel or overnight services. Review inclusions of room hire, carriers and digital services first, including direct electricity, fuel, accommodation, capital and disposal. Do not add the same included exchanges in a separate foreground. |
| upstream_dataset_requirement | Match actual supply locations and timing, transport mode and itinerary, practice institution and workplace activities, equipment lifetimes and paper or other material grades and verified destinations. |
| disclosure | Record the applicable academic terms and pathway, mandatory and actual activity, criterion for study-weekend and exam mode, candidate, staff and external examiner sites, research host responsibilities, separate outputs, actual measured physical resources and uncertainty. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `close_taught_and_research_delivery` | Taught progress, actual supervision and field work | Link prerequisite recognition, actual taught course attendance and approved replacements, supervisor contacts and annual reviews to the candidate’s relevant assessed research and original doctoral work. Treat practical workplace resources only where real project responsibilities and joint educational uses are documented. Subdivide routine host work and independently funded projects before deriving the EdD share. | `glasgow-edd-programme`, `glasgow-pgr-regulations`, `eu-pef-2021` |
| `differentiate_viva_and_retention` | Doctoral examination and qualifying research document | Verify actual submission, appointed examiners, independent preparation, viva attendance and location or remote mode, any required correction and routing of the electronic deposit. Keep examiner activity apart from supervision and ordinary unrelated academic duties. A public thesis metadata record cannot identify viva participants, format, resource use or award date. | `glasgow-pgr-regulations`, `glasgow-thesis-86041` |
| `bound_actual_venue_and_journeys` | Scheduled study weekends and assessment or research support | Verify the approved edition and actual local attendance or authorized equivalent. Match travel, lodging and other material venue services only when necessary for and attributable to actual educational delivery, and confirm the existing service boundary before adding inputs. An online route or policy statement establishes neither absence nor actual count or mode of trips. | `glasgow-edd-programme`, `glasgow-pgr-regulations`, `eu-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `doctoral_instruction` | Doctoral training, supervision and examination | required |  | Trace taught and original research delivery, direct supervision, progression, examiner activity and final assessment to one complete item. | 1 item |
| `study_venue_and_host` | Study weekend venues and professional host activity | conditional | A university or research host site physically supports an actual required EdD episode. | Trace real room use, event operation, institution shares and supplies; reconcile local room and remote device scopes. | Per reference flow |
| `doctoral_ict` | Candidate, supervisor and examiner ICT | conditional | Material endpoint or hosted service contributes to actual teaching, research, assessment or electronic deposit. | Trace role-specific sessions and actual platform, exam protocols, research files and storage without duplication. | Per reference flow |
| `required_participant_transport` | Necessary travel and lodging | conditional | An evidenced compulsory teaching, approved research or actual exam episode requires attributable travel or an overnight stay. | Trace candidate and exam staff itineraries, reasons and boundaries, independent documented physical transport legs and service providers. | Per reference flow |
| `doctoral_physical_materials` | Field and assessment physical materials | conditional | Verified physical supplies used or disposed for actual taught, research or examined delivery. | Record actual print/read, field documentation, assessment or return and discard by supplied type and route. | Per reference flow |
| `shared_doctoral_assets` | Material buildings and device capital | conditional | A durable facility or device is documented to make a material contribution under the study method. | Reconcile complete physical lifetime with participation of other users and relevant maintenance and retirement. | Per reference flow |

### Process: Doctoral training, supervision and examination (`doctoral_instruction`)

#### Outputs

##### Product flows

###### Delivered University of Glasgow professional EdD pathway (`delivered_professional_edd`)

Complete delivered doctorate provision for one eligible candidate with applicable instruction, research supervision and final EdD assessment including its oral component.

- Selected flow: Delivered University of Glasgow professional EdD pathway
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `edd_path_and_exam_record`
- Sources: `glasgow-edd-programme`, `glasgow-pgr-regulations`, `glasgow-thesis-86041`

### Process: Study weekend venues and professional host activity (`study_venue_and_host`)

#### Inputs

##### Product flows

###### Electricity supplied to a Glasgow study weekend room (`study_weekend_room_electricity`)

Include measured campus or other authorized in-person study sites supporting actual taught activity. Allocate shared room, preparation and idle load with documented physical factors. Match submeter and any device loads before aggregation.

- Selected flow: Electricity supplied to a Glasgow study weekend room
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `observed_taught_and_site_load`
- Sources: `glasgow-edd-programme`, `eu-pef-2021`
- Range: Weekend room load reconciliation check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: observed EdD study-weekend allocation from a shared venue meter divided by the independently recorded net teaching-venue meter pool after separately modelled devices and other known direct allocations are removed for the matching interval. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Electricity supplied to a professional research host workspace (`research_host_workspace_electricity`)

Enable only when an approved EdD research task and actual host workspace are documented and matched to scoped electricity. Separate routine employer operations. Never add load already in an outsourced research service, room or endpoint inventory.

- Selected flow: Electricity supplied to a professional research host workspace
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `observed_taught_and_site_load`
- Sources: `glasgow-pgr-regulations`, `eu-pef-2021`
- Range: Professional host allocated workstation-zone check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: the project-related share of observed common workspace load for verified EdD research divided by positive separately reconciled research-host zone electricity after normal employer-only task circuits or periods are split out. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Candidate, supervisor and examiner ICT (`doctoral_ict`)

#### Inputs

##### Product flows

###### Electricity supplied to the doctoral candidate’s device (`candidate_device_electricity`)

Match actual learning, writing and other research, supervision or exam attendance to observed physical device time and actual charging or grid site. Ignore duplicate endpoint loads within scoped campus or host room use.

- Selected flow: Electricity supplied to the doctoral candidate’s device
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `edd_ict_site_records`
- Sources: `glasgow-edd-programme`, `glasgow-pgr-regulations`
- Range: Provisional active device energy screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0.005
  - Upper: 0.125
  - Unit: kWh/device-hour
  - Basis: one measured active wall-powered hour of one portable candidate laptop without separately powered peripherals during verified writing, approved research or study, using a provisional 5–125 W wall-input band divided by 1000. Record charge-only and standby separately and use metered energy for actual quantities.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Electricity supplied to an examiner endpoint (`panel_device_electricity`)

Attribute measured examiner reading, preparatory review and viva sessions, remote or local, when actual role, time, device scope and supply site are confirmed. Record supervisor endpoint use as an independent exchange if separately material and exclude duplications with room or platform electricity.

- Selected flow: Electricity supplied to an examiner endpoint
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `edd_ict_site_records`
- Sources: `glasgow-pgr-regulations`, `eu-pef-2021`
- Range: Provisional active device energy screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0.008
  - Upper: 0.12
  - Unit: kWh/device-hour
  - Basis: one measured active wall-powered hour of one portable examiner laptop for video and document review during actual examination or panel preparation, using a provisional 8–120 W wall-input band divided by 1000. Record charge-only and standby separately and use metered energy for actual quantities.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Electricity supplied to a research supervisor endpoint (`research_supervisor_device_electricity`)

Use actual educational preparation, meetings, feedback and review activity attributable to EdD supervision in device-use evidence. Keep ordinary research group activity and examiners’ roles separate.

- Selected flow: Electricity supplied to a research supervisor endpoint
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `edd_ict_site_records`
- Sources: `glasgow-edd-programme`, `glasgow-pgr-regulations`, `eu-pef-2021`
- Range: Provisional active device energy screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0.008
  - Upper: 0.14
  - Unit: kWh/device-hour
  - Basis: one measured active wall-powered hour of one portable supervisor laptop with its integral display during active supervision, feedback and file review, using a provisional 8–140 W wall-input band divided by 1000. Record charge-only and standby separately and use metered energy for actual quantities.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Electricity supplied to doctoral education hosting (`doctorate_hosting_electricity`)

Control for actual learning system, meetings, research storage and assessment or repository use, including attributable retention where evidenced. Reconcile actual scoped host electricity, including whether its network, platform facilities or storage are included in vendor data. Any independently measured network segment requires an independent exchange.

- Selected flow: Electricity supplied to doctoral education hosting
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `edd_ict_site_records`
- Sources: `glasgow-pgr-regulations`, `eu-pef-2021`
- Range: Hosted doctoral load diligence check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: doctoral teaching or submission electricity attributed within a defined provider site/workload pool divided by independently metered same-scope hosting kWh after removing separately counted providers, networks and out-of-scope retention pools. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Necessary travel and lodging (`required_participant_transport`)

#### Inputs

##### Product flows

###### Rail passenger transport for a required EdD activity (`edd_training_viva_rail`)

Apply only to actual train travel for the required study weekend, approved research or in-person exam role. Use verified countries, directions, legs and attributed passengers, without assuming that every scheduled event required a dedicated return journey.

- Selected flow: Rail passenger transport for a required EdD activity
- Flow property / unit: Passenger transport / pkm
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `verified_edd_travel_legs`
- Sources: `glasgow-edd-programme`, `glasgow-pgr-regulations`, `eu-pef-2021`

###### Air passenger transport for a required EdD activity (`edd_training_viva_air`)

Apply only to observed flights necessary for attributable degree or examiner provision and match actual route legs and travel class to inventory. Split legs with independent professional purposes. No flight mode, count or distance follows from the online programme description.

- Selected flow: Air passenger transport for a required EdD activity
- Flow property / unit: Passenger transport / pkm
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `verified_edd_travel_legs`
- Sources: `glasgow-edd-programme`, `glasgow-pgr-regulations`, `eu-pef-2021`

###### Required hotel accommodation for EdD participation (room-night) (`edd_required_overnight_stay`)

Enable for actual verified hotel room stays necessary for programme or examination activity, using occupied room-nights and actual shared occupants. Check any bundled lodging in travel or venue service before adding this exchange.

- Selected flow: Required hotel accommodation for EdD participation (room-night)
- Flow property / unit: Accommodation use / room-night
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `edd_lodging_scope`
- Sources: `glasgow-edd-programme`, `eu-pef-2021`

### Process: Field and assessment physical materials (`doctoral_physical_materials`)

#### Inputs

##### Product flows

###### Paper used for EdD study and assessment printing (`edd_printed_document_paper`)

Trace actual paper grade and issue for taught sessions, research documents and examiner material. Exclude the presumed printing of the digital submission or library deposit. Include physical copies only if measured or verified as actually supplied. Apply the linked identity only to confirmed uncoated copy paper in kg at the paper plant boundary. Document the actual paper grade and include delivery separately when it is outside the supply dataset. Track any other material print substrate separately.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `edd_physical_material_balance`
- Sources: `glasgow-edd-programme`, `glasgow-pgr-regulations`

#### Outputs

##### Waste flows

###### Discarded EdD study paper (`edd_discarded_printing_paper`)

Track actual discarded taught, project or examination paper by verified route. Reconcile identifiable retained or reused items and securely treated documented paper. Do not count digital retention or unverified destruction as disposal.

- Selected flow: Discarded EdD study paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `edd_physical_material_balance`
- Sources: `glasgow-pgr-regulations`, `eu-pef-2021`
- Range: Doctoral printing scrap reconciliation check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: eligible discarded study and assessment print dry paper mass divided by matched dry mass available from traceable issued and opening EdD print stock, after separately issued media are removed. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Material buildings and device capital (`shared_doctoral_assets`)

#### Inputs

##### Product flows

###### Laptop used in professional doctorate study (`research_laptop_capital`)

Use actual asset identity and full life when material. Assign the substantiated study portion across all candidate, employer and other users, and match any counted replacements and retirement. Do not infer device fabrication for a loan slot or scheduled session.

- Selected flow: Laptop used in professional doctorate study
- Flow property / unit: Number of items / item
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `edd_asset_lifetime`
- Sources: `glasgow-edd-programme`, `eu-pef-2021`

### Applying the inventory

Activate exchanges only for actual evidenced activities and resources. Match actual modes for study weekends, professional research and examination against participating sites and parties. Match direct energy, equipment, paper, waste, transport and lodging by site, role, ownership, physical quantity and actual purpose. Add separate exchanges and protocols for other material evidenced heat, workplace supplies, utilities or modes of travel without duplicating operations already covered by service suppliers.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `divide_professional_research` | University, candidate and actual professional host operation | Separate dedicated teaching, supervised education, baseline host work, and independently supplied research or employer service by physical task and purpose where possible. Attribute the genuine shared project burden to beneficiaries using measured time, technical utilization or eligible event shares with full documented user population. Require actual work order, operator and output or user evidence for commercial recognition, rather than allocating all host attendance or an independently sold research output to educational service. | `glasgow-pgr-regulations`, `eu-pef-2021` |
| `divide_venue_and_viva_resources` | Taught weekends, candidate, supervisors and independent examiners | Assign direct sessions, actual room and local device loads first. Use recorded area-time or session-related causal workload to divide real common room resources. Reconcile both home, host or university equipment and platform, and separate the individual examiner’s actual time from virtual meeting counts. Allocate background, standby, unfilled slots and approved inactivity only over an evidence-matched pool. One simultaneous viva is one examined event even when participants at several sites consume distinct foreground resources. | `glasgow-edd-programme`, `glasgow-pgr-regulations`, `eu-pef-2021` |
| `reconcile_lifetime_and_storage` | Teaching assets, research devices and defensible archive share | Use material assets only as relevant under the declared life-cycle method. Divide the pathway’s recorded use by corresponding full useful life use across users, including host commercial or student non-course users. Include matching replacement, maintenance and end-of-life based on the actual asset. Separately structure actual repository or replicated storage and network time where attributable, and do not extend retention or asset life from the deposit year without evidence. | `glasgow-pgr-regulations`, `glasgow-thesis-86041`, `eu-pef-2021` |
| `separate_edd_exit_and_close` | Leave, corrections, MSc exit and resubmission | Keep observed extra guidance, examination of a resubmission, resource operation during leave, failed progression and work that did not lead to completion as applicable burdens of the declared cohort. Separate constituent services actually delivered independently and outside the cohort with paired outputs and inventory. An EdD assessment that is completed and produces an adverse grade is still documented activity. A transfer or early MSc route with no complete EdD examination supplies no complete EdD reference unit. | `glasgow-edd-programme`, `glasgow-pgr-regulations`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `edd_path_and_exam_record` | `doctoral_instruction` | Actual EdD instruction, doctoral research and examined delivery | Academic edition, de-identified taught, supervision, progress and exam case records | Candidate key, admission and recognized credits provenance, actual core units and approved alternatives, contact date and mode, site, original research and progression stages, exam panel IDs and roles, actual viva mode, revision and electronic deposit status | Trace areas of actual instruction supplied, verified course attendance, supervised research contributions and approved progress review. Match terminal dissertation or portfolio and actual oral examination to de-identified candidate records. Reconcile exam recommendation and any corrections, repeat or exit and separate academic attainment. | item and observed hours or activity keys as field records | Each observed course, progress review, supervisory and examination event and period close | Applicable actual taught, supervisory and terminal assessment periods, with extensions separately identified | Glasgow, actual research places, candidate and examiner sites | per reference flow | Candidate episode ledger with approved alternatives, boundary matching, date and role evidence |
| `observed_taught_and_site_load` | `study_venue_and_host` | Campus and host site operation | Site owner meter, event attendance or room use, ambient load and host task records | Meter scope and facility code, date and interval, room use or phase, actual occupants, host responsibilities, idle and scheduled space, equipment included, co-users and utility account | Check actual occupancy and episode records against relevant course, research and exam scope. Where appropriate separate site load and attributed room use by measured circulation or area-time and validate shared room driver. For host workplace identify actual educational task and measure its own load or corresponding causal share. Reconcile metered and unmetered device coverage. | kWh, W and h, or physical room area-time when used as driver | Each taught or examined venue use and material professional host interval | Actual delivery windows, preparation, reset and attributable idle or standby | University and named practice host facilities | per reference flow | Meter and booking matching, actual presence evidence, whole-site and device reconciliation |
| `edd_ict_site_records` | `doctoral_ict` | Candidate, teacher, supervisor, examiner and hosted ICT power | Verified task or event logs, endpoint measurement, platform hosting and repository records | Pseudonymous role and actual sharing, device/power/state, session and dates, viva site or mode, electricity supply location, host scope and load, retained storage/time and network coverage | Map actual researcher study and writing, taught preparation, supervision, panel preparation or viva, recordings and repository records to distinct physical roles and attributable device states. Match wall charging and asset circuit meters. Where applicable trace actual host workload and storage retained for the approved doctorate. Separate room and covered network operations. | kWh, calibrated W and h, workload and matched GB hours as evidence only | Each documented episode or representative role, device and site stratum | Actual taught and research duration, viva and relevant supported retainment | Actual home, host faculty, examiner, platform and electricity sites | per reference flow | Scoped meters and calibrated state values, actual panel location, required mode and matched allocation |
| `verified_edd_travel_legs` | `required_participant_transport` | Actual required passenger journeys | Observed route log, tickets or travelled itinerary and approved teaching, exam or research role | Unique trip and leg IDs, required activity and participant role, dates, origin and destination, distance and mode, observed occupancy, each passenger’s purposes and education-purpose share, and provider or bundled service coverage. For a relevant empty return or positioning leg, record a separate leg ID, its link to the service, dispatch purpose or shared routing, vehicle-km or route-matched fuel, and whether the selected dataset, utilization factor or bundle already includes it. | Match actual movement, including any attributable return legs, to the required documented activity. Separate personal detours and deduplicate by passenger and leg. Record the reason for a fractional share for a passenger with mixed purposes. Check the operator or vehicle dataset basis and any service coverage. Use direct fuel or electricity only within a complete matching vehicle model that replaces the passenger service for that leg. Compare dispatch and route logs with the carrier or bundle inventory. Reconcile shared attribution and record material unverified routing or coverage as an unresolved gap. | km by leg, pkm by observed mode and vehicle-km where applicable | Per actual required leg and checked claimant or group | Actual taught, approved research or examination windows | Actual origin destination, carrier and required site | per reference flow | Section-specific activity matching, observed route, occupancy and anti-duplication evidence |
| `edd_lodging_scope` | `required_participant_transport` | Programme-required accommodation | Actual accommodation records and attended programme activities | Room nights, actual guests, site, dates, reason, links to required campus visit or in-person exam, independent purpose, any included service | Match occupied nights to actual required participation. Separate accompanying guests, vacation or other work stays using documented shared-room allocation and ordinary inputs already covered by lodging service. | room-night, guest-nights separately where needed | Each actual applicable stay | Only dates necessary and attributable to actual supplied activity | Actual accommodation site | per reference flow | Verified actual stay and shared-use exclusion and provider scope evidence |
| `edd_physical_material_balance` | `doctoral_physical_materials` | Physical print, research supplies and waste | Actual purchase, requisition, production batch, retained material or waste and facility records | Paper type and actual weights, verified delivered units or sheets by grade and dimensions, actual purposes, associated programme phase, approved research delivery and print location, reused or archived physical copies and waste pathway | Track actual physical material, distinguish electronic contents from print, apply validated mass, and reconcile purchases/issue against stocks, documented retained work and waste. Use measured waste or substantiated residual by physical input and retention deductions, confirming actual waste fate. No assumed thesis print output or external material. | kg, raw sheet counts and size with measured basis weight | Each material issue/use and collection interval | Including actual preparation, print, exam and disposition where appropriate | Actual academic, candidate, research host or supplier site and waste handler | per reference flow | Physical mass record, material and treatment scope, inventory or evidence of reuse |
| `edd_asset_lifetime` | `shared_doctoral_assets` | Material equipment or facilities life cycle | Asset registry, maintenance and use, replacement and treatment records | Actual asset owner, type and use timing, physical inventory, service lives and all user use, material resource repair, replacement and waste disposition, already included services | Inspect equipment identifiers, lifespan evidence, all beneficiaries and actual proportional use. Estimate remaining life with defensible source and test sensitivity. Distinguish educational remote asset, campus equipment and employer hosting asset scope; separate replacements at component level where material. | item, measured h, or physical room area-time and other validated lifetime drivers | Each materially included asset and validated period of use | Full service life over installation to treatment with actual phase differences | Actual site and ownership including university, candidate, host and provider | per reference flow | Lifetime documentation, physical user allocation and full-life reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_complete_edd_records` | Full delivered doctoral programme | Let D be the integer count of distinct actual eligible candidates with verified complete delivered applicable taught study, actual supervision and doctoral research, and recorded examined submissions and oral examinations. The award recommendation, grade and degree conferral do not change D. A dossier must include any approved alternative and later required examination closure in its declared period. | De-identified admission and applicable structure, actual attendance and progress, candidate supervision, examined document and viva records | Whole pathways D | `glasgow-edd-programme`, `glasgow-pgr-regulations`, `glasgow-thesis-86041` |
| `normalize_physical_doctoral_load` | Physical quantities per EdD pathway | For every atomic exchange add dedicated and supported shared attributable physical quantities within the declared cohort. After reconciling all contributors, roles, sites, original and additional examination or late work, and unresolved scope remove overlaps and divide by D. Retain physical units and separate actual supply location and equipment type where material. | Measured physical quantities, matching original pools and shares, right time and location, D | Physical quantity per reference flow | `glasgow-edd-programme`, `glasgow-pgr-regulations`, `eu-pef-2021` |
| `calculate_linked_viva_load` | Energy accounting by venue, examiner and actual operating state | Use measured kWh or for each relevant end-user device and state, watts times actual state hours divided by 1000. Reconcile stated room meter overlap, active and idle/charge coverage, and platform host meter or physically validated workload share across full server pool. Remote-viva participants have their own observed sites and device identities. Retain role evidence and do not multiply a single meeting’s server load by every participant. | Actual room and device measurements and state duration, hosting and event data, allocated totals | kWh by supply and attributable role per reference flow | `glasgow-pgr-regulations`, `eu-pef-2021` |
| `calculate_actual_trip_and_lodging` | Attributable passenger travel and documented room-night | For each distinct observed leg, multiply actual route km by the sum of passenger-specific education-purpose shares. Assign 1 to an education-only passenger, 0 to an unrelated passenger, and an evidenced fraction to a passenger with mixed purposes on that leg. Separate personal detours and deduplicate by passenger and leg. Use education pkm directly with a matching pkm-based passenger service. In a whole-vehicle model, divide education pkm by total actual passenger pkm for the leg only when the denominator is positive and apply the resulting share to the vehicle burden once. A 10 km leg carrying one education-only passenger and one unrelated passenger contributes 10 education pkm and receives one half of the whole-vehicle burden in a direct model. An empty leg contributes zero passenger pkm. Never divide by zero or drop an attributable empty leg from the inventory. When the selected passenger service, utilization factor or bundle already includes the return, do not add it again. Otherwise attribute measured fuel or actual vehicle-km in an appropriate complete vehicle model separately, using the evidenced dispatch and purpose. A 10 km empty return dedicated to the education service adds zero education pkm but the full vehicle burden of that leg when uncovered. For shared positioning, use a documented causal physical split among the services that required it. Record unknown purpose, routing or material coverage as unresolved. Check for overlap by leg and inventory stage. Sum attributable quantities by mode and dataset basis and divide by positive D. For lodging, allocate shared and mixed-purpose room-nights on their own evidenced basis and report them separately per reference flow. | Unique observed legs and activity links, actual distance, mode and occupancy, each passenger’s education-purpose share, dataset unit and coverage, and positive D, plus actual room/stay records and allocation evidence; empty-leg dispatch, return and dataset coverage, shared routing evidence and uncovered vehicle-km or fuel | pkm by verified mode or compatible vehicle-based quantities, per reference flow, with room-nights reported separately | `glasgow-edd-programme`, `glasgow-pgr-regulations`, `eu-pef-2021` |
| `reconcile_actual_paper_use` | Printing and waste for taught and examining stages | Use measured paper issue and stocks or count documented actual physical sheets and multiply by actual size and paper mass per area. Determine separately documented retained stock, reuse, transfer and discarded mass. Reconcile other inputs and document returned or discarded weight and disposal. Do not convert word counts, unprinted electronic files or number of theses into paper mass. | Weighed inventory, actual physical evidence and sheet dimensions, considered retained and treated fractions, complete D | kg material input or kg waste per reference flow | `glasgow-pgr-regulations`, `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `record_doctoral_original` | Actual applicable cohorts, paper and viva | Use effective regulations and actual case logs to determine doctoral-level original work, recognized prior learning, applicable core instruction and actual mode of viva and required campus sessions. Disclosure of thesis deposit proves actual thesis existence, not separate phase delivery or conferral. Omit unnecessary personally identifying information. | Matched candidate, supervision and examination records with role and actual stage status. |
| `audit_operator_and_scope` | Hosts, rooms, ICT, material custody and third-party service | Demonstrate operator scope and responsibility, observed roles and supply geography, and actual building and technology. Keep direct and scoped upstream data boundaries disjoint. Link verified project events, site records, host sharing and independent disposal or technical supply. Document evidence quality and actual sensitivity for major estimates. | Energy records and electricity location, matched host period, materials statistics and transport records, attrition and examiner travel evidence. |
| `disclose_boundary_and_recovery` | Comparable diagnosis and no unsupported complete inventory | Report actual taught or research duration, cross-site modality, oral assessment, prior credits, outside employment scope, incoming and outgoing paper, supply geographies, approved gaps and any material lack of actual coverage. Distinguish confirmed zero from unavailable, not applicable or demonstrably separate activity. Test justified mixtures only with appropriate sensitivity data. | Physical and population reconciliations, unknown quantities, source limits and sensitivity. |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_actual_professional_doctorate` | Named programme and original doctoral research | Require approved Glasgow professional part-time EdD and verified original assessed doctoral work, evidenced teaching and supervision, and applicable viva. Reject substituting a research MSc, an isolated course, a public thesis record alone, a commercial report or employment outcome for this education service. | `un-cpc-3-2025`, `scotland-isced-levels`, `glasgow-edd-programme`, `glasgow-pgr-regulations` |
| `reject_incomplete_or_duplicate_delivery` | Cohort denominator and examination episodes | Reject a complete result for a nonpositive, missing, nonfinite, fractional or unsupported D, incomplete applicable teaching, supervision, examination and viva records, or duplicate pathway designation across stages. Do not count resubmission separately as a full path or treat a thesis repository record as an assessment observation. | `glasgow-edd-programme`, `glasgow-pgr-regulations`, `glasgow-thesis-86041` |
| `validate_actual_mode_and_travel` | Online description, actual sites and participant itineraries | Require actual approved modality and applicable teaching or exam dates. Reject inferred counts or modes of travel based on course calendar or repository. Verify actual journey, tenancy or overnight association, occupancy and deduplication and match the provider scope. Reject counting transport or lodging together with already included energy and other operation of the same service. Verify the passenger-specific shares on each leg and their application once in education pkm. Verify any whole-vehicle allocation applies only to the vehicle burden. Confirm one dataset basis per leg and reconcile overlap with any bundled travel. | `glasgow-edd-programme`, `glasgow-pgr-regulations`, `eu-pef-2021` |
| `validate_physical_and_lifetime_scope` | Physical inventory and complete asset shares | Require actual paper and treatment records, compatible electricity scope and supply sites, reasonable shared and full-lifetime physical denominators and nonduplicated receiver coverage. Reject a complete result when material unknowns for host, essential venue, examiner, technology, needed research or travel cannot be credibly bounded. | `glasgow-pgr-regulations`, `eu-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use the published inventory as a secondary input for one complete delivered University of Glasgow part-time EdD pathway in a downstream education-service LCA. |
| allowed_use | Reuse for the same professional doctorate where the study-weekend and viva modes, supervised research and host boundary, participant travel, and cohort and asset coverage are comparable. Document and adjust material differences without repeating included burdens. |
| excluded_use | Exclude other doctorates or exit programmes, a credential alone, separately commissioned commercial research, separately purchased learning services, and subsequent employment or research outputs. |
| required_metadata | Named awarded programme and effective regulation, actual scope and dates, taught and supervisor roles, final examination mode and site, host and panel boundaries, actual ICT, travel, print and materials, relevant assets and separate products. |
| required_quality_disclosure | Matched actual records, resource and date coverage, verified physical shares, inapplicable or separate portions, estimations and residual uncertainty. |
| update_trigger | Reassess when governing regulations, required study weekend or viva mode, actual research model or worksite, teaching delivery and technological resource patterns or study population changes materially. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc-3-2025` | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), PDF p. 504, subclasses 92530, 92540 and 92590 context | ISCED level 8 doctoral classification including professional fields. |
| `scotland-isced-levels` | official_guidance | [Scottish qualifications and equivalent UNESCO ISCED levels](https://www.gov.scot/publications/scottish-qualifications-unesco-isced-levels/), Table row Doctorate SCQF 12 and ISCED level 8 | Official award level correspondence. |
| `glasgow-edd-programme` | official_guidance | [University of Glasgow Doctorate in Education (Research)](https://www.gla.ac.uk/postgraduate/research/doctorateineducation/), Education EdD online distance learning, study options, years 1–3 and years 4–5, Supervisors | Named part-time route and published Glasgow study-weekend attendance, supervised dissertation and broad operating stages. Verify actual cohort particulars. |
| `glasgow-pgr-regulations` | official_guidance | [University of Glasgow Regulations for Postgraduate Research Awards](https://www.gla.ac.uk/myglasgow/policy/regulations-current/pgr/), §§3–5 and 6.6 EdD, §§7–9 submission, examinations, outcomes and repository deposit | Progression, approved research, independent examiners, required viva, applicable correction, resubmission and possible MSc exit. |
| `glasgow-thesis-86041` | official_guidance | [University of Glasgow Enlighten Theses record 86041](https://theses.gla.ac.uk/86041/), Item type Thesis (Ed.D), date of award field year 2026, institutional deposit metadata | Evidence of actual Ed.D doctoral research document occurrence. Not a statement of actual delivery mode, attendance, examiner format or a conferral date. |
| `eu-pef-2021` | official_guidance | [European Commission Recommendation 2021/2279 PEF method](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), Annex I §§4.4.3, 4.4.4 and 4.5, PDF pp. 54, 59 and 87 | General travel parameters and boundaries, capital relevance and subdivision and physical allocation principles. Annex I §4.4.3(4) on PDF p. 54 covers attributable empty-return vehicle-km and asks whether the transport dataset utilization factor already includes the return. |
