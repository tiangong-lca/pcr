---
pcr_id: pcr.community-social-and-personal-services.education-services.post-secondary-non-tertiary-education-services-general
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# KME Zürich full-time two-semester Passerelle programme

## 1. Scope and Applicability

Apply this PCR to the complete full-time two-semester Passerelle programme delivered by the Kantonale Maturitätsschule für Erwachsene (KME) Zürich at Riesbach BiZE, with the school's Swiss Maturity Commission (SMK)-recognized internal complementary examination. The programme builds general academic competence after completion of a recognized vocational or specialized baccalaureate. The joint OECD, Eurostat and UNESCO Institute for Statistics operational manual explicitly assigns the Swiss Passerelle to ISCED-P 444. OECD 2025 corroborates the post-secondary non-tertiary general orientation. This named programme is a narrower CPC 3.0 subclass 92410 route.

KME documents eight compulsory subjects, organized teaching, self-organized learning and independent curricular study, followed by a school-internal terminal assessment. KME's account of the 4 September 2026 event reports 78 registrations, 75 starts and 45 successful graduates. This is occurrence evidence and an example of distinct participant states. It cannot establish how many learners actually received a complete pathway. Reconcile the delivered timetable, cohort syllabus, supported study arrangements and examination version. The brochure and website show different illustrative lesson totals. The provider's estimate of about half the content in self-study refers to course material, with no fixed conversion to hours, household share or use of digital resources.

Cover actual teaching, required curricular study including supported self-organized work and material attributable outside-study resources, and the internal assessment at the end of the preparatory programme. Exclude standalone federal central examination, exam-only preparation, private tutoring and separate external or repeat examination services. Keep co-located adult gymnasial Matura, PHZH preparation, technical and vocational programmes, prior credentials, tertiary instruction and later admissions outside this pathway. Include optional activities, campus food or recreation only if an activity is demonstrably required as part of the declared pathway and its supplied resources can be separated.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.post-secondary-non-tertiary-education-services-general` |
| classification_refs | CPC 3.0 92410, narrower full-time Zürich KME Passerelle ISCED-P 444 route |
| covered_products | Complete KME general two-semester Passerelle with teaching, required independent learning and internal assessment |
| excluded_products | Prior secondary education, other ISCED 4 programmes, tertiary instruction and independent central, private or repeat examination services |
| representative_product | Complete delivery of the formal general Passerelle pathway to one learner |
| production_route | Riesbach campus teaching, curriculum-linked self-study and internal written and oral assessment |
| market_state | Delivered general post-secondary non-tertiary education |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivery of the declared KME two-semester academic course and required curriculum-linked self-study through the internal complementary examination |
| How much | One complete delivered pathway for one eligible learner |
| How well | Use delivered subject and learning-support evidence, learner participation across both semesters and documented participation in the prescribed internal assessment. Record results and certification independently. |
| How long or cycle | One actual cohort cycle covering two semesters, attributable preparation, interruptions and closure after internal assessment delivery and programme-specific marking and results administration |
| reference_flow_link | `delivered_passerelle` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Complete delivered Zürich KME Passerelle pathway |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Provider and sites, admission basis and ISCED-P 444 scope, cohort and approved syllabus, actual teaching and self-study modality, internal examination and equivalent arrangements, evidence for learner participation and calendar, required outside-study coverage, metered infrastructure and heat boundary, allocation and lifecycle treatment, gaps and uncertainty |

The count unit item corresponds to the native unit label Item(s) in the referenced unit group.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_delivered_pathway` | Eligible learners and integrated assessment | Number of items | item | Count each eligible learner at most once after verifying the actual provision and participation in compulsory instruction, required curricular study and the prescribed internal assessment over the full pathway. Evidence may include actual class records, learning outputs or support records and assessment rosters. Document equivalent approved arrangements and interrupted, deferred or repeated participation. The count depends on delivered work and participation regardless of result or award. |
| `separate_study_modes` | Contact teaching, SOL and required self-study | Time | min | Use actual activity intervals by subject, learner and study location. Distinguish supervised teaching, self-organized learning (SOL), further required individual study and independently purchased instruction. Assign hybrid events and overlapping subjects once on the same learner time axis and separately track time used by each physical resource. Actual self-study support and attributable engagement can be evidenced without treating every minute as supervised. |
| `measure_energy_at_delivery` | Campus and off-campus energy | Energy | kWh | Record delivered heat separately from grid electricity. Distinguish classroom, media room, off-campus devices and metered supplier and school loads. Use observed duty cycles and verified charge intervals for specific device energy when direct metering is unavailable and disclose estimation coverage. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Verify qualifying prior credentials and the actual KME cohort and mode for its preparatory curriculum and integrated internal examination. |
| starting_condition_role | Trace assigned teaching preparation, timetable and actual delivery, self-study support and attributable offsite activity plus preparation, administration, marking and closure of the internal assessment. |
| product_classification_scope | General ISCED-P 444 Swiss Passerelle for eligible earlier credential holders. The route includes curricular teaching and study and internal assessment. A qualifying vocational or specialized baccalaureate is an entry condition, outside the pathway inventory. |
| recursive_input_rule | Obtain matched upstream data for study materials, paper, equipment, electricity, delivered heat, passenger transport and treatment. If a contracted hosting, heat or examination service profile includes operations and capital, enter only the remaining evidenced foreground processes separately. |
| upstream_dataset_requirement | Match physical stock and waste by form and route, Zürich grid and Seefeld boundary by interval and metering point, household electricity by observed geography, and device or carrier services by actual technology and use basis. |
| disclosure | Disclose learner and curriculum scope, allocated stage burdens, actual assessment system, active sites, separate household and facility contributions, coverage and estimates, and route-specific asset and waste assumptions. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `bound_kme_education` | Taught and required independent study | Track eight compulsory fields, preparation, delivered lessons, formal SOL, assignments feedback and required independent study by actual activity and site. Treat ordinary home activity, elective study and other BiZE programmes as separate. Determine actual use of the media library, group space and study devices. Science subjects or an examination timetable alone cannot establish laboratory practice. | `kme-passerelle-programme`, `kme-passerelle-brochure`, `kme-riesbach` |
| `bound_household_study` | Study outside campus and mobility | Include material observed or defensibly estimated use of personal devices, required print or books and incremental dedicated lighting or space conditioning for required off-campus study. Distinguish ordinary dwelling base load. Include observed attributable learner journeys for mandatory in-person instruction or assessment, separating segments shared with unrelated trips. Disclose school-only inventory as partial if material mandatory outside flows remain missing. | `kme-passerelle-programme`, `kme-riesbach`, `kme-byod-policy` |
| `bound_internal_assessment` | Recognized KME internal examination | Include actual preparation, written and oral delivery, supervised rooms, examination documents, marking and result administration along the authorized whole internal examination. Check the applied guideline and actual cohort records. Exclude SMK central sessions including autodidactic routes, independently procured or unattached repeat assessment and resulting university education. | `sbfi-internal-schools`, `sbfi-passerelle-routes`, `sbfi-2023-guidelines` |
| `bound_riesbach_heat` | Riesbach leased or shared facilities and district heat | Record the verified actual sites, supplier meter points and building zone for the cohort. The canton reports acceptance of the BiZE Seefeld heat connection in November 2024. The ewz plant located in the complex supplies external users too. Model delivered heat at the boundary, handle any separate local services and keep network electricity and infrastructure out of school-only totals if already represented by the purchased district heat profile. Verify actual supply, any backup and period. Planned Militärkaserne facilities do not describe the Riesbach cohort. | `zuerich-bize-contract`, `zuerich-bize-connection`, `eb-zuerich-district-plant`, `zuerich-future-bize` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `course_delivery` | Taught Passerelle programme and actual learner pathway | required |  | Record actual taught and required supported delivery and reconcile learners across the two semesters and the final exam. | 1 item |
| `curricular_study` | Programmed self-organized learning and required independent study | required |  | Split campus and off-campus study and match resource quantities to documented contributions. | Per reference flow |
| `school_assessment` | Integrated KME written and oral examination | required |  | Capture actual examination activities, shared staff and space, marking and result handling. | Per reference flow |
| `bize_site` | Riesbach estate, utilities and school digital facilities | required |  | Meter electricity and delivered heat separately and model actual study zones, water and facilities. | Per reference flow |
| `learner_travel` | Mandatory attendance travel | conditional | Include documented actual and material trips attributable to required attendance. | Collect routes and vehicle occupancy and match mode-specific journeys to the programme. | Per reference flow |
| `learning_assets` | Shared and personal assets over full service life | conditional | Include relevant material asset phases in the documented study capital boundary. | Collect manufacture, maintenance, replacement and end of life across all users and activities. | Per reference flow |

