---
pcr_id: pcr.community-social-and-personal-services.education-services.upper-secondary-education-services-general
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# In-person two-year A-level programmes with OCR Chemistry A in England

## 1. Scope and Applicability

Apply this PCR to full-time, in-person academic A-level programmes at English sixth-form providers that deliver a documented two-year subject portfolio including Cambridge OCR Chemistry A H432. Include supervised chemistry practical activity and its individual practical-endorsement provision, along with the academic subjects, formative assessment, assigned study provision and terminal written assessment of the declared portfolio. The programme leads toward further academic study. OECD's England A-Level row gives ISCED-P 344, general, with tertiary access. The same table distinguishes vocational T Levels at ISCED-P 354. Laboratory teaching alone does not establish a programme's educational orientation.

Hills Road Sixth Form College is the reference example. Ofsted observed actual A-level provision at its Cambridge campus with chemistry among the popular subjects. The college identifies its two-year H432 teaching and assessment, and describes its science laboratories and technician support. Its 2026 results account corroborates an outgoing two-year cohort and actual subject combinations including chemistry. Use the provider's approved curriculum edition, actual teaching, practical and examination records to establish the cohort boundary. Published teaching examples and individual results do not establish the portfolio for all learners or the cohort inventory.

The method excludes general lower secondary education, occupational upper secondary routes including T Levels, single-subject tuition, distance provision, independent private examination or standalone resits, and unrelated research or commissioned laboratory analysis. Entrants with prior practical evidence or transferred subjects require a documented programme boundary and service reconciliation.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.upper-secondary-education-services-general` |
| classification_refs | CPC 3.0 92330, narrower English academic A-level route with H432 Chemistry A |
| covered_products | Two-year academic A-level study at a sixth form including classroom subjects, supervised chemistry practical work and the declared portfolio's integrated assessment |
| excluded_products | Other educational levels, occupational qualifications including industry placement routes, standalone tests and resits, independent tuition and commercial laboratory services |
| representative_product | A completed delivery of the declared Chemistry A-inclusive A-level pathway to one learner |
| production_route | Academic instruction, teaching laboratories with technical support, campus study provision and managed terminal assessment |
| market_state | Delivered formal academic education service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivery of the declared two-year academic A-level subject portfolio including OCR H432 teaching, supervised practical provision and terminal assessment |
| How much | One verified complete pathway delivered to a distinct cohort learner |
| How well | Document actual curriculum delivery and participation in the declared subjects, supervised practical work and terminal assessment. Record the practical endorsement and marks independently of the delivered-pathway count. |
| How long or cycle | The documented Year 12 and Year 13 cohort cycle through terminal assessment and attributable closure. Include programme preparation, academic breaks and justified linked deferred delivery. |
| reference_flow_link | `delivered_alevel_pathway` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered academic A-level pathway with Chemistry A |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Provider and actual campus and cohort; England A-level ISCED-P 344; subject portfolio and awarding body; approved H432 specification and centre practical programme; delivery calendar and reporting intervals; inclusion criteria and actual delivery records; assessment and private-entry split; laboratory assets and resource coverage; site boundaries and shared-use allocation; observed and estimated data and unresolved gaps. |

The count unit item corresponds to the native unit label Item(s) in the referenced unit group.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_pathway` | Teaching, supervised practicals and terminal assessment | Number of items | item | Count D as the number of distinct learners who received the required programme components for the declared portfolio over the two-year cycle and participated in the required terminal assessment. Establish evidence from linked lesson, observed practical and examination records and documented accommodations or makeups. Count one pathway independent of examination or endorsement result. Booked places, entry scans and funding hours alone are insufficient. |
| `separate_delivery_intervals` | Course and resource records | Time | min | Separate planned sessions, actual teaching and practical presence, technician preparation, booked but unoccupied slots, study support and exam-day use. Suppress duplicated learner intervals across simultaneous groups and check repeat, deferral or transferred activity against the actual provider and dates. Report equivalent coverage separately from the reference quantity. |
| `reconcile_reagent_units` | Laboratory physical records | Mass and volume | kg and m3 | Maintain separate source units and substance forms for chemical supplies and discarded material. Convert dispensed volume using a valid product density for the stated concentration and conditions only when needed. Differentiate whole formulation mass, active component and dilution water. Never count both the full formulation and its contents as separate purchased inputs. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An English sixth-form provider prepares an authorized academic cohort, its named academic subject portfolio, Chemistry A version, scheduled laboratory support and assessment plan. |
| starting_condition_role | Collect attributable two-year instruction, laboratory preparation and practice, study support and assessment, relevant site and asset use and verified waste pathways. |
| product_classification_scope | In-person academic A-level education with Chemistry A H432 and associated study and laboratory support, classified within ISCED-P 344. |
| recursive_input_rule | Count a supplier's documented preparation, marking or waste-management service once. Unpack its physical exchanges only where the equivalent contracted dataset does not already contain them. Count education delivered to a given learner once at the responsible provider boundary. |
| upstream_dataset_requirement | Match electricity, heating, chemical grade and formulation, expendables, assets, carrier services and actual wastewater or hazardous-waste routes to the measured physical exchanges. Document supplier included phases and site/year coverage. |
| disclosure | Disclose cohort and subjects, activity and assessment coverage, practical delivery mode, shared spaces and external examination, procurement and consumable units, waste composition and destination, supply setup and relevant asset lives. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `bound_academic_learning` | Subject teaching, study support and assessment | Include attributable tuition, curriculum preparation, academic project where part of the declared programme, coursework support and the actual examination provision. Identify separate subject timetable and actual learner participation. Exclude independent tutoring and subsequent tertiary learning. Independent home study and routine learner or staff commuting are outside this on-campus programme boundary. Include material provider-arranged travel only if it is required by the declared curriculum and its actual carrier inventory is documented. | `ofsted-hills-2025`, `hills-chemistry`, `hills-results` |
| `bound_supervised_practical` | School chemistry laboratory cycles | Include technician set-up, actual classroom demonstrations and supervised personal or shared practical work, assessment support, cleaning, storage and waste handling. An allowed group apparatus configuration can support multiple individual observations but is one physical bench event. Verify material and equipment actually used with local event and inventory records. | `ocr-h432`, `hills-prospectus`, `hills-chemistry` |
| `bound_assessment_service` | Written exams and practical endorsement | Keep preparation, supervised practical activities, final written exam operations, scripts, transport and marking where procured in scope. Record resources once when practical assessment already forms part of a teaching session. Separate general exam-centre services, prior endorsements and separately supplied private or repeat sittings. | `ocr-h432`, `hills-separate-exams`, `hills-chemistry` |
| `bound_campus_phases` | Campus support and facilities | Include attributable classrooms, labs, shared study rooms, ventilation and heating/cooling, utility loads and equipment operation during preparation, active periods and applicable breaks. Keep sections, accounting periods and site utility topology explicit. Include relevant durable equipment and building fabric over their full service life. | `hills-financials`, `hills-study-centre`, `hills-prospectus`, `eu-pef-2021` |
| `bound_lab_release_routes` | Waste, sewer and actual direct release | Trace used solutions, separately collected contaminated materials, reusable apparatus and washwater to their actual receiving paths. Use documented characteristics and records for hazardous-waste collection and permitted discharge where applicable. Itemize verified direct emissions separately from captured waste and treatment. No automatic sink disposal or emissions deduction. | `ea-waste-classification`, `ocr-h432`, `eu-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `academic_delivery` | Academic programme and learner pathway | required | | Deliver taught portfolio and reconcile participation in compulsory components. | 1 item |
| `chemistry_practicals` | Technician preparation and supervised laboratory use | required | | Record measured inputs and shared apparatus for actual lessons, tests and makeups. | Per reference flow |
| `laboratory_residues` | Equipment washing and custody of laboratory waste | required | | Collect real separation, wash volumes and documented destinations. | Per reference flow |
| `terminal_assessment` | Written examination operations | required | | Separate eligible internal cohort from private or standalone examination. | Per reference flow |
| `campus_resources` | Campus utilities and shared study provision | required | | Attribute operations to eligible teaching, labs, exams and support. | Per reference flow |
| `programme_assets` | Estate and laboratory equipment assets | required | | Model relevant manufacture, servicing, replacements and retirement by service life. | Per reference flow |

### Process: Academic programme and learner pathway (`academic_delivery`)

#### Inputs

##### Product flows

###### Printed paper A-level study workbook (`training_text`)

Measure study workbooks issued for the declared portfolio, excluding returns and separating reusable library copies.

- Selected flow: Printed paper A-level study workbook
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_teaching`
- Sources: `ofsted-hills-2025`, `hills-enrolment`

