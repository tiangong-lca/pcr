---
pcr_id: pcr.community-social-and-personal-services.education-services.upper-secondary-education-services-technical-and-vocational
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Vila Nova de Poiares upper secondary automotive mechatronics programme

## 1. Scope and Applicability

Apply this PCR to full delivery of the Curso Profissional de Técnico/a de Mecatrónica Automóvel at the Agrupamento de Escolas de Vila Nova de Poiares, Portugal. It covers the sociocultural and scientific teaching required by this vocational curriculum, technological instruction with supervised workshop activities, curricular workplace training (Formação em Contexto de Trabalho, FCT), and the integrated professional aptitude project and assessment (Prova de Aptidão Profissional, PAP). Cedefop identifies the three-year Portuguese Professional Programmes route as ISCED-P 354. This is a narrower route within CPC 3.0 subclass 92340. Establish the applied curriculum and regulatory edition for the study cohort.

The provider's 2025 JEP 35 describes final-year automotive PAP projects and oral defence. It also describes a mixed Automotive Mechatronics and Sales FCT placement in Valladolid, and reports a completed 2024/25 FCT episode involving identified Poiares automotive classes alongside two other programmes. These reports establish that the school delivered relevant activities. Their group totals, recorded segment hours, photographs and host lists give no complete pathway count and do not identify an individual's allocation, vehicle or commercial output. Match actual school and host records separately, including any cross-border placement attributed to the modelled cohort.