### Process: Taught Passerelle programme and actual learner pathway (`course_delivery`)

#### Inputs

##### Product flows

###### Uncoated office copy paper for taught Passerelle lessons (`programme_paper`)

Attribute actual print, class handouts, preparation and cancelled or repeated session print. Separate assessment copies and learner personal printing. Use this mass flow for uncoated printing or copy paper supplied at the mill gate. Add delivery to the actual site if the chosen dataset ends at the mill and delivery is otherwise unaccounted for.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_teaching_stock`
- Sources: `kme-passerelle-programme`, `kme-passerelle-brochure`

#### Outputs

##### Product flows

###### Complete delivered Zürich KME Passerelle pathway (`delivered_passerelle`)

Count one complete delivery only after matched learning and internal assessment participation in the declared cohort. Report separately awards and admissions.

- Selected flow: Complete delivered Zürich KME Passerelle pathway
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `collect_pathway`
- Sources: `oecd-isced-p444`, `kme-passerelle-programme`, `kme-2026-cohort`, `sbfi-internal-schools`

##### Waste flows

###### Discarded white teaching paper from Passerelle lessons (`teaching_discarded_paper`)

Use weighed or source-supported discarded stock and actual disposal route. Keep bound volumes and active retained documents separate.

- Selected flow: Discarded white teaching paper from Passerelle lessons
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_teaching_stock`
- Sources: `kme-passerelle-programme`, `kme-riesbach`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For Passerelle teaching sessions, divide separately weighed discarded paper kg by independently recorded gross available kg of the same paper grade and stock period or traceable print batch. Gross available paper is attributable opening stock plus newly issued or supplied whole stock, counting each sheet once whether blank, printed or spoiled. Discarded paper and print spoils within the same stock boundary are included in gross available paper. Reconcile unused returns, carried stock and other transfers separately as competing fates. Exclude bound volumes, examination paper, personal study paper and other grades from both totals. Require a positive denominator, tare containers and compare the same moisture state.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Programmed self-organized learning and required independent study (`curricular_study`)

#### Inputs

##### Product flows