###### Uncoated office copy paper for teaching (`classroom_copy_paper`)

Record dated classroom print jobs attributable to the portfolio, separate from examinations and unrelated activities. Use this mass flow for uncoated printing or copy paper supplied at the mill gate. Add delivery to the actual site if the chosen dataset ends at the mill and delivery is otherwise unaccounted for.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_teaching`
- Sources: `ofsted-hills-2025`, `hills-enrolment`

#### Outputs

##### Product flows

###### Delivered academic A-level pathway with Chemistry A (`delivered_alevel_pathway`)

Count a linked learner once after verified teaching, practical and terminal assessment participation across the declared full cycle.

- Selected flow: Delivered academic A-level pathway with Chemistry A
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `collect_pathway`
- Sources: `oecd-isced-344`, `ofsted-hills-2025`, `hills-chemistry`, `ocr-h432`

### Process: Technician preparation and supervised laboratory use (`chemistry_practicals`)

#### Inputs

##### Product flows

###### Demineralized laboratory water (`lab_demineralized_water`)

Measure actual purchased or site-produced laboratory-grade water, with purification losses and unit boundaries kept distinct.

- Selected flow: Demineralized laboratory water
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_labwater`
- Sources: `ocr-h432`, `hills-prospectus`

###### Aqueous hydrochloric acid solution (`lab_hcl_solution`)

Use this specific flow only for the purchased solution identity as documented; record solution mass and declared formulation.

- Selected flow: Aqueous hydrochloric acid solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_reagent`
- Sources: `ocr-h432`, `hills-chemistry`

###### Sodium hydroxide reagent solid (`lab_sodium_hydroxide`)

Record separately issued solid reagent where the records confirm the physical form and use.

- Selected flow: Sodium hydroxide reagent solid
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_reagent`
- Sources: `ocr-h432`, `hills-chemistry`

###### Ethanol analytical reagent (`lab_ethanol`)

Report only confirmed purchased reagent grade and mass. A denatured formulation requires its own exchange and dataset.

- Selected flow: Ethanol analytical reagent
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_reagent`
- Sources: `ocr-h432`, `hills-chemistry`

###### Copper(II) sulfate pentahydrate reagent (`lab_copper_sulfate`)

Confirm actual hydrate and purity from the stock record. Keep purchased solid separate from prepared dilution.

- Selected flow: Copper(II) sulfate pentahydrate reagent
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_reagent`
- Sources: `ocr-h432`, `hills-chemistry`

