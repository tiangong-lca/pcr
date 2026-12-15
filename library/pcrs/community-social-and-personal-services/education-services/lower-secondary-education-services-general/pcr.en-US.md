---
pcr_id: pcr.community-social-and-personal-services.education-services.lower-secondary-education-services-general
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Campus-based general lower secondary teaching with practical science and design/technology

## 1. Scope and Applicability

Use this PCR for a regular on-campus ISCED 2 general programme with a broad subject timetable and scheduled practical science and design/technology teaching. It covers subject teaching that builds on primary education and develops general competencies, including assessed curriculum work. A practical project can resemble a workplace task. Its inclusion depends on its use in the broad general curriculum and lack of a direct occupational qualification or occupation-specific training objective.

England's Key Stage 3 is an evidenced implementation of ISCED 2: the OECD maps it between primary Key Stages 1–2 and upper secondary Key Stage 4, and the Department for Education documents its general subject requirements. Wilmslow High School's Key Stage 3 Years 7–9 programme teaches sciences, humanities and other subjects, including rotating design/technology and food or textile work. Its syllabus gives examples of timber projects and aluminium and acrylic fabrication. Apply those examples only to the named programme and use the school's actual lessons and material records. Exclude ISCED 1 and ISCED 3 courses even when they use the same teachers or rooms; separate ISCED 2 vocational programmes, after-hours enrichment and tutoring, standalone adult/re-entry or specialist services, and home or remote delivery. Include accommodations delivered within the eligible general subject timetable. An equivalent programme in another jurisdiction requires documented ISCED level and general orientation.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.lower-secondary-education-services-general` |
| classification_refs | CPC 3.0 92310, narrower in-person general subject programme with scheduled practical teaching |
| covered_products | Regular lower secondary general curriculum with verified in-person subject lessons and practical science and design/technology activities |
| excluded_products | Primary and upper secondary programmes, occupation-specific vocational training, separately provided adult or second-chance routes, independently provided specialist services, after-hours enrichment and remote or home delivery |
| representative_product | Delivered subject-teaching unit of the declared lower secondary general programme |
| production_route | Subject and technician preparation, delivery of classes and practical rotations, and attributable campus and teaching support |
| market_state | Delivered school curriculum service measured over an observed school cycle |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivery of the declared broad lower secondary general subject mix in person, with practical teaching where specified by that mix |
| How much | One unit equals 1,000 verified pupil-minutes in delivered eligible subject lessons or curriculum assessments. The unit retains the observed mix of subject groups and teaching modes. |
| How well | State the curriculum, subject allocation and intended stage outcomes, including how practical science and design/technology were actually delivered. Report lesson, assessment and practical coverage evidence. Do not use test results to scale quantity. |
| How long or cycle | Combine eligible minute intervals over a complete declared academic operating cycle, including term breaks in the resource ledger. One unit may aggregate intervals from multiple pupils and lessons. |
| reference_flow_link | `subject_mix_delivery_unit` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered lower secondary general subject-teaching unit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Jurisdiction and verified education stage and orientation; campus and programme year groups; formal subject timetable and curriculum; reported actual subject-class duration and attendance coverage; science laboratory and workshop mode and actual minute shares; planned versus delivered group rotations and closure coverage; reporting period and scope of included support; utility zones and shared programmes; asset stock and equipment routes; assessment and progression framework. |

