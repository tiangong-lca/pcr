---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-education
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Commissioned experimental research on elementary mathematics teacher professional development

## 1. Scope and Applicability

Use this PCR for one externally commissioned, prospectively designed randomized field trial which resolves an uncertain question about the effects of a defined content-focused professional development intervention for elementary mathematics teachers against usual practice. The study actively recruits, assigns and follows participants, collects outcome and implementation evidence and delivers a quality-assured impact report with a traceable evidence package to the commissioning recipient. Record the knowledge gap, study design and reproducible approach. The intervention may combine existing components in a new application. The research function is to produce new causal evidence about the specified intervention and conditions. An inconclusive or null result can satisfy the research deliverable if it meets the declared protocol, quality and recipient acceptance criteria.

The U.S. Department of Education's Institute of Education Sciences (IES), through the National Center for Education Evaluation and Regional Assistance (NCEE), commissioned the Elementary School Math Professional Development Impact Evaluation under ED-IES-12-C-0080. American Institutes for Research (AIR) was the prime research contractor. In 94 schools in six districts, the team randomized volunteer fourth-grade teachers within schools to an offer of study professional development or usual practice. The trial implemented Intel Math, Mathematics Learning Communities and Video Feedback Cycles in 2013–14 and measured teacher mathematics knowledge, classroom practice and student achievement. The intervention's causal effects were uncertain at design time despite use of an existing core course. The September 2016 report (NCEE 2016-4010) records gains in teacher knowledge and some aspects of instruction and found no positive impact on student achievement. The published report and IES record establish commissioning and delivery of research findings. A foreground package still needs the actual recipient acceptance record and physical inventory evidence.

The wider CPC education R&D subclass includes work on curriculum, pedagogy, policy and educational systems. This scope excludes other education R&D routes, routine school instruction, regular coaching and professional development services, routine testing, monitoring, inspection or compliance reporting, and standalone surveys, secondary data studies and evidence reviews, and own-account research originals independently supplied or licensed. The PCR addresses production of the commissioned research service and makes no claim about the effectiveness or environmental performance of education services.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-education |
| classification_refs | CPC 3.0 81212 Research and development services in education, narrower scope |
| covered_products | Commissioned randomized field trial of content-focused elementary mathematics teacher professional development against usual practice, with a recipient-accepted report and traceable evidence package |
| excluded_products | Routine schooling, coaching, training, testing or monitoring, standalone survey or secondary analysis, and other education R&D routes outside section 1 |
| representative_product | One commissioned trial report with its quality-assured and traceable supporting evidence package, accepted by the recipient |
| production_route | Design and recruit → assign study arms and implement the study-specific intervention → collect and quality-check implementation and outcome data → analyze and deliver the report and evidence package for acceptance |
| market_state | Supplied commissioned education research service at documented recipient acceptance of the defined trial deliverable |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Perform a defined randomized impact trial and deliver a quality-assured report with traceable supporting evidence to the commissioning recipient |
| How much | 1 accepted trial report and evidence package |
| How well | Meet the declared intervention and comparison protocol, report prespecified outcomes, deviations, missingness and limitations, document analytic checks and meet the recipient's acceptance and evidence-access conditions |
| How long or cycle | From commencement of commissioned protocol and recruitment work through documented acceptance of the report and evidence package. Declare the actual fieldwork, observation and reporting windows. |
| reference_flow_link | accepted_trial_package |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted elementary mathematics teacher development trial evidence package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Commission and recipient; study provider and relevant suppliers; research question and protocol version; intervention and usual-practice comparator; grade and eligibility; assignment level and arms and site scope; implementation and assessment windows and modes; disposition and follow-up by arm; study activity and supplier boundaries; permissions and evidence access; report and evidence version; quality checks and recipient acceptance; inventory coverage and gaps |