###### Cellulose laboratory filter paper (`lab_filter_paper`)

Weigh issued dry paper or use the count and verified pack or unit mass; distinguish remaining stock from use.

- Selected flow: Cellulose laboratory filter paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_reagent`
- Sources: `ocr-h432`, `hills-prospectus`

###### Single-use nitrile laboratory glove (`lab_nitrile_glove`)

Convert actual issued gloves to net mass with documented product-specific unit mass. Collect use and discards separately.

- Selected flow: Single-use nitrile laboratory glove
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_reagent`
- Sources: `ocr-h432`, `hills-prospectus`

###### Grid electricity for chemistry laboratory bench equipment (`lab_bench_electricity`)

Include verified instrument, controlled heating, preparation and reset loads. Reconcile the end-use with its upstream site meter.

- Selected flow: Grid electricity for chemistry laboratory bench equipment
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_lab_power`
- Sources: `ocr-h432`, `hills-prospectus`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide grid electricity assigned to chemistry benches by grid-fed laboratory zone measurement before partition into benches, extractor and remaining end uses. Use the same period, location, carrier and meter basis. Require positive available quantity and reconcile separate uses within stated measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Grid electricity for laboratory local exhaust ventilation (`lab_exhaust_electricity`)

Report separately only if local extraction exists and its attributable electricity is disaggregated from the parent zone load.

- Selected flow: Grid electricity for laboratory local exhaust ventilation
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_lab_power`
- Sources: `hills-prospectus`, `dfe-estate`, `eu-pef-2021`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide grid electricity assigned to the extractor by same grid-fed laboratory zone meter before disaggregating local extraction. Use the same period, location, carrier and meter basis. Require positive available quantity and reconcile separate uses within stated measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Equipment washing and custody of laboratory waste (`laboratory_residues`)

#### Inputs

##### Product flows

###### Potable tap water for laboratory apparatus washing (`wash_tap_water`)

Use dedicated water measurement or observed washing volumes. Distinguish supply water from pass-through discharge.

- Selected flow: Potable tap water for laboratory apparatus washing
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_labwater`
- Sources: `ea-waste-classification`, `ocr-h432`

###### Liquid laboratory glassware detergent (`wash_lab_detergent`)

Identify the formulation actually dispensed and use its recorded net solution mass.

- Selected flow: Liquid laboratory glassware detergent
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_reagent`
- Sources: `ea-waste-classification`, `ocr-h432`

#### Outputs

##### Waste flows

###### Spent aqueous copper-bearing teaching solution (`waste_copper_solution`)

Use the measured mass of the identified aqueous copper-bearing class of waste and record its characterization and receiving route.

- Selected flow: Spent aqueous copper-bearing teaching solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_lab_waste`
- Sources: `ea-waste-classification`, `ocr-h432`

###### Spent ethanol teaching solvent solution (`waste_ethanol_solution`)

Link an identified solvent stream to its verified waste contractor or treatment. Declare composition and actual acceptance data.

- Selected flow: Spent ethanol teaching solvent solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_lab_waste`
- Sources: `ea-waste-classification`, `ocr-h432`

###### Laboratory glassware wash effluent to authorized sewer (`watery_lab_discharge`)

This exchange applies only where the destination and permission are documented. Keep washwater sent to a waste contractor distinct.

- Selected flow: Laboratory glassware wash effluent to authorized sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_labwater`
- Sources: `ea-waste-classification`, `ocr-h432`

###### Discarded nitrile chemistry laboratory glove (`used_lab_glove`)

Verify contamination and waste classification on the actual collection log before choosing the treatment dataset.

- Selected flow: Discarded nitrile chemistry laboratory glove
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_lab_waste`
- Sources: `ea-waste-classification`, `ocr-h432`

###### Discarded borosilicate laboratory glass (`broken_lab_glass`)

Weigh recorded broken glass and confirm waste character and treatment. Returnable equipment remains internal until actual withdrawal.

- Selected flow: Discarded borosilicate laboratory glass
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_lab_waste`
- Sources: `ea-waste-classification`, `ocr-h432`

### Process: Written examination operations (`terminal_assessment`)

#### Inputs

##### Product flows

###### Uncoated paper for written examination scripts (`written_exam_paper`)

Allocate recorded issued printing and script weights by candidate type and sitting; retain attributable copies for approved accommodation. Use this mass flow for uncoated printing or copy paper supplied at the mill gate. Add delivery to the actual site if the chosen dataset ends at the mill and delivery is otherwise unaccounted for.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_exam`
- Sources: `hills-separate-exams`, `ocr-h432`

###### Polyethylene exam-script envelope (`exam_script_envelope`)

Use only documented single-use polyethylene envelopes. Separately account for actual alternative wrapping or supplier coverage.

- Selected flow: Polyethylene exam-script envelope
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_exam`
- Sources: `hills-separate-exams`, `ocr-h432`

###### Contracted road carriage of examination scripts (`exam_script_carriage`)

Use actual route, mass and carrier coverage for dispatched scripts where relevant. Split shared consignments and avoid duplicates with included marking service transport.

- Selected flow: Contracted road carriage of examination scripts
- Flow property / unit: Transport service / tkm
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_exam`
- Sources: `hills-separate-exams`, `ocr-h432`

#### Outputs

##### Waste flows

###### Confidential waste paper from examination operations (`exam_archive_paper`)

Record discarded copies after the controlled retention period if this managed disposition is attributable to the cohort.