Declare the delivered subject and mode composition as percentages of the same eligible minutes in the denominator. Keep the science laboratory and design/technology practical parts separately visible from theory in the corresponding subjects. Identical reference amounts do not establish comparable subject baskets.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `taught_intervals` | pupil presence and lessons | Time | pupil-min | Intersect presence and registration validity with the actual eligible taught interval and its subject and mode. Clip shortened or interrupted delivery, late arrival and early departure. Deduplicate intervals per pupil across class lists, support records, and sites. When a practical rotation splits a class, assign each participant to the setting actually attended. A co-taught interval contributes once. |
| `delivery_scaling` | programme quantity and reported mix | Number of items | item | Sum verified eligible pupil-minutes across disjoint subject-by-mode cells. Divide the total by 1,000 to obtain delivered units. Each observed cell's share equals its minutes divided by the same total. Keep fractional units and shares. Do not use planned timetable minutes, morning/afternoon register flags alone, capacity or enrolment as delivered minutes. |
| `practical_use_units` | materials, ventilation and equipment | Exchange-specific property | Site-measured physical unit | Record chemicals by supplied identity, formulation mass or volume and concentration. For actual dosing or stock withdrawal keep the measured unit and disclose any composition-based conversion. Track material stock and process waste separately from equipment runtime and electricity. |
| `cycle_alignment` | inventory and normalized exchanges | Exchange-specific property | Quantity per reference flow | Use physical quantities attributable to the same programme and annual observation window as the delivery denominator. Use the whole cycle, including preparation, closure and retained standby. A partial-period dataset fails full-cycle coverage and must be explicitly scoped. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A school prepares a confirmed lower secondary general programme with departmental staff, subject timetable, subject rooms, equipment and booked practical rotations. |
| starting_condition_role | Include resource preparation and use through classroom instruction, practical work and curriculum assessment, plus supporting facility, supply chain and downstream treatment. |
| product_classification_scope | Regular school-campus ISCED 2 general teaching with a broad subject basket and scheduled practical science and general design/technology. |
| recursive_input_rule | For a shared or externally provided eligible subject period, consolidate either the verified service inventory or its underlying activities once. Cross-check unique pupil lesson participation across sites and assign its minutes only in the consolidated service. |
| upstream_dataset_requirement | Match physical carrier, material, device, supply chain and treatment profiles to actual place and period. Distinguish components already covered by a whole-asset or contractor inventory, and identify freight and energy held outside campus accounts. |
| disclosure | Record curriculum level and orientation, observed subject mix, cancelled sessions, specialist room modes, material and destination identities, asset usage and evidence, imported or exported utility boundaries, and included or excluded school support. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `subjects_and_labs` | curriculum and practical rotations | Include subject planning, teacher and technician preparation, distribution or copying of learning materials, actual classroom and practical activity, marking, laboratory resets, machine cleaning and tank or filter servicing where used. Preserve materials and energy already consumed in an interrupted or cancelled practical even if no qualifying minutes are generated. | `dfe-key-stage-3`, `wilmslow-ks3`, `dfe-school-estates` |
| `specialist_spaces` | environmental control and assets | Inventory actual general-zone operation and separately attribute laboratory extraction, preparatory room storage, workbench machine use, workshop local exhaust and make-up air, machine standby and wash-up. Include relevant manufacture, delivery, installation, upkeep, replacement and retirement of rooms, extraction systems and teaching equipment. Document evidence of relevance or any screening exclusion. | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `separate_other_users` | shared campuses and routes | Subdivide school stages and general/vocational programmes using actual governance, rosters and teaching schedules before attributing shared resources. Retain unrelated entities in the allocation ledger, including after-hours clubs and external room users. Distinguish support to the eligible school day before and after lessons from lessons themselves. | `un-cpc3-2025`, `oecd-england-isced-2023`, `wilmslow-school-day`, `ec-pef-2021` |
| `support_boundaries` | catering and school-managed journeys | Include attributable support for school-day meals, practical food lessons, and school-arranged regular or curriculum trip transport. Differentiate teaching food from cafeteria food. Include actual preparation, vehicle journey stages and catering waste. Treat independently arranged pupil journeys, household food production and ordinary employee commuting as outside this product boundary. Record site handling of pupil-brought food. | `wilmslow-ks3`, `wilmslow-catering`, `wilmslow-visits`, `ec-pef-2021` |
| `practical_residues` | instructional exchanges and final routes | Follow returned stock, reusable apparatus, retained pupil project products, sorted offcuts, captured dust, spent solutions and cafeteria residues to distinct destinations. Offcuts and projects going home remain attributable to the teaching activity unless independently supplying a verified co-product. Record direct releases at their real point of emission, and link collected material to its separate treatment. Select a sewer discharge only with route-specific authorization and identity evidence. | `wilmslow-ks3`, `dfe-school-estates`, `ec-pef-2021` |
| `inventory_applicability` | inventory exchanges across all processes | The cards specify potential exchanges, each requiring local identity and route evidence. For other materials used in practical lessons, record each chemical, product, packaging component, fuel, waste and direct emission separately. Verify physical identity, concentration and destination with the actual stock, equipment and treatment records. | `ec-pef-2021` |
| `transport_exchanges` | operated vehicles and purchased services | For an operated vehicle, record the actual fuel or electricity and direct releases as separate exchanges. Subdivide purchased transport or other supplier services and check their inventories before adding exchanges to avoid double counting. | `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `subject_delivery` | Departmental teaching and assessment | required | | Deliver the general timetable across subject rooms and curriculum settings. | 1 item |
| `science_practicals` | Science preparation, practicals and cleanup | required | | Account for actual lab sections, reagent stock, generated and retained residues. | Per reference flow |
| `design_workshop` | Design, technology and food practical rotations | required | | Account for pupil models, work materials, shop capture and food-teaching quantities where applicable. | Per reference flow |
| `campus_services` | General and specialist environmental services | required | | Account for metered utilities, specialist extraction, cleaning and direct building emissions. | Per reference flow |
| `support_services` | Canteen and provider-arranged pupil travel | conditional | School provides service or arranges transportation within the declared scope. | Account for meals, treatment and attributable journeys. | Per reference flow |
| `facility_stock` | Building, specialist fit-out and teaching equipment | required | | Attribute construction, fit-out, maintenance, replacement and treatment to the actual beneficiary matrix. | Per reference flow |

### Process: Departmental teaching and assessment (`subject_delivery`)

#### Inputs

##### Product flows

###### Paper school exercise book (`exercise_book`)

Net mass issued by the actual subject departments, after returns and stock adjustments. Exclude copies purchased and retained outside school unless the study explicitly traces their actual programme use.

- Selected flow: Paper school exercise book
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_subject_store`
- Sources: `wilmslow-ks3`

###### Uncoated office copy paper (`copy_paper`)

Copy paper physically consumed by teaching handouts and curriculum assessment. Reconcile print and stores records. Use this mass flow for uncoated printing or copy paper supplied at the mill gate. Add delivery to the actual site if the chosen dataset ends at the mill and delivery is otherwise unaccounted for.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_subject_store`
- Sources: `wilmslow-ks3`

#### Outputs

##### Product flows

###### Delivered lower secondary general subject-teaching unit (`subject_mix_delivery_unit`)

One reference unit represents 1,000 verified eligible pupil-minutes. Report the associated subject-by-mode mix.

- Selected flow: Delivered lower secondary general subject-teaching unit
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_period_attendance`
- Sources: `oecd-england-isced-2023`, `wilmslow-ks3`

### Process: Science preparation, practicals and cleanup (`science_practicals`)

#### Inputs

##### Product flows

###### Purchased deionized water (`lab_deionized_water`)

Water of this specification provided to the lab from purchased stock, distinct from mains water or water produced in an onsite purifier.

