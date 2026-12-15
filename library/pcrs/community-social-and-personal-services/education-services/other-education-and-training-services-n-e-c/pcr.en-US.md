---
pcr_id: pcr.community-social-and-personal-services.education-services.other-education-and-training-services-n-e-c
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Great Britain approved motorcycle compulsory basic training course with first original DL196

## 1. Scope and Applicability

This PCR covers one trainee's satisfactory completion of a distinct motorcycle or moped compulsory basic training (CBT) course in England, Scotland or Wales, with the first valid original DL196 issued by the approved training body (ATB) through the authorized instructor who conducted Element E (practical on-road training) and completed and signed the certificate. Begin at the ATB's first linked course preparation or enrolment. Include actual teaching and assessment within the prescribed five course elements and actual course-specific delivery of the original completion record. DVSA oversees the regime. The ATB supplies the training. A DL196 records successful course completion and is distinct from an independent motorcycle test and the issue of a driving licence.

Count one completed course passage for one trainee across all sessions or continuation dates that belong to that passage. The reference is the training with issue of its original DL196. A separately verified retake can yield a second output when all required elements have again been completed satisfactorily under a distinct course lineage and its own valid first original is issued. Repeated exercises, an interrupted course later resumed, clerical correction, record copies, a substitute or a duplicate for the same passage never produce an extra reference item. Keep unsuccessful, unfinished and no-show activity separate as physical workload evidence where it actually occurred.

Topic 6 of the 2026 government consultation reports that DVSA data from its internal DL196 returns showed 77,000 learner riders repeating CBT between March 2023 and March 2025. The consultation gives a percentage and certificate total alongside this rider figure that cannot be reconciled directly, so cite the reported occurrence only. It establishes neither a narrow per-course output count, first certificate per lifetime, independent headcount verification, time or distance, nor typical resources. Use actual anonymized ATB records for those study variables and apply the guidance edition governing the case.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.education-services.other-education-and-training-services-n-e-c |
| classification_refs | CPC 3.0 92919 Other education and training services, n.e.c. (narrower scope) |
| covered_products | Great Britain approved course passage of one trainee, satisfactorily completing all CBT elements and receiving its first original valid DL196 |
| excluded_products | Recreational rider coaching, other licence training or progression courses, standalone examination, later driving-licence administration, independent riding and same-course replacements |
| representative_product | Completed Great Britain motorcycle compulsory basic training passage with first original DL196 issued |
| production_route | ATB enrolment and theory, approved-site practical instruction, further theory and road instruction, matched completion and valid initial DL196 issue |
| market_state | Satisfactorily delivered one-person CBT training episode with first original certification |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide one regulated CBT training passage to a learner and issue its first valid DL196 original |
| How much | One distinct complete trainee course episode with a first original issued |
| How well | Verify the approved ATB, satisfactory completion of all five elements including applicable Element E riding duration and separate group conformity at every riding interval, and first valid original DL196 completed and signed by the authorized instructor who conducted Element E for that episode. |
| How long or cycle | From first attributable course preparation or enrolment through actual first valid issue after full course completion, joining all continuations of the same course |
| reference_flow_link | `first_valid_dl196_for_course` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed Great Britain motorcycle compulsory basic training passage with first original DL196 issued |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Great Britain DVSA regime and cohort period; verified ATB and authorized instructor status; pseudonymized trainee and distinct course episode; evidence of satisfactory completion of every required element; actual Element E riding time per trainee and applicable guidance edition; matching pseudonymized Element E instructor and first-original DL196 signatory for this episode; continuation vs retake vs duplicate status; measured instructor and learner practical resource scope; vehicle role technology and energy unit; supplier facility and lifetime boundaries |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_course_and_original | Complete course lineage and valid initial issue | Distinct qualifying trainee course count | item | Require a complete verified trainee-course key with all elements passed, actual Element E riding duration, conformity with the separate-group rule in every riding interval, and verified first-original signatory and issuance. Distinguish separately eligible whole-course retakes from later sessions on an unfinished passage and from pure certificate handling. Count another fully verified retake once. Exclude paper pages, certificate orders, partial or nonconforming courses and replacements from N. Retain their attributable workload where in scope. |
| activities_and_vehicle_units | Teaching, practical activity and fleet resources | Measured occupant or task time and vehicle distance/time with actual fuel or electricity | row unit | Measure element-stage time, equipment, site occupancy, route-class vehicle use and actual energy in compatible units. Distinguish instructor motorcycle from each learner motorcycle. Use metered or reconciled actual fuel or delivered charging, not legal curriculum duration, timetable, mileage alone or financial fee as a substitute for physical consumption. |
| count_certificate_stock | Issued original and physical certificate media | Observed controlled form usage and material balance | row unit | Separate course count from actual consumed controlled form sets, retained copies and void stock. Determine actual form type, weight or sheet coverage from an inventory, with correct stage and disposal. Do not use an unverified assumed copy count or count mandated archival retention as extra training. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | First attributable ATB course preparation or official enrolment for the distinct qualifying episode. |
| starting_condition_role | Marks the beginning of the represented provider's delivery. Learner commute and provisional licence application remain outside. Earlier unrelated courses remain separate. |
| product_classification_scope | CPC 3.0 92919 specifically includes training for motorcycle driving licences. This method represents required basic learning, separate from recreational riding instruction under 92912, full licensing and independent tests. |
| recursive_input_rule | Carry the same observed course records into approved-site practice, road instruction and original issuance. Add separately commissioned practice venue, equipment or training inputs only within the actual provider scope and ownership or user boundary. |
| upstream_dataset_requirement | Use the actual time and broad region for venue power, vehicle technologies, energy supply, consumables, protective equipment and asset lifetimes. Attribute only purchased or delivered stages with compatible data and no overlapping vehicle use, direct emission or shared asset packages. |
| disclosure | Declare guide edition, approved provider/course attributes, anonymized completion and issuance lineage, observed stage roles and physical methods. No public trainee identifiers, certificate serials, exact practice routes or riding instructions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| regulated_training_provider | Provider eligibility and operative course scope | Represent a DVSA-regulated CBT course supplied by an ATB with appropriately certified CBT instructors. Use observed provider responsibility and approved practice site. General driving-instructor credential, registration of provider, licence grant and DVSA examination are separate services. Include actual in-course assessment as part of instruction. Do not treat proposed consultation changes as enacted. | unsd-cpc3-2025, dvsa-atb-authorized-training, dvsa-atb-course-delivery, dvsa-atb-practice-sites |
| full_course_all_elements | Five authorized instructional elements | Include attributable classroom, approved off-road site and supervised on-road teaching with all required in-course checks. Under the cited DVSA edition (§§4.6 and 4.12), each trainee must receive at least two hours of practical on-road riding in Element E, including experienced and repeat trainees. Verify actual riding time for that trainee across the same course, separating it from theory and other activity. Collect actual activity, vehicle use and energy by role for the inventory. The minimum establishes course eligibility. Each on-road group operates separately under one authorized instructor with no more than two trainees. Four trainees and two instructors travelling together form a nonconforming group. | dvsa-atb-course-delivery, dvsa-atb-practice-sites |
| complete_and_issue_once | Satisfactory completion and original handover | Link verified satisfactory completion of all applicable elements, Element E riding duration and separate-group conformity in every riding interval to the first valid original DL196. Under DVSA ATB Manual §5.10, the instructor who conducted Element E completes and signs the original for the ATB. Include original record production, delivery and identifiable supplied form media in the same period. End at first valid issue. Model treatment of physically used original media as a separate life stage where applicable. | dvsa-atb-course-delivery, dvsa-atb-dl196 |
| disjoint_assets_and_use | Own, shared, learner and supplied physical support | Include observed training-stage use of motorcycles, fuel or charge, approved site and room, clothing or helmet actually used, controlled paper, communications and supporting equipment. Attribute learner-supplied vehicle or kit only to in-course use, separately from provider-owned account or rental already bundled in delivery. Exclude attendee transport to the course and independent riding before or after it. | dvsa-atb-course-delivery, dvsa-atb-practice-sites, dvsa-atb-dl196, eu-pef-2021, itu-l1410-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| cbt_entry_theory | Course enrolment and opening instruction | required | Linked verified ATB course, trainee and opening activity | Record attributable enrolment, initial theory and the course linkage | One linked opening course record |
| cbt_approved_site_training | Approved-site off-road instruction | required | Actual instruction within approved practice scope and verified course progress | Measure learner/instructor vehicle and approved site use across covered practice sessions | One linked approved-site completion record |
| cbt_road_stage | Later theory and supervised road instruction | required | Linked later theory and Element E practical on-road training for the episode, with at least two actual hours of practical on-road riding per trainee under the cited edition | Record the Element E instructor and actual riding time per trainee. Measure actual preparation and road use separately by vehicle and course. | One verified satisfactorily completed course record |
| cbt_issue_original | First valid original DL196 issue | required | Verified satisfactory course and first valid original completed and signed by the authorized instructor who conducted Element E | Match the instructor and course to the signed first original and reconcile controlled stock and records | One complete trainee passage including original DL196 issue |
| cbt_shared_support | Course-specific materials and shared supporting services | required | Measured attributable provider, trainee or commissioned physical resources | Record disjoint actual facility, provider, protective kit, ICT and capital-stage shares | Physical exchanges attributable to each completed course |