Exclude ISCED 2 occupational courses, general upper secondary education, post-secondary vocational courses, unrelated adult or tertiary training and independent skills examination. Independent commercial vehicle repair, customer use of a vehicle, job placement after study and unrelated trips remain outside the reference service. General subjects belong to this PCR only when delivered as part of the declared vocational programme.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.upper-secondary-education-services-technical-and-vocational` |
| classification_refs | CPC 3.0 92340, narrower Poiares Automotive Mechatronics Professional Programme, ISCED-P 354 |
| covered_products | Complete upper secondary automotive mechatronics programme with its own school teaching, FCT and integrated PAP assessment |
| excluded_products | Separate vehicle diagnosis and repair, other educational levels or programmes, stand-alone examination and later occupational activity |
| representative_product | Complete delivery of the declared three-year vocational pathway to one learner |
| production_route | Required school subjects, technological classes and workshops, supervised FCT and PAP development and defence |
| market_state | Delivered occupational upper secondary education |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | The declared three-year Poiares upper secondary Automotive Mechatronics pathway incorporating school teaching, verified workplace training and its integrated PAP assessment |
| How much | One complete pathway delivered to one distinct eligible learner |
| How well | Document actual delivery and learner participation in the required sociocultural, scientific and technological components, supervised FCT and PAP individual assessment and defence as applicable under the approved pathway. Record results, certification and later employment separately. |
| How long or cycle | One actual three-year programme cycle with cohort preparation, covered academic periods, placements, linked approved deferred activities and attributable assessment closure |
| reference_flow_link | `delivered_mechatronics_pathway` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Complete delivered Poiares Automotive Mechatronics vocational pathway |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Provider and route and CNQ edition, learner cohort and dates, actual teaching by component, school workshop activities and assets, FCT host and location and actual assigned activities, PAP record and disposition, used or produced vehicle and part custody, commercial service boundary, physical allocation and lifetime, data coverage and gaps |

The count unit item corresponds to the native unit label Item(s) in the referenced unit group.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_full_pathway` | Pathway and stage participation | Number of items | item | Count each cohort learner once after documented actual provision and participation in the required school and technological components, eligible supervised FCT and applicable integrated PAP assessment including individual participation. A recognized equivalent task or deferred assessment may count only with actual linked delivery and approval records. A PAP grade, occupational certification, registration or a scheduled FCT hour cannot establish the number of completed deliveries. |
| `measure_component_intervals` | Sociocultural and scientific classes, technological practice and workplace time | Time | min | Match actual events and participants to class, modular subject, supervisor, assigned job and site. Separate scheduled, observed, interrupted, reworked and cancelled activity. A group demonstration or one joint school-host task is one physical event, while participation is recorded for each engaged learner without duplicate learner time. Separate teaching and production time where evidenced. |
| `measure_workshop_exchange` | Workshop materials and delivered use | Mass and energy | kg and kWh | Track actual material grades, physical form, stocks and units by job. Use measured material quantity, compatible product density or observed article mass for supported conversions only. Attribute electrical demand from meters and actual duty or by a verified physical alternative. Keep vehicle fuel use, stored materials, residual wastes and actual exhaust separate. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A defined Poiares three-year Automotive Mechatronics cohort has a verified approved curriculum and recorded school and FCT arrangements for eligible learners. |
| starting_condition_role | Account for attributable programme preparation, school teaching, technical practice, placement design and supervised host delivery, and PAP preparation, delivered assessment and closure. Capture relevant pre-use, idle, cancellation and repeat-work resource use by actual event. |
| product_classification_scope | ISCED-P 354 professional upper secondary education for a declared occupational pathway as provided by the named school. PAP and FCT are curricular, including distinct vocational technical work. Disaggregate activity delivered jointly with other courses. |
| recursive_input_rule | Use actual observed school and workplace activities and the physical boundaries of contracted instruction, technical services, transportation or waste handling. Model the host's incremental and shared training contribution once. Remove underlying operations that are already covered by a matching contracted profile. |
| upstream_dataset_requirement | Match the actual parts, material grades, electricity by site and interval, equipment and vehicle technology, treatment and externally released product or service to their real state and process route. |
| disclosure | Disclose school and placement site, cohorts and framework editions, valid activity and assessment coverage, FCT/PAP role, commercial and prototype disposition, actual resources, shared asset boundaries and attribution uncertainty. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `bound_school_instruction` | School subjects and workshop modules | Identify the actual three-year curriculum and supplied activity by the sociocultural, scientific and technological components. Include required printed work, school workshop preparation, supervised practice, technical feedback and measured direct and allocated workshop resources. Keep non-curricular activity and other classes separate, including sessions that use the same shop equipment. | `pt-portaria-235a`, `anqep-professional-programmes`, `poiares-vet-operations` |
| `bound_workplace` | FCT site and learning work | Require the school-host protocol, learner work plan, actual supervision, practice and completion or interruption logs. Include documented attributable preparation, structured supervised work, feedback and support. Distinguish host business operations, guest visits, Sales and other participants, approved partial simulation and standalone work. Include material arranged transport where a matching trip and allocated purpose are confirmed. Classify approved partial simulation as a distinct school activity only when it satisfies the applicable authorization, remaining placement and recorded FCT requirements. | `pt-portaria-235a`, `poiares-jep35` |
| `bound_assessment` | PAP project and defence | Match group and individual PAP activities to the actual curriculum and scheduled or actual defence record. Include design, construction or other project work as actually supplied, supervision, validation, assessment and attributable rework. Record individual contributions and collaboration. Distinguish test pieces, reused training assets, discarded parts and items or repair services with actual external delivery. | `pt-portaria-235a`, `poiares-jep35`, `poiares-2022-pap` |
| `bound_physical_routes` | Workshop and waste boundaries | Use site records for actual diagnostic equipment, tools, vehicles, bench and utility loads and processing or treatment. Document any distinct moment of vehicle testing and actual power or fuel and releases if present. Collect and classify waste by actual origin, contents, custody and receiving route. Student projects and regulator stream lists do not establish fuel use, chemical disposal, workshop exhaust or permits at a study site. | `poiares-2022-pap`, `apa-waste-streams`, `apa-used-oils` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `school_learning` | Sociocultural and scientific school teaching and pathway delivery | required |  | Record the curriculum, full delivery and actual participation across school, FCT and PAP. | 1 item |
| `school_workshop` | Technological modules and school workshop tasks | required |  | Trace the demonstrated or practiced job, work bay, vehicle or tool and consumable stocks. | Per reference flow |
| `host_fct` | Approved supervised FCT supplied by hosts | required |  | Identify actual supervised training time, tasks and material contributions separately from host repair. | Per reference flow |
| `pap_assessment` | PAP development, defence and disposition | required |  | Record physical projects and collaborative work and verify individual assessment and project fate. | Per reference flow |
| `material_residues` | School and workplace residues and capture routes | conditional | Use actual material residues and wastewater or other transfers where generated. | Trace materials, balance supported transfers and establish receiving facility. | Per reference flow |
| `facilities_and_assets` | Shared site utilities and long-lived workshop assets | required |  | Allocate material shared utilities and capital to verified stage and site over the correct period or lifetime. | Per reference flow |

### Process: Sociocultural and scientific school teaching and pathway delivery (`school_learning`)

#### Inputs

##### Product flows

###### Uncoated copy paper for delivered school subjects (`school_module_copy_paper`)