- Selected flow: Confidential waste paper from examination operations
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_exam`
- Sources: `hills-separate-exams`, `ocr-h432`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Divide the separated outgoing mass by the independently recorded kg of paper entering controlled handling for the same examination archive vintage, after reconciliation of retained and transferred sheets on the same physical basis. Check a positive denominator, other destinations and relevant stock changes. Exclude any foreign matter and compare like moisture states where applicable.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Campus utilities and shared study provision (`campus_resources`)

#### Inputs

##### Product flows

###### Grid electricity for common academic and study spaces (`campus_residual_electricity`)

Reconcile grid import and separate logged lab loads, common equipment and onsite generation before assigning the remaining electricity.

- Selected flow: Grid electricity for common academic and study spaces
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `hills-financials`, `hills-study-centre`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: Divide attributed common grid electricity by gross grid import less independently tracked direct grid uses, including the chemistry lab and any separate site users. Use the same period, location, carrier and meter basis. Require positive available quantity and reconcile separate uses within stated measurement uncertainty.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Pipeline natural gas for campus space heating (`site_pipeline_gas`)

Use confirmed gas volume or state the compatible billing-to-volume conversion and the actual thermal network boundary. Use the pipeline handover volume at the conditions declared by the supplying process. Document matching temperature, pressure, composition, heating value and density before any volume, mass or energy conversion.

- Selected flow: Natural gas, gaseous `4f19ca0e-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `hills-financials`, `eu-pef-2021`

###### Potable tap water for campus common services (`campus_service_water`)

Reconcile billed supply, laboratory use excluded from the common pool and locally attributed sanitary use.

- Selected flow: Potable tap water for campus common services
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `hills-financials`, `hills-study-centre`

#### Outputs

##### Product flows

###### Electricity exported from campus to the grid (`site_export_electricity`)

Record only actual separately metered export where it crosses the system boundary. Do not subtract exports from common consumed imports.

- Selected flow: Electricity exported from campus to the grid
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `hills-financials`, `hills-study-centre`

##### Waste flows

###### Sanitary wastewater to municipal sewer (`common_sewer_effluent`)

Use the verified common sanitary route, separate from technical laboratory effluent and chemical collections.

- Selected flow: Sanitary wastewater to municipal sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `hills-study-centre`, `eu-pef-2021`

##### Elementary flows

###### Fossil carbon dioxide to air from stationary gas combustion (`campus_co2`)

Derive the applicable direct species exchange from actual combustion and compatible data. Keep upstream gas and purchased electricity distinct. Use this flow for a release to air when the receiving-air compartment is unspecified. If a more specific receiving-air compartment is documented, use the corresponding flow for the study.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_site`
- Sources: `hills-financials`, `eu-pef-2021`
- Range: IPCC stationary natural gas factor screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 54300
  - Upper: 58300
  - Unit: kg/TJ
  - Basis: kg CO2 per TJ of attributable fossil natural gas actually combusted in the commercial or institutional stationary equipment on a net calorific basis. Convert matching billed volume with supplier-specific net calorific value at matching reference conditions. Apply only to this equipment and fuel route and use verified local factors or measurements where available.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-combustion-2006`

### Process: Estate and laboratory equipment assets (`programme_assets`)

#### Inputs

##### Product flows

###### Borosilicate laboratory burette (`science_burette`)

Assign documented manufacture and retirement over actual verified reuse. Keep cleaning inputs in the laboratory operation.

- Selected flow: Borosilicate laboratory burette
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `ocr-h432`, `hills-prospectus`

###### Electronic laboratory data logger (`science_data_logger`)

Inventory identified instrument capacity and allocate lifetime use across chemistry and other lab activity.

- Selected flow: Electronic laboratory data logger
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `ocr-h432`, `hills-prospectus`

###### Ducted laboratory fume cupboard (`science_extraction_unit`)

Apply only to the documented installed asset type. Account separately for its structural lifetime, service and power without duplicate supplier coverage.

- Selected flow: Ducted laboratory fume cupboard
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `dfe-estate`, `hills-prospectus`, `eu-pef-2021`

###### Air-source heat pump for shared study space (`site_heat_pump`)

Track manufacture and replacement of the identified heat pump and assign its expected+observed life shares to the beneficiaries.

- Selected flow: Air-source heat pump for shared study space
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `hills-study-centre`, `eu-pef-2021`

###### Double-glazed insulating glass unit in the study building (`module_glazing`)

Use the actual material and asset documentation. Reconcile this separately inventoried fabric amount with any included modular building dataset.

- Selected flow: Double-glazed insulating glass unit in the study building
- Flow property / unit: Area / m2
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `hills-study-centre`, `eu-pef-2021`


###### Rooftop photovoltaic module for the shared study centre (`study_rooftop_pv_module`)

Model the installed module type only when its equipment documentation, lifetime and onsite electricity boundary are verified. Include inverter and mounting as separate assets if material and not included in the supplier profile.

- Selected flow: Rooftop photovoltaic module for the shared study centre
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `hills-study-centre`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Discarded electronic laboratory data logger (`discarded_logger`)

Reconcile discarded devices in the laboratory data logger cohort to retirement, continued use, repair, reuse and transfers. Use this count exchange only when the verified receiving treatment is specified per matching device. For a receiving treatment specified by mass, use a matching waste exchange in kg in place of the count exchange for those units. Obtain net received kg by matching the cohort to receiver scale tickets, excluding tare and components or accessories treated separately. For a documented prospective route, use evidence for the same device specification and received configuration. Apply the existing course portfolio lifetime use share to the matched quantity and include treatment once, only where the acquisition or asset profile excludes it. Keep the exchange unresolved when the quantity or receiving route lacks support.