Match the three internal record transfers by the same trainee-course episode and applicable edition and cancel them upon consolidation. Include atomic flows based on observed vehicles, settings and providers. Add material and independently evidenced fuels, direct emissions, materials or treatments where applicable and exclude stages already covered in a distinct supplied dataset.

### Process: Course enrolment and opening instruction (`cbt_entry_theory`)

#### Inputs

#### Outputs

##### Product flows

###### Linked CBT opening course record (`linked_cbt_opening_record`)

Pass the masked trainee-course enrolment and the initial linked theory record forward once.

- Selected flow: Linked CBT opening course record
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_entry` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_entry`
- Sources: `dvsa-atb-authorized-training`, `dvsa-atb-course-delivery`

### Process: Approved-site off-road instruction (`cbt_approved_site_training`)

#### Inputs

##### Product flows

###### Linked CBT opening course record (`received_cbt_opening_record`)

Match enrolment and opening work to the same supervised approved-site course lineage.

- Selected flow: Linked CBT opening course record
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_entry` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_entry`
- Sources: `dvsa-atb-authorized-training`, `dvsa-atb-course-delivery`

###### Unleaded motor petrol consumed in approved-site training (`offroad_petrol`)

Use observed actual approved-site fuel for instructor and learner vehicles separately recorded by role and grade and summed only where compatible. Use this volume identity for verified unleaded motor petrol received at the point of use. When the linked inventory requests m3, convert recorded litres using 1 L = 0.001 m3. Record the actual fuel blend and supplying process, and include supply and direct combustion coverage once.