The Tiangong count unit `Item(s)` has factor 1 for each accepted trial package. Use the declared test design and completed trial for attribution. Participant, school, assessment, class, coaching, report file and dataset counts describe underlying activities or evidence.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_accepted_trial` | accepted_trial_package | Number of items | Item(s) | Count one commissioned trial deliverable at documented package acceptance using cp_acceptance. Interim reports, revisions, annexes, public summaries and permitted copies that serve the same commission do not multiply the output. |
| `measure_electricity` | design_electricity, workshop_electricity, field_electricity, analysis_electricity | Energy | kWh | Keep delivered electricity in measured or attributed kWh by eligible site and period. Convert at 1 kWh = 3.6 MJ if the linked dataset requires it. Reconcile device estimates and premises meters to avoid overlap. |
| `measure_storage` | hosted_trial_storage | Stored data over time | GB·h | Calculate occupied byte-hours divided by 10^9 for decimal GB·h and match the supplier's redundancy boundary. A file size, traffic volume or storage quota without duration does not measure this input. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A recipient commissions a defined study to resolve an uncertain intervention effect. Existing schools, normal teaching and existing routinely collected education records provide the study context. |
| starting_condition_role | Record the mandate and contextual baselines. Include commissioned study design and the additional work necessary to engage the schools and use existing records, subject to authorization. |
| product_classification_scope | Externally supplied randomized education impact research on the defined elementary mathematics teacher development intervention through recipient acceptance |
| recursive_input_rule | Track internal handoffs under one trial key. Link a bounded purchased trial component once. Where the foreground is decomposed, reconcile a component's supplier dataset against the measured inventory for the same boundary. |
| upstream_dataset_requirement | Match purchased site, travel, materials, test platform, computing and waste services by actual provision, geography, period and unit. Document included equipment and infrastructure and their use shares or coverage gaps. |
| disclosure | State the commission period, phase and site boundaries, both arms' observed activity, permitted data pathways, the treatment of ordinary activities, periods and coverage of shared records, and treatment of retention and disposition. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_design_recruit` | trial_design | Include trial protocol and instrument setup, recruitment of schools and eligible participants, permissions and consent administration where applicable, baseline coordination and random assignment. Include resources spent on unsuccessful recruitment attributable to this trial. | `ies-ncee-2016-4010`, `oecd-frascati-2015` |
| `sb_intervention` | trial_intervention | Include provision and monitoring of the tested intervention only to the extent that the commissioned research causes and requires the additional work. Examples are trial workshop setup and delivery, study-specific group meetings, intervention recording, scoring and video coaching, and additional travel and facilities use. Where a normal training session or lesson is used for the trial, isolate the added research requirements. Reconcile contractor and school-side shares and distinguish coaching recordings from outcome observation, counting any genuinely shared capture once. | `ies-ncee-2016-4010`, `ec-pef-2021` |
| `sb_observe` | trial_data | Include incremental study tests, classroom observation and scoring, surveys and follow-up attempts in both arms. Include authorized extraction, secure transfer and linkage of pre-existing records for the study. Include additional resources for recording, processing and transmitting evidence and for repeated, failed or incomplete visits and assessments. Exclude production of the existing state assessments and source records. | `ies-ncee-2016-4010`, `ec-pef-2021` |
| `sb_deliver` | trial_analysis | Include attributable cleaning and linkage, coding, analysis and sensitivity checks, computing and storage, review, corrections, delivery and evidence handover through acceptance. Include actual media or material disposition within this period and linked treatment. Declare any contractually required continuing retention and disclose coverage beyond acceptance. | `ies-ncee-2016-4010`, `ec-pef-2021` |
| `sb_ordinary_activity` | existing schooling and downstream activities | Exclude routine teaching, normally scheduled training and coaching in either arm, routine testing, unrelated school operations and post-acceptance program delivery or policy use. Keep teacher and student outcomes, hypothetical effects and payments outside the physical exchange inventory. Study participation time, procurement records and fees can help identify the relevant activity without quantifying its physical burden. | `unsd-cpc3-81212`, `ies-ncee-2016-4010`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| trial_design | Trial design, recruitment and assignment | required | From commissioned work initiation | Protocol, approvals, recruitment, enrollment and assignment | Assigned study design and documented recruitment linked to trial |
| trial_intervention | Trial-specific intervention and fidelity monitoring | required | During intervention setup and delivery on the covered route, with resource attribution limited by sb_intervention | Additional trial provision, observation and fidelity documentation | Trial-specific intervention activity linked to trial |
| trial_data | Study fieldwork and evidence intake | required | Across both arms and all defined trial data waves | Assessments, observations, follow-up and authorized intake | Study observations and intake linked to trial |
| trial_analysis | Evidence processing, reporting and acceptance | required | Through recipient acceptance | Quality control, analysis, reporting and approved evidence delivery | accepted_trial_package |