- Selected flow: Discarded electronic laboratory data logger
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `ea-waste-classification`, `eu-pef-2021`

### Applying the inventory

The named flows describe individually identifiable exchanges that are conditional on the actual activity, stock and site. The reference example establishes a real chemistry teaching route and laboratory facilities. It does not establish the presence of every listed reagent, fitting, waste stream or supplier. Expand the inventory with distinct flows for other confirmed materials, energy carriers, packaging, direct species, utilities or waste routes. Preserve each external boundary and exclude transfers between included foreground activities from the consolidated exchange list.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `practical_event_shares` | Practical classes, preparation and laboratory stocking | Directly assign dated stock issues, trained observation, technician support and equipment operation to the actual event, where distinguishable. Assign shared preparation batches using measured quantities issued to all participating groups and other uses, including retained stock and waste. Record a shared bench or demonstration once physically while preserving distinct individual participation evidence. | `ocr-h432`, `hills-prospectus`, `eu-pef-2021` |
| `split_room_services` | Laboratories, classrooms and learning spaces | Assign metered electricity and water before partitioning common ventilation, heat and study support. Use drivers that represent each service, such as actual equipment runtime and load, served zone and measured airflow-time, or occupied or committed floor-area-time. Match drivers to actual laboratory and campus operations, including other subjects, assessment, unrelated users, preparation, closures and idle capacity. Reconcile attributed, directly used and documented residual quantities to metered totals. | `hills-financials`, `hills-study-centre`, `dfe-estate`, `eu-pef-2021` |
| `split_exam_users` | College candidate and outside exam-centre services | Assign scripts, adaptations and courier parcels directly where traceable. Allocate attendance-dependent workload by evidenced candidate sittings or scripts for all beneficiaries, and common room overhead by actual room bookings and candidate occupancy where physically causal. Externally bought marking or assessment is accounted for once. Exam-only and carried-forward endorsement records contribute no complete pathway. | `ocr-h432`, `hills-separate-exams`, `eu-pef-2021` |
| `allocate_usable_life` | Estate, laboratory equipment, classroom ICT and furnishings | Define component inventory, the complete expected or observed lifetime and commissioning, maintenance, replacement and exit boundaries. Allocate the cohort's share using its physical use or committed capacity divided by the same driver over the entire life across all users and periods. Record past and future courses, other college uses, reuse, idle or retained capacity and any residual. Verify that all lifetime shares sum to the complete asset burden and avoid duplicate construction or treatment after transfer. | `hills-prospectus`, `hills-study-centre`, `eu-pef-2021` |
| `preserve_output_role` | Teaching demonstration outputs and independently supplied products | Ordinary samples, corrected scripts and student projects remain educational activities and outcomes. Treat exported electricity or a separately marketed output only if a verified transfer and separate function are documented. Subdivide dedicated activity and apply justified physical allocation to residual common burdens. Never infer revenue, material substitution or credits from a held result, recovered component or unavailable data. Allocate verified onsite generation assets to own use or separately transferred electricity by the established physical service data; report onsite use, grid import and export distinctly. | `hills-chemistry`, `hills-financials`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_pathway` | `academic_delivery` | Complete delivered academic pathways | Enrolment, attendance and assessment reconciliation | pseudonymous learner key, cohort and portfolio, approved H432 course version, subject and actual teaching intervals, date and observed practical participation by learner, accommodations, makeup, withdrawal or transfer, actual terminal assessment participation | Reconcile school-approved components with delivered timetable and individual presence or other verifiable participation. Compare campus access as a cross-check only, then join practical evidence and terminal exam attendance. Resolve overlaps and late evidence before counting. | item and minutes | Event and windows with cycle close | Both actual years, eligible deferrals and terminal assessment closure | Responsible centre, its declared teaching and assessment sites and eligible contracted sites | per reference flow | Approved portfolio, lesson and practical registers, examination evidence and explicit reasons for missing or conflicting records |
| `collect_teaching` | `academic_delivery` | Instruction and study stock use | Material issue and support activities | service identifier, academic subject and events, stock purchase and issue, returns, copy count and sample sheet mass, support and campus site | Reconcile purchases with stock changes and confirmed printed or returned material. Match support and preparation to eligible course activity and exclude duplicate issue between departments. | kg by material and associated activity min | Per issue or observed activity, reconciled by term | Full two-year cycle with preparation and closure | Academic rooms, library, study centre and attributable administration | per reference flow | Inventory scans or stock issue and print record matched to actual portfolio |
| `collect_reagent` | `chemistry_practicals` | Laboratory chemicals and consumables | Procurement, stock, event issue and calibration record | identity, grade and physical form, solution concentration or composition, net supplied mass, density when used, stock and diluted preparation, weighed or metered issue, lab event, group/bench, retained/reused and discard | Match container and order to batch preparation and actual issued quantity. Weigh or use documented physical conversion. Reconcile full formulation and site water without duplicating components, carry stock forward, and attribute shared preparations and issued supplies. | kg of documented substance or formulation, mL as observed before conversion | Per lot, prep and practical cycle then term reconciliation | Whole cohort, including abandoned preparation and approved repeats | Chemistry stores, preparation bench and teaching lab | per reference flow | Labels and product specifications plus calibrated record and signed preparation or issue register |
| `collect_lab_power` | `chemistry_practicals` | Bench, plant and ventilation load | End-use meter, room log, equipment record and HVAC record | parent and child meter, practical mode, bench number and runtime/power, ventilation state and served areas, equipment ID, reservations and non-course use, environment-related controls | Attribute physical load and actual room or bench interval. Tag shared cupboard or lab HVAC and compare observed electrical or thermal activity with submeters. Where unavailable, record validated duty/power observations for the relevant mode, test utility closure and disclose uncertainty. | kWh and separate equipment or zone time | Meter interval and each event or booking | All preparatory, active and attributed idle periods across cohort dates | Laboratory work, prep and affected air or heat serving zones | per reference flow | Site utility topology, calibration and closure, control state and actual group records |
| `collect_labwater` | `laboratory_residues` | Laboratory supply and removed or released water | Water bill, observed wash station events, discharge record | purification input and output, purchased water, preparation, washing, sanitary water, measured volumes, retained materials, evaporated, collected discharge, authorized sewer outlet | Reconcile source water and recorded end uses using separate meter points or observed distinct workloads. Bound the volume to actual discharge or consignment destination. Keep associated wastewater treatment or preparation supply profiles explicit. | m3 by water identity and destination | Measured run or representative event and billing reconciliation | Both years and associated lab cleanup or residual disposal | Lab supply, relevant purification and collection outlets and receiving site | per reference flow | End-use records, grade and meter boundary, discharge evidence and documented waste ticket |
| `collect_lab_waste` | `laboratory_residues` | Classified solid and liquid laboratory residues | Stock inventory, actual residue and consignment note | event, container and waste identity, wet mass and composition or classification, relevant contamination, any inventory transfer and final recorded receiver and operation | Use verified weight (tare removed), composition and approved route for each collected stream. Reconcile reusable stock and actual separation before downstream modelling. Do not apply a hazardous waste code or sewer path to an unidentified stream. Distinguish direct releases only when evidenced. | kg by stream or species | Each accumulation, use and pickup or processing response | Cohort and assigned downstream handover | Campus laboratory and qualified waste or discharge receiver | per reference flow | Actual classification and consignment or discharge proof, closed stock balance and documented uncertainty |
| `collect_exam` | `terminal_assessment` | In-centre and outsourced examination flows | Candidate seating, paper dispatch and contracted scope | sitting, programme and private status, attendance, support or accessibility, room, invigilator service, scripts and paper weighted stock, secured shipment and actual carrier route, marking scope | Join actual candidate counts and rooms to print and dispatch records. Distinguish copy and return stock and school and external providers, exam-only entries, resit or accommodation. Record actual deliveries and only one boundary for each outsourced operation. | kg by paper and packaging, tkm and room or candidate time | At each sitting and shipment | Exam preparation, actual sessions, marking and retention disposal attributable to cohort | College and contracted assessment or dispatch sites | per reference flow | Exam registers, dated room and dispatch logs, material and supplier coverage records |
| `collect_site` | `campus_resources` | Common facility operation and site-emission routing | Billing, meter, site-use and combustion record | meter lineage and interval, energy supplier and location, matching on-site generation/use/export, gas and operating unit, water and separate uses, academic and other beneficiaries, directly served rooms and common baseline | Build cohort-aligned ledger from actual meter dates. Reconcile import, onsite generation, export and separately metered use. Attribute the common pool from actual service windows and all site users. Verify pollutant-specific direct site emissions when material with compatible measurements or documented scope-specific source data. | kWh, physical gas unit, m3 and kg by species | Meter interval or bill, reconciled by term and year | Applicable full teaching years and associated breaks and closed-period baseload | Relevant estate and exact meter coverage | per reference flow | Utility readings, schedules, accepted supply and direct emission sources, chronology and allocation closure |
| `collect_assets` | `programme_assets` | Full-life attributable capital exchanges | Asset register, bills of quantities, bookings and retirement | asset and component ID, material and scope, install, lifetime, served area or capacity, assignments across all user phases, history and future use, maintenance, replacement and actual exit. Record for the laboratory data logger cohort: device or lot identity, discarded versus reused or transferred state, receiving process, native treatment unit, net received kg, tare, separately handled components and any documented prospective configuration. | Reconcile procured and retained stock and all expected use phases. Choose use-time, durable capacity or appropriate area-time for the physical service the component provides. Test all user shares and closure, system-boundary leakage and replacement coverage. Reconcile retirements and destinations. Use count for verified per-device treatment and match net kg to receiver scale tickets or a supported prospective specification for mass-based treatment. Use the existing course portfolio lifetime use share and check acquisition or asset profile overlaps. Leave unsupported quantity or route unresolved. | Asset count and physical materials plus documented use drivers. Retirement uses matching item count or net received kg according to the actual receiver. | Acquisition, yearly use review, service, transfer and retirement | Complete actual or supported projected asset lifetime covering both required delivery years | Campus, laboratory, external services where separately counted and end of use | per reference flow | Physical asset trace, maintenance and allocation driver evidence and applicable destination. Retain scale and tare records or a compatible prospective device specification and treatment record. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_completed_delivery` | Full programme reference | Count D once from unique eligible learner keys with observed completion of the actual declared curricular and required supervised practical activities and terminal assessment participation. Document equivalent approved accommodations. Calculate course participation from actual intervals rather than planned funding. Record withdrawals, partial delivery, absent learners, exam-only, late entries, repeats, failure and subsequent certification independently. | Linked cohort calendar and records of actual subject, laboratory and assessment participation | Distinct completed pathway count D in items | `ocr-h432`, `hills-enrolment`, `hills-separate-exams`, `dfe-planned-hours` |
| `close_lab_material` | Chemical, water and residue records | Reconcile opening stock plus received supplies against closing stock, actually issued amounts and verified other transfers. At the event boundary, reconcile dispensed materials and generated waste or treatment transfer while accounting for reaction products, documented evaporation, validated direct releases, water and reused materials. Track unresolved losses as gaps. Compute total solution mass from measured volume and source density exactly once where measurement requires conversion. | Verified purchase stock, issue counts or mass, manufacturer data, make-up, reuse and stream destination | Physical material or waste balance with separated uncertainties | `ocr-h432`, `ea-waste-classification`, `eu-pef-2021` |
| `partition_shared_services` | Common use of labs and exam rooms | First subtract direct end-use quantities from the matched full pool. Assign normalized physical shares for remaining common loads using each beneficiary's chosen comparable driver divided by the total for all beneficiaries and retained idle periods. Compute each share from linked use events, distinguishing ventilation and examination service. Reconcile all portions once to the true parent total. | Interval-aligned service total, separately metered portions, all programme and non-programme drivers | Attributable lab, estate and exam quantities in original exchange units | `hills-financials`, `hills-separate-exams`, `eu-pef-2021` |
| `partition_asset_phases` | Lifetime allocation | Multiply each school or laboratory asset phase quantity by the cohort's portion of the matched lifetime physical driver. Include phases and uses outside the audited course cycle. Verify non-overlap, common unit, documented residual ownership and exact closure over the expected or observed life. | Asset and phase inventories, complete lifetime use, documentation of servicing and actual or forecast replacement/removal | Cohort-attributed asset quantity by phase and physical unit | `hills-study-centre`, `hills-prospectus`, `eu-pef-2021` |
| `normalize_academic_inventory` | Resource exchanges and D | Sum like attributable quantities for the declared course and date boundaries, including documented preparation, breaks, cancellations, incomplete participation and repeated activity. Divide each physical quantity by the same reconciled positive D. Keep provider and supplier reconciliation and protect comparability with portfolio subset disclosure. | Attributable cohort-period exchange totals and D | Each exchange per reference flow | `eu-pef-2021`, `ocr-h432`, `hills-financials` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `paired_delivery_observations` | Curriculum and service observation | Preserve practical, written assessment and actual supported curriculum evidence separately. Record overlaps, nonattendance, early exit and any replaced eligible delivery. Report anonymized cohort results without publishing learner-level identifiers. | Matched approved programme and actual records, anonymized cohort ledger |
| `event_material_integrity` | Laboratory and route inventories | Differentiate observed actual quantities from documented estimates. Check product form, purity or mixture, unit and calibration, collection responsibility, and verified receiving route, including any chemical or sanitary sewer distinction. | Procurement and disposal chain, lab records, testing and calibration |
| `coincident_utility_windows` | Site comparison and burden assignment | Use measured cohort-period quantities, correct bill length and verified site, zone and facility. Any wider reporting period is reconciled by actual date intervals and metered scope. Report material gaps and sensitivity of estimates used. | Interval ledger, reference calendar, campus and exam-room records |
| `effective_asset_life` | Durable facility and laboratory equipment | Demonstrate initial assets, maintenance, retirement and all-use denominators; quantify bound life and replacement scenarios and avoid double accounting across phases or contracted processes. | Full-life matrix and actual status, service history, supplier boundary and estimated future use |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `check_level_and_subject` | Product scope | Require actual full-time in-person academic A-level delivery and verified H432 practical provision, including programme-level ISCED 344 evidence. Exclude occupational upper secondary and separate testing services even at the same provider. | `un-cpc3-2025`, `oecd-isced-344`, `hills-chemistry`, `dfe-t-levels` |
| `reject_ineligible_count` | Denominator | Reject missing, zero, negative, fractional or non-finite D and unresolved duplicate attendance, absent terminal or practical evidence or unlinked prior work. Timetables, campus scans, funding, examinations entered or passed and practical endorsements awarded cannot replace verified delivered pathways. | `hills-enrolment`, `dfe-planned-hours`, `ocr-h432`, `hills-separate-exams` |
| `check_waste_and_unit` | Lab supply, measured releases and waste | Require source-specific concentration, physical form and units for substances where relevant. Reject incompatible stock counts, negative unexplained balance, unsupported waste transfer or assumed routine sewer discharge. Quantities remain conditional on documented processes. | `ocr-h432`, `ea-waste-classification`, `eu-pef-2021` |
| `check_burden_reconciliation` | Site split and asset lifetime | Reject overlapping known or unknown beneficiary claims, nonpositive or non-finite driver totals, unbounded occupancy or lifecycle assumptions, and shares outside zero to one. Reconcile parent totals and distinguish missing data from measured zero. | `hills-financials`, `hills-study-centre`, `eu-pef-2021` |
| `check_equivalent_programme` | Comparability | Disclose subject portfolio, actual teaching and laboratory mix, scope of examination, calendar, campus and procurement boundaries. Compare only where equivalent educational service, resource allocation and data completeness are demonstrated. Scores and qualifications are described independently of environmental results. | `oecd-isced-344`, `ofsted-hills-2025`, `ocr-h432`, `eu-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Cohort-specific inventory for an eligible completed A-level education service |
| allowed_use | Compatible full two-year academic portfolio with verified H432 practical and assessment delivery and comparable operating boundaries |
| excluded_use | General annual school seat or teaching hour, independent written exams, vocational education, lab testing services and education performance ratings |
| required_metadata | Provider, cohort and actual teaching and assessment boundaries, portfolio, H432 version, attendance and practical provisions, material and waste routes, site and exam-centre shared allocations, complete asset lifetimes |
| required_quality_disclosure | Actual or estimated share, observed period and campus, notable omissions, documented route limitations, relevant allocation or lifetime sensitivity |
| update_trigger | Academic route, examination board, H432 specification, practical evidence rules, facility energy/waste configuration, large subject-mix or syllabus changes, supplier or cohort site change |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), PDF pp. 500–502, frozen June 2025 | Official upper-secondary general scope and exclusions of adjacent levels and vocational orientation |
| `oecd-isced-344` | official_guidance | [Stronati, OECD Education Working Paper 288](https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/04/the-design-of-upper-secondary-education-across-oecd-countries_af9a439a/158101f0-en.pdf), PDF p. 95 / printed p. 94, England A-Level and T-Levels rows | England A-Level ISCED 344 General with tertiary access and distinct T Levels ISCED 354 Vocational |
| `ofsted-hills-2025` | official_guidance | [Ofsted, Hills Road Sixth Form College inspection, April 2025](https://files.ofsted.gov.uk/v1/file/50279109), PDF pp. 1–3 | Observed sixth-form college at one Cambridge campus, student academic programmes and chemistry delivery |
| `hills-chemistry` | official_guidance | [Hills Road, A-level Chemistry](https://www.hillsroad.ac.uk/study-with-us/a-level-subjects/chemistry), Course and Assessment sections | Actual two-year OCR H432 course with three written papers and documented supervised practical work in lessons |
| `hills-results` | official_guidance | [Hills Road, 2026 A-Level Results Day](https://www.hillsroad.ac.uk/latest-news/results-day-2026), Year 13 cohort and Shaping the future | Actual outgoing cohort and an observed subject combination including chemistry. No count or score is used in the inventory. |
| `ocr-h432` | official_guidance | [Cambridge OCR, A Level Chemistry A H432](https://www.ocr.org.uk/images/171720-specification-accredited-a-level-gce-chemistry-a-h432.pdf), version 3.1, PDF pp. 17, 72, 96–98 / printed pp. 11, 66, 90–92 | Laboratory curriculum and separate qualification assessment plus individual practical evidence in centre activities |
| `hills-prospectus` | official_guidance | [Hills Road Prospectus 2026](https://cdn.hillsroad.ac.uk/files/Propsectus/Hills-Road-Prospectus-2026.pdf), PDF p. 48, Science laboratories | Actual STEM laboratory facilities, data loggers and technician support. No resource quantities assumed. |
| `hills-financials` | official_guidance | [Hills Road Report and Consolidated Financial Statements 2025](https://cdn.hillsroad.ac.uk/files/About-us/Reports/Financial-statement-2025.pdf), PDF pp. 9–10 / printed pp. 7–8, estates and SECR | Reported physical energy and estate context, 13-month group period. Group figures, market-based reporting and intensity are not lab or two-year course quantities. |
| `hills-study-centre` | official_guidance | [Hills Road, New Study Centre opens doors](https://www.hillsroad.ac.uk/latest-news/new-study-centre-opens-doors), Opening and technology description | Actual shared facility, modular building, on-site photovoltaics and air-source heat pump |
| `hills-separate-exams` | official_guidance | [Hills Road, Book an exam](https://www.hillsroad.ac.uk/exams-and-hire/book-an-exam), Private candidate rules and repeat examination | Mixed exam-centre scope, individually booked written examinations and practical-endorsement boundaries |
| `hills-enrolment` | official_guidance | [Hills Road, How to enrol](https://www.hillsroad.ac.uk/study-with-us/how-to-enrol), College card and enrolment choices | Actual student enrolment and campus access documentation, distinguished from attendance at particular learner activities |
| `dfe-planned-hours` | official_guidance | [DfE, Funding rules for 16 to 19 provision 2026 to 2027](https://www.gov.uk/government/publications/advice-funding-rules-for-16-to-19-provision/advice-funding-rules-for-16-to-19-provision-2026-to-2027), Planned hours paras. 97–99; records of hours paras. 135–136 | Planned hours and supporting schedule evidence, distinct from an observed delivery count |
| `dfe-t-levels` | official_guidance | [DfE, Introduction of T Levels](https://www.gov.uk/government/publications/introduction-of-t-levels/introduction-of-t-levels), T Levels and industry placements | Differences in occupational content and employer placement from the academic route |
| `ea-waste-classification` | official_guidance | [Environment Agency and Defra, Classify different types of waste](https://www.gov.uk/guidance/classify-different-types-of-waste-your-legal-responsibilities), Classification and waste transfer or consignment sections | Conditional stream identity and authenticated waste handoff, without assigning a default laboratory treatment |
| `dfe-estate` | official_guidance | [DfE, Good estate management for schools: Health and safety](https://www.gov.uk/guidance/good-estate-management-for-schools/health-and-safety), Ventilation, local exhaust ventilation | Conditional physical ventilation and extraction boundaries and occupancy drivers. No specific Hills Road extraction configuration is assumed. |
| `eu-pef-2021` | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I PEF](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), §§3.2.1, 4.4.4, 4.5 | Functional unit, capital relevance and subdivision or physical allocation. Full-life sharing and pathway counting are choices of this PCR. |
| `ipcc-energy-combustion-2006` | method_factor | [IPCC, 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2: Energy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf), Table 2.4, printed pp. 2.20–2.21 | Published lower and upper factors on the net calorific basis for the explicitly specified fuel and combustion category. |