- Selected flow: Petrol `1611d42e-3a3f-46ff-b994-466fa33ca65d`
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity from `cp_fleet_energy` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fleet_energy`
- Sources: `dvsa-atb-course-delivery`, `dvsa-atb-practice-sites`, `eu-pef-2021`
- Range: Provisional small petrol motorcycle off-road practice screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0.15
  - Upper: 1.8
  - Unit: L/engine-hour
  - Basis: one actual engine-on hour on a 50–125 cm³ learner motorcycle during supervised low-speed maneuvers. Provisional 0.15–1.8 L/h covers substantial idling through repeated stop-start; collect actual fuel and separate instructor, larger engines, hot standby and unrelated use.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Metered charging electricity for approved-site training vehicles (`offroad_charging_electricity`)

Attribute only actually observed electric-vehicle charging to the approved-site segment. Share a genuine common charge event across segments without counting facility charging twice.

- Selected flow: Metered charging electricity for approved-site training vehicles
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_fleet_energy` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fleet_energy`
- Sources: `dvsa-atb-course-delivery`, `dvsa-atb-practice-sites`, `eu-pef-2021`
- Range: Off-road charger session split check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: off-road vehicle charge electricity attributable within a mixed-use charger interval divided by independently metered AC charge-only electricity for all vehicles on the same charger circuit and interval. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

#### Outputs

##### Product flows

###### Linked CBT approved-site training progress record (`linked_offroad_completion_record`)

Transfer the observed off-road instruction and in-course progress record once, after the required stage is satisfactorily complete.

- Selected flow: Linked CBT approved-site training progress record
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_offroad` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_offroad`
- Sources: `dvsa-atb-practice-sites`, `dvsa-atb-course-delivery`

##### Elementary flows

###### Fossil carbon dioxide to air from approved-site training combustion (`offroad_tailpipe_fossil_co2`)

Report separately only for a verified petrol vehicle stage with valid measured or source-supported matching combustion quantities. Remove overlap where a supplied process already includes this emission. Use the selected flow for emissions to air with an unspecified compartment. Where project evidence identifies a specific air compartment, use a Tiangong flow that matches that compartment. This identity covers directly emitted fossil CO₂ in kg to unspecified air, ILCD category 1.3.4. Use a more specific compatible compartment where established and distinguish any biogenic component. Do not count direct emissions again if already included in the selected service.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_tailpipe` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tailpipe`
- Sources: `dvsa-atb-course-delivery`, `eu-pef-2021`
- Range: Provisional complete fossil petrol combustion factor screen for approved-site use
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 2.2
  - Upper: 2.55
  - Unit: kg CO2/L
  - Basis: one measured litre of unblended fossil motor petrol, with assumed density 0.72–0.78 kg/L and carbon mass fraction 0.84–0.88, assuming complete oxidation. The assumed endpoints give 0.72 × 0.84 × 44/12 = 2.2176 and 0.78 × 0.88 × 44/12 = 2.5168 kg CO₂/L. Expand those calculated endpoints to a provisional screening interval of 2.2–2.55 kg CO₂/L. Use a verified case-specific factor or measurement for the actual blend and operating regime.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

### Process: Later theory and supervised road instruction (`cbt_road_stage`)

#### Inputs

##### Product flows

###### Linked CBT approved-site training progress record (`received_offroad_completion_record`)

Match the approved-site instructional record to the same trainee and course episode before reconciling later teaching.

- Selected flow: Linked CBT approved-site training progress record
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_offroad` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_offroad`
- Sources: `dvsa-atb-practice-sites`, `dvsa-atb-course-delivery`

###### Unleaded motor petrol consumed during supervised road training (`road_petrol`)

Use observed actual road-training fuel, separate from approved-site use and other riding or commute. Reconcile actual blend and quantities. Use this volume identity for verified unleaded motor petrol received at the point of use. When the linked inventory requests m3, convert recorded litres using 1 L = 0.001 m3. Record the actual fuel blend and supplying process, and include supply and direct combustion coverage once.

- Selected flow: Petrol `1611d42e-3a3f-46ff-b994-466fa33ca65d`
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity from `cp_fleet_energy` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fleet_energy`
- Sources: `dvsa-atb-course-delivery`, `eu-pef-2021`
- Range: Provisional small petrol motorcycle road-duty screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 2
  - Upper: 7
  - Unit: L/100 vehicle-km
  - Basis: 100 actual on-road vehicle-km by a 50–125 cm³ learner motorcycle in normal solo riding or supervised stop–start training, using 0.02–0.07 L/km as a broad initial screening band. Treat lengthy stationary engine operation or other motorcycle classes separately.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Metered charging electricity attributable to supervised road training vehicles (`road_charging_electricity`)

For a verified electric-road session, use actual attributable metered charge and defined vehicle/power scope. Separate battery energy and source-side meter or actual evidenced loss within the charging boundary.

- Selected flow: Metered charging electricity attributable to supervised road training vehicles
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_fleet_energy` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fleet_energy`
- Sources: `dvsa-atb-course-delivery`, `eu-pef-2021`

#### Outputs

##### Product flows

###### Attested full CBT course completion record (`attested_full_course_complete`)

Transfer the verified all-element completion, actual Element E riding time per trainee and pseudonymized instructor link used for original first issue. Session attendance and completed training status are different records.

- Selected flow: Attested full CBT course completion record
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_road` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road`
- Sources: `dvsa-atb-course-delivery`, `dvsa-atb-dl196`

##### Elementary flows

###### Fossil carbon dioxide to air from supervised road training combustion (`road_tailpipe_fossil_co2`)

Allocate actual eligible road practice fuel emissions from the scoped vehicle record only once. Any material other pollutant or biogenic carbon flow is separately evidenced and identified. Use the selected flow for emissions to air with an unspecified compartment. Where project evidence identifies a specific air compartment, use a Tiangong flow that matches that compartment. This identity covers directly emitted fossil CO₂ in kg to unspecified air, ILCD category 1.3.4. Use a more specific compatible compartment where established and distinguish any biogenic component. Do not count direct emissions again if already included in the selected service.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_tailpipe` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tailpipe`
- Sources: `dvsa-atb-course-delivery`, `eu-pef-2021`
- Range: Provisional complete fossil petrol combustion factor screen for road-stage use
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 2.2
  - Upper: 2.55
  - Unit: kg CO2/L
  - Basis: one measured litre of unblended fossil motor petrol, with assumed density 0.72–0.78 kg/L and carbon mass fraction 0.84–0.88, assuming complete oxidation. The assumed endpoints give 0.72 × 0.84 × 44/12 = 2.2176 and 0.78 × 0.88 × 44/12 = 2.5168 kg CO₂/L. Expand those calculated endpoints to a provisional screening interval of 2.2–2.55 kg CO₂/L. Use a verified case-specific factor or measurement for the actual blend and operating regime.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

### Process: First valid original DL196 issue (`cbt_issue_original`)

#### Inputs

##### Product flows

###### Attested full CBT course completion record (`received_full_course_complete`)

Match the verified completion and Element E instructor with the completed and signed first valid original for that episode.

- Selected flow: Attested full CBT course completion record
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_road` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_road`
- Sources: `dvsa-atb-course-delivery`, `dvsa-atb-dl196`

###### DVSA controlled DL196 paper form set (`unused_dl196_controlled_form_set`)

Measure actual form stock used, including evidenced issued, retained and void material at its corresponding scope. Keep the actual copies and paper properties in the study rather than a fixed copy multiplier.