Represent additional material exchanges actually identified in the trial inventory with separate atomic entries and matched sources. These can include distinct transport modes, purchased heat, physical supplies and additional equipment, network services and actual waste treatment. Add the missing typed exchange for each material identified activity before claiming completeness. Use lease or venue fees to identify supplier scope and investigate the physical activity.

### Process: Trial design, recruitment and assignment (`trial_design`)

#### Inputs

##### Product flows

###### Design and recruitment electricity (`design_electricity`)

Include electricity for attributable provider design, communication and enrollment work at a confirmed low-voltage supply interface.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or attributed design-stage electricity by site.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_design_electricity`
- Sources: `ec-pef-2021`

###### Recruitment and consent paper (`design_paper`)

Include this specific paper when used to print research recruitment or permission material. Track extra paper grades and printing supplies separately where material.

- Selected flow: Uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Sum the net mass used for the trial in design and recruitment.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ec-pef-2021`

### Process: Trial-specific intervention and fidelity monitoring (`trial_intervention`)

#### Inputs

##### Product flows

###### Trial workshop electricity (`workshop_electricity`)

Use this exchange where trial-specific workshop or coaching facility and device electricity has a confirmed low-voltage supply and is outside purchased venue coverage.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum additional metered or attributed electricity of the intervention stage by site.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workshop_electricity`
- Sources: `ec-pef-2021`

###### Serviced trial workshop space (`intervention_venue`)

Use where an actual supplier provides a serviced room for the intervention and supplies a matching footprint boundary per occupied area-hour. Track heat and other material facility resources separately only when outside that coverage.

- Selected flow: Serviced workshop room provision
- Flow property / unit: Area × time / m²·h
- Amount rule: Sum attributed room area multiplied by recorded trial occupancy time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `ec-pef-2021`

### Process: Study fieldwork and evidence intake (`trial_data`)

#### Inputs

##### Product flows

###### Attributable car travel (`field_car_travel`)

Use for documented additional car trips made for study preparation, intervention logistics or fieldwork. Record vehicle type and fuel. Count each shared vehicle leg once. If another mode was used, model its actual service as a separate atomic exchange.

- Selected flow: Passenger car transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Sum attributed kilometers of distinct vehicle legs over the commissioned study.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ec-pef-2021`

###### Field measurement electricity (`field_electricity`)

Include attributable low-voltage electricity for on-site study tests, recording and study-specific use of school rooms. Match by stage and supply boundary and keep ordinary lessons outside the attribution.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum additional metered or attributed electricity of the measurement stage by site.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_field_electricity`
- Sources: `ec-pef-2021`

###### Study digital video camera use (`camera_use`)

Link an equipment production share for the actual camera used for trial observation or feedback recordings where it is outside a supplier or platform inventory. Include actual recorded data transfer resources separately when material.

- Selected flow: Digital video camera
- Flow property / unit: Number of items / item
- Amount rule: Use the attributable share of the recorded camera count for the trial.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_camera`
- Sources: `ec-pef-2021`

###### Hosted mathematics test administration (`hosted_assessment_service`)

Use only where a named supplier provides a bounded hosted delivery and scoring service with physical inventory on a documented session basis. Include rescheduled and unsuccessful service use where resources are incurred. Use disaggregated activity records if no matching service inventory is available.

- Selected flow: Hosted mathematics assessment administration service
- Flow property / unit: Assessment session count / item
- Amount rule: Sum supplier-documented study session equivalents on the matched inventory basis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_test_service`
- Sources: `ec-pef-2021`

### Process: Evidence processing, reporting and acceptance (`trial_analysis`)

#### Inputs

##### Product flows

###### Evidence analysis and handover electricity (`analysis_electricity`)

Include attributable low-voltage workstation, local storage and premises electricity for processing, review and handover. Exclude electricity already counted through attributed site or hosted service inventories.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Sum metered or attributed electricity of the analysis and handover stage by site.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_analysis_electricity`
- Sources: `ec-pef-2021`

###### Evidence processing workstation use (`workstation_use`)

Include attributable equipment production for actual desktop workstations used during the trial if not already covered by an equipment lease, provider or platform. Resolve any different equipment as its own exchange.

