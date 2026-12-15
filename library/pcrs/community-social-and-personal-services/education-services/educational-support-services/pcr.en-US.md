---
pcr_id: pcr.community-social-and-personal-services.education-services.educational-support-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# On-campus TOEFL ITP Level 1 administration, scoring and first official score provision

## 1. Scope and Applicability

This PCR covers a standalone institutional TOEFL ITP Level 1 English assessment administered in a proctored room on the administering institution’s campus. The functional unit is one eligible candidate’s completed actual sitting through the first authorized provision of the official Level 1 score report. Record whether paper or digital administration was actually used and which scoring and authorized reporting operator handled the relevant records. ETS describes digital and paper formats and distinguishes immediate unofficial output from the official reporting route.

In a research article published in March 2026, Park, Fukuda and Umehara report campus-proctored Level 1 pretesting on 7 July 2025, post-testing on 24–25 September 2025 and scoring at the local ETS office. Use the case as evidence of actual institutional testing and scoring. Verify the delivery medium, first official report arrangement and date, operator resource use and any shipment separately from study-specific operational records. The ETS worldwide 2025 Level 1 score compilation independently shows actual activity and supplies no system denominator at the observed site.

Exclude instructor-led English teaching, preparatory or practice sessions, an internal assessment inseparable from a taught qualification, online remote appointments, other TOEFL products, Level 2 and Speaking modules, preliminary result displays, later access or copies and reprints, optional support outside the named test, and any subsequent academic decision. A score later used by a programme does not change the independently administered assessment service.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.educational-support-services` |
| classification_refs | CPC 3.0 92920, narrower. Standalone institutional testing and evaluation service through the first authorized official Level 1 report. |
| covered_products | On-campus supervised ETS TOEFL ITP Level 1 institutional sitting with completed scored result and first official score provision. |
| excluded_products | Language course, study preparation, examination built inseparably into a different academic product, online remote appointment, Level 2, Speaking, provisional score and duplicate reports, certification or subsequent programme admission decision supplied separately. |
| representative_product | One valid completed scored TOEFL ITP Level 1 assessment with its first authorized official result provided. |
| production_route | Institution’s on-campus actual proctoring, documented physical or digital intake, authorized scoring, and first institutional report provision through the actual channel. |
| market_state | Delivered educational assessment service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Administer and score one authorized institutional TOEFL ITP Level 1 assessment in an on-campus proctored setting, including actual required components and real official provision of results. |
| How much | One observed eligible complete and scored sitting for one distinct candidate, with one first authorized official report provision. |
| How well | Reconcile attendance and actual prescribed assessment completion, valid scoring, recognized report status, chosen recipient boundary and first delivery event. Use one candidate–sitting–report relationship. Cancelled, incomplete, rejected, practice and preliminary outputs are not complete assessment units. Personal identity, item responses, actual scores and payment amounts are never needed in the study artifact. |
| How long or cycle | From scoped preparation and actual proctored delivery through dependent scoring, authorized issue and attributable media, site and processing close-out. Declare whether the first official handoff is to the administering institution or includes its first authorized provision to the candidate. A provisional electronic view, later retrieval, reprinting or reissue does not extend this cycle. |
| reference_flow_link | `completed_level1_first_official_report` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed institutional Level 1 assessment with first official provision |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | sponsor and institution or test site, actual mode and sitting dates, Level 1 separate provision, complete sitting and first authorized recipient, scoring intermediary and actual regions, physical and electronic custody scope, unique linked report status, allocation and privacy scope, verified transport and media fate |

The count unit item corresponds to the native unit label Item(s) in the referenced unit group.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_completed_level1_service` | Completed scored institutional sitting with first official report | Number of items | item | Verify separately the complete eligible sitting, actual Level 1 scoring and initial authorized official provision. Count one distinct candidate and sitting combination once after reconciliation. No score level, performance threshold, enrollment number or fee converts to the reference unit. |
| `measure_testing_site_and_scoring_power` | On-campus and scoring electricity | Energy | kWh | Use matched actual meter kWh or measured operating-state watts times recorded hours divided by 1000. Include appropriate active and standby time without overlap of site totals, devices or vendor and network service inventories. Do not use test length, scores, score arithmetic or licensed seats to infer actual power. |
| `measure_distinct_test_paper` | Verified test materials or first official printed report | Mass | kg | Use measured mass directly for each printed medium. For a verified count of physical sheets or finished items, multiply by the corresponding documented unit mass. If the record gives pages or printed sides, derive physical sheets from the actual per-copy print layout before converting to kg. Apply the layout conversion once. Separate each medium and distinguish raw inputs, purchased printed product, reuse, retention, return and disposal. |
| `measure_authorized_shipments` | Actual physical inter-site shipment on scope | Freight transport | tkm | For actual authorized transport of scoped physical assessment material or first official printed reports, multiply attributable payload tonnes by verified route kilometres for each included leg. Obtain payload and route from delivery or carrier records. Verify the exam and report media separately and activate freight only for observed physical legs. Use a matching vehicle-km basis where the dataset requires it. Count the leg once, including when a vendor service already covers it. Personal travel falls outside the freight boundary. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The administering institution and its authorized assessment provider prepare an identified and actually delivered on-campus Level 1 sitting. Include relevant ordering, scheduling, media allocation and proctoring resources tied to this actual service. |
| starting_condition_role | Follow actual assembly or test environment setup, supervised sitting and answer media transfer or verified digitized intake, authorized scoring and first official provision. Include matched scorer and campus resources, and attributable media custody and disposition. Paper and digital paths are alternatives for taking the test, but actual crossover handoffs or separate format of the report may occur with evidence. |
| product_classification_scope | Standalone non-instructional, on-campus institutional Level 1 English testing with individual official result. Use of the score as one input into later education, mobility, language learning or academic decisions is outside. |
| recursive_input_rule | Use the documented boundaries of the on-campus proctor, actual scorer and official report issuer, plus authorized printers, carriers and treatment suppliers where evidenced. If a purchased service includes room operation, hardware use, energy, printing, scoring, data transfer or courier, identify these inclusions before adding disaggregated flows. |
| upstream_dataset_requirement | Match actual facility grid and time, real paper form and supplied printing stages, tracer records of transport, verified systems for scoring and release and site-specific physical usage and disposition. Transport for personal arrival and unrelated preparation is outside the analysed boundary. |
| disclosure | State which Level 1 administration mode, report endpoint and authorized operator actually apply. Document test-site and scoring locations, measured study periods, equipment and material flows, scoring work drivers, material returns, life-cycle supply boundaries and observed exclusions and gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `bound_testing_and_first_handoff` | Sitting, scoring and first authorization | Trace actual authorized processes from physical campus exam to valid scoring and first official report journey. Where the contract ends at institution receipt, confirm actual official arrival or authorized availability there. Where the institution’s first candidate provision is the declared service, add only actual linked release to the candidate and keep the upstream handoff as an internal step. Use delivery or release evidence, not an informal preview, timestamp inferred from exam day, score achievement or subsequent date of viewing. | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025` |
| `observe_mode_before_material` | Paper, local digital and scoring interfaces | Associate actual delivery mode with the activity records. Separate paper copies, storage, physical intake or capture and actual transport from site device and remote authorized provider loads. A paper sitting with digital scoring is one accepted test, not two assessment units. The report medium can differ from the examination medium and must be confirmed independently. | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025` |
| `separate_unrelated_roles_and_data` | Authorized activity, transfers and privacy | Record actual campus proctor, scoring provider, report issuer and authorized carrier scope with aggregated or pseudonymized identifiers. Link each physical test-material or first official report shipment to the scoped service and destination using a coded manifest. Record only the status, quantity, duration and resource data necessary for verification and allocation. Independent practice, later instruction, personal travel, subsequent copies and unrelated administration fall outside this test service. | `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `proctored_level1_delivery` | Institutional Level 1 delivery and first official report | required |  | Reconcile each actually eligible completed sitting, qualified scoring and first authorized provision. | 1 item |
| `campus_proctoring_resources` | Campus exam room and listening delivery | conditional | Documented local resource and staffed room actually served the scoped test. | Assign site energy and technology, physical readiness, actual parallel uses and custody and field records. | Per reference flow |
| `physical_assessment_media` | Printed assessment, handling and first report material | conditional | Exam, scoring handoff or first official report involved a documented physical material. | Separate printed media, actually consumed stock and phase transitions including physical return or destruction. | Per reference flow |
| `authorized_material_logistics` | Actual physical test and report shipments | conditional | An evidenced authorized leg moves scoped physical assessment materials or first official reports between verified operators or recipients within the declared service boundary. | Measure actual route, restricted batch identity, mass and recipient without revealing content, credential or participant data. | Per reference flow |
| `scoring_and_result_operations` | Authorized scoring and first report operation | conditional | Validated scoring and official report requires evidenced site or digital resources at any actual operator. | Track media intake, actual batch work and supplier stage from scoring to official first report without double counting digital operations or actor work. | Per reference flow |
| `assessment_capital` | Allocated assessment equipment and site assets | conditional | Identified assessment-support assets materially contribute within the declared goal and scope. | Assign the matched full-life asset share to actual institutional testing and scoring work. | Per reference flow |

### Process: Institutional Level 1 delivery and first official report (`proctored_level1_delivery`)

#### Outputs

##### Product flows

###### Completed institutional Level 1 assessment with first official provision (`completed_level1_first_official_report`)

One actual on-campus complete eligible sitting, its authorized scoring and documented first official provision at the declared endpoint. Scores, official reference number or candidate identity are not inventory quantities.

- Selected flow: Completed institutional Level 1 assessment with first official provision
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `authorized_sitting_and_first_report`
- Sources: `ets-itp-handbook`, `juntendo-itp-campus-2025`, `ets-itp-2025-score-data`

### Process: Campus exam room and listening delivery (`campus_proctoring_resources`)

#### Inputs

##### Product flows

###### Grid electricity supplied to the proctored exam room (`exam_room_grid_electricity`)

Measure actual room lighting, facility operation and applicable common-service loads over matched activity. Distinguish site energy circuits and include equipment electricity once. If institution hall use overlaps routine business, separate by actual delivered physical service scope.

- Selected flow: Grid electricity supplied to the proctored exam room
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `exam_room_and_device_power`
- Sources: `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021`
- Range: Proctoring facility residual meter check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: assigned Level 1 room electricity from shared building use after separately collected exam endpoints divided by independently metered positive building pool residual after compatible endpoint and other direct meters are deducted for the same exam-related interval. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Electricity used by the actual digital exam endpoint (`exam_candidate_endpoint_electricity`)

Enable only for actual digital use with measured devices and valid room/terminal boundaries. Where a site or purchased computer service already includes device power, treat the endpoint reading as a reconciled subportion, not an additional exchange.

- Selected flow: Electricity used by the actual digital exam endpoint
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `exam_room_and_device_power`
- Sources: `ets-itp-administration`, `ets-itp-handbook`, `eu-pef-2021`
- Range: Provisional active device energy screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0.005
  - Upper: 0.15
  - Unit: kWh/device-hour
  - Basis: one measured active wall-powered hour of one active candidate laptop or compact all-in-one terminal for the digital sitting during actual supervised digital testing, using a provisional 5–150 W wall-input band divided by 1000. Record charge-only and standby separately and use metered energy for actual quantities.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

### Process: Printed assessment, handling and first report material (`physical_assessment_media`)

#### Inputs

##### Product flows

###### Printed Level 1 test booklet (`printed_level1_test_booklet`)

Use only for verified physical booklets issued into the studied test path. Document supplier case, weighed mass and actual reuse or disposition without copying test contents. If printed product is procured as a service do not add overlapping printing, paper or binding inputs.

- Selected flow: Printed Level 1 test booklet
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `assessment_media_custody`
- Sources: `ets-itp-handbook`, `eu-pef-2021`

###### Printed Level 1 answer sheet (`printed_level1_answer_sheet`)

Track actual physical answer sheet issue, collected custody and returned, retained or destroyed disposition. An internal movement of the same used answer sheet to a capture or scoring process is not a new paper input.

- Selected flow: Printed Level 1 answer sheet
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `assessment_media_custody`
- Sources: `ets-itp-handbook`, `eu-pef-2021`

###### Paper report used for the first official provision (`first_official_paper_report`)

Activate only if the declared official provision was physically printed. Use the recorded report media batch, actual paper mass and scoped printing. Exclude pages printed for previews, extra copies, practice or subsequent retrieval unless evidenced as attributable to the first issue process and reconcile distinct use.

- Selected flow: Paper report used for the first official provision
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `assessment_media_custody`
- Sources: `ets-itp-handbook`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Discarded assessment paper (`discarded_assessment_paper`)

Record actual paper collected for a verified confidential handling or disposal stream. Separate return, retained material, rejected print stock and other waste routes from the applicable measured waste stream. Preserve identity only at aggregate or coded shipment level.

- Selected flow: Discarded assessment paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `assessment_media_custody`
- Sources: `ets-itp-handbook`, `eu-pef-2021`
- Range: Authorized assessment-paper custody check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: documented waste paper mass from the declared testing batch, excluding nonpaper packaging divided by same-basis available assessment-paper mass from attributable booklets, answer sheets and report papers issued plus opening stock, net of transfers already accounted elsewhere. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Actual physical test and report shipments (`authorized_material_logistics`)

#### Inputs

##### Product flows

###### Road freight transport of actual assessment material (`road_freight_test_material`)

Apply only to the actual observed road movement of authorized physical test materials, answer or first report media when not already within a purchased or included logistics service. Verify test and report media separately. Match batch mass, actual route and carrier to delivery records, and record other modes as separate atomic exchanges.

- Selected flow: Road freight transport of actual assessment material
- Flow property / unit: Freight transport / tkm
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `authorized_carrier_log`
- Sources: `eu-pef-2021`

### Process: Authorized scoring and first report operation (`scoring_and_result_operations`)

#### Inputs

##### Product flows

###### Electricity for scoring intake scan operation (`scorer_scan_station_electricity`)

Enable only when actual workflow includes measured paper-to-digital scanning for scoped scoring. Match operator and measurement coverage and avoid duplicating the scanner’s load within the scoring provider’s facility or service inventory.

- Selected flow: Electricity for scoring intake scan operation
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `scoring_provider_activity`
- Sources: `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025`
- Range: Provisional document-scanner active operation screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0.01
  - Upper: 0.25
  - Unit: kWh/scanner-hour
  - Basis: one elapsed active hour for a standalone powered sheet-feed scanner, with screening input power 10–250 W divided by 1000. Log idle, workstation use, scanning and separate supplier services independently.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Electricity supplied to scoring computation (`authorized_scoring_compute_electricity`)

Use provider-specific electricity linked to actual accepted scoring workload. Separate campus administration from provider site energy and check compute, storage and any included cooling and networking boundaries. A score metric or generic number on a report does not quantify actual computational work or energy.

- Selected flow: Electricity supplied to scoring computation
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `scoring_provider_activity`
- Sources: `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021`
- Range: Scoring compute tenant-load check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: attributable authorized scoring task kWh from a scoped compute pool divided by positive metered scoring compute pool kWh for the same processing period and site, excluding separately metered intake and first report hosting. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Electricity supplied to first official report hosting (`first_report_hosting_electricity`)

Use actual hosted operations necessary to provide the first authorized official report and associated physically attributable data retention. Use as a separate flow only for a distinct measured or reconciled nonoverlapping service; integrated scoring/reporting operation power must be counted only once.

- Selected flow: Electricity supplied to first official report hosting
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `scoring_provider_activity`
- Sources: `ets-itp-administration`, `ets-itp-handbook`, `eu-pef-2021`

### Process: Allocated assessment equipment and site assets (`assessment_capital`)

#### Inputs

##### Product flows

###### Terminal used for institutional assessment (`digital_assessment_terminal_capital`)

Enable only for an actual identifiable terminal used in the approved delivery path and method-relevant capital. Match physical type, operations, ownership, repair and complete useful-life use across testing and non-test users.

- Selected flow: Terminal used for institutional assessment
- Flow property / unit: Number of items / item
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `assessment_asset_lifetimes`
- Sources: `ets-itp-administration`, `ets-itp-handbook`, `eu-pef-2021`

### Applying the inventory

Collect the observed service at the campus test rooms, actual scorer and first official report provider. Verify the actual operator, site and meter or supplier boundary for each material resource. Use the documented administration, scoring and report modes to select distinct print, device, hosting and site exchanges with matched collection protocols. Include only evidenced authorized test-material shipments and runs of physical reports to the declared first official recipient. Count return or disposal logistics only when documented within the covered service. Keep personal journeys and subsequent report copies outside the boundary. Use actual records for the resource quantities and transport loads.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `split_actual_mode_and_shared_sites` | On-campus exam rooms, staffed time and devices | Separate unused or external facility activity and attributable delivered session preparation. Allocate direct room and device meter loads first. For genuinely shared resources, allocate using verified serviced room floor area-time, actual supervised seat-time where capacity and operation follow occupation, or measured equipment activity. Compute all-user drivers for the same building or site interval and keep certified proctor work purpose separate from classroom teaching and general administration. | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021` |
| `reconcile_scoring_and_official_release` | Intake, capture, scorer work and issuance host | Subdivide independent paper scanning, scorer computation and first report generation wherever separately measured. Use physical processing equivalents such as measured scanner runtime or CPU job-hours or separately validated workload when algorithm, hosting and physical pool are compatible. Distinguish provider-side daily fixed load, shared service and observed failed or invalid run contributions when attributable. Match actor and geography, split all-user common pools coherently, and do not charge duplicate scanner, room, compute, platform or report operation already embedded in a combined provider inventory. | `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021` |
| `allocate_reuse_and_asset_lifetime` | Booklet reuse and physical capital across providers | Track actual number of usable deployments of any authorized, demonstrably reused printed material. Allocate its production and disposal share across its evidenced service uses, and treat single-use response or report paper as actual consumed material. Assess capital relevance under the declared study method. For included assets multiply full life-cycle asset inventory by the actual study share of comparable full-lifetime operation, including other users, maintenance, replacements and end of life. Do not use one cohort, one test season or license seat count as a lifetime denominator. | `ets-itp-handbook`, `eu-pef-2021` |
| `paired_reconciliation_of_unsuccessful_work` | Cancelled, invalid or replaced work and test independent outputs | Count each actual eligible completed and officially provided sitting once. A rescheduled test that is actually completed may count only as the unique valid sitting; rejected, cancelled or preparatory-only work has no complete unit. Retain attributable setup, rejected media, rescans or deferred work within a substantiated common operated pool but do not count it twice. Exclude independently delivered tuition, later reports and optional credentials with their verified separate resources. | `ets-itp-administration`, `ets-itp-handbook`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `authorized_sitting_and_first_report` | `proctored_level1_delivery` | Administration, valid scoring and first report events | Institutional de-identified administration and scoring status logs, official release record or receipt and roster case summaries | Temporary candidate token and unique sitting, verified Level and route, date/site and actual eligible completion, documented scoring acceptance, anonymized batch and report status, first authorized release recipient and timestamp, cancellation, resit and duplicate status | Match completion, authorized valid scoring and first official provision from separate operator records without exposing names, scores, exam answers, money or report contents. Mark test-sitting duplicates, rescans, invalid attempts, retrieval and official reissue as distinct states. Never infer provision from a public exam date. | item, date/time recorded as service milestone only | Each actual administration and linked official scoring/provision combination | From pre-administration through actual first authorized provision and accountable process close-out | Institutional room, authorized scoring and initial official recipient site | per reference flow | Anonymized candidate-sitting reconciliation and independently logged proof of first official status and receipt boundary |
| `exam_room_and_device_power` | `campus_proctoring_resources` | Site, equipment and staff facility operation | Facility account or submeter, activity records and actual site role and equipment lists | Event slot, date and physical boundary, actual setup/delivery/reset hours, room coverage, delivered mode, site grid, lead and shared operator roles, metered device watts and duty, separate hearing or screen equipment when relevant, actual active/standby time | Confirm actual test delivery from campus records. Match room meters, actual listening and other hardware boundaries and measurements, room-hours/area-time or supervised participant counts only where causal and complete. Reconcile total and submetered use, other exam groups and unused room periods. Radio or computer booking is not observed energy. | kWh or measured W and h, observed physical room h or area-time for actual appropriate driver | Per observed official sitting and actual metering interval | Preparation through enabled room use and linked reset, with attributable standby handled separately | Real campus rooms and measured supply locations | per reference flow | Auditable site-meter map, nonoverlap with devices and all relevant activities accounted |
| `assessment_media_custody` | `physical_assessment_media` | Physical assessment and immediate official report materials | Anonymized print order and issue or transfer account, measured material and inventory/fate evidence | Medium and batch, measured kg or counted physical sheets or finished items, actual sheet size and grade or documented unit mass, printed page or side totals and job layout where only those counts exist, actual custody, reuse, retention, returns, waste and supplier coverage | Track each actual booklet, answer sheet and official printed report by issue or receipt without retaining test content. Use measured kg or counted physical units directly on their documented mass basis. For page or side counts only, use the actual per-copy layout and documented separate jobs to derive physical sheets. Reconcile issue, stock, reuse, return and disposal, and distinguish purchased printing from local production. | kg per medium separately plus actual counts, dimensions and paper grade where used | Each actual issue batch or independent live report provision | From ordering and issuance to scope-attributable retention, transfer or disposal | Campus, physical scorer or authorized print and treatment provider sites | per reference flow | Evidence of mass, physical count or actual layout and unit mass by medium, plus verified custody and closing inventory |
| `authorized_carrier_log` | `authorized_material_logistics` | Actual authorized shipment | Carrier invoice or movement record, anonymized manifest and weighed batch | Coded batch and shipment link to the test or first official printed report, authorization, date, origin, recipient and actual legs, mode and route, attributable weight and packaging basis, shared consignments and contracted service coverage | Match the documented cargo, route and recipient to the actual authorized test-material movement or first official report endpoint. Include returns or disposal only when documented within the scoped service. Record the contracted shipping coverage before allocating shipment mass or distance. Use anonymized evidence without test content, names, markings, fees or security details. | kg, tonnes, km and tkm, and where needed actual vehicle-km | Each actual evidenced shipment or closed cohort batch | Within preparatory supply to final scoped report or verified internal return | Actual authorizing operators and their route jurisdictions | per reference flow | Batch allocation, compatible carrier basis, nonoverlap of purchased shipping and logistics |
| `scoring_provider_activity` | `scoring_and_result_operations` | Separate operator scoring and first official provision | Real provider and on-site intake report, time/throughput/energy meter or supported allocation evidence with aggregate permissions | Operator and actual actor/site, case batch, physical scan load, measured compute or scoped site load, valid and invalid or duplicate workload, time and response processing activities, distinct storage/hosting and actual first authorized release, cooling/standby and included networks, allocated study group | Identify actual scorer responsibilities and intake, whether local contracted, international host or institution. Match operational logs to the physical power period and nonoverlapping media conversion and scoring batches. Subdivide actual first result releases and later database use where possible. Verify physical eligibility of workload drivers against matched measured loads; prohibit value, score or package price as resource drivers. | kWh and measured W h, verified scan count, compute time or hosting workload as applicable | Each processing interval or sufficiently distinct scoring and official report activity pool | From scoring receipt through first authorized provision, relevant correction or confirmed disposition only | Actual scorer, capture/compute, host or official release site and its supply region | per reference flow | Reconciliation of provider and campus loads and published availability/receipt versus internal processing as distinct evidence |
| `assessment_asset_lifetimes` | `assessment_capital` | Capital equipment and physical use across full life | Approved device and facility registry, ownership and maintenance data, actual operational records | Owner, site, device model, actual relevant scope, prior and later use, repair/replacement, life duration, all users and service orders, verified disposal and purchased-service cover | Use relevant complete material asset life and actual use by the assessment stage; distinguish campus, owned and contracted equipment and reuse. Attribute capital proportionally to verified full-life service events or measured runtime and all recipients. Match local and contract coverage once and reconcile replacements. | item, h, and validated equivalent physical asset service units | For each included material asset and actual operation window | Complete declared useful life (installation, use, service, component changes and retirement) | Actual campus or contracted operator’s facility and any evidenced shared owner | per reference flow | Full-lifetime all-user scope, inclusive capital and physical matching evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `derive_complete_sitting_denominator` | Observed usable Level 1 assessment service count | D is the positive integer count of de-identified unique eligible completed Level 1 institutional sittings with valid scoring and first authorized official result provided at the declared endpoint. Report sites or modes separately when materially different. Neither registration nor local or worldwide score-count tables, volumes by contract, score profile or practice tests can supply this case-specific D. | Matched pseudonymous candidate tokens, actual completed sitting, site and authorized valid scoring with first official delivery evidence | Integer completed delivered assessments D | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025`, `ets-itp-2025-score-data` |
| `normalize_distinct_assessment_resources` | Physical supply and consumed resources | For each verified separately identified physical flow sum actual dedicated quantities and shares justified by measured support. Include attributable common loads and actual used media or third-party service only once. Divide by D. Assign equivalent scope to numerator and denominator and do not use regional or score-provided population sizes to normalize. | Actual site/scoring/provider measurement, compatible shares and allocated accepted institutional units | Attributable physical quantities in their inventory unit per reference flow | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021` |
| `compute_separated_processing_pool` | Campus room/device and verified provider meter or workload | Where whole circuit kWh is not separable by direct meter use measured operating watts times actual corresponding state hours divided by 1000 for the device or multiply a compatible whole load by study workload divided by total comparable workload in that pool. Restrict loading stages to actual resource type, geography and recorded time. Sum only disjoint amounts and reconcile facility and purchased service coverage as well as additional actual supported work before dividing by D. | Actual operating-state energy data, attributable and total physical workload or direct reading, processing and report boundary evidence | kWh per site and attributable operation per reference flow | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021` |
| `reconcile_independent_print_mass` | Physical print stocks and verified disposition | Use actual measured kg directly. For counted physical sheets or finished items, calculate kg = physical count × documented kg per matching sheet or item. If only page or printed-side counts exist, use the actual layout for each copy and job to derive physical sheets first. For one page per side, simplex uses one sheet per printed side and uniform duplex uses one sheet per pair of sides, plus one for an unpaired final side in each copy. For mixed layouts, derive sheets from the job’s actual pairing and page placement. Measured mass and counted physical sheets already represent the physical quantity. Reconcile opening stock, purchases and local production, reuse, issue, returns, retention and actual delivery or disposal. Track the same answer sheet through custody once. Divide each material and evidenced waste quantity by D. | Measured kg or count and unit mass of physical sheets or finished items, or page/side counts with actual per-copy layout and sheet mass, plus observed custody and stock or disposal records | kg by distinct physical material or true disposition per reference flow | `ets-itp-handbook`, `eu-pef-2021` |
| `attribute_actual_batch_transport` | Actual road freight or verified other mode | Use actual delivery or carrier records for each verified physical shipment. Divide attributable payload kilograms by 1000 to obtain tonnes. Multiply attributable tonnes by actual kilometres and reconcile packaging/tare and other consignments on the documented trip and supplier basis. Use vehicle-km only for a matching vehicle-based input and never add an equivalent payload basis for the same leg. Normalize the sum for each applicable mode by D. | Actual cargo mass and verified route, linked batch shares, courier mode and actual provider boundaries | tkm broken down by verified physical leg identity and per reference flow | `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `verify_admin_and_official_provision` | Complete administered assessment and first report | Use actual complete Level 1 attendance and documented first official report status, independent from a provisional display. Require actual case mode and scorer responsibility but do not copy item responses, scores, identity or payments. Document actual institution or candidate endpoint choice and no double counting of receipt and provision. | Matched dated event records with approved roles, status, site and anonymized batch. |
| `show_route_and_load_scope` | Scoring, test events and physical resources | Document each actual campus and scoring provider, material sourcing and actual printed format, valid scoring status and the power denominator and fit. Split route, meter and contract overlaps and document unknown loads. Keep measurements and evidence collection anonymized and no exam artifacts in the public study filing. | Observed equipment, asset scope, matched site/measurement and medium records and handling scope. |
| `qualify_equivalent_delivery` | Cross-case comparison and unknowns | Compare cases only with declared Level 1, compatible institutional exam and reporting boundary, actual test modes, applicable logistics, comparable operations and data completeness. Document physically plausible allocations, known actual zeros, genuine exclusions and missing operations without inferring quantities from published statistics. | Actual case scope, separated report modes, verified region and period, material-data reconciliation and sensitivity. |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `verify_named_scope_and_operator` | Independent campus assessment and authorized result | Require verified separately administered on-campus proctored TOEFL ITP Level 1 with actual candidate event, scorer role and first official recipient. Reject other tests, preparatory tuition, remote appointments and instructor course assessment or advice as substitute services. | `un-cpc-3-2025`, `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025` |
| `require_d_and_first_official_status` | Complete useful case count and valid scope | Reject zero, negative, missing, nonfinite, fractional or unproven D and duplicated sittings, provisional display or repeated result disclosures treated as a second counted service. If actual endpoint evidence for the first official report does not exist, withhold the complete unit for the affected sitting. Do not infer any precise first report date or medium from the campus study’s dates. | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025`, `ets-itp-2025-score-data` |
| `reject_operational_overlap` | Site, paper, digital and scorer data boundaries | Verify printed-paper mass using measured kg, counted physical units and their unit mass or a documented page/side-to-sheet conversion followed by the mass calculation. An already physical quantity uses its original basis. Require each freight exchange to link an authorized physical movement to the declared test service. Reject personal travel, duplicate vendor or carrier freight, overlapping campus or scorer and terminal or host energy, unsupported quantities or disposal, mixed logistics units and incomplete asset life. Withhold a complete result when material quantities cannot be credibly bounded. | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021` |
| `preserve_protected_identity_and_case_logs` | Evidence precision and confidentiality | If eligibility, active parameters, mode or operator workload cannot be established without sensitive record exposure, use authorized pseudonymized or aggregated proofs. Reject publication of identity, test content, answers, scores or fee records from source case materials. Scores and monetary amounts cannot be used as physical proxies or title quantities. | `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use the inventory per completed Level 1 sitting through first authorized official score provision in a downstream assessment LCA with equivalent boundaries. |
| allowed_use | Match the actual on-campus test, scoring provider, first official recipient, examination and reporting media, and verified physical logistics scope before reuse. |
| excluded_use | Independent instruction, test simulation, remote appointment, support outside actual assessment, unofficial scores and later duplication. |
| required_metadata | Provider and recipient chain, dates and scope of completed Level 1 sitting, actual mode, assigned physical locations, verified eligibility and formal first release status, scorer/workload scope, actual quantities and material routes. |
| required_quality_disclosure | State test and scorer method boundaries, actual campus and supplier data and what is measured, estimated or unknown. Disclose material limits on comparability and check event counts and no data duplication. |
| update_trigger | Reassess when actual campus modality, processing or release system, site, actual first recipient, equipment, confidentiality limits or physical service boundary changes materially. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc-3-2025` | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), PDF p. 505, 92920 educational support services and educational testing | Positive non-instructional test service boundary and difference from instruction. |
| `ets-itp-administration` | official_guidance | [ETS TOEFL ITP Administration](https://www.ets.org/toefl/itp/administration.html), Flexible administration and Digital testing indications | Alternative conditional modes and distinction of immediate unofficial scoring output. |
| `ets-itp-handbook` | official_guidance | [ETS TOEFL ITP Test Taker Handbook](https://www.jp.ets.org/pdfs/toefl-itp-test-taker-handbook.pdf), PDF pp. 5 and 11, Overview, About the Tests and Score Report | Provider’s test formats and institution-based reporting and cancellation boundaries. No candidate score values adopted. |
| `juntendo-itp-campus-2025` | literature | [Park, Fukuda and Umehara, English Proficiency Gains in Four Weeks Abroad: Evidence from Cebu](https://www.juntendo.ac.jp/academics/faculty/ila/assets/0bc025f258270e189f60bdd05aa31fcc.pdf), Juntendo Journal of Global Studies, vol. 11, March 2026, §3.3 Measures and procedure, printed p. 7 (whole-issue PDF p. 8, [article PDF](https://www.juntendo.ac.jp/academics/faculty/ila/assets/01_English%20Proficiency%20Gains%20in%20Four%20Weeks%20Abroad%20Evidence%20from%20Ceb.pdf) p. 5) | Observed on-campus assessments and local ETS scoring in 2025. Verify exam medium, first official provision and any shipment from operating records. |
| `ets-itp-2025-score-data` | official_guidance | [ETS TOEFL ITP test and score data summary, 2025](https://www.in.ets.org/content/dam/ets-org/pdfs/toefl/toefl-itp-test-score-data-2025.pdf), PDF p. 5, worldwide Level 1 administration description | Independent corroboration of actual Level 1 global test activity, with no foreground adoption of scores or world totals. |
| `eu-pef-2021` | official_guidance | [European Commission Recommendation 2021/2279 PEF method](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), Annex I §§4.4.3, 4.4.4 and 4.5, PDF pp. 54, 59 and 87 | Freight modelling parameters, including mode, load and distance, capital relevance and subdivision or physical allocation. Actual shipment data come from delivery or carrier records. |