###### Printed paper textbook for compulsory Passerelle study (`printed_required_book`)

Model bought or issued books using actual title, edition and physical quantity. Share library copies over evidenced lifetime circulation or use rather than assigning a fresh book to each loan.

- Selected flow: Printed paper textbook for compulsory Passerelle study
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_study`
- Sources: `kme-passerelle-programme`, `kme-riesbach`

###### Uncoated copy paper used for required off-campus study (`personal_print_paper`)

Count weighed or recorded paper specific to required study. Identify personal, school and commercial printing to prevent repeated attribution. Use this mass flow for uncoated printing or copy paper supplied at the mill gate. Add delivery to the actual site if the chosen dataset ends at the mill and delivery is otherwise unaccounted for.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_study`
- Sources: `kme-passerelle-programme`, `kme-byod-policy`

###### Grid electricity for personal learning-device charging off campus (`offsite_device_electricity`)

Use charge or device draw and attribution evidence at the actual supply site and record charger losses where metered. If a campus-charged device is used off campus, assign the attributed electricity at the charging point once. Separate shared device and household uses.

- Selected flow: Grid electricity for personal learning-device charging off campus
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_study`
- Sources: `kme-byod-policy`, `kme-passerelle-programme`

###### Grid electricity for incremental off-campus study lighting (`offsite_incremental_lighting`)

Attribute incremental lighting only using documented study-specific need, observed allocation and actual location. Do not add the normal household lighting baseline.

- Selected flow: Grid electricity for incremental off-campus study lighting
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_study`
- Sources: `kme-passerelle-programme`, `kme-byod-policy`

#### Outputs

##### Waste flows

###### Discarded copy paper from required off-campus study (`discarded_selfstudy_copy_paper`)

Attribute discarded paper to study only where its amount and actual household, library or contractor treatment can be established. Reconcile retained material.

- Selected flow: Discarded copy paper from required off-campus study
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_study`
- Sources: `kme-passerelle-programme`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For required Passerelle off-campus study tasks, divide separately weighed discarded paper kg by independently recorded gross available kg of the same paper grade and stock period or traceable print batch. Gross available paper is attributable opening stock plus newly issued or supplied whole stock, counting each sheet once whether blank, printed or spoiled. Discarded paper and print spoils within the same stock boundary are included in gross available paper. Reconcile unused returns, carried stock and other transfers separately as competing fates. Exclude unrelated personal and campus printing and other paper grades from both totals. Require a positive denominator, tare containers and compare the same moisture state.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Integrated KME written and oral examination (`school_assessment`)

#### Inputs

##### Product flows

###### Uncoated paper for the KME internal written exam (`exam_script_paper`)

Record actual exam and alternative sheets, reserve batches, unused returns and accessible copies. Keep central exam and external or independent repeat sessions separate. Use this mass flow for uncoated printing or copy paper supplied at the mill gate. Add delivery to the actual site if the chosen dataset ends at the mill and delivery is otherwise unaccounted for.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_internal_exam`
- Sources: `sbfi-2023-guidelines`, `sbfi-internal-schools`

###### Paper envelope used to secure internal exam scripts (`exam_secure_envelope`)

Count actually consumed envelopes and their physical mass; document whether secure transport or processing is bundled with a supplier profile.

- Selected flow: Paper envelope used to secure internal exam scripts
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_internal_exam`
- Sources: `sbfi-internal-schools`, `sbfi-2023-guidelines`

#### Outputs

##### Waste flows

###### Confidential paper waste from the internal exam (`destroyed_exam_paper`)

Use actually removed paper and verified confidential treatment, distinguishing retained scripts and cancelled-print copies. Account for expected attributable disposal with an evidenced route only when within the declared inventory.

- Selected flow: Confidential paper waste from the internal exam
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_internal_exam`
- Sources: `sbfi-internal-schools`, `sbfi-2023-guidelines`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For the same linked internal examination campaign or traceable archive batch, divide separately weighed discarded paper kg by independently recorded gross available kg of the same paper grade and stock period or traceable print batch. Gross available paper is attributable opening stock plus newly issued or supplied whole stock, counting each sheet once whether blank, printed or spoiled. Discarded paper and print spoils within the same stock boundary are included in gross available paper. Reconcile unused returns, carried stock and other transfers separately as competing fates. Exclude envelopes, paper from separate external examinations and other paper grades from both totals. Require a positive denominator, tare containers and compare the same moisture state.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Riesbach estate, utilities and school digital facilities (`bize_site`)

#### Inputs

##### Product flows

###### Grid electricity for Riesbach learning and shared estate use (`bize_electricity`)

Meter actual main and submeter use including teaching, assessment, media and eligible baseload. Separate neighbouring activity and energy centre supply. Record campus BYOD charge from the matched electricity boundary once.

- Selected flow: Grid electricity for Riesbach learning and shared estate use
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `kme-riesbach`, `eb-zuerich-district-plant`, `eu-pef-2021`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide grid kWh attributed to the programme by the verified parent grid meter readings for the same interval, electrical boundary and covered inside loads, after removing independently measured loads that are inside that parent boundary and separately assigned. If the parent already excludes the district energy centre or neighbouring loads, make no further deduction for them. Require a positive denominator and reconcile the programme, other users and unassigned loads within documented meter uncertainty. Establish the electricity meter boundary from equipment schedules, utility records and interval readings.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Seefeld district heat delivered to Riesbach BiZE (`bize_seefeld_heat`)