- Selected flow: DVSA controlled DL196 paper form set
- Flow property / unit: Number of items / form-set
- Amount rule: Attributable quantity from `cp_certificate` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_certificate`
- Sources: `dvsa-atb-dl196`, `eu-pef-2021`

###### Black document ink for physical certification (`certificate_record_ink`)

Include mass of ink actually used for the original issue only when observed and separately supplied. Keep preprinted stock and actual completion ink bounds distinct.

- Selected flow: Black document ink for physical certification
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `dvsa-atb-dl196`, `eu-pef-2021`

#### Outputs

##### Product flows

###### Completed Great Britain motorcycle compulsory basic training passage with first original DL196 issued (`first_valid_dl196_for_course`)

Record one anchored trainee-course passage at issue of its first valid original DL196 after the duration and signatory checks. Reconcile all verified sessions. A separately completed full retake has its own valid original; a duplicate is linked back without a new output.

- Selected flow: Completed Great Britain motorcycle compulsory basic training passage with first original DL196 issued
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_certificate`
- Sources: `dvsa-atb-course-delivery`, `dvsa-atb-dl196`, `dvsa-cbt-consultation-2026`

### Process: Course-specific materials and shared supporting services (`cbt_shared_support`)

#### Inputs

##### Product flows

###### Commissioned classroom occupancy for CBT (`physical_classroom_service`)

Record actual classroom occupation from delivered room services where separately supplied, using room area-time and matching included utilities or furniture. Teaching sessions across phases share this pool only once.

- Selected flow: Commissioned classroom occupancy for CBT
- Flow property / unit: Area-time / m²·h
- Amount rule: Attributable quantity from `cp_venue` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `dvsa-atb-course-delivery`, `eu-pef-2021`

###### Commissioned approved outdoor practice area occupancy (`approved_training_site_service`)

Use actual approved training-zone occupation and verified contracted area-time. Distinguish leased surfaces from ATB-owned site capital and unrelated shared activity.

- Selected flow: Commissioned approved outdoor practice area occupancy
- Flow property / unit: Area-time / m²·h
- Amount rule: Attributable quantity from `cp_venue` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `dvsa-atb-practice-sites`, `eu-pef-2021`

###### Metered noncharging venue electricity for classroom or practice support (`cbt_room_grid_power`)

Attribute actual support power on room/site meters with vehicle charging and supplied space services accounted for separately where observed.

- Selected flow: Metered noncharging venue electricity for classroom or practice support
- Flow property / unit: Energy / kWh
- Amount rule: Attributable quantity from `cp_venue` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `dvsa-atb-practice-sites`, `eu-pef-2021`
- Range: Noncharging venue meter reconciliation check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: CBT-attributed classroom or practice-support electricity on a shared venue circuit divided by the same-period independently metered circuit total less all separately measured training chargers and direct non-overlapping loads. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Petrol training motorcycle asset (`petrol_training_motorcycle_asset`)

Attribute observed petrol-fleet vehicle production and separately scoped lifetime stages to actual eligible practice use. Declare motorcycle or moped type and distinguish instructor, learner, own, rented and supplied roles without repeating any package stage.

- Selected flow: Petrol training motorcycle asset
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `dvsa-atb-course-delivery`, `eu-pef-2021`
- Range: Petrol motorcycle lifetime use check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: vehicle-hour/vehicle-hour
  - Basis: eligible petrol motorcycle operating hours assigned to this course cohort for one observed asset divided by that same asset’s positive documented full-life operating hours across all user roles and other use. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Battery electric training motorcycle asset (`electric_training_motorcycle_asset`)

Use observed distinct electric vehicle production or lifetime-stage shares with scope for traction battery included by a manufacturer or supplier. Do not double attribute batteries already present in a vehicle process.

- Selected flow: Battery electric training motorcycle asset
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `dvsa-atb-course-delivery`, `eu-pef-2021`

###### Replacement motorcycle tyre for the verified fleet (`separately_changed_training_tyre`)

Allocate actual replacement tyre production and verified related treatment stage where separate from fleet maintenance or vehicle packages. Use real lifespan and measured vehicle use, not a default tyre replacement interval.

- Selected flow: Replacement motorcycle tyre for the verified fleet
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `dvsa-atb-course-delivery`, `eu-pef-2021`

###### Mineral engine lubricating oil for actual training fleet servicing (`mineral_engine_lubricant`)

Conditional atomic lubricant for a verified material and maintenance record. Use the actual changed amount and compatible service interval without counting consumables already bundled in a vehicle maintenance supplier process.

- Selected flow: Mineral engine lubricating oil for actual training fleet servicing
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `dvsa-atb-course-delivery`, `eu-pef-2021`

###### Reusable motorcycle training helmet (`cbt_training_helmet`)

Model actual course use separately by ATB, instructor or learner ownership. Allocate only documented use against full life for each separately identified helmet.

- Selected flow: Reusable motorcycle training helmet
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_gear` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gear`
- Sources: `dvsa-atb-course-delivery`, `eu-pef-2021`

###### Reusable motorcycle protective training jacket (`cbt_training_protective_jacket`)

Attribute actual course garment use using its complete shared service life and only separate washing or treatment scope where observed. Do not assume all trainees hire clothing.

- Selected flow: Reusable motorcycle protective training jacket
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_gear` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gear`
- Sources: `dvsa-atb-course-delivery`, `eu-pef-2021`
- Range: Protective jacket matched lifetime-use check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: wear-hour/wear-hour
  - Basis: actual eligible course wear hours for a particular service jacket divided by documented positive full-life same-jacket wear hours including other rental and private users. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Training radio headset asset (`cbt_helmet_headset`)

Use actual instructor/trainee headset service and disjoint device lifetime or supply scope. Keep battery charging separate where not included and actual data exist.

- Selected flow: Training radio headset asset
- Flow property / unit: Number of items / item
- Amount rule: Attributable quantity from `cp_gear` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_gear`
- Sources: `dvsa-atb-course-delivery`, `itu-l1410-2024`

###### Uncoated paper for observed instruction handouts (`printed_classroom_instruction_paper`)

Use actual printed or issued training handouts or case forms observed at the provider. Separate DL196 controlled form sets and external supplier paper already included.

- Selected flow: Uncoated paper for observed instruction handouts
- Flow property / unit: Number of items / sheet
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `dvsa-atb-course-delivery`, `dvsa-atb-dl196`, `eu-pef-2021`

###### Hosted course documentation storage up to first issue (`observed_course_record_hosted_storage`)

Apply when digital case preparation or contemporary records are used. Evidence actual occupied storage and duration without treating a digital supporting record as the original issued certificate.

- Selected flow: Hosted course documentation storage up to first issue
- Flow property / unit: Storage-time / GB·h
- Amount rule: Attributable quantity from `cp_ict` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_ict`
- Sources: `dvsa-atb-dl196`, `itu-l1410-2024`