Count the actual prepared and used paper for the declared subjects. Separate other programmes, training checklists and PAP print where tracked independently. Use this mass flow for uncoated printing or copy paper supplied at the mill gate. Add delivery to the actual site if the chosen dataset ends at the mill and delivery is otherwise unaccounted for.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_school`
- Sources: `anqep-professional-programmes`, `poiares-vet-operations`

#### Outputs

##### Product flows

###### Complete delivered Poiares Automotive Mechatronics vocational pathway (`delivered_mechatronics_pathway`)

Count the learner once with documented full path delivery, eligible supervised FCT and applicable individual PAP participation. Awards and passing results are separate.

- Selected flow: Complete delivered Poiares Automotive Mechatronics vocational pathway
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `collect_school`
- Sources: `cedefop-pt-354`, `pt-portaria-235a`, `poiares-jep35`

### Process: Technological modules and school workshop tasks (`school_workshop`)

#### Inputs

##### Product flows

###### Grid electricity for metered school automotive workshop end uses (`school_workshop_grid_electricity`)

Use actual active workshop duty and separately attributable start-up, ventilation or standby with a matched meter. Deduct end use from any overlapping common meter quantity.

- Selected flow: Grid electricity for metered school automotive workshop end uses
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_school_shop`
- Sources: `poiares-2022-pap`, `eu-pef-2021`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide metered electricity attributed to cars and workshop equipment by same-period total grid electricity on the serving workshop circuits including distinct end uses. Use the same period, location, carrier and meter basis. Require positive available quantity and reconcile separate uses within stated measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Engine lubricating oil issued for school workshop training (`school_training_engine_oil`)

Record product specification and actual net use only for documented teaching tasks. Reconcile weighed, retained and discarded oil. A past PAP with oil does not establish use during this cohort.

- Selected flow: Engine lubricating oil issued for school workshop training
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_school_shop`
- Sources: `poiares-2022-pap`, `apa-used-oils`

###### Automotive engine oil filter issued for school workshop training (`school_training_engine_filter`)

Include actual supplied stock after confirming filter type and custody. Distinguish retained, fitted, reusable and discarded items and training-only from customer work.

- Selected flow: Automotive engine oil filter issued for school workshop training
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_school_shop`
- Sources: `poiares-2022-pap`

### Process: Approved supervised FCT supplied by hosts (`host_fct`)

#### Inputs

##### Product flows

###### Grid electricity for attributable end use at the FCT host (`host_fct_grid_electricity`)

Collect metered or reconciled host electricity by actual training place and shift. Use directly tagged training load or a documented causal share of a joint bay. Keep measured standalone commercial-use energy separate.

- Selected flow: Grid electricity for attributable end use at the FCT host
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_fct`
- Sources: `pt-portaria-235a`, `poiares-jep35`, `eu-pef-2021`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide attributed FCT bay electricity by same shift and carrier at the parent bay or workshop meter after removing independently metered standalone commercial loads. Use the same period, location, carrier and meter basis. Require positive available quantity and reconcile separate uses within stated measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Engine lubricating oil issued by an FCT host for verified training work (`host_training_engine_oil`)

Record a separate supplier product specification and net attributed amount only when actual host records establish the material and the training share. Keep ordinary parts stock for commercial repair separate.

- Selected flow: Engine lubricating oil issued by an FCT host for verified training work
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_fct`
- Sources: `pt-portaria-235a`, `apa-used-oils`

### Process: PAP development, defence and disposition (`pap_assessment`)

#### Inputs

##### Product flows

###### Replacement engine gasket for an evidenced PAP project (`pap_project_engine_gasket`)

Record the actual gasket type and retained, fitted or discarded quantity based on the project bill. Add other verified parts in their distinct physical rows. Keep project supply separate from activities documented for school modules or host jobs.

- Selected flow: Replacement engine gasket for an evidenced PAP project
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_pap`
- Sources: `poiares-2022-pap`

###### Uncoated paper for the PAP project report and defence (`pap_defence_report_paper`)

Measure actual report and assessment print by paper class and consignment where used. Count shared print once and separate photos or electronic submission where no paper exchange occurs. Use this mass flow for uncoated printing or copy paper supplied at the mill gate. Add delivery to the actual site if the chosen dataset ends at the mill and delivery is otherwise unaccounted for.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_pap`
- Sources: `pt-portaria-235a`, `poiares-jep35`

### Process: School and workplace residues and capture routes (`material_residues`)

#### Outputs

##### Waste flows

###### Separated spent engine lubricating oil from recorded training work (`used_training_engine_oil`)