- Selected flow: Purchased deionized water
- Flow property / unit: Volume / L
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_science_lab`
- Sources: `dfe-school-estates`

###### Sodium chloride (`sodium_chloride`)

Record the mass of identified sodium chloride allocated from stock to eligible science work where actually used. Use this plant-gate product when the laboratory stock matches the declared solid sodium chloride purity of at least 99.5%. Quantify the dry supplied mass, then track solution preparation water separately.

- Selected flow: Sodium chloride `a413ea86-0887-42c8-be77-3bee86d5863b`
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_science_lab`
- Sources: `wilmslow-ks3`

###### Calcium carbonate (`calcium_carbonate`)

Identify the actual laboratory supplied calcium carbonate grade and net issue where used.

- Selected flow: Calcium carbonate
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_science_lab`
- Sources: `wilmslow-ks3`

###### Copper sulfate pentahydrate (`copper_sulfate`)

Record the confirmed pentahydrate grade and mass used where it is actually separately issued. Do not use a generic reagent mass.

- Selected flow: Copper sulfate pentahydrate
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_science_lab`
- Sources: `wilmslow-ks3`

###### Disposable nitrile laboratory glove (`disposable_nitrile_glove`)

Net mass of the identified disposable glove issued for eligible lab work, including verified pre-use handling.

- Selected flow: Disposable nitrile laboratory glove
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_science_lab`
- Sources: `dfe-school-estates`

#### Outputs

##### Waste flows

###### Collected spent aqueous copper sulfate solution (`spent_copper_sulfate`)

Weigh the actual segregated solution and record concentration and recovery destination if this pathway exists. Check its last treatment route, not an assumed sink.

- Selected flow: Collected spent aqueous copper sulfate solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residues`
- Sources: `dfe-school-estates`, `ec-pef-2021`

###### Broken borosilicate laboratory glass (`broken_lab_glass`)

Mass of disposed identified breakages by documented glass collection and receiving route.

- Selected flow: Broken borosilicate laboratory glass
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residues`
- Sources: `dfe-school-estates`

### Process: Design, technology and food practical rotations (`design_workshop`)

#### Inputs

##### Product flows

###### Aluminium sheet (`aluminium_sheet`)

Weigh net sheet stock consumption from eligible pupil fabrication after removing reusable sheet returns. Record the alloy specification.

- Selected flow: Aluminium sheet
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workshop`
- Sources: `wilmslow-ks3`

###### Cast polymethyl methacrylate sheet (`pmma_sheet`)

Use this card only for documented cast PMMA stock used in the workshop. Record the actual panel count and net material mass.

- Selected flow: Cast polymethyl methacrylate sheet
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workshop`
- Sources: `wilmslow-ks3`

###### Pine wood board (`pine_board`)

Net volume of identified pine boards issued for student timber work where supplied. Keep the material specification and the moisture basis of any mass conversion.

- Selected flow: Pine wood board
- Flow property / unit: Volume / m3
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workshop`
- Sources: `wilmslow-ks3`

###### Insulated copper wire (`copper_wire`)

Mass of the specified insulated wire consumed by project work, after returns. Track polymer insulation only separately where the inventory is component-based.

- Selected flow: Insulated copper wire
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workshop`
- Sources: `wilmslow-ks3`

###### Wheat flour (`food_class_flour`)

Record flour issued to a food and nutrition teaching project where used, distinguishing class work from the school canteen. Use this flow for conventionally milled wheat flour at plant gate. Confirm the flour specification and add the unaccounted delivery leg to the actual workshop.

- Selected flow: Wheat flour `f87532de-91ec-4971-8cde-7cb05b236b0f`
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workshop`
- Sources: `wilmslow-ks3`

#### Outputs

##### Waste flows

###### Source-separated aluminium fabrication offcut (`aluminium_offcut`)

Weigh aluminium offcuts sent to external recovery after separating store returns.

- Selected flow: Source-separated aluminium fabrication offcut
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residues`
- Sources: `wilmslow-ks3`, `ec-pef-2021`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Divide the separated outgoing mass by the independently recorded kg of aluminium sheet stock issued net of reusable returns to the matched fabrication batches on the same physical basis. Check a positive denominator, other destinations and relevant stock changes. Exclude any foreign matter and compare like moisture states where applicable.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ec-pef-2021`

###### Discarded polymethyl methacrylate offcut (`pmma_offcut`)

Weigh the specific polymer offcuts and record their actual collection and route.

- Selected flow: Discarded polymethyl methacrylate offcut
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residues`
- Sources: `wilmslow-ks3`, `ec-pef-2021`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Divide the separated outgoing mass by the independently recorded kg of PMMA sheet stock issued net of reusable returns to the matched cutting batches on the same physical basis. Check a positive denominator, other destinations and relevant stock changes. Exclude any foreign matter and compare like moisture states where applicable.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ec-pef-2021`

###### Collected pine wood machining dust (`extracted_wood_dust`)

Register separately collected dust from documented pine-only work. For a physically different combined collection, use the actual verified flow and avoid an unsupported species split.

- Selected flow: Collected pine wood machining dust
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residues`
- Sources: `dfe-school-estates`, `ec-pef-2021`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Divide the separated outgoing mass by the independently recorded kg of dry pine entering the matched wood-machining operation on the same physical basis. Check a positive denominator, other destinations and relevant stock changes. Exclude any foreign matter and compare like moisture states where applicable.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ec-pef-2021`

###### Source-separated food preparation waste (`food_class_organic_waste`)

Measure wet discarded preparation residues from eligible food teaching if separately routed from mixed waste. Use this UUID for separately collected discarded food intended for human consumption at the handoff before treatment. Keep packaging, nonfood components and the receiving treatment distinct.