Use supplied heat at the actual delivery meter and study-period supplier boundary. Obtain the generation and backup mix for the window. Include network and infrastructure only in uncovered upstream stages.

- Selected flow: Seefeld district heat delivered to Riesbach BiZE
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `zuerich-bize-contract`, `zuerich-bize-connection`, `eb-zuerich-district-plant`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide attributed Passerelle district heat by matched BiZE delivered heat invoice, with separately metered other uses deducted once. Use the same period, location, carrier and meter basis. Require positive available quantity and reconcile separate uses within stated measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `zuerich-bize-contract`

###### Potable tap water for Riesbach learning facilities (`bize_sanitary_water`)

Use meter quantities and observed allocation of occupied rooms, restroom and common sanitation. Treat lab or café water as separate end uses if actually recorded.

- Selected flow: Potable tap water for Riesbach learning facilities
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `kme-riesbach`

###### Liquid detergent for Riesbach instructional room floor cleaning (`bize_cleaning_detergent`)

Collect confirmed formulation and actual net use by served zone, cleaning rota and observed doses. Separate instructional-space cleaning, institutional treatment and campus outsourced service profiles.

- Selected flow: Liquid detergent for Riesbach instructional room floor cleaning
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `kme-riesbach`

#### Outputs

##### Waste flows

###### Sanitary wastewater from learning facilities to municipal sewer (`bize_sanitary_sewer`)

Trace actual sewer path and separate other uses, changes in storage, evaporation and other fates. Distinguish any evidenced special washwater or laboratory stream.

- Selected flow: Sanitary wastewater from learning facilities to municipal sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `kme-riesbach`

### Process: Mandatory attendance travel (`learner_travel`)

#### Inputs

##### Product flows

###### Regional rail passenger travel for required KME attendance (`learner_regional_rail`)

Use documented rail trip segments and rider distance for compulsory activities. Reconcile journeys shared with unrelated purposes by causal legs and by the actual mode. Use separate profiles for other modes and no default distance.