Record weighed separated quantity, applicable classification and actual receiver. Reconcile transfers and stored waste at each school or host. No value or treatment is inferred from the name of a local waste scheme.

- Selected flow: Separated spent engine lubricating oil from recorded training work
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_waste`
- Sources: `poiares-2022-pap`, `apa-used-oils`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Divide the separated outgoing mass by the independently recorded kg of matched training engines’ measured opening oil charge plus additions before drain on the same physical basis. Check a positive denominator, other destinations and relevant stock changes. Exclude any foreign matter and compare like moisture states where applicable.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `apa-used-oils`

###### Discarded oil-contaminated automotive engine oil filter (`spent_oil_filter`)

Record actual discarded assembly and its weighed mass with relevant contents and route. Do not count separately drained and recorded oil again as part of the disposal mass.

- Selected flow: Discarded oil-contaminated automotive engine oil filter
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_waste`
- Sources: `poiares-2022-pap`, `apa-waste-streams`, `apa-used-oils`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Divide the separated outgoing mass by the independently recorded kg of same removed filters before draining, weighed as assemblies and excluding other debris on the same physical basis. Check a positive denominator, other destinations and relevant stock changes. Exclude any foreign matter and compare like moisture states where applicable.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `apa-used-oils`

### Process: Shared site utilities and long-lived workshop assets (`facilities_and_assets`)

#### Inputs

##### Product flows

###### Grid electricity for shared school classrooms (`school_shared_room_electricity`)

Allocate actual classroom electricity to the served rooms from matching end-use data and calendars. Deduct school workshop loads already in separate exchanges, identify purchased site activities that include power use and document any separate common loads with their own meter boundaries.

- Selected flow: Grid electricity for shared school classrooms
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `poiares-vet-operations`, `eu-pef-2021`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide shared teaching room grid electricity after programme attribution by same-period main grid import less the distinct metered workshop and other separately inventoried grid uses. Use the same period, location, carrier and meter basis. Require positive available quantity and reconcile separate uses within stated measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Potable tap water used by the school workshop (`school_workshop_tap_water`)

Activate only for actual measured or reconciled purpose, such as support or documented cleanup. Match parent meters and actual wastewater destinations. Distinguish any liquids brought into the workshop from water supplies.

- Selected flow: Potable tap water used by the school workshop
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `poiares-2022-pap`, `eu-pef-2021`

###### Stationary electric workshop air compressor used in training (`workshop_air_compressor`)

Use actual equipment identification, site, external service scope and complete phases. Attribute stand-by and production electricity from matched time or end use separately unless included in a contracted air profile.

- Selected flow: Stationary electric workshop air compressor used in training
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `poiares-2022-pap`, `eu-pef-2021`

###### Hand-operated socket wrench used for automotive instruction (`workshop_socket_wrench`)

Verify the actual tool and institutional use after reviewing the asset register. Attribute manufacture and replacement across its full service life and count actual disposal using a physical record.

- Selected flow: Hand-operated socket wrench used for automotive instruction
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `poiares-2022-pap`, `eu-pef-2021`

###### Passenger vehicle assigned as a dedicated teaching asset (`dedicated_training_vehicle`)

Use only for a verified dedicated school or host teaching asset and substantiate its prior use, transfer and training life. A customer vehicle or pictured PAP project is not a newly purchased training asset. Handle any actual refurbishment stage and reuse with matched records.

- Selected flow: Passenger vehicle assigned as a dedicated teaching asset
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `poiares-jep35`, `poiares-2022-pap`, `eu-pef-2021`

### Applying the inventory