- Selected flow: Desktop computer workstation
- Flow property / unit: Number of items / item
- Amount rule: Use the attributable share of the recorded desktop workstation count for the trial.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workstation`
- Sources: `ec-pef-2021`

###### Secure hosted trial storage (`hosted_trial_storage`)

Use for observed trial files stored with an identified provider and a compatible volume-time dataset. Where hosted assessment or cloud-processing evidence covers overlapping storage, reconcile tenancy and intervals.

- Selected flow: Hosted digital file storage service
- Flow property / unit: Stored data over time / GB·h
- Amount rule: Sum attributable occupied decimal GB·h across the documented trial period.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: `ec-pef-2021`

###### Hosted trial processing (`hosted_trial_compute`)

Use for documentedly attributable hosted trial workloads with a provider inventory matched by instance, region and vCPU hour. Represent GPU or other distinct material supplier activity separately when present and reconcile any bundled content.

- Selected flow: Hosted virtual CPU processing service
- Flow property / unit: Processing time / vCPU·h
- Amount rule: Sum the matched vCPU hours attributable to the trial.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_compute`
- Sources: `ec-pef-2021`

#### Outputs

##### Product flows

###### Accepted research report and evidence package (`accepted_trial_package`)

Count one accepted deliverable. The report, permitted evidence and trace index form one output.

- Selected flow: Accepted elementary mathematics teacher development trial evidence package
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `ies-ed-ies-12-c-0080`, `ies-ncee-2016-4010`

##### Waste flows

###### Discarded study office paper (`discarded_office_paper`)

Include segregated office paper actually discarded through the documented secure handling and treatment route. Do not assume recycling from segregation or shredding alone.