- Selected flow: Regional rail passenger travel for required KME attendance
- Flow property / unit: Passenger transport service / person-km
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_travel`
- Sources: `kme-riesbach`, `kme-passerelle-programme`

### Process: Shared and personal assets over full service life (`learning_assets`)

#### Inputs

##### Product flows

###### Classroom digital projector used for Passerelle teaching (`shared_kme_projector`)

Use actual asset identity and teaching, exam and non-programme usage. Allocate relevant equipment manufacture and replacement to all lifetime use and keep duty electricity separate.

- Selected flow: Classroom digital projector used for Passerelle teaching
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `kme-byod-policy`, `kme-riesbach`

###### Learner-owned notebook computer used for required Passerelle study (`personal_notebook`)

Collect actual device and duty history including already owned or shared devices. Include only its documented lifecycle share of actual required programme use. Keep charger, display or tablet separately when used.

- Selected flow: Learner-owned notebook computer used for required Passerelle study
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `kme-byod-policy`, `kme-passerelle-programme`

###### Learner-owned tablet computer used for required Passerelle study (`personal_study_tablet`)

Record the actual tablet and useful life. Distinguish the notebook and tablet configurations. Attribute both only if the records support actual participation and distinct devices.

- Selected flow: Learner-owned tablet computer used for required Passerelle study
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `kme-byod-policy`, `kme-passerelle-programme`

#### Outputs

##### Waste flows

###### End-of-life learner notebook computer attributable to Passerelle study (`retired_personal_notebook`)

Reconcile discarded devices in the learner notebook cohort to retirement, continued use, repair, reuse and transfers. Use this count exchange only when the verified receiving treatment is specified per matching device. For a receiving treatment specified by mass, use a matching waste exchange in kg in place of the count exchange for those units. Obtain net received kg by matching the cohort to receiver scale tickets, excluding tare and components or accessories treated separately. For a documented prospective route, use evidence for the same device specification and received configuration. Apply the existing Passerelle share of whole-life use, including other study and household users to the matched quantity and include treatment once, only where the acquisition or asset profile excludes it. Keep the exchange unresolved when the quantity or receiving route lacks support.

- Selected flow: End-of-life learner notebook computer attributable to Passerelle study
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `kme-byod-policy`

### Applying the inventory

Verify each physical exchange for actual activities. The existence of a subject, site equipment or policy cannot establish use, so activate conditional exchanges with evidence of actual activities and resources. Add other material exchanges by the verified identity and form of the device, purchased energy, cleaning agent, other material or waste and its handling. Use the rules for measured data and supported estimates, distinguishing observations, estimates, unknowns, zeroes and exclusions.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_actual_modes` | Cohort, shared staff and learning work | Directly assign separate materials, device use and actual teaching or assessment work first. Shared preparation or feedback batches need recorded affected subjects and groups and physical use drivers. A teaching activity and an SOL activity can share delivery resources while learner time is still counted once. Allocate education staff time only as a driver of measured or corroborated resources. Fees and certificates provide no physical basis. | `kme-passerelle-programme`, `sbfi-2023-guidelines`, `eu-pef-2021` |
| `allocate_household_and_ict` | Personal devices, paper and outside study | Use documented task, place, load and device attribution against all relevant device users and activities. Use actual incremental space energy for outside study only where supported by an observed or bounded counterfactual. Retain the normal base load separately. Distinguish charging, network access, data centre and shared platform components. If an outsourced computing or printing profile includes these operations, estimate uncovered elements only. | `kme-byod-policy`, `kme-passerelle-brochure`, `eu-pef-2021` |
| `allocate_facilities_and_heat` | Shared room and utility loads | Separate direct submeters and end uses before splitting common heat, ventilation, electricity and water. Use the matched served-zone area-time and operating state for conditioning, equipment duty and power for end use, and observed use or occupancy for water where causal. Cover other KME and EB Zürich programmes, contract or community users where served, closures and idle or reserved load. Apportion supported common standby once and explicitly report remaining unassigned quantities. Reconcile school, network plant and outside users against the meter tree. | `kme-riesbach`, `zuerich-bize-contract`, `zuerich-bize-connection`, `eb-zuerich-district-plant`, `eu-pef-2021` |
| `allocate_full_asset_life` | Relevant school estate, devices and infrastructure | Screen capital relevance under the declared study method. Assign each included manufacture, fit-out, service or replacement and end-of-life burden using the programme share of the entire matching lifetime driver: occupancy or availability time on served floor area, device operating or assigned capacity time, or evidenced book circulation. Reconcile historical and future actual or estimated parts including all other users, reuse, planned and unplanned waiting, non-programme duty and residual capacity. Do not assign full personal device manufacture to a programme because a notebook or tablet is required. Remove duplicated phases contained in heat, ICT or equipment profiles. | `kme-byod-policy`, `kme-riesbach`, `zuerich-bize-connection`, `zuerich-future-bize`, `eu-pef-2021` |
| `distinguish_outputs` | Pathway, examination and ancillary activities | The integrated taught pathway is the product. Internal examinations, grades and certificates form stages or evidence. Remove services supplied independently. Allocate materially shared cases before unit calculation. Keep diagnostic counts of partial delivery, withdrawals, late attendance, attendance without completion and outcomes distinct from the one pathway reference. | `kme-2026-cohort`, `sbfi-internal-schools`, `sbfi-passerelle-routes`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_pathway` | `course_delivery` | Delivered full pathways and cohort status | Admitted roster, delivery, study participation and assessment records | pseudonymous learner key, prior qualifying credential type, programme and approved edition, first eligible start, active, transferred, interrupted or withdrawn delivery, actual teaching by field and date, evidence of required study and supports, assessment participation and equivalent delivery, examinations and results, closure | Join actual learning records, support evidence and internal examination events. Deduplicate transferred or repeated observations. Record counts by actual stage and window. Bound or resolve missing material participation before per-pathway reporting. | item and min | Per learner, activity and semester and at cohort close | Two delivered semesters plus attributable preparation, internal assessment and linked closure | KME campus, actual compulsory study sites and internal examination | per reference flow | Authorized programme, pseudonymous longitudinal case reconciliation, actual task evidence and full exam records |
| `collect_teaching_stock` | `course_delivery` | Taught materials and stock closure | Print, purchase, stock, issue and disposal ledger | subject, instruction date and group, paper grade and measured copies or mass, opening and closing stocks, supplies, net issue, transfers, returned stock, weighed discard and actual destination. Record paper grade and linked stock period or traceable print batch for Passerelle teaching sessions, including opening stock, new issues or supply, blank or printed spoils, discard weight, unused returns, closing stock and transfers. | Directly trace preparation and live teaching print, attribute joint stock by actual issue and reconcile separately examination and externally provided copies. Record any actual laboratory inventory only after actual activities and disposal are established. Count paper slips and print records against one stock ledger to avoid counting the same sheets twice. Reconcile separately weighed discards, returns, closing stock and other transfers on a matched grade and moisture basis. Exclude bound volumes, examination paper, personal study paper and other grades from both totals. | kg and Item(s) | Per issue and stock period | Aligned preparation, delivery, closure and material storage intervals | Teaching offices, rooms, storage and print service | per reference flow | Print logs, representative sheet mass, counted inventory and treatment record |
| `collect_study` | `curricular_study` | Curricular independent study quantities and site split | Task assignment and submissions, observed usage, access logs, anonymous physical survey, copies and shelf records | task, subject and mode, study and supply site, physical issues and circulation, learner-supported minutes, equipment identity and task energy, charging site and losses, other household device duties, incremental lighting or conditioning if relevant, sampling coverage, platform use, paper disposal. Record paper grade and linked stock period or traceable print batch for required Passerelle off-campus study tasks, including opening stock, new issues or supply, blank or printed spoils, discard weight, unused returns, closing stock and transfers. | Use actual support and observed participation and a documented representative anonymous sample, grouped by activity, equipment, geography and study location. Weigh or reconcile stocks and record direct device energy or measured representative duty. Establish other device uses and baseline loads, avoid intrusive monitoring and report survey coverage and nonresponse explicitly. Count paper slips and print records against one stock ledger to avoid counting the same sheets twice. Reconcile separately weighed discards, returns, closing stock and other transfers on a matched grade and moisture basis. Exclude unrelated personal and campus printing and other paper grades from both totals. | min, kWh, kg or Item(s) | Per study observation and mode sample grouped over the relevant semester | Both semesters including preparation and supported retakes where part of delivery | Media library, study rooms and locations used for required independent study | per reference flow | Cohort version, task record, survey design and documented measurement or scenario support |
| `collect_internal_exam` | `school_assessment` | Internal examination delivery and resources | Authority recognition, actual sittings, print stock, room use and disposal records | syllabus and guidelines edition, actual written and oral sessions by group, candidate participation and access arrangements, roster identity, absent or deferred status, room and staff time, print and envelopes, contracted or courier components, marking, retained scripts and treatment chain. Record paper grade and linked stock period or traceable print batch for the same linked internal examination campaign or traceable archive batch, including opening stock, new issues or supply, blank or printed spoils, discard weight, unused returns, closing stock and transfers. | Compare delivered exam calendar to the applicable whole internal examination requirement. Record actual attendance and written and oral format. Assign the print, rooms, assessment and closing work to linked sessions, separating standalone or non-KME services. Count paper slips and print records against one stock ledger to avoid counting the same sheets twice. Reconcile separately weighed discards, returns, closing stock and other transfers on a matched grade and moisture basis. Exclude envelopes, paper from separate external examinations and other paper grades from both totals. | min, Item(s) and kg | Per actual session, stock event and resulting handling process | From examination preparation through result handling and attributable disposal | KME examination offices, rooms and verified external exam support | per reference flow | Actual administered component map, attendance, quantities and distinguishable contracted scope |
| `collect_site` | `bize_site` | Electricity, delivered heat, water, supplies and sewage | Utility invoices, interval meters, building zone, heating supplier and site boundary evidence | site and period, meter lineage and delivery point, utility profiles and district source and backup, local meter references, common and dedicated loads, occupancy, technical served area and time, plant and external submeter users, stock, cleaning and water and waste routes. Record the electricity meter register and matched supply interval, gross import, and child loads confirmed within the parent system. Retain district heat handover separately. | Reconcile parent and child meters, delivered district heat and associated auxiliary electricity with supplier and facility scope. Use area-time, operating state, device or measured occupant activity matched to the covered meter and interval. Verify any other heat or building and exclude future estate assets. Only for measured child loads already inside the grid parent, deduct kWh assigned elsewhere before allocating a positive residual to the programme. Reconcile the resulting remainder against common and other occupants using matched units. | kWh, m3, kg and area-time | At matching meter interval and billing dates with usage logs | Preparation, active and supported idle loads within the modelled programme window | Riesbach served zones and metered site boundary, with any other verified assigned site separately | per reference flow | Meter calibration, supplier contract, zone status, physical control and documented waste route. Retain grid meter map, electricity invoice and interval reads independently of heat invoices. |
| `collect_travel` | `learner_travel` | Required attendance routes | Pseudonymous trip sample, actual attendance, carrier or itinerary record | attendance occasion, leg mode, trip purpose, actual route and passenger distance, actual occupancy, return and shared legs, reporting season and observation uncertainty | Join actual trips to required presence and separate modes. Map shared trips by physically attributable route segments and document route equivalence, household confidentiality and missing observations. | km and person-km | By sampled travel occasion and season | Actual campus and assessment attendance windows | Trips to verified venues only | per reference flow | Actual attendance, corroborated route and evidence for credible sample coverage |
| `collect_assets` | `learning_assets` | Full-life school or learner-owned asset processes | Estate, equipment and device asset use, repair and disposition | asset ID, technology, included stages, acquisition, service, repairs, upgrade, retirement and transferred use, actual and projected usage and all beneficiaries, idle and reserve, supplier geography and end-of-life route. Record for the learner notebook cohort: device or lot identity, discarded versus reused or transferred state, receiving process, native treatment unit, net received kg, tare, separately handled components and any documented prospective configuration. | Collect physically related use driver over the entire life including other programmes and household use. Record serviceability and phase coverage or an explicit actual-versus-forecast scenario. Avoid uncounted future users or uses and overlap in bundled treatment. Reconcile retirements and destinations. Use count for verified per-device treatment and match net kg to receiver scale tickets or a supported prospective specification for mass-based treatment. Use the existing Passerelle share of whole-life use, including other study and household users and check acquisition or asset profile overlaps. Leave unsupported quantity or route unresolved. | Item(s), m2, kg or device-hours and area-time as appropriate. Retirement uses matching item count or net received kg according to the actual receiver. | On registry and in-use change, with term reconciliation | Total elapsed and plausible remaining useful life | Verified KME estate, suppliers and actual relevant learner device assets | per reference flow | Actual phase, ownership, inclusion scope and disposal records or evidence-supported scenario. Retain scale and tare records or a compatible prospective device specification and treatment record. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `derive_delivery_count` | One coherent cohort roster and full pathways | Reconcile registrations, admitted places, actual starts, withdrawals, site or programme transfers and attendance by stage and date. Identify distinct learners with completed required teaching and study delivery including equivalent authorized arrangements and actual integrated assessment participation. Treat progression through exam stages and eventual marks or certificates as different records. Count qualifying full deliveries D once. Link deferred or repeated delivery to the eligible original service or its documented new cohort and resolve all duplicated records. | Linked intake and attendance, activity and learning records, and actual internal exam events | Verified number of completed education pathways D in item | `kme-passerelle-programme`, `kme-2026-cohort`, `sbfi-2023-guidelines` |
| `reconcile_physical_materials` | Learning and exam stocks and actual treatment | Reconcile opening stock plus actual receipts with closing stock, issues net of returns and separately verified transfers. Convert article counts to mass only with article-specific measured or supported unit mass. Separate ongoing circulation, retained copies, materials handed out and discarded materials. Treat water volumes by actual supply and sewage destination, accounting for distinguishable uses and water fates. Separate additional lab materials or transport only if established with actual exchange records. | Actual physical stock and issue, publications and print counts, receiver and meter records | Attributed mass, volume or count and actual retained and waste quantities | `kme-riesbach`, `sbfi-2023-guidelines` |
| `reconcile_offsite_use` | Off-campus study and required journeys | Calculate measured kWh from the relevant outlet or integrate actual device power over its operating and charging intervals without counting the same energy twice. Estimate population quantities only from defined representative strata, scaling measured quantities per matching recorded activity by actual eligible activity in the stratum. Quantify uncertainty and missing strata separately. For each covered trip mode, compute passenger distance from actual attributable legs with observed passengers. Ordinary home loads, unrelated trips and general web use stay separate. | Study sampling frame, measured resource units, observed site and time, attributable attendance, traveller route and coverage | Observed and estimated attributable physical resource quantities with coverage | `kme-byod-policy`, `kme-passerelle-programme`, `kme-riesbach`, `eu-pef-2021` |
| `split_period_and_lifetime_loads` | Site heat, common utilities and capital phases | Subtract classified direct shares from eligible meter totals. For each measured common resource or included capital phase, multiply the remaining process quantity by the eligible matched driver divided by the full matching period or lifetime driver across all recipients. Keep delivered heat separate from school electricity and use the supplier boundary to reconcile network components. Assign shares and declared residuals only once. Compare reasonable, documented lifetime and system-boundary alternatives. | Matched meter, district heat boundary, actual and forecast asset use, and all comparable drivers | Attributed utilities and full-life asset phase quantities with reconciled shares | `zuerich-bize-connection`, `eb-zuerich-district-plant`, `eu-pef-2021` |
| `normalize_programme` | Allocated cohort quantities and D | Sum physical quantities by matching exchange over the declared cohort from attributable preparation to closure. Include appropriate preparation, breaks, withdrawn or incomplete delivery, absences, and actual assessment or linked repeat effort of that cohort. Distinguish attendance substitutions and independently supplied exam-only activity. Divide each sum by the same verified positive whole D. Report a school-side partial inventory when important required household quantities cannot be supported and avoid attributing missing flows as zero. | Reconciled quantities, complete period and scope, D and documented coverage | Attributed physical quantity per delivered Passerelle pathway | `kme-2026-cohort`, `sbfi-2023-guidelines`, `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `verify_edition_and_outcome` | Programme version and outcome scope | Reconcile the cohort delivery and examination edition and explicitly address distinct published timetable versions and the scope of scheduled SOL. Keep anonymity and track actual starts, complete delivery, attendance and awards separately. Evidence of published graduates confirms occurrence only. | Cohort-linked versioned records and delivery or participation audit trail |
| `show_household_coverage` | Outside-study data quality | Report observation methods, task boundary, respondents and coverage by material mode, documented baselines, sample frame and uncertainty. Explain supported estimation. Exclude assumed study shares, nominal device requirements as usage, whole household bills, and use invented to close missing strata. | Actual study and site entries, meter or duty reports, sampling and scope notes |
| `match_site_and_lifetime` | Estate, transport and capital coverage | Distinguish measured and estimated portions. Link shared meter and route records to relevant recipients and time, validate heat connection, actual mix and known overlaps and ensure governing useful life and kept or disposal records cover all users. | Meter and agreement evidence, transport records, asset registry and format, actual treatment evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `check_programme_boundary` | Scope and timing | Require actual provision of the complete KME ISCED-P 444 programme, both semesters, curricular independent study and the recognized internal examination. Validate the actual Riesbach venue and dates, cohort syllabus, scheduled SOL and observed study modes, and approved assessment edition. Refuse cases representing lower level or vocational teaching, university study, central examination, independent tutoring or a mixed unknown route. | `unsd-cpc-92410`, `oecd-isced-p444`, `kme-passerelle-programme`, `sbfi-internal-schools` |
| `reject_unsupported_pathway_count` | Functional unit and population | Reject absent, zero, negative, fractional or non-finite D. Reject unresolved duplicates, eligible pathway counts based on planned or funded places, counted exams, pass or certificates, unknown assessment or missing periods. Distinguish comparably documented accommodations or deferred episodes from incomplete delivery. | `kme-2026-cohort`, `kme-passerelle-programme`, `sbfi-2023-guidelines` |
| `check_material_and_energy_closure` | Flow integrity and allocations | Reject unexplained unclosed physical exchanges, conflicting heat and electricity scopes, repeated vehicle, study or material assignment, unsupported disposal or arbitrary home coverage. Reject nonpositive or non-finite complete drivers, incompatible driver bases and shares outside zero to one. Leave unresolved quantities explicit and use complete, declared comparable scopes for per-pathway comparisons. | `zuerich-bize-connection`, `eb-zuerich-district-plant`, `kme-byod-policy`, `eu-pef-2021` |
| `check_comparability` | Programmes, meanings and physical boundary | Require like-for-like general ISCED-P 444 delivery, actual curriculum and internal assessment, equivalent admission and counting rules and comparable outside-study, site, heat, transport and asset coverage. Disclose course modes, scope and data differences before interpreting comparisons. A complete study pathway provides no qualification or performance ranking. | `unsd-cpc-92410`, `oecd-isced-p444`, `kme-passerelle-programme`, `sbfi-internal-schools` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Environmental inventory of the complete delivered KME Passerelle pathway with its required study and internal assessment |
| allowed_use | Riesbach cohort and version with actual education delivery, supported internal assessment and disclosed physical boundary for site, travel and required outside-study |
| excluded_use | General adult study place, independent exam, vocational pathway, university admission, qualification success or teaching performance metric |
| required_metadata | Programme edition, verified sites and dates, learner stages and D method, learning modes and compulsory activities, examination version and participation, window and full-life allocation, household and mobility coverage, heat delivery and actual treatment |
| required_quality_disclosure | Observed and bounded quantities, uncertainty and missing strata, route and study coverage, capital or operation allocation sensitivity and study completeness |
| update_trigger | Curriculum, admission or assessment requirements, change of site or heating supplier, taught or independent mode, material ICT or travel changes, coverage or useful life evidence changes |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-92410` | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), June 2025, p. 502 | General post-secondary non-tertiary education and adjacent vocational or tertiary boundaries |
| `oecd-isced-p444` | official_guidance | [OECD, Eurostat and UNESCO Institute for Statistics, Guide opérationnel CITE 2011](https://www.oecd.org/content/dam/oecd/fr/publications/reports/2015/03/isced-2011-operational-manual_g1g4f697/9789264248823-fr.pdf), PDF p. 71, printed p. 69 | Explicit Switzerland Passerelle ISCED-P 444 example and destination |
| `oecd-eag-2025` | official_guidance | [OECD, Education at a Glance 2025](https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/09/education-at-a-glance-2025_c58fc9ae/1c0d9c79-en.pdf), Chapter B3, PDF p. 213 / printed p. 211 | Current official corroboration of general post-secondary non-tertiary category |
| `kme-passerelle-brochure` | official_guidance | [KME, Passerelle brochure](https://kme.ch/wp-content/uploads/2026/10/KME_Broschuere_Passerelle_2026_GZD.pdf), PDF pp. 2–4 | Two semesters, self-study scope, subject structure and own-provider exam |
| `kme-passerelle-programme` | official_guidance | [KME, Passerelle](https://kme.ch/angebot/passerelle/), programme overview and 2026/27 dates and syllabus | Required fields, current published modes and declared course calendar |
| `kme-2026-cohort` | official_guidance | [KME, Passerellenfeier 2026](https://kme.ch/veranstaltungen/erfolgreicher-sprung-ueber-die-bildungsbruecke-passerellenfeier-2026/), 4 September event and cohort report | Actual annual cycle delivery and differing registration, start and successful outcomes |
| `sbfi-internal-schools` | official_guidance | [SBFI, Schools with a recognized internal supplementary examination](https://www.sbfi.admin.ch/de/schulen-mit-passerelle-lehrgang-und-hausinterner-pruefung), authorized German-speaking schools, Zürich entry | Recognition of KME internal route for course participants |
| `sbfi-passerelle-routes` | official_guidance | [SBFI, Passerelle qualification and examinations](https://www.sbfi.admin.ch/de/ergaenzungspruefung-passerelle), general information and central and school routes | Eligible prior credentials and difference from separate central examination |
| `sbfi-2023-guidelines` | official_guidance | [SMK and SBFI, Passerelle examination guidelines](https://www.sbfi.admin.ch/dam/de/sd-web/0oFgiSnyPg07/Richtlinien-2023_dt.pdf), PDF pp. 3–5, internal course and whole-exam requirements | Offered internal assessment and required written and oral components |
| `kme-riesbach` | official_guidance | [KME, The School](https://kme.ch/die-kme/), school site, shared learning spaces and media library | Riesbach site, independent study spaces and separate programmes |
| `kme-byod-policy` | official_guidance | [KME, Bring Your Own Device](https://kme.ch/wp-content/uploads/2019/03/BYOD-Webseite.pdf), v1.5/all, May 2022, PDF p. 1 | Personal notebook or tablet and school tools as material candidates, subject to cohort confirmation |
| `zuerich-bize-contract` | official_guidance | [Canton Zürich, RRB 458/2017, BiZE energy supply contract](https://www.zh.ch/bin/zhweb/publish/regierungsratsbeschluss-unterlagen./2017/458/RRB-2017-458.pdf), PDF pp. 1–2 | Shared estate, actual delivery billing and distinct provider scope |
| `zuerich-bize-connection` | official_guidance | [Canton Zürich, RRB 447/2026, accounts for 2025 expenditure authorizations](https://www.zh.ch/bin/zhweb/publish/regierungsratsbeschluss-unterlagen./2026/447/RRB-2026-0447.pdf), PDF p. 21, §2.5.1 | Actual November 2024 acceptance of the Seefeld district heat connection |
| `eb-zuerich-district-plant` | official_guidance | [EB Zürich, Seefeld lake-water district heating](https://www.eb-zuerich.ch/blog/ewz-energiezentrale-im-seefeld), Riesbach ewz plant and neighbourhood network | District plant physically at BiZE serves external users and is distinct from learning operations |
| `zuerich-future-bize` | official_guidance | [Canton Zürich, future BiZE at Militärkaserne](https://www.zh.ch/de/news-uebersicht/medienmitteilungen/2025/07/beginn-der-bauarbeiten-militaerkaserne-zuerich-wird-zu-einem-bildungszentrum.html), 3 July 2025 release | Planned future site and scope separation from Riesbach |
| `eu-pef-2021` | official_guidance | [European Commission Recommendation (EU) 2021/2279, PEF Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), §§4.4.3, 4.4.4 and 4.5, PDF pp. 54, 59 and 87 | Transport, conditional capital relevance and physical allocation methodology, without numerical inputs |