###### Asphalt practice surface asset (`cbt_site_asphalt_surface`)

Allocate separately documented owned or managed surface construction, maintenance scope or replacement only for an actual asphalt surface. The rented site service displaces repeated included asset burden.

- Selected flow: Asphalt practice surface asset
- Flow property / unit: Area / m²
- Amount rule: Attributable quantity from `cp_venue` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_venue`
- Sources: `dvsa-atb-practice-sites`, `eu-pef-2021`

###### Separately commissioned certified CBT instruction service (`commissioned_certified_instructor`)

Apply only when an actual separate provider is commissioned under the ATB to deliver documented approved training work. Record delivered instruction hours rather than money and remove overlapping venue, equipment or energy components.

- Selected flow: Separately commissioned certified CBT instruction service
- Flow property / unit: Duration / instructor-hour
- Amount rule: Attributable quantity from `cp_provider` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_provider`
- Sources: `dvsa-atb-authorized-training`, `dvsa-atb-course-delivery`, `eu-pef-2021`

#### Outputs

##### Waste flows

###### Discarded ordinary training paper sent to evidenced recycling (`cbt_document_paper_recycling`)

Measure actual discarded training paper sent to a documented recycling recipient. Separate retained paper, other waste and unresolved treatment. Controlled form disposal is separately checked.

- Selected flow: Discarded ordinary training paper sent to evidenced recycling
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_media` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_media`
- Sources: `dvsa-atb-dl196`, `eu-pef-2021`
- Range: Recycled ordinary training documents balance check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: documented dry ordinary CBT paper delivered to an identified recycler divided by grade-matched dry mass of ordinary CBT paper physically available for discard in that matched period from opening stock and new issues. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Retired training motorcycle tyre sent to documented treatment (`cbt_retired_tyre_treatment`)

Attribute measured waste tyre mass to actual verified treatment only if not already included in the fleet support or maintenance process. The linked waste identity covers end-of-life pneumatic rubber tyres actually collected at the receiving plant before treatment, measured in kg. Verify that condition and the actual treatment provider. Model separately the attributable collection transport only if outside the linked waste treatment inventory.