- Selected flow: Waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Sum net segregated office paper mass actually sent to the identified waste route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_waste`
- Sources: `ec-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_trial_work` | trials, activities and arms | Directly assign dedicated activities and divide separately metered or recordable components before using shared allocation. Carry within-trial preparation, both arms' study activity, failed enrollment or follow-up, repeats and rework in the accepted trial package. Preserve separate ledgers for abandoned commissions. A commission without an accepted deliverable has no eligible output and its activity can enter another package only when the underlying work is demonstrably part of that package under the documented commission. | `ies-ncee-2016-4010`, `ec-pef-2021` |
| `alloc_shared` | shared venues, devices, trips and digital services | Assign only the study’s share of a joint activity using recorded causal quantities. Use measured loads and duration for variable electricity, occupied area-time for a justified stable shared premises load, and matching use-hours in trial use and documented lifetime use for embodied equipment. For a multipurpose trip attribute only supported study legs or purpose shares and account for other users. Reconcile allocated and remaining totals and disclose material sensitivity. Dedicated interventions and observations retain their own boundaries even when procurement combines them. | `ec-pef-2021` |
| `alloc_output` | commissioned deliverable and independent services | Deliver the report, permitted supporting evidence, methods and trace index as one service. Subdivide independent training, subsequent consulting, separately commissioned research or commercial products before allocating residual shared burdens. Keep actual additional study training inputs wholly attributable where dedicated. Do not credit estimated downstream attainment, professed avoided teaching or wider adoption. | `oecd-frascati-2015`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_study_activity | trial_data | Study event and resource attribution | Commission, protocol and restricted event ledger | Trial and activity key, provider, phase, site, arm or shared status, event purpose, mode, eligible window, attempts and actual duration, disposition, approval reference, related resource record | Reconcile consent and assignment counts, attendance and fidelity, instrument waves and observation attempts, authorized record requests and linkage, analysis and handoff. Track attrition, missing data and repeated work in both arms. Keep study subjects and individual outcomes in restricted custody. | record | Each trial event and resource reconciliation | Design through acceptance, with distinct fieldwork waves | Provider, supplier and participating sites | per reference flow | Approved protocol, access-scoped audit index, reconciled attempt and resource ledgers |
| cp_design_electricity | trial_design | Design and recruitment electricity | Meter or device workload and premises record | Site, supply interface, period, meter boundary, interval kWh or measured load and use time, shared use and supplier inclusions | Isolate the study use with readings or documented measured load and duration, attribute any residual once with a supported driver, and reconcile site and supplier totals. | kWh | Each material activity interval | Dates of actual stage activity | Applicable sites and supply interfaces | per reference flow | Meter coverage or measured power, time record, attribution and overlap check |
| cp_workshop_electricity | trial_intervention | Additional intervention electricity | Meter or device workload and premises record | Site, supply interface, period, meter boundary, interval kWh or measured load and use time, shared use and supplier inclusions | Isolate the study use with readings or documented measured load and duration, attribute any residual once with a supported driver, and reconcile site and supplier totals. | kWh | Each material activity interval | Dates of actual stage activity | Applicable sites and supply interfaces | per reference flow | Meter coverage or measured power, time record, attribution and overlap check |
| cp_field_electricity | trial_data | Additional field electricity | Meter or device workload and premises record | Site, supply interface, period, meter boundary, interval kWh or measured load and use time, shared use and supplier inclusions | Isolate the study use with readings or documented measured load and duration, attribute any residual once with a supported driver, and reconcile site and supplier totals. | kWh | Each material activity interval | Dates of actual stage activity | Applicable sites and supply interfaces | per reference flow | Meter coverage or measured power, time record, attribution and overlap check |
| cp_analysis_electricity | trial_analysis | Analysis and delivery electricity | Meter or device workload and premises record | Site, supply interface, period, meter boundary, interval kWh or measured load and use time, shared use and supplier inclusions | Isolate the study use with readings or documented measured load and duration, attribute any residual once with a supported driver, and reconcile site and supplier totals. | kWh | Each material activity interval | Dates of actual stage activity | Applicable sites and supply interfaces | per reference flow | Meter coverage or measured power, time record, attribution and overlap check |
| cp_paper | trial_design | Uncoated office paper | Print issue or procurement and usage record | Grade, formats, net quantity, traceable sheet mass or measured net mass, consumption date and purpose, unused stock | Reconcile actual sheets or mass consumed for the trial after separating unused stock and paper that would have been consumed anyway. | kg | Each issue or reconciled stock period | Actual trial print work | Printing site or supplier | per reference flow | Print, purchase and usage records and mass basis |
| cp_venue | trial_intervention | Serviced workshop room | Booking, occupancy and supplier boundary record | Room, floor area, occupied hours, shared use, included electricity, heating and ancillary service boundaries | Match actual trial bookings to documented occupancy and supplier physical inventory. Use only additional scope and reconcile overlap against site utility and supplier entries. | m²·h | Each booked and used trial interval | Intervention preparation and delivery | Actual supplier room | per reference flow | Floor plan, time record, contract scope and supplier inventory |
| cp_travel | trial_data | Additional passenger car travel | Trip and route record | Coded trip and leg key, phase, purpose, mode, vehicle class and fuel, distance, other users, shared purpose, canceled or failed visit outcome | Link dispatch and route or mileage records to the event ledger. Deduplicate shared legs, retain traveled legs for unsuccessful visits and isolate the trial share. | vehicle-km | Each traveled leg | Through actual trial travel | Actual journey legs | per reference flow | Traceable trip distance, trip-purpose support and overlap reconciliation |
| cp_camera | trial_data | Digital video camera attribution | Asset and usage record | Equipment type, count, device code, trial-use hours, supported lifetime use hours, included components and ownership, external coverage and disposition | Link actual use to research capture or intervention recording. Isolate production share with compatible measured or supported hours, and remove integrated or supplier-covered items. | item | Each recording interval and asset reconciliation | Actual trial recording and asset period | Study and relevant supplier equipment | per reference flow | Equipment ledger, duration records and representative lifetime evidence |
| cp_test_service | trial_data | Hosted assessment administration | Supplier session and service record | Supplier, instrument version, event key, site, arm, attempted or completed session, session inventory denominator and service inclusions | Reconcile supplier activity with actual study administration, including failed operations that consumed resources. Link sessions to physical upstream inventory when the supplier scope matches. | item | Each billable or recorded activity event | Across relevant assessment windows | Actual delivery sites and supplier service boundary | per reference flow | Session records, supplier scope and compatible inventory basis |
| cp_workstation | trial_analysis | Desktop computer workstation attribution | Asset and processing log | Equipment type, count, trial-use and supported lifetime-use hours, components, supplier coverage and disposition | Match actual device use for data handling, analysis and reporting to equipment records and reconcile attributable production with lease or infrastructure coverage. | item | Each material equipment-use interval | Processing through reporting and asset reconciliation | Analysis sites | per reference flow | Workload, asset and representative lifetime records |
| cp_storage | trial_analysis | Hosted digital file storage | Access-controlled supplier usage report | Provider, region, storage class, occupied bytes and hours, replication boundary, overlapping subscription, retention period | Obtain metadata-only usage reports for attributable periods through acceptance. Match physical coverage and resolve bundled storage and duplicate replication. | GB·h | Each measured supplier interval | Actual trial storage through acceptance | Supplier regions and covered tenants | per reference flow | Provider use report and matched footprint boundary |
| cp_compute | trial_analysis | Hosted virtual CPU processing | Supplier and job activity record | Provider, region, instance class, elapsed time, configured vCPUs and matching provider usage basis, allocation, bundled scope | Review trial job or dedicated tenant utilization. Resolve overlapping provider, instrument and local inventories and use the supplier quantity basis. | vCPU·h | Each applicable job or usage interval | Actual study processing through acceptance | Supplier region and tenant | per reference flow | Workload and supplier report with comparable basis and covered services |
| cp_acceptance | trial_analysis | Accepted trial report and evidence package | Commission and dated acceptance record | Commission and trial key, provider and recipient, package version, report and trace index, data-access constraints, QA and deviations, acceptance event and date | Compare the study's actual completion and delivered version with the recipient's documented acceptance and agreed conditions. Record any revisions under the same trial. | Item(s) | Once per accepted trial | Commissioned scope through acceptance | Provider and commissioning recipient | per reference flow | Accepted package reference, QA evidence and recipient acceptance record |
| cp_paper_waste | trial_analysis | Waste office paper | Weighing or treatment receipt and paper ledger | Source and paper stream, net mass, date, custody, treatment route and receipt, overlap with other stages | Reconcile securely segregated and transferred paper from in-scope stages with actual destination and treatment. | kg | At each transfer or treatment reconciliation | Attributable discard through the defined boundary | Actual sites and handlers | per reference flow | Net mass, traceable custody and treatment evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_trial_total | all inventory rows | Attribute physical measurements to activities under the same accepted trial. Group by distinct exchange, compatible unit and provider or site as appropriate. Sum direct and reconciled shared amounts once for the one package. Keep expected and observed study activity counts as coverage evidence. | cp_study_activity; cp_acceptance; linked collection protocols | Attributable physical exchanges per reference flow | ec-pef-2021; ies-ncee-2016-4010 |
| calc_electricity | design_electricity, workshop_electricity, field_electricity, analysis_electricity | Sum direct meter readings or integrate measured average power in kW over recorded hours for attributable intervals. Aggregate matched, non-overlapping quantities by compatible supply. | cp_design_electricity; cp_workshop_electricity; cp_field_electricity; cp_analysis_electricity | kWh per reference flow | ec-pef-2021 |
| calc_equipment | camera_use, workstation_use | Divide recorded use hours for the trial by supported lifetime use hours of the same equipment on the same basis. Multiply the used item count by its supported share and sum by equipment type. Keep any unsupported denominator open. | cp_camera; cp_workstation | Attributable item-equivalents per reference flow | ec-pef-2021 |
| calc_hosted_storage | hosted_trial_storage | Multiply average measured occupied bytes by the duration in hours for each non-overlapping observation interval and divide by 10^9. Sum intervals within a matched replication boundary. | cp_storage | GB·h per reference flow | ec-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_study_design | Research process | Declare the original uncertain question and creative design, population and randomization, design and realized activity by arm, waves and missing-data handling. Provide enough protocol and analysis detail to support reproducibility under approved access. | Commission, approved design, event and attrition totals, QA and deviations |
| dq_activity_coverage | Foreground inputs and outputs | Keep dates, sites, activity purpose, physical measurement and supplier coverages traceable. Reconcile overlap across research provider, schools and intervention or digital suppliers. Report measured and estimated shares, limitations, representativeness and sensitivity and keep material quantities unresolved when evidence is unavailable. | Activity links, supplier scope and meter, device, trip, material and treatment records |
| dq_data_protection | Research evidence and foreground inventory | Publish only non-identifying inventory facts and disclosure-controlled aggregate evidence. Restrict custody and access to permitted participant records, linkage keys, recordings or raw outcomes and confirm retention rules and actual handling. Use a non-identifying package and evidence index for LCA. | Permissions and access record, versioned restricted provenance, disclosure review and retention schedule |
| dq_temporal_scope | Research and material inventories | Keep contract duration, actual fieldwork and observation waves, actual report delivery and acceptance and resource record intervals separately identifiable. Borrow no activity quantity, default range or environmental factor from the historical example. | Stage dates, time-matched activity evidence, version and acceptance records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_route` | Study commission and evidence | Verify a named external provider and recipient, a prospectively randomized study of a defined elementary mathematics teacher development intervention against usual practice, and an original uncertain causal question. Require evidence of actual execution and receipt and acceptance of the versioned report and traceable package. | `unsd-cpc3-81212`, `ies-ed-ies-12-c-0080`, `oecd-frascati-2015` |
| `validate_basis_and_attempts` | Reference flow and records | Verify 1 item for the same accepted trial in all linked protocols. Reject a per-participant, per-class, per-test, per-arm or per-report-version substitute. Verify coverage of activity in both arms including attempts, repeats and work on records excluded from the outcome analysis. | `ies-ncee-2016-4010`, `ec-pef-2021` |
| `validate_attribution` | Resources, suppliers and treatment | Reconcile physical records and units to site, trial activity and purpose. Check exclusion of routine schooling and training, confirm in-scope burdens from intervention components, and check supplier overlaps, asset shares, travel, materials and treatment. Missing material bounded identities, quantities or routes leave inventory completeness inconclusive. No credit is allowed for hypothetical educational changes. | `ies-ncee-2016-4010`, `ec-pef-2021` |
| `validate_evidence_access` | LCA package, report and evidence index | Use protected provenance to verify permission, linkage, actual activity and report completeness. Keep names, directly or indirectly identifiable student or teacher data, recordings, raw scores and linkage keys out of the inventory package. Report null results and other study limitations without using them as inventory inputs or offsets. | `ies-ed-ies-12-c-0080`, `ies-ncee-2016-4010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional service inventory per accepted elementary mathematics teacher development trial evidence package |
| downstream_use | Background inventory for an equivalent commissioned educational impact trial service |
| allowed_use | Compare services only after matching question and protocol scope, intervention and comparator, study size and site design, observation schedule, physical boundary and acceptance criteria |
| excluded_use | Normal education or teacher training service inventories, appraisal of teaching effectiveness, extrapolated outcome benefits and generic R&D |
| required_metadata | Commission and recipient, study protocol, assignment and site scope, interventions, waves, actual activity and study limits, suppliers and physical coverage, acceptance and restricted provenance reference |
| required_quality_disclosure | Activity and supplier gaps, analytical missingness, shared allocation and sensitivity, temporal and geographic representativeness, evidence-access limits and disposition |
| update_trigger | Change in assignment design, intervention or comparator, trial data and access scope, site and supplier boundaries, deliverable or acceptance criteria |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81212 | official_guidance | [UNSD CPC 3.0 subclass 81212](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/81212) and [30 June 2025 Explanatory Notes, printed page 408](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=408) | Education research category and the narrower scope of commissioned experimental work |
| ies-ed-ies-12-c-0080 | official_guidance | [IES Elementary School Math Professional Development Impact Evaluation](https://ies.ed.gov/use-work/evaluations/elementary-school-math-professional-development-impact-evaluation), award metadata, Project Activities, Structured Abstract and Products and publications | Commission, provider, intervention, questions and completed report. IES identifies a restricted-use de-identified replication file, which does not establish permission for general publication of individual records. |
| ies-ncee-2016-4010 | literature | [Garet et al., Focusing on Mathematical Knowledge: The Impact of Content-Intensive Teacher Professional Development](https://files.eric.ed.gov/fulltext/ED569154.pdf), NCEE 2016-4010, September 2016, imprint and disclosure p. v, chapters I–IV, Appendix A pp. A–1–A–7 and exhibits A.4, A.7 and A.8 | Report prepared for IES, AIR as prime contractor, uncertain effects, actual intervention and comparison activity, repeated measures, administrative records, attrition and research results. Research data do not supply physical inventory values, general permission or the recipient's package acceptance record. |
| oecd-frascati-2015 | handbook | [OECD Frascati Manual 2015](https://doi.org/10.1787/9789264239012-en), paragraphs 2.5–2.20 | R&D purpose and the novelty, creativity, uncertainty, systematic design and transferable or reproducible evidence criteria |
| ec-pef-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I PEF method](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng), sections on system boundary, life cycle inventory, data quality and multifunctional processes | Attributional inventory, evidence collection, subdivision and physical allocation principles |