- Selected flow: Food Debris `55feef47-26fa-48d1-bcf5-1eb581143bd7`
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residues`
- Sources: `wilmslow-ks3`, `ec-pef-2021`

### Process: General and specialist environmental services (`campus_services`)

#### Inputs

##### Product flows

###### Grid electricity (`campus_electricity`)

Gross electricity imported. Submeter subject equipment, lab extract, workshop extract or kitchen if feasible and reconcile to the total.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_facility`
- Sources: `dfe-school-estates`, `jain-burntwood-2020`

###### Pipeline natural gas (`campus_natural_gas`)

Fuel measured at the metered boundary and stated reference conditions. Separate actual carrier users including options that never operated. Use the pipeline handover volume at the conditions declared by the supplying process. Document matching temperature, pressure, composition, heating value and density before any volume, mass or energy conversion.

- Selected flow: Natural gas, gaseous `4f19ca0e-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Volume / m3
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_facility`
- Sources: `jain-burntwood-2020`

###### Municipal potable water (`mains_water`)

Campus potable supply, separating measured lab, sanitation, workshop and catering uses when the plumbing system permits.

- Selected flow: Municipal potable water
- Flow property / unit: Volume / m3
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_facility`
- Sources: `dfe-school-estates`

###### R-32 refrigerant (`campus_r32`)

Added charge of explicitly identified R-32 from equipment maintenance or repair. Separate the initial charge where included in asset supply. Use the plant-gate product only for kilograms of separately supplied R-32, as verified against the equipment and service record. Account for unbundled delivery and keep actual atmospheric losses in the separate elementary exchange.

- Selected flow: Difluoromethane refrigerant, R32 `7a62f5d4-1037-46ec-b1af-52418a986c4b`
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service_emissions`
- Sources: `dfe-school-estates`, `ec-pef-2021`

#### Outputs

##### Waste flows

###### Sanitary wastewater to sewer (`sanitary_wastewater`)

Account for sanitary sewered discharge without assigning segregated educational chemical waste to this stream.

- Selected flow: Sanitary wastewater to sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residues`
- Sources: `dfe-school-estates`, `ec-pef-2021`

##### Elementary flows

###### Fossil carbon dioxide to air (`direct_fossil_co2`)

Direct stationary carbon dioxide measured or derived from assigned gas use and a matching technology-specific factor. Use this flow for a release to air when the receiving-air compartment is unspecified. If a more specific receiving-air compartment is documented, use the corresponding flow for the study.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service_emissions`
- Sources: `jain-burntwood-2020`, `ec-pef-2021`
- Range: IPCC stationary natural gas factor screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 54300
  - Upper: 58300
  - Unit: kg/TJ
  - Basis: kg CO2 per TJ of attributable fossil natural gas actually combusted in the commercial or institutional stationary equipment on a net calorific basis. Convert matching billed volume with supplier-specific net calorific value at matching reference conditions. Apply only to this equipment and fuel route and use verified local factors or measurements where available.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-combustion-2006`

###### Nitrous oxide to air (`direct_n2o`)

Direct stationary nitrous oxide for the identified combustion activity, based on compatible site evidence. Use the selected UUID only for a direct release to non-long-term air with no finer known receiving-air class (1.3.4). Use the matching flow for a verified more specific compartment.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service_emissions`
- Sources: `ec-pef-2021`
- Range: IPCC stationary natural gas factor screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0.03
  - Upper: 0.3
  - Unit: kg/TJ
  - Basis: kg N2O per TJ of attributable fossil natural gas actually combusted in the commercial or institutional stationary equipment on a net calorific basis. Convert matching billed volume with supplier-specific net calorific value at matching reference conditions. Apply only to this equipment and fuel route and use verified local factors or measurements where available.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-combustion-2006`

###### Difluoromethane to air (`r32_air`)

Unrecovered R-32 loss to air, calculated per confirmed unit and linked zone. Use the selected UUID only for a direct release to non-long-term air with no finer known receiving-air class (1.3.4). Use the matching flow for a verified more specific compartment.

- Selected flow: HFC-32 `4d9a8790-3ddd-11dd-9ca4-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service_emissions`
- Sources: `ec-pef-2021`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For active R-32 equipment, divide kg released by measured kg of the same species available in the same equipment boundary and period: opening installed charge plus all additions and transfers in. Reconcile closing charge and documented transfers out including recovery. Apply only with a positive denominator and test zero release against the records.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `epa-refrigerant-balance-2023`

### Process: Canteen and provider-arranged pupil travel (`support_services`)

#### Inputs

##### Product flows

###### Prepared hot school lunch portion (`hot_catered_lunch`)

Identify a catering profile for the actual purchased meal and its declared composition, delivery and site scope. Keep separately provided drinks and packaging separate where not included.

- Selected flow: Prepared hot school lunch portion
- Flow property / unit: Number of items / item
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_catering`
- Sources: `wilmslow-catering`

###### Contracted pupil coach transport (`contract_coach`)

Confirm actual school venue, booked journey class and supporting carrier scope. Account separately where mode or powertrain differs.

- Selected flow: Contracted pupil coach transport
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `wilmslow-visits`, `ec-pef-2021`

#### Outputs

##### Waste flows

###### Source-separated canteen food waste (`canteen_food_waste`)

Record catering preparation and serving waste where collected separately. Differentiate practical food-line waste from this stream. Use this UUID for separately collected discarded food intended for human consumption at the handoff before treatment. Keep packaging, nonfood components and the receiving treatment distinct.