- Selected flow: Waste Tire `f24cbd06-38a5-47ec-8f7a-748a52bf9a88`
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity from `cp_assets` per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `eu-pef-2021`
- Range: Retired tyre lot dispatch reconciliation check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: matched kilograms of the eligible retired training tyre lot verified at the treatment facility inlet divided by independently weighed retired tyre lot from the corresponding training fleet ready for dispatch in matched condition, after non-tyre parts are removed. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| subdivide_observed_delivery | Instructor and learner duty by teaching stage | Subdivide resource pools by actual classroom, approved site, road and original issuance stage. Directly tag private supervised vehicle work, allocated shared instruction and observed dedicated site or document inputs. Separate lender and renter mode and learner-supplied or ATB-owned resources. If the same delivery is documented by ATB and an external supplier, reconcile one included exchange and disclose who owns each stage. | dvsa-atb-authorized-training, dvsa-atb-course-delivery, dvsa-atb-practice-sites, eu-pef-2021 |
| shared_physical_denominators | Group instruction, fuel and premises | Use a compatible physical driver for each shared pool, such as actual supported learner-hours sharing a single instructor, compatible working vehicle-hours or validated comparable mileage for measured energy, or actual occupied area-time for a venue. Collect the complete relevant group or period on the same basis, including other courses, uses and relevant idle/base loads. Use participant count only if active exposure and service are equivalent and observed. Do not use the consultation figures, licence counts or course price as a share. | dvsa-atb-course-delivery, dvsa-atb-practice-sites, eu-pef-2021, itu-l1410-2024 |
| incomplete_course_cohort | Unfinished and no-output work with period bridge | Keep actual eligible preparations, no-show resource use, withdrawals and unsatisfactory or absent first issue in a dated cohort ledger. Retain comparable closed no-output physical work in the declared service-family numerator. Bridge pending and multi-session activity without counting an output early. A verified distinct complete retake has its own lineage; prior unfinished efforts and certificate-only replacements do not form its extra outputs or duplicate the prior physical work. | dvsa-atb-course-delivery, dvsa-atb-dl196, dvsa-cbt-consultation-2026, eu-pef-2021 |
| asset_and_supplier_lifetimes | Vehicle, site, gear and ICT lifetimes | Attribute distinct manufacturing and relevant maintenance, replacement and end-of-life with the same physical-use driver during the actual case and over the complete useful life, including non-CBT and idle uses as applicable. Use actual consumed parts at net observable change, appropriate asset scope and separately documented treatment. If a lease, vehicle-use package or data service includes a stage, do not add the same production, energy or treatment again. | dvsa-atb-practice-sites, eu-pef-2021, itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_entry | cbt_entry_theory | ATB initial course activity and learner episode | Masked enrolment and instructor work log | Masked trainee/course key, ATB and instructor eligibility, actual opening theory, instructor preparation and participant work time, dates, session sequence and state | Match the first attributable preparation/enrolment and actual teaching record to the same distinct course. Track withdrawals and starts with no issue without assigning a completion. | item; instructor-hour; learner-hour | Each evidenced session/event or matching measured interval | First linked preparation or enrolment through initial instruction | Approved training body and documented actual teaching setting | per reference flow | Masked episode and provider/instructor authority with observed times |
| cp_offroad | cbt_approved_site_training | Approved-site instruction and active training resource use | Approved site, trainee and equipment time/usage log | Stage, site approval, occupation and observed hours, incomplete or continued state, instructor and learner vehicle role, actual training use and matching components | Record actual practice activity and attained course stage without training actions or route details. Match each session, physical driver and same-episode continuation; keep no completion from missing required segments. | item; vehicle-hour; km; m²·h | Each evidenced session/event or matching measured interval | Approved-site instructional phase and all related continuation sessions | Actual DVSA-approved practice location category | per reference flow | Approval and recorded actual vehicle and facility use |
| cp_road | cbt_road_stage | Theoretical preparation and actual supervised road delivery | Matched road training activity and all-element completion ledger | Pseudonymized trainee-course and instructor keys and instructor authorization, applicable guidance edition, session and distinct group IDs, actual starts and ends for each group and each membership or instructor change, actual group roster and participating trainee and instructor roles for each interval, actual per-trainee Element E riding time, separate theory and preparation time, vehicle roles, actual distance and energy evidence, repeat or incomplete state | Link satisfactory completion of all elements to the same course. Sum verified practical on-road riding time for each trainee across nonoverlapping Element E intervals in that course and verify at least two hours. Verify for each actual interval that one authorized instructor is responsible for no more than two trainees in a separate, distinct group. Two instructors riding with four trainees as one combined group fail this check. Record conformity or missing evidence by trainee-course and group interval. Retain attributable physical workload by role even when a session or course is failed, incomplete or pending verification. | item; instructor-hour; learner-hour; vehicle-hour; km | Each evidenced session/event or matching measured interval | Actual later theory through observed satisfactory whole-course completion | Approved teaching settings and defined broad road-use classification | per reference flow | All-element completion, per-trainee practical road time, and time-stamped group and membership records linking each trainee to the responsible authorized Element E instructor |
| cp_certificate | cbt_issue_original | First original DL196 and controlled media | Masked course certification and controlled form inventory ledger | Completed course key, first actual original and issue date, pseudonymized Element E instructor and original signatory keys and authority, linked amendments, supplied set type, retained, void, duplicate and disposal status | Verify that the authorized instructor who conducted Element E for the completed course also completed and signed its first valid original. Keep a distinct all-element retake separate and link replacement, invalid and duplicate forms to the original. Use actual controlled material consumption and keep real certificates in protected records. | item; form-set; sheet; kg | Each evidenced session/event or matching measured interval | First issue work and attributable original media lifecycle stages | ATB and authorized instructor with evidenced upstream form provider | per reference flow | Matched Element E instructor and first-original signatory, valid issue and actual form/retention/void balance |
| cp_fleet_energy | cbt_shared_support | Actual phase-specific vehicle use and energy | Vehicle-role use, tank balance or charger observation | Role/type/mass class, source fuel grade and blend or electricity, observed km and use-hour, allocation segment, opening/additions/closing fuel, metered supplied kWh and where measured, independently covered supplier energy | Use actual compatible fuel or electricity before attribution to a stage. Tag practice and road use and distinguish instructor and trainee vehicles. Reconcile shared charging and refuelling against full linked periods, including outside and idle use. Do not infer consumption from distance or syllabus time alone. | L; kWh; km; vehicle-hour | Each evidenced session/event or matching measured interval | In-course practical and instructional operation; compatible observation interval | Actual training fleet or separately verified provided vehicle and energy | per reference flow | Matched meter or material balance, actual vehicle category and no duplicated stage |
| cp_tailpipe | cbt_shared_support | Actual in-course vehicle direct emissions | Observed fuel/emission study and validated technology/phase coverage | Fuel type, fossil share or applicable factor material, engine/operation class, observed eligible L and units or direct mass, phase and supplier included process stages, and any evidenced air compartment | Use direct verified measurement or a case-compatible scoped combustion model with real factor and units. CO₂ mass covers fossil carbon only for this row. Preserve separately named relevant biogenic or other pollutants and non-exhaust wear where applicable. Do not duplicate downstream use already included by a provider dataset. | kg; L | Each evidenced session/event or matching measured interval | Actual operating period and equipment scope represented | Training venue or supervised road use, by broad class | per reference flow | Verified actual measurement or matching factor, clear separation of upstream supply and tailpipe boundary |
| cp_venue | cbt_shared_support | Classroom, approved area and energy | Physical site occupation and measurement record | Actual environment, compatible area and occupied hours, meter for noncharging load and declared zone, all users/idle periods, separate owner or commissioned facility stages and full-life surface use | Directly measure or allocate actual occupied area-time and compatible energy pools. Separate charging energy and bundled site service, and split actual surface if its distinct capital stages are included. No stage should use a generic legal minimum as a physical quantity. | m²·h; m²; kWh | Each evidenced session/event or matching measured interval | Actual site occupation, relevant meter period and verified useful-life interval for assets | Actual approved site, teaching space and documented supplier | per reference flow | Physical meter/occupation data, valid full-user base and site authorization |
| cp_assets | cbt_shared_support | Vehicle, battery scope, tyres and actual maintenance | Asset inventory, use, maintenance and retirement records | Actual vehicle class/role, eligible vehicle-hour or km, complete lifetime work and all use, relevant battery coverage, replaced tyre or lubricant quantities, actual treatment and supplier scope | Allocate separate manufacturing, service and retirement using measured or documented life activity and complete physical drivers. Match all learner and instructor vehicle resources. Reconcile separately replaced parts and operational energy against already included provider processes. | item; vehicle-hour; km; kg | Each evidenced session/event or matching measured interval | Actual teaching use and corresponding full use/maintenance/treatment lifetime intervals | Actual ATB fleet or separately supplied or personally owned but used in course | per reference flow | Asset-stage, life-use, complete denominator and actual treatment evidence |
| cp_gear | cbt_shared_support | Personal and supplied course equipment | Equipment inventory and observed role-specific usage | Helmet, clothing or communication device category, owner/supplier, measured wearing or device-use hours or gear sessions, full-life all-user use, maintenance and treatment scope | Record actual use and separate ATB-owned, student-supplied and rental service scope. Attribute distinct production, any actual maintenance and eventual treatment once over full service life. Track equipment not used separately and do not presume purchases. | item; use-hour; gear-session | Each evidenced session/event or matching measured interval | Observed course use and actual or substantiated comparable full lifetime | Actual provider, learner and rental equipment use | per reference flow | Use and ownership evidence with nonoverlapping service and actual duty cycle |
| cp_media | cbt_shared_support | Actual paper and document consumables and disposal | Issue and stock logs, printing and waste disposition | Actual media type and size/grammage, ink, usable and void input, retained/dispatched/returned/discarded unit, documented waste recipient and included external supply | Reconcile actual sheets or mass separately from form sets and completed outputs. Account for waste when discarded and record recycling only if documented. Keep another treatment or unresolved destination separately. | sheet; kg | Each evidenced session/event or matching measured interval | Course preparation to first issue and separately attributed original material treatment | ATB, verified supplier, recipient to the stated treatment scope | per reference flow | Measured paper/ink and stock or physical destination evidence |
| cp_ict | cbt_shared_support | Observed course record IT stage | Measured storage time and disclosed provider stage | Observed record storage GB and duration through first issue, operating time and matched period/region, supplier hardware or energy scope and all-user coverage | Use actual case-linked record storage occupation once. Preserve boundary of supporting digital records and original issued form. Do not infer exact market provider, device setup or later retention and duplicate record activities. | GB·h; h | Each evidenced session/event or matching measured interval | Actual supporting record storage through first valid issue | ATB or documented supplied record operator | per reference flow | Observed workload and independently stated provider scope |
| cp_provider | cbt_shared_support | Actual separately commissioned certified instruction | Provider scope and delivered instructional activity ledger | Certified instruction role, proof of authorized activity, matched instructor-hours and actual learner group, prior agreed included asset/site/energy stages | Link actual instructor service time to observed course phase. Apply whole-group workload where shared and deduct components already counted through ATB or venue records. Record an unresolved boundary where supplier scope is not separable. | instructor-hour; learner-hour | Each verified independent service appointment or measured interval | Eligible actual within-course training before first original issue | ATB and contracted instructor provider where applicable | per reference flow | Actual delivery proof, certification and disjoint stage coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_matched_course_issue | Completed trainee-course passages | N = the count of distinct eligible trainee-course keys in the cohort. For each key verify satisfactory completion of all required elements, at least two hours of actual Element E road riding under the cited edition, conformity of every riding interval with the separate group rule, and the first valid DL196 original completed and signed by the matched authorized Element E instructor. In every interval, verify one responsible authorized instructor with no more than two trainees in a distinct group. A combined group of four trainees with two instructors fails. Keep failed, incomplete and unresolved courses outside N and retain their attributable workload in the inventory. Count separately verified complete retakes and link continuations and additional correspondence to the same course. | Pseudonymized trainee-course keys and element completion, applicable DVSA edition, actual nonoverlapping ride intervals and per-trainee times, distinct group IDs, timed membership and instructor changes, trainee and authorized instructor roster per interval, and matched signatory and first-original issuance records | Resulting eligible original CBT course outputs, item | dvsa-atb-course-delivery, dvsa-atb-dl196, dvsa-cbt-consultation-2026 |
| fuel_charge_and_direct_emissions | Actual compatible vehicle energy and emissions | In the same vehicle and fuel-grade window, accountable tank use = opening fuel + verified additions − closing fuel − separately recorded withdrawals. Partition measured quantity into eligible practice/road and other use once, and treat unexplained losses separately. Charge attribution starts at the stated meter boundary and reconciles allocated charging, nontraining use, losses and shared noncharging loads. Fossil CO₂ = actual eligible combusted fuel × a verified scope-compatible fossil CO₂ factor if direct mass measurement is unavailable. Keep material intermediate values or other emissions unresolved when studies cannot establish them. | Tank, metered energy, role/phase workloads, fuel properties and actual factor or measurement scope | Eligible vehicle energy by route/role and disjoint direct emission quantity | dvsa-atb-course-delivery, eu-pef-2021 |
| certificate_media_balance | Actual controlled and ordinary form media | For matching medium, opening unused stock + external receipts = closing unused stock + net issues + disclosed residual. Match net issues into actually handed over, retained, in-use or discarded copies without duplication. Reduce issues for unused stock actually returned only if previously posted as an issue. If supported, observed sheet count × verified m² per sheet × g/m² / 1000 gives paper kg. A form set stays distinct from the completed training count. | Physical media and copy inventory, actual consumption and documented treatment | Material flow balance and unresolved physical media where relevant | dvsa-atb-dl196, eu-pef-2021 |
| allocate_actual_and_lifetime_shares | Matched site, training, provider and asset stages | Attributed exchange = distinct measured pool or lifecycle stage amount × eligible physical workload / total compatible physical workload across all uses. Use period-matched physical activity for routine exchange and full useful life for asset stages. Count actual m² × occupied h or GB × occupied h over disjoint periods. Define what remains outside the physical pool and reconcile unresolved residual before treating it as divisible. | Compatible full group or life workload, matched role/region/period and actual resource amount | Attributed category quantities with one role/stage ownership | dvsa-atb-practice-sites, dvsa-atb-course-delivery, eu-pef-2021, itu-l1410-2024 |
| cohort_use_bridge | No-output and multi-session activity | Within each comparable unit and scope, closed cohort physical use = opening work in progress + actual newly accrued activity − closing work in progress. Keep no-output eligible work in the terminal population numerator. Reconcile tracked prior-course work once, and do not shift replacement-only work from a previously qualified course to a separate valid retake. | Physical resource amount and same-course or verified distinct-course statuses by period | Comparable attributable physical cohort input | dvsa-atb-course-delivery, dvsa-atb-dl196, eu-pef-2021 |
| normalize_per_trainee_course | Per reference course and original issue | For each exchange, quantity per completed course = (reconciled direct physical quantity + nonoverlapping allocated quantity) / N. Require positive N and complete material coverage for the stated driving or charging, premises, grade/role and shared resource configuration. The reference amount is fixed at one item. Use no programme-level completion or duplicate ratio as a transfer factor. | Measured shared and direct resources and verified eligible output denominator | Attributable distinct exchanges per original eligible course completion | dvsa-atb-course-delivery, dvsa-atb-dl196, dvsa-cbt-consultation-2026, eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_completed_course | Distinct trainee episode and first-valid proof | Check the approved provider and satisfactory completion of all required elements. For actual Element E road riding, check each trainee’s duration against the applicable minimum and verify the distinct group, roster, authorization and time of every riding interval. Each group has one responsible authorized instructor and at most two trainees. Four trainees and two instructors riding as one group fail. Match the authorized Element E instructor to the first valid original signature. Record missing evidence as unresolved, withhold failed or unresolved courses from N, and keep their attributable physical workload. Retain the applicable guidance edition and use episode lineage to separate full retakes, continuations and duplicates. | Pseudonymized course completion and applicable edition, actual riding times, distinct group and interval identifiers with roster and instructor authority, and first-original signature linkage |
| quality_practical_energy | Actual vehicle and premises resource profile | Use actual type, fuel/charging, duty, supplier and approved-site phase. Distinguish measured values, documented zero, nonapplicable and open amounts. Measure or document separate learner/instructor work; no standard distance, energy, copies, materials or elapsed hours inferred from a law or the consultation. | Dated meter/stock/workload/source proofs and provider boundary data |
| quality_consultation_limit | Occurrence evidence and candidate version | The consultation cited internal DL196 returns when reporting repeated CBT by 77,000 learner riders from March 2023 to March 2025. Keep the report-level claim separate from actual eligible course output and do not update operative requirements with proposed revisions. The published percentage and certificate total cannot establish a study factor or independently verified cohort. | Topic 6 and footnote 7, operative manual and actual anonymized ATB records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference_gate | ATB course and original certificate | Verify one trainee and one distinct satisfactory all-element course under the approved ATB. Under DVSA ATB Manual §§4.6 and 4.12, require at least two hours of actual practical on-road riding for that trainee in Element E. For every riding interval verify the group ID, time, actual trainees and responsible authorized instructor. Each distinct group may have at most two trainees to one instructor. Four trainees and two instructors riding together as one group are ineligible, even if the aggregate ratio is 2:1. Under §5.10, link the authorized Element E instructor to completion and signature on the first valid DL196 original. Hold courses with missing evidence of riding time, group separation, instructor or trainee assignment, group size or signatory outside N until verified. Exclude nonconforming courses from N and retain attributable failed, incomplete and pending workload in the inventory. A retake requires its own fully completed course and first original. | dvsa-atb-authorized-training, dvsa-atb-course-delivery, dvsa-atb-dl196 |
| validate_stage_and_scope | Training resources and distinct regulatory service | Match three internal record transfers and actual opening, practical and road teaching, controlled first issue and attributable support. Check that supervised education differs from a formal licence exam or issue and from independent leisure practice. Verify actual learner/instructor vehicles, facilities and supplied service without requiring any road lesson specifics. | unsd-cpc3-2025, dvsa-atb-authorized-training, dvsa-atb-course-delivery, dvsa-atb-practice-sites, dvsa-atb-dl196 |
| validate_physical_pools | Measured capital, operating, paper and emissions | Reconcile role-tagged measured fuels, charging electricity and meters, chemical grade and stage emissions, actual paper stocks and destination, and road vehicle capital and gear by scope. Evaluate a physically comparable all-use and full-life denominator and remove overlap between suppliers, meters and use-phase processes. Note any materially unresolved exchange requiring collection. | dvsa-atb-course-delivery, dvsa-atb-dl196, eu-pef-2021, itu-l1410-2024 |
| validate_reported_repeats | Historical national report and study population | Verify consultation Topic 6 source and footnote 7, the timeframe and reported rider basis. Do not use the printed ratio or certificate count for the narrower denominator or case burdens. Reconcile observed unsuccessful, pending, resumed and separate retake statuses without generating a reference unit before actual qualifying issue. | dvsa-cbt-consultation-2026, dvsa-atb-course-delivery, dvsa-atb-dl196 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use the environmental inventory per trainee’s distinct completed Great Britain CBT course through first valid original DL196 issue in a downstream study of equivalent authorized training delivery. |
| allowed_use | Match the governing DVSA edition, scoped ATB cohort, road and off-road instruction, course and first-issue evidence, and measured vehicle, site and supplier boundaries. |
| excluded_use | Riding tuition instructions, independent exam, licence provision, personal riding, non-GB programme, replacement without training or broad extrapolation to all 92919 education |
| required_metadata | Course and instructor eligibility, case-era rule and route, completed passage and first valid original, provider, resource profile and compatible allocation denominator |
| required_quality_disclosure | Declare observed vehicle, energy, stage roles and completeness, supplier or learner boundary, unknown physical data, and treatment of no-output courses, duplicates and retakes |
| update_trigger | Effective change to approved course scope, issuer authority, DL196 process, fleet or site energy technology or material new first-issue and physical inventory evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Frozen UNSD original physical PDF p. 505. CPC 3.0 92919 explicitly includes training for motorcycle driving licences and distinguishes 92912 recreational instruction. |
| dvsa-atb-authorized-training | official_guidance | https://www.gov.uk/guidance/running-a-motorcycle-approved-training-body-atb/1-introduction | DVSA ATB Manual Chapter 1 introduction. Only appropriately certified instructors at authorized motorcycle ATBs deliver CBT; operator/oversight boundaries. |
| dvsa-atb-practice-sites | official_guidance | https://www.gov.uk/guidance/running-a-motorcycle-approved-training-body-atb/3-getting-your-site-approved-for-compulsory-basic-training-cbt | DVSA ATB Manual Chapter 3 §3.1 and associated practice-site approval context. Actual physical area and activity require study observations. |
| dvsa-atb-course-delivery | official_guidance | https://www.gov.uk/guidance/running-a-motorcycle-approved-training-body-atb/4-providing-compulsory-basic-training-cbt-courses | DVSA ATB Manual chapter 4 §§4.4–4.7 and 4.12. Five required elements and at least two hours of practical on-road training per trainee in Element E, including previously trained trainees. Physical inventory uses observed workloads. Section 4.12 also requires separate Element E groups of at most two trainees under one instructor. Combining four trainees and two instructors into a single group is ineligible. |
| dvsa-atb-dl196 | official_guidance | https://www.gov.uk/guidance/running-a-motorcycle-approved-training-body-atb/5-certificates-of-completion-dl196s | DVSA ATB Manual chapter 5 §§5.1, 5.3–5.10 and 5.16–5.19. Section 5.10 requires the Element E instructor to complete and sign the original. Use actual controlled form issue, stock, retained copies and duplicate status. |
| dvsa-cbt-consultation-2026 | official_guidance | https://www.gov.uk/government/consultations/improving-moped-and-motorcycle-training-testing-and-licensing/improving-moped-and-motorcycle-training-testing-and-licensing | 2026 government consultation, Topic 6 and footnote 7. Published observation reporting 77,000 learner riders repeated CBT from March 2023 to March 2025, from internal DL196 return evidence. Companion ratio and certificate count not used. |
| eu-pef-2021 | standard | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Corrected Recommendation 2021/2279 Annex I §§3.2.1, 4.4.3–4.4.4 and 4.5. Service unit, transport and capital boundaries and physical allocation; no actual course quantity adopted. |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 November 2024 §§7.2.3.5 and 7.3.3.9. ICT device, service and provider boundaries only; no prescribed ATB equipment or quantitative default. |