Activate discrete exchanges with evidence of actual activity and physical resource use. Add other material fuel, consumables, transportation, direct emissions and wastewater exchanges by verified purpose, supplier identity, physical basis and fate. Historical examples and regulatory sources supply no actual study-period workshop, host or learner consumption for filling gaps.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_school_and_host` | School, FCT and PAP direct and mixed activities | Assign materials, tasks, physical measurements and equipment use directly to the contributing job and site whenever records allow. Link school oversight and separately delivered host supervision without counting common events twice. Separate preparation for other programmes, non-instructional host work and learner time on distinct simultaneous tasks. For the residual joint activity use a causal physical driver such as recorded staffed bay-time, affected parts, device duty or actual shared supervisory time matched to the resource. | `pt-portaria-235a`, `poiares-jep35`, `eu-pef-2021` |
| `allocate_commercial_delivery` | Commercial service or externally supplied part | Separate host work orders that would occur without the training and separately meter or trace extra supervised work, practise, consumables and rework caused by training. Confirm actual goods or repair services released to an external user from job acceptance, dispatch, invoicing or documented transfer, and retain the output's physical quantity and scope. Where joint operation remains, allocate the recorded physical burden to both contributors once by evidenced affected parts, metered operation or other resource-specific drivers. Document counterfactual and uncertainty where used. If the commercial and instructional claims cannot be separated, report a joint-data gap and withhold a complete normalized education result. Do not infer sale from presence of a working item or give an automatic repair credit. | `poiares-jep35`, `poiares-2022-pap`, `eu-pef-2021` |
| `trace_project_item` | Projects, training asset retention and waste | Record assembled, returned, reused, externally transferred, discarded and unknown fates separately. A project kept for demonstration, further learning or evaluation is not a second educational output. If documented retention creates a durable teaching asset, assign its capital-stage burden only once across the complete justified future and current uses and isolate pedagogical work completed in the original cohort. Do not burden the education system with manufacture or subsequent use of a customer-owned vehicle merely because the learner accessed it. | `poiares-jep35`, `poiares-2022-pap`, `apa-waste-streams`, `eu-pef-2021` |
| `allocate_workshop_utility` | Mixed plant and building loads | Trace school and host parent and child meters separately. Assign directly metered events. For common loads use recorded simultaneous end-use duty, compressor operating profiles or pressure-zone usage, and served-area-time with observed operating states for shared light, heat or ventilation. Include all user groups, non-programme and commercial activity, closure, standby and unused capacity in closure. Allocate justified common idle load among actual beneficiaries once and disclose any separate residual. | `poiares-2022-pap`, `eu-pef-2021` |
| `allocate_complete_asset_life` | Relevant buildings, tools, fixtures and vehicles | Screen which phases and assets are material under the chosen study method. Attribute each documented initial acquisition or contributed asset phase, relevant maintenance, material replacement or retirement once using complete useful-life asset hours, served-area-time or another matched driver. Include all other courses, host commercial tasks, earlier or later uses, appropriate transfer, standby and retirement; model actual and supported forecast drivers separately. Disclose the declared reuse convention and which capital phases supplier tools, transport or building profiles already cover. | `poiares-2022-pap`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_school` | `school_learning` | Eligible completed pathways and school resources | Authorized cohort timetable, learner event, attendance and school records | pseudonymous learner, cohort and actual subjects by component and module, planned and actual dates, attendance and assignment, transferred credits and received delivery, school resource and print issues, FCT logs and PAP personal participation, deferral, withdrawal and awards | Link the learner and assigned school activities to real host participation and PAP records. Reconcile eligibility and non-duplicated phases including prior or deferred work. Allocate print from documented quantity and representative sheet mass as relevant. | item, min and kg | Per recorded learning episode, transfer and programme closure | Full three-year applicable cycle with linked earlier or deferred records | Poiares delivery sites and associated approved host venues separately | per reference flow | Actual records, syllabus version, joined role and date coverage, authorized participation |
| `collect_school_shop` | `school_workshop` | School training tasks, direct power and material issue | Workshop event, asset log, end-use meters and stock issue | module and task, learner group and actual use, bay and tool, equipment and vehicle identity and ownership, duty times, meter boundaries and loads, material identity, issue, return, retention, replacement and receipts; observed resources for any test activity | Observe attributable use and support sessions, calibrate or reconcile electricity and stock per job, and record supporting utilities and verified fuel or emissions only if measurement or compatible activity data exist. | min, kWh, kg and Item(s) | Per actual workshop event and stock or meter closure | Actual delivered work, attributable equipment prep and relevant idle | Declared school workshop and named end uses only | per reference flow | Dated activity, actual equipment ID and balances and valid measurements |
| `collect_fct` | `host_fct` | Actual supervised FCT, commercial interface and physical host or transport activity | School-host protocol, work plan, task and tutor logs, invoices and work orders, scoped meters and trip record | site and host, date, tutor, distinct class, supervised learner and job, approved partial simulation, allocated relevant equipment and energy or consumables, baseline commercial job and actual release and quantity, documented trip mode, legs and participants or practical travel needs | Join assigned placement by student and date to observed work, support and FCT participation. Match charge or fuel or electricity records to task, vehicle and site where applicable. Use actual transport legs and occupancy when supplied. Separate other vocational routes and exclusively commercial work before shared attribution. | min, kWh, kg, Item(s) and person-km as applicable | Per site workday or task and actual placement intervals | School placement preparation through actual host and linked closure | Each actual host or authorized alternative and separate qualifying journey | per reference flow | School agreement, signed duty and use logs, corroborated release and measured physical quantities |
| `collect_pap` | `pap_assessment` | PAP physical project contribution and assessed pathway attendance | Project and parts ledger, recorded supervisors and jury, ownership and disposition evidence | project ID and type, group and individual contributions, actual dates, printed or electronic submissions, monitored working time, actual equipment or shared inputs, parts weight and count, linked rework, defence and assessment records, ownership and transfer | Match project and assessment records to actual stage and actor. Include acquired or recovered supplied material only once; match group input to actual contributors and disposition evidence to handling route. Do not count exhibits as sales. | min, kg and Item(s) | Per project event, stock issue, defence and close | Actual development through scheduled and observed terminal assessment and disposition | Actual school or host project sites and jury venue | per reference flow | Individual and group audit, physical stock and documented disposition |
| `collect_waste` | `material_residues` | Documented separated and mixed residues and treatment | Job stock-out or waste custody, scale, receiver and transfer manifests | material and class, actual condition and contaminants, source task and establishment, measured recipient quantity, retained in process, opening and closing stocks, next handover, verified operation and scope | Reconcile chemical or article input, use, retained and discard stock without assuming linear waste yield. Trace defined source site and each transfer, including separate captured residues or any actual discharge where evidenced. Validate route under relevant study-site permits or classification rules. | kg and m3 when volume applies | Per outgoing and returned lot and stock take | Aligned with the actual school, host or PAP period and documented final route | Each quantity's actual source, custody chain and recipient | per reference flow | Scale ticket, retained amount, approved handler and actual treatment evidence |
| `collect_site` | `facilities_and_assets` | Site electricity, water, and shared service boundaries | Physical meter tree and bills, intervals, rooms, allocations and end use logs | facility and covered meter, interval and loads, submeter exclusion, numerical utility unit, occupancy and served area and use time, machine duty and standby, loads shared between school, multiple users and host, counterpart contracted boundaries | Reconcile bill and meter topology against actual operation and onsite supply; assign distinct direct loads and allocate remaining totals with physical drivers including all users. Separate delivered compressed air or other utilities already covered by its supplier dataset. | kWh, m3 and served area-time | Per relevant meter and calendar interval | Match teaching, preparation, FCT, PAP and assigned standby | Actual distinct school, host and contracted zones | per reference flow | Meter lineage, resource accounts and physical-use evidence |
| `collect_assets` | `facilities_and_assets` | School, PAP and host assets across their actual life | Asset and material register, procurement, operating and end-of-life data | asset identity, physical assembly and site, contribution and prior ownership, included stages, interim repair and replacement, actual and forecast cycles and use by all beneficiaries, held or removed equipment, transfer and end-of-life chain | Verify technically appropriate expected complete useful life using maintenance and use history or bounded documented scenario. Assign each case phase once on the relevant driver and separate ordinary operation, host ownership and former use. Include documented asset reuse in attribution. | Item(s), kg, equipment-hours and area-time | Per register change, supported usage interval and review | All elapsed and documented remaining useful life | Verified school, host, contributed or PAP assets only | per reference flow | Technical specification, asset register and phase coverage, actual future or disposal evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_pathway_count` | Complete actual delivery and D | Reconcile initial registrations to actual starts, received school components, host participation, individual PAP, transfers, interruptions, withdrawals, deferred and independent reassessment and awards. Count only each distinct eligible learner with verified delivered school components and participation in required FCT and PAP. Credited prior modules or transfers qualify only if their actual delivered activities and relevant resource boundary are included and traced once. Otherwise report a partial pathway. Record D independently of results and awards. | Linked records of school, actual host work and individual PAP including defined exceptions | Verified distinct complete programme deliveries D in item | `pt-portaria-235a`, `anqep-professional-programmes`, `poiares-jep35` |
| `close_material_and_waste` | Workshop and PAP stock balance and receiving routes | Reconcile opening stock and receipts with closing stock, actual net issues, verified returns and transfers. Trace item or material-specific delivery and remained installed, reused and discarded amounts across school, host, shared projects and receiver. Track used oil, remaining oil and separately weighed oil-bearing assemblies where actually present. Convert volume or count to mass only with matched measured or documented density or article mass. Reconcile documented water use or releases by actual route. Missing amounts and unknown custody remain gaps. | Meter, stock, measured weight and part count, design and custody evidence | Physical flows for identified part, oil, water and waste routes and documented residuals | `poiares-2022-pap`, `apa-waste-streams`, `apa-used-oils` |
| `calculate_joint_activity` | Eligible shared jobs, plant and trips | Allocate documented dedicated training quantities first. For each remaining homogeneous physical pool multiply the reconciled remaining quantity by the training workload driver divided by the full matched driver for all verified beneficiaries and residual categories. Use actual work-order separation for commercial goods or repairs and reconcile all quantities. Where travel is materially procured, collect actual leg distance and passenger count for passenger-distance, or the matching native supplier basis with supported occupancy. Use the actual materials, energy, site and operating record for any indirect estimate and disclose measured or supported uncertainty. | Job and site classification, matching actual usage and total quantity, itinerary or supplied transport | Reconciled eligible and other-use masses, energy, waste and travel quantities | `poiares-jep35`, `eu-pef-2021` |
| `calculate_asset_phase_share` | Capital phases matched to entire use life | For each included physical equipment or facility phase multiply its actual phase exchange measure by the applicable eligible use share of full service life. Match equipment operation, area-time or equivalent causal capacity with complete historical and supported future use and explicit residual. Separate vehicles or machinery when retained as a training asset, customer vehicles or products dispatched externally. Avoid a second capital charge if a purchased service, used asset policy or prior assigned stage already covers the exchange. | Actual phase inventory, asset and lifetime use ledger across relevant users | Matched physically defined phase attribution and shares by role | `poiares-2022-pap`, `eu-pef-2021` |
| `normalize_full_vet` | Attributed cohort inventory and D | Aggregate each physically compatible stage exchange from programme preparation through attributable closure. Include actual preparation, booked and unused shared load, supervised activities, withdrawal, incomplete delivery, assessment failures, project rework and linked repeat work when attributable to the declared cohort. Exclude independent tests or sales, and keep noneligible pathways out of D. Divide eligible exchange totals by the same verified positive whole D. | Compatible fully attributed exchanges and eligible D | Physical exchange per verified full vocational pathway | `pt-portaria-235a`, `poiares-jep35`, `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `linked_teaching_and_host` | Study edition and programme activity | Reconcile school times, host supervision and PAP records at learner and site level, identifying actual scope and version of approved occupations and module requirements. Publication of a cohort activity supports occurrence only. Maintain anonymized learner and customer records. | Dated curriculum, placement protocol and activity/assessment records with authorized scope |
| `actual_material_basis` | Materials, facilities and licensed waste results | Record physical scope, supplier boundary and site- and interval-matched observations for each included exchange. Distinguish true zeroes and unknowns. Verify fuel, emissions, chemical, wastewater or commercial quantities independently whenever relevant. Regulatory classifications and historical PAP examples provide no default study value or permitted receiving facility identity. | Purchase and stock logs, metering, job notes and custodian’s actual receipts |
| `show_joint_use_and_lifetime` | Allocation, reuse and comparison | Disclose direct observations, measured and supported estimated environmental coverage, site and period split, shared claim driver and evidence for relevant use life, maintenance and fate. Record differences between school delivery and host task arrangements and check sensitivity to defensible physical splits. | Meter and beneficiary register, documented external outputs, lifetime and waste evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `check_vet_route_and_sites` | Programme route, framework and actual venue | Verify ISCED-P 354 and Poiares-specific Curso Profissional of Automotive Mechatronics, approved curriculum and actual programme boundaries in all three years. Confirm specified school workshop, host placement and PAP evidence. Reject low-level vocational, general school, other subject, post-secondary or examination-only services used as substitutes. | `unsd-cpc-92340`, `cedefop-pt-354`, `pt-portaria-235a`, `poiares-jep35` |
| `reject_invalid_delivery_count` | Complete eligible pathway count D | Reject absent, zero, negative, fractional or non-finite D, unresolved duplicate deliveries or missing mandatory stage evidence. Admissions, designated capacity, approved FCT hours, visits, certificates, passing results and reported enrolment or school funding cannot replace actual complete delivery. Reconcile documented explicit exceptions and data gaps. | `pt-portaria-235a`, `poiares-jep35`, `poiares-vet-operations` |
| `reject_joint_scope_or_bad_units` | Site, commerce and material attribution | Reject incompatible or zero use denominators, non-finite data, shares outside zero to one, repeated assignment, unsupported treatment or unknown material joint production scope. Reconcile stock, waste, host and school burden totals and prove independent output delivery and allocated attribution where a commercial joint output is claimed. Unresolved substantial inventories require a partial result or no eligible per-pathway result. | `poiares-2022-pap`, `apa-used-oils`, `eu-pef-2021` |
| `check_equivalent_vet` | Comparability and dataset re-use | Compare only documented equivalent occupational provision, school and host training, compulsory placement and terminal assessment scope, version and physical reporting boundaries. Describe layout, workshop and vehicle types, shared production and actual learning periods separately. Do not compare environmental results as trade competency, performance or certification rates. | `unsd-cpc-92340`, `cedefop-pt-354`, `pt-portaria-235a` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Cohort-specific environmental inventory of the delivered Poiares upper secondary automotive vocational pathway |
| allowed_use | Verified Poiares programme route with comparable curriculum, actual workshop and supervised FCT and PAP, disclosed sites, commercial exclusions and resource coverage |
| excluded_use | Commercial repair or vehicle manufacture, unrelated upper secondary subjects, industrial vocational transitions of other levels and independent assessments |
| required_metadata | Cohort, sites and curriculum edition, evidence of complete delivery and attendance, School and FCT activities, PAP, actual resources and handling, commercial records, split and full-life basis |
| required_quality_disclosure | Activity and the physical scope, true zero and data gaps, estimation and valuation basis, commercial and lifecycle allocation and uncertainty |
| update_trigger | New curriculum or qualification edition, changed host or delivery model, material changes in equipment or workshops and vehicles, assessment or shared commercial boundary or treatment change |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-92340` | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), June 2025, pp. 501–502 | Upper secondary technical and vocational scope and adjacent subclasses |
| `cedefop-pt-354` | official_guidance | [Cedefop, Portugal VET system chart](https://www.cedefop.europa.eu/files/PT_system_chart_2023.pdf), 2023, PDF p. 1 | Portuguese three-year Professional Programmes ISCED 354 versus general 344 and post-secondary CET 454 |
| `pt-portaria-235a` | official_guidance | [Diário da República, Portaria n.º 235-A/2018](https://files.diariodarepublica.pt/1s/2018/08/16201/0000200017.pdf), Arts. 6–7, 16–17 and 29–30 | Curriculum components, actual supervised FCT and individual assessable PAP contribution |
| `anqep-professional-programmes` | official_guidance | [ANQEP, Cursos Profissionais](https://anqep.gov.pt/np4/36.html), structure, entry and completion | Formal three-year programme, components and integrated final assessment; no actual cohort hours |
| `poiares-jep35` | official_guidance | [Agrupamento de Escolas de Vila Nova de Poiares, JEP 35](https://www.aepoiares.edu.pt/documento/1/422/jep-35-mai-jun-2025-aepoiares), 2025 May–June edition, PDF pp. 11, 16 and 40 | Reported automotive PAP projects, mixed-course international FCT and separately reported completed FCT with identifiable automotive classes |
| `poiares-vet-operations` | official_guidance | [Agrupamento de Escolas de Vila Nova de Poiares, Cursos Profissionais 2024/2025](https://www.aepoiares.edu.pt/comunicacao/noticia-aviso/cursos-profissionais-2024-2025), co-financing and multi-course scope | Poiares institutional operation across distinct courses; aggregates cannot establish D |
| `poiares-2022-pap` | official_guidance | [Agrupamento de Escolas de Vila Nova de Poiares, Automotive Mechatronics PAP 2021/2022](https://www.aepoiares.edu.pt/documento/2/69/pap-leandro-pimenta-mecatronica-automovel-2021-2022), PDF pp. 5 and 46, abstract and Annex figures 37–38 | Actual historical restoration and tooling example, without cohort norms, actual future asset identity or commercial disposition |
| `apa-waste-streams` | official_guidance | [Agência Portuguesa do Ambiente, Fluxos Específicos de Resíduos](https://apambiente.pt/residuos/fluxos-especificos-de-residuos), scope of separate Portuguese waste streams | Identify applicable used oils, batteries and vehicle-related categories, subject to actual origin |
| `apa-used-oils` | official_guidance | [Agência Portuguesa do Ambiente, FAQ Óleos Usados](https://apambiente.pt/sites/default/files/_Residuos/FluxosEspecificosResiduos/OU/FAQ-OU.pdf), PDF p. 9, questions 17–18 | Portuguese operator responsibility for classifying and appropriately transferring used oil and workshop waste |
| `eu-pef-2021` | official_guidance | [European Commission Recommendation (EU) 2021/2279, PEF Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), §§4.4.3, 4.4.4 and 4.5, PDF pp. 54, 59 and 87 | Generic transport, conditional capital relevance and subdivision or physical allocation. No quantitative transfer. |