- Selected flow: Food Debris `55feef47-26fa-48d1-bcf5-1eb581143bd7`
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_catering`
- Sources: `wilmslow-catering`, `ec-pef-2021`

### Process: Building, specialist fit-out and teaching equipment (`facility_stock`)

#### Inputs

##### Product flows

###### Precast structural concrete panel (`precast_concrete`)

Use the verified installed quantity, measured geometry and compatible concrete data from the actual construction schedule when modeling by component and this panel type is present.

- Selected flow: Precast structural concrete panel
- Flow property / unit: Volume / m3
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `jain-burntwood-2020`, `ec-pef-2021`

###### Ducted laboratory fume cupboard (`ducted_fume_cupboard`)

Allocate this installed asset where verified. Identify fume cupboard assembly, duct and fan scope once, apart from actual electricity and air conditioning.

- Selected flow: Ducted laboratory fume cupboard
- Flow property / unit: Number of items / item
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `dfe-school-estates`

###### Woodworking dust extraction unit (`dust_extraction_unit`)

Registered equipment with collection and filtration where installed. Keep emissions evidence and replacement media separate from the original asset scope.

- Selected flow: Woodworking dust extraction unit
- Flow property / unit: Number of items / item
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `dfe-school-estates`

###### Enclosed laser cutting machine (`laser_cutter`)

If installed, record the actual machine service life, uses and retirement. Import only asset phases not already reflected in supplier inventory.

- Selected flow: Enclosed laser cutting machine
- Flow property / unit: Number of items / item
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `wilmslow-ks3`, `dfe-school-estates`

#### Outputs

##### Waste flows

###### Spent woodworking dust extractor filter (`spent_dust_filter`)

Where replaced, track used filter to its identified collector and treatment route. Record captured dust once using the weighed scope of the filter or the separate collection.

- Selected flow: Spent woodworking dust extractor filter
- Flow property / unit: Mass / kg
- Amount rule: Attributable annual exchange quantity per delivered subject-teaching unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residues`
- Sources: `dfe-school-estates`, `ec-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `room_and_batch` | directly attributable teaching exchanges | Assign curriculum stock issues, pupil-project material, assessment copies and lesson prep to the actual subject group or documented intended group where the batch was prepared but not taught. Account for shared prep batches with weighed issues or returned material. Record consumable contributions to both practical and theory without multiplying them by the number of pupil hours. | `wilmslow-ks3`, `ec-pef-2021` |
| `specialist_loads` | variable campus heat, lighting and extraction | First separate physical submeters and dedicated loads. Reconcile remaining pumps, fans, fume cupboards and heat to whole-zone or campus supply. Allocate machine and extract electricity by logged operating modes and metered or verified load by mode. For make-up air heating or cooling, use measured air volume and matched temperature or enthalpy difference where necessary. Normal occupancy alone is not a proxy for specialist ventilation. | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `banked_baseload` | shared service kept available during nonteaching time | Assign controls, storage, standby extract, security and frost protection to the served zones and retained beneficiary capacity. If a separately maintained zone supports multiple programme stages or an after-hours user, identify beneficiary reservations in the same period before dividing that metered residual. Account for preparation, cleanup and cancellations even with low attendance, using the booked purpose unless measured physical evidence assigns them elsewhere. | `wilmslow-school-day`, `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `asset_use_and_wear` | specialist equipment, fixtures and buildings | Establish each asset cohort's complete lifecycle exchange amounts, time boundaries and all beneficiaries for its expected useful life. For wear-limited machines use verified effective machine cycles or runtime by mode and assign maintenance-causing checks where evidenced. For room fit-out, building fabric and kept-ready cabinets use occupied and reserved service-area/time data appropriate to the asset. Use one consistent driver within each cohort or coverage phase, track reuse and other users, and assign retained capacity during idle periods to its beneficiaries. Re-evaluate remaining use and retirements on evidence and reconcile to the whole-life cohort. | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `separate_food_and_travel` | mixed catering and pupil travel | Allocate kitchen supplies by direct batch, equivalent served portion or verified physical preparation workload. Partition journeys using actual pupil passenger-distance by segment for mixed service or verified exclusive group booking, plus the associated empty operation. Separately identify curricular trips and journeys serving excluded activities. Do not attribute service based on assessed grades, school charges or nominal places. | `wilmslow-catering`, `wilmslow-visits`, `ec-pef-2021` |
| `material_exits` | outputs other than attended curriculum delivery | Count reusable workpieces and unused material on store return, and reduce net consumption only by the verified reusable return. Do not count student projects as an independent product simply because the student can take them home. Disclose measured output, actual downstream use and grade allocation if a separately supplied product exists. Subdivide any power export and use gross grid supply, assigning shared export generation equipment by verified lifetime physical output. No substituted-material or avoided-electricity credit is permitted here. | `wilmslow-ks3`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_period_attendance` | `subject_delivery` | subject-mode instruction and presence | timetable, teacher and pupil attendance logs | academic level, timetable version, pupil pseudonym, grade, department, room, taught start and end, attendance interval, practical or theory, combined instruction, cancellations, late arrival, departure and transfers | Intersect actual delivery with valid attendance and roster, using period records and recorded exceptions. Termly check timetable coverage and source limitations. Record conflicts and use only anonymized validated aggregates outside the school. | pupil-minute, item | by taught period, reconcile each term | full declared cycle, including non-delivery events | every subject, host room and external classroom contributing eligible time | per reference flow | department-confirmed subject map, teacher and pupil attendance reconciliation, cancellations and exceptions |
| `cp_subject_store` | `subject_delivery` | paper and prepared instructional supply | stock issue and print record | product/SKU, grade or department, delivered mass or count, actual issue, returned stock, quantity conversion, date and supplier | Cross-check departmental orders and stores movement against paper, copy and classroom distribution records. Measure or verify net unit weight for count conversion. | kg by product, copy count as driver | issue or copy event, term closes | continuous cycle | classrooms, print room and accountable supplier locations | per reference flow | stock balance, print reports, measured pack content and installed equipment mapping |
| `cp_science_lab` | `science_practicals` | science inventory and batch preparation | laboratory technician issue and stock ledger | reagent specification, chemical identity, concentration, stock withdrawals, leftover returns, prep room, batch or work ticket, section, approved period, actual apparatus use and cancelled preparation | Verify school chemical inventory and records, collect physical issue and return and identify supplier stabilization, package and dilution coverage separately. Document rinsing and waste destinations through the receiving records. | kg or L by reagent, L water, apparatus-hours as driver | each batch or logged session, term stocktake | same year, including prep and cancelled sessions | preparation room, science lab, receiving and storage points | per reference flow | labelled goods, balance of issued and tracked returned or spent material, lab technician records |
| `cp_workshop` | `design_workshop` | stock, project material and machine use | workshop job and preparation record | project type, programme, grade, class, actual supplied materials, material dimensions and measured mass, returns, remaining workpieces, machine on-time, capture system and food recipe where applicable | Match unique stock issues and actual sections to machine or food preparation logs. Track net completion, retained projects, reusable pieces and waste routes. Register mixed collections on their measured route. | kg, m3 or m2 each material; runtime hours or cycles | each cutting, job issue or teaching batch | full cycle, including work postponed or cancelled | specialist workroom and shared fabrication/food spaces | per reference flow | measured thickness or specification, project register, usage logs and residual labels |
| `cp_facility` | `campus_services` | utilities and controls | utility meter, BMS and environment logs | meter ID and commodity, readings, import/export, zone, use schedule, operating mode and elapsed time, nameplate, actual power, airflow, supply and outdoor temperature, system control and reservation period | Reconcile bills and measured profiles, identify main meter and all submeters, compare to in-use logs and commissioning evidence. Separate idle and ventilation effects including make-up air from the underlying annual load. | kWh, m3, hour, m3 air, temperature differential | billing cycle and relevant event or short mode interval | complete academic operating cycle including holidays | campus, science block, workshop, canteen and all sharing entities | per reference flow | utility evidence, meter boundary map, observed control settings and operating condition checks |
| `cp_service_emissions` | `campus_services` | direct releases | equipment charge, fuel and discharge record | asset, identity and compound charge, added/recovered/closing charge, emitted species, fuel, units, meter basis, reporting period, factors or measurements | Reconcile appliance fuel and service tickets. Use verified compound balances and technology/fuel-based species factors or source-specific measured emissions. | kg by substance or emission, fuel in meter unit | equipment events, billing cycles and annual closure | whole year | fixed campus sources, with zone mapping where shared | per reference flow | service and recovery notes, factor provenance and equipment/zone linkage |
| `cp_residues` | `campus_services` | segregated collections and sewer | residue ticket and discharge register | generating department, substance or stream, mass, reported concentration, documented transport and final accepting facility, returns or recycle, wastewater routes | Separate lesson preparation, workshop, meal and sanitary records. Reconcile stock or water balance and the actual receiver. Sample only when adequately documented and separate different unit bases. | kg per named waste and m3 per actual wastewater route | each stored transfer or metering period | whole year, including stock clear-outs | source workspaces and verified receiving destinations | per reference flow | manifests, labelled collection units, relevant water balance and route authorization |
| `cp_catering` | `support_services` | ordinary school meal activities | catering order, issue and wastage log | serving point, provider, meal type, counted portions by programme, route scope, measured waste, packaging, unused portions, sector utility use | Match deliveries and cafeteria service to verified dates and school users. Capture separate deliveries where missing from the food profile. Keep practical food classes in the instructional ledger. | count by meal and kg by food or waste item | daily and periodically by supplier | whole year | school dining and in-scope food supplier locations | per reference flow | menus, invoices, service log, supply and discard reconciliation |
| `cp_travel` | `support_services` | school-arranged journeys | school booking, carrier and segment log | vehicle, powertrain, trip purpose, booked and observed segments, pupil ridership by programme, vehicle distances, matching emissions or fuel, deadheading and supplier scope | Verify actual trips and occupancy from manifests and carrier records. Split a trip accommodating other programmes using segment loads, maintaining actual full trip coverage. | vehicle-km, passenger-km, energy, fuel and mass by species | booking, delivered journey and invoice | whole cycle | curricular and recurring managed school journeys only | per reference flow | trip and carrier records, driver evidence, reconciliation of relevant empty mileage and technology |
| `cp_assets` | `facility_stock` | asset origin, usage and retirement | physical asset and maintenance ledger | asset cohort and component inventory, served zones and programmes, installation and commissioning, rated and measured operation, lifetime evidence, future capacity hours, repairs and replacement, retirement or reuse route | Verify the building and machinery register including shared and out-of-hours beneficiaries. Check measured machine cycles and reserved room service from asset operation, commissioning and maintenance records. Preserve future use assumptions until replaced by traceable evidence. | each asset's physical unit, served area-hours, operating cycles or mode-hours | release, maintenance, stock transfer and annual review | completed lifetime with explicit observed and forecast subperiods | room, campus and verified cross-school assets | per reference flow | technical schedule, quantity takeoff, lifecycle phase list, capacity/use ledger and treatment outcome |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `eligible_delivery_units` | actual instruction by subject and mode | Let M_s be the sum of eligible pupil-minutes for one declared subject and mode. Allocate co-taught or concurrent records to one verified lesson state or an evidenced disjoint split. For unresolved integrated activities preserve one reported integrated category and reject double counting. T = sum of M_s; D = T / 1000; subject-mode share = M_s / T. Require finite positive T and D. Preserve per-cell duration and contribution, and do not assign cancelled time to D. | programme rosters and stage assignments, actual delivered periods, attendance and practical mode status | total delivered units and verified unit composition | `oecd-england-isced-2023`, `wilmslow-school-day`, `dfe-attendance-2026`, `ec-pef-2021` |
| `material_and_waste_balance` | batch inputs and outputs | Derive net issue by material from physical issues and returns and verify against closing stock. Check remaining workpieces, incorporated or consumed amounts, actual residues and reasonable process change or losses. Check chemical solution on a consistent volume, concentration or mass basis, and record component outputs only if consistent with the selected stream model. Do not total wet residue and component mass as two separate discarded quantities. | store data, actual preparation, returned stock, finished or retained pieces, waste tickets and documented routes | verified programme quantity per affected exchange before normalization | `wilmslow-ks3`, `dfe-school-estates`, `ec-pef-2021` |
| `meter_and_extract_partition` | attributable shared utility quantity | Subtract room-level and process quantities already recorded separately. For each disjoint residual pool, multiply verified total Q by resource-specific eligible driver U divided by the total of this same driver across beneficiaries. Reconcile sums including excluded programmes and standby to the original quantities, and preserve study separation between gross grid supply and export. | main/submeter sequence, cause-specific airflow or demand by mode, schedule, beneficiary reservations and measured totals | annual attributable quantity by carrier and zone | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `whole_life_share` | one asset cohort or distinct lifecycle phase | Assign each cohort or nonoverlapping phase vector V by q = V × U_report / U_life. U_report is its driver assigned to the eligible programme in the reporting period. U_life is the sum of verified or justified quantities of that same driver across all life periods and all beneficiaries. Reconcile weights for all life periods, reserve, other-stage teaching, external beneficiaries and later reuse to sum to one, and all attributed vectors to V; keep documented future quantities visible. A zero, negative, nonfinite, physically inconsistent or unknown U_life blocks allocation. Check replacement dates, phase overlap and treatment once. | original asset exchanges, documented periods of service, approved causal driver, beneficiary schedule, planned and actual repair/reuse/retirement | programme-period amounts per life-cycle exchange | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `charge_and_release_balance` | direct releases and segregated discharges | Compute charged refrigerant loss as initial charge plus additions less final charge, verified recovered mass and non-emitting transfers. Repair a negative or unverified balance. Link stationary combustion to species-specific measured or fuel-factor emissions without duplicating the supplier emissions. Use an evidenced water balance or measured sewer quantity, with separately handled chemical waste excluded. | fixed equipment charges, recovered stock, assigned fuel and species data, sewer or water evidence | direct emissions separately by species and actual waste exchange by route | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `normalise_subject_basket` | all verified physical exchanges | For each exchange, divide the attributed measured or evidenced quantity for the observation cycle by D for the same declared subject basket. Combine compatible subject-basket study groups by summing attributable physical quantities and delivered units before division, and report resulting subject weights. Do not use blind averages of separate subject intensities. | eligible annual exchange quantities, actual reference delivery and subject-mode shares | physical exchange quantity for the defined reference flow | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `subject_event_coverage` | delivery and subject mix | Report observed coverage by subject and room, eligible mode, presence evidence and cancelled practical sessions. Separate timetable, observed delivery, actual attendance and assessment outcomes. | timetable revision, class log, anonymized attendance audit and staged programme notes |
| `technical_usage_coverage` | equipment, extraction and standby | Confirm that recorded technology actually operated. Report which heat and ventilation loads are measured and which are modeled. Verify plausible power and airflow totals and real physical configurations. | bills, submeter scope, log export, sample measurements and fault or intervention records |
| `material_route_coverage` | issued stock and residual material | Preserve any measured/warranted composition of procured materials and downstream treatments. Require a route evidence trail for laboratory residues and workshop capture. Verify a physical zero or record a gap as unmeasured. | ingredient labels, machine project records, material returns and waste receiver tickets |
| `phase_accounting` | durable equipment, buildings and other lifetime assets | Check full service life coverage and stage boundaries for manufacture, installation, repairs, replacement and final treatment. Explain material exclusions and sensitivity to timing, variable occupancy and operating modes. | complete asset list, evidence of life and availability, treatment and regional profile coverage |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `verify_route_stage` | education route | Require verified national ISCED 2 correspondence or equivalent documented programme classification and broad subject intent. Verify scheduled science and workshop practice. Reject a stage inferred only from age or campus name, and refuse models with inseparable upper/lower stage or general/vocational use. | `un-cpc3-2025`, `oecd-england-isced-2023`, `dfe-key-stage-3`, `wilmslow-ks3` |
| `verify_reference_delivery` | pupil-minutes and subject mix | Require a finite positive delivered total from consistent, unique, in-scope pupil intervals. Reject uncorroborated half-day attendance extrapolation, capacity, enrolment, duplicates, unresolved overlapping records and nonteaching periods. Require positive substantiated delivery in both practical science and design/technology within the programme period. If either is absent or unmeasured, withhold use as a complete model of this route. Confirm share sum one and identify differences from planned mix. | `dfe-attendance-2026`, `wilmslow-attendance`, `wilmslow-school-day`, `wilmslow-ks3` |
| `verify_shared_drivers` | specialist, general and idle allocation | Reject missing beneficiaries or unresolved negative residuals, inconsistent units, nonpositive or nonfinite driver totals, overlaps between fuel/electric and contractor boundaries, or allocation based only on building enrolment. Confirm the observed mode controls and retain resources consumed for shortened or cancelled delivery. | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `verify_full_asset` | re-used or shared asset cohorts | Require evidenced service life and usage or capacity totals that account for all life intervals and beneficiaries. Reject extrapolated life or phases without evidence, double-counted replacement, common asset outputs with no assignment, or unreconciled final treatment. | `dfe-school-estates`, `jain-burntwood-2020`, `ec-pef-2021` |
| `verify_identified_exchange` | physical product, residue and release pathways | Require one identified flow and property per exchange. Validate matching physical identities, treatment, carrier and supplier boundaries. Reject double counting a retained material as waste, a laboratory discharge already transferred as collected waste, shared ventilation included in campus supply, or travel energy included in purchased service. | `dfe-school-estates`, `wilmslow-visits`, `ec-pef-2021` |
| `verify_comparability` | data used downstream | For comparisons require comparable subject and teaching mode mix, grades, in-person practical evidence, facility control and climate, full annual operating cycles and support scope. Declare differences and sensitivity. School learning outcomes or certified competencies are not inferred from the count of delivered units or the environmental result. | `dfe-key-stage-3`, `wilmslow-ks3`, `jain-burntwood-2020`, `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Foreground-derived inventory for a specified lower secondary general subject mix and mode profile |
| allowed_use | Model an equivalent campus-based general curriculum basket with disclosed actual lesson participation, practice share, building and service boundary |
| excluded_use | Vocational qualification delivery, primary, upper secondary, remote, community and out-of-hours educational services; generic pupil places; grading educational quality |
| required_metadata | ISCED mapping and route, campus, recorded groups, grade rotation, actual subject and mode vector, attendance and cancellation records, report period, included supports, utility controls, allocation matrices and asset scope |
| required_quality_disclosure | Covered periods and subject groups, modeled data and measurement gaps, inventory routes, higher/lower stage separation, jurisdiction, climate, operational and lifetime sensitivity and any extrapolation limits |
| update_trigger | Changes in curriculum stage, planned practical route, learner attendance records, subject hours, extraction or thermal systems, campus plans, outsourcing, stock and supplier scope |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 500–501 | General and vocational lower secondary subclass boundaries and adjacent level |
| `oecd-england-isced-2023` | official_guidance | [OECD Education GPS, UK England education system map](https://gpseducation.oecd.org/Content/MapOfEducationSystem/ENG/ENG_2011_EN.pdf), 2023 England diagram, p. 1 | ISCED level 2 for England Key Stage 3, distinct from primary and upper secondary |
| `dfe-key-stage-3` | official_guidance | [Department for Education, The national curriculum: Key stage 3 and 4](https://www.gov.uk/national-curriculum/key-stage-3-and-4), Key stage 3 | Broad subject requirements and adjacent Key Stage 4 distinction |
| `wilmslow-ks3` | official_guidance | [Wilmslow High School, Key Stage 3 Curriculum Overview](https://www.wilmslowhigh.com/formal-curriculum/key-stage-3-curriculum-overview/), Science and Design & Technology programme table | Actual provider subject sequence and practical rotation or material examples |
| `wilmslow-school-day` | official_guidance | [Wilmslow High School, Our School Day](https://www.wilmslowhigh.com/our-school-day/), timetable and separate lunch periods | Observed programme organization; timetable hours require actual delivery and attendance evidence |
| `wilmslow-attendance` | official_guidance | [Wilmslow High School, Attendance](https://www.wilmslowhigh.com/attendance/), arrival and leaving school procedure | Example of recorded absence and partial presence, without individual duration evidence |
| `dfe-attendance-2026` | official_guidance | [Department for Education, Working Together to Improve School Attendance](https://assets.publishing.service.gov.uk/media/6a4f9ec6a6586e258d371bd0/Working_together_to_improve_school_attendance_2026.pdf), July 2026, p. 81 | Morning and afternoon statutory attendance records, which differ from lesson attendance |
| `dfe-school-estates` | official_guidance | [Department for Education, Good estate management for schools: Health and safety](https://www.gov.uk/guidance/good-estate-management-for-schools/health-and-safety), local exhaust ventilation in specialist rooms | Fume cupboards, workshop extraction and room service boundaries |
| `jain-burntwood-2020` | literature | [Jain et al., Building performance evaluation: Balancing energy and indoor environmental quality in a UK school building](https://doi.org/10.1177/0143624419897397), accepted manuscript PDF pp. 5–6 and 12 | Measured science rooms, building systems and actual operation versus design energy case |
| `wilmslow-catering` | official_guidance | [Wilmslow High School, Catering and Menus](https://www.wilmslowhigh.com/catering-menus/), campus catering points | Actual supporting canteen and lunch arrangement. No standard portion or quantity is derived. |
| `wilmslow-visits` | official_guidance | [Wilmslow High School, Educational Visits Key Information for Parents](https://www.wilmslowhigh.com/wp-content/uploads/2025/06/Educational-Visits-Key-Information-for-parents.pdf), p. 2, coach and minibus section | School-related coach or minibus transport, without representative vehicle quantities |
| `ec-pef-2021` | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), §§3.2.1, 4.4.4 and 4.5 | Functional unit, documented capital relevance and physical allocation. Subject unit and lifetime ledger are PCR-specific choices. |
| `epa-refrigerant-balance-2023` | official_guidance | [US EPA, Direct Fugitive Emissions from Refrigeration, Air Conditioning, Fire Suppression, and Industrial Gases, December 2023](https://www.epa.gov/sites/default/files/2020-12/documents/fugitiveemissions.pdf), §2.3, equations 4–5 | Species-specific mass conservation across the refrigerant charge boundary. Use actual charge records for the equipment-level balance where available. |
| `ipcc-energy-combustion-2006` | method_factor | [IPCC, 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2: Energy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf), Table 2.4, printed pp. 2.20–2.21 | Published lower and upper factors on the net calorific basis for the explicitly specified fuel and combustion category. |
