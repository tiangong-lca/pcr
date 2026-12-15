---
pcr_id: pcr.community-social-and-personal-services.education-services.post-secondary-non-tertiary-education-services-technical-and-vocational
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Cork College of FET Horticulture 1 Post-Leaving Certificate programme

## 1. Scope and Applicability

Apply this PCR to the one-year full-time Horticulture 1 Post-Leaving Certificate (PLC) programme at Cork College of FET, Tramore Road Campus, Ireland. The identified course is SUSI CC35M2586 and leads to the QQI major award in Horticulture 5M2586 at NFQ Level 5. The Irish Department of Education and Youth classifies the PLC route at ISCED level 4. Apply CPC 3.0 subclass 92420 to this narrower vocational route because it supplies horticultural skills and supervised work practice following secondary education or approved equivalent or mature entry. NFQ level and a common award identifier do not determine the educational service category by themselves.

The provider describes horticultural instruction, nursery and glasshouse activity, and work placement under a qualified horticulturist. The QQI specification lists Work Practice 5N1433 among the required components. Verify the actual module offer, teaching and assessment edition, practical operations, learners and placement records for the modelled cohort. The provider's placement timing is an offered design and gives no actual learner hours. The college's May 2025 40th annual plant-sale event notice names staff and students of its horticulture course together. A learner account on the course page also describes bedding plants grown for an annual sale during a two-year horticultural experience. Use these as evidence for a shared teaching and sale route, with neither programme-specific output attribution nor sales quantities established.

Exclude Tramore Road Sustainable Food Production (SUSI CC35M2586A even where the major award is also 5M2586), NFQ Level 6 Horticulture 2, other specialist courses, standalone workshops and assessments, general post-secondary education and tertiary education. The output is occupational skill delivery. Distinguish the college's and hosts' independently supplied market plants, food, landscape services and commercial activity from any education-attributable activities or joint physical outputs.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.post-secondary-non-tertiary-education-services-technical-and-vocational` |
| classification_refs | CPC 3.0 92420, narrower Cork Tramore Road Horticulture 1 vocational PLC, ISCED 4 |
| covered_products | Full Horticulture 1 occupational pathway with actual required teaching, practical work, work practice and integrated assessment |
| excluded_products | Other courses, independent assessments and workshops, tertiary study, separately supplied market plants and commercial horticulture |
| representative_product | One complete programme delivery for one eligible learner |
| production_route | College-based theory and vocational practical learning, plant propagation and growing activity where supplied, supervised work practice and applied assessment |
| market_state | Delivered vocational post-secondary non-tertiary education |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivery of the full Cork Tramore Road Horticulture 1 PLC taught modules, required practical activities and supervised Work Practice with the programme's own assessment |
| How much | One delivered complete programme pathway for one distinct eligible learner |
| How well | Verify required actual taught and practical participation, placement work and the applicable integrated assessment, using the authorized module version and allowable documented equivalents. Record the assessment result and award separately. |
| How long or cycle | One actual full-time academic cycle, from attributable preparation through delivered work practice and assessment closure. Trace plant batches separately when part of their culture or use falls outside the cohort window. |
| reference_flow_link | `delivered_horticulture_pathway` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Complete delivered Cork Tramore Road Horticulture 1 pathway |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Provider and actual teaching sites, SUSI course and ISCED basis, applicable QQI and module version, cohort and delivery dates, actual work practice and assessment, linked plant batches and fate, actual shared plant facilities and utility points, independently delivered goods or services, complete allocation and asset life, missing data and uncertainty |

The count unit item corresponds to the native unit label Item(s) in the referenced unit group.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_horticulture_delivery` | Verified full pathway and work practice | Number of items | item | Count one pathway for each eligible learner with verified delivery and actual participation in the applicable taught and practical components, supervised Work Practice and the required integrated assessment over the declared cycle. Use authorised equivalent delivery and linked documented makeups only once. Neither the award count nor plants produced or sold establish a delivered pathway. |
| `measure_delivery_and_batch_time` | Learning and cultivation events | Time | min | Use actual class, practical, assessment and supervised host time. Distinguish a learner's participation from actual glasshouse occupation and batch conditions. Multiple learners can share one physical irrigation cycle or propagation task. Count its physical use once and preserve each learner's eligible participation separately. |
| `measure_batches_and_utilities` | Plant stock, media and water and energy | Count, mass, volume and energy | Item(s), kg, m3 and kWh | Identify actual species or cultivar where material, crop stage, site and dated batch events. Record plant counts on consistent stage and market form, media and waste by observed composition and physical quantity, and irrigation volumes and energy at matched boundary. Keep inputs, internal transfers and sold or treated outputs distinct. Use measured moisture or density for any required conversion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The Tramore Road provider has an approved one-year occupational PLC cohort for course CC35M2586 with a verified teaching, work practice and assessment plan. |
| starting_condition_role | Trace applicable classroom learning, practical preparation and production, supervised host activity and integrated assessment. Identify the actual school, shared glasshouse and host site boundaries and assign attributable cross-window or standby cultivation resources. |
| product_classification_scope | ISCED 4 Irish PLC vocational route serving the named horticulture course. Distinguish entry from secondary study or equivalent, FET specialist courses and any subsequent tertiary or professional pathways. |
| recursive_input_rule | Match school, glasshouse, commercial hosts and any contracted training, cultivation or treatment scope. Where a service dataset already includes metered energy, water, plant stock or capital, remove overlapping lower-tier exchanges. |
| upstream_dataset_requirement | Match plant stock, growing media and containers to material or physical forms, electricity and supplied heat to site and period, and nursery drainage, organic and packaging waste to actual receiving routes. Model source technology and condition by observed supply. |
| disclosure | Disclose cohort, actual curriculum and observed coverage, host roles, greenhouse site and seasons, batch and crop status, transfers, market contribution, utility and capital coverage and data quality. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `bound_instruction_and_assessment` | Taught learning, applied assessment and actual module requirements | Use the prescribed modules and practically delivered provision of the actual cohort, including required horticultural teaching and assessment preparation, attendance, actual delivery and feedback. Project or practical assessment activity may coincide with propagation or placement. Trace such resources once. Do not adopt all listed optional modules or all available school facilities as one learner's pathway. | `cork-horticulture1`, `qqi-5m2586` |
| `bound_actual_batches` | Glasshouse, nursery and outside tasks | Record actual plant propagation, growing and applicable assessment activity by batch, course, instructor and site. Distinguish glasshouse crops from outdoor nursery or field activity. A method possible on the site is insufficient evidence of actual material or plant protection use. Identify measured water, actual energy configuration and drainage and any material inputs from task and facility records. | `cork-horticulture1`, `qqi-5m2586` |
| `bound_work_practice` | Supervised Work Practice 5N1433 | Link assigned enterprise, agreed learning tasks, actual activity, qualified supervision and assessment to the eligible learner. Include separately documented nursery and landscape work for training and its actual supporting resources. Distinguish scheduled opportunity, a site visit, employee work, other routes and host baseline output. Include provider-arranged material travel only with verified itinerary and covered purpose, and keep bundled services separate. | `qqi-5m2586`, `cork-horticulture1` |
| `bound_plant_fates` | Batch output, shared sale and residues | Distinguish retained teaching plants, transferred stock, evidenced sale or external supply, gifts, plants consumed in teaching, crop mortality, discarded material and unknown fate. Use confirmed transaction and batch custody before assigning any sold plant or other separately supplied product. A shared event notice is evidence of a route and establishes horticulture faculty context only. Course-specific attribution requires batch and participation records. | `cork-horticulture1`, `cork-plant-sale-2025` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `plc_delivery` | Taught horticulture modules and pathway delivery | required |  | Determine eligible teaching and assess actual delivery across required modules and work practice. | 1 item |
| `instructional_batches` | Teaching propagation and growing batches | required |  | Trace actual batch inputs, outdoor or protected growing and associated practical assessment. | Per reference flow |
| `enterprise_practice` | Supervised workplace practice and host contribution | required |  | Link the learner and verified tasks and distinguish independent nursery and landscape work. | Per reference flow |
| `batch_fates` | Plant retention, sale, onward transfer and waste | conditional | Record actual batch fates from nursery or practical exercises. | Reconcile batch counts and route-specific material handling and distinguish sale and non-sale outcomes. | Per reference flow |
| `glasshouse_services` | Shared glasshouse and campus utilities | required |  | Reconcile actual site, metering and shared utilization for protected growing and school activities. | Per reference flow |
| `horticulture_assets` | Shared horticulture estate over service life | conditional | Include the relevant documented capital phases under the declared capital boundary. | Assign lifetimes and boundaries across site operators, programmes and growing activities. | Per reference flow |

### Process: Taught horticulture modules and pathway delivery (`plc_delivery`)

#### Inputs

##### Product flows

###### Uncoated copy paper for delivered horticulture classes and assessment (`horticulture_classroom_paper`)

Use confirmed drawing sheets, instruction and assessment print by actual issue and activity. Attribute shared batches once and distinguish reused stock or electronic submission. Apply the linked identity only to confirmed uncoated copy paper in kg at the paper plant boundary. Document the actual paper grade and include delivery separately when it is outside the supply dataset. Track any other material print substrate separately.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_path`
- Sources: `cork-horticulture1`, `qqi-5m2586`

#### Outputs

##### Product flows

###### Complete delivered Cork Tramore Road Horticulture 1 pathway (`delivered_horticulture_pathway`)

Count the distinct eligible learner once after full verified taught, practical, Work Practice and assessment delivery and actual participation. A qualification decision and plant production are recorded separately.

- Selected flow: Complete delivered Cork Tramore Road Horticulture 1 pathway
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `collect_path`
- Sources: `ireland-plc-isced4`, `susi-horticulture1`, `cork-horticulture1`, `qqi-5m2586`

### Process: Teaching propagation and growing batches (`instructional_batches`)

#### Inputs

##### Product flows

###### Horticultural seed issued for an observed propagation batch (`horticulture_propagation_seed`)

Apply only if the actual propagation stock contains seed. Separate by observed species and grade, use measured issue net of returns and document other propagule, mother plant or liner transfers individually.

- Selected flow: Horticultural seed issued for an observed propagation batch
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_batches`
- Sources: `cork-horticulture1`, `qqi-5m2586`

###### Growing medium supplied for an observed teaching batch (`horticulture_growing_medium`)

Establish actual mix, supply form and wet or dry basis from matched documents and measurements. Include identifiable supplier formulations as individual products and treat internal reuse as a transfer. No composition is assumed.

- Selected flow: Growing medium supplied for an observed teaching batch
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_batches`
- Sources: `cork-horticulture1`, `qqi-5m2586`

###### Live horticultural seedling liner supplied to an actual training batch (`horticulture_seedling_liner`)

Record each purchased or separately sourced nursery seedling in the size and state received. Match internal transfers without creating the supplied liner again from the same nursery batch.

- Selected flow: Live horticultural seedling liner supplied to an actual training batch
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_batches`
- Sources: `cork-horticulture1`

### Process: Supervised workplace practice and host contribution (`enterprise_practice`)

#### Inputs

##### Product flows

###### Grid electricity attributable to verified nursery work practice (`host_practice_electricity`)

Include observed practical equipment or host support loads only where matched to the assigned training. Record dedicated and residual shared load separately. Keep owner production and work of other learners and employees distinct.

- Selected flow: Grid electricity attributable to verified nursery work practice
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_host`
- Sources: `cork-horticulture1`, `qqi-5m2586`, `eu-pef-2021`
- Range: Nursery practice matched meter check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: verified enterprise practice electricity allocated to learners using specific equipment or zones divided by positive independently metered same-interval load of the matched nursery zone after independent commercial machinery uses are removed. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

### Process: Plant retention, sale, onward transfer and waste (`batch_fates`)

#### Outputs

##### Product flows

###### Bedding plant delivered in a verified sale from a teaching-linked batch (`verified_market_bedding_plant`)

Use only as a separately tracked marketed joint output after checking plant identity, batch, grade, sale quantity and delivery. Report the actual whole plant count independently of burden allocation and pathway count. The college-wide event does not identify plants from this course.

- Selected flow: Bedding plant delivered in a verified sale from a teaching-linked batch
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_fates`
- Sources: `cork-horticulture1`, `cork-plant-sale-2025`

##### Waste flows

###### Separated discarded plant biomass from a verified training batch (`discarded_training_crop_biomass`)

Use observed mass and actual receiving route for separated crop losses and discarded biomass. Record moisture basis, soil or media contamination and retained stock separately. Composting is represented only when documented.

- Selected flow: Separated discarded plant biomass from a verified training batch
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_fates`
- Sources: `cork-horticulture1`

###### Separated spent growing medium discarded from instruction (`discarded_growing_media`)

Track actual medium condition, mass basis and treatment by recipient. Transfer reusable medium between batches as retained material without a waste or new purchased exchange.

- Selected flow: Separated spent growing medium discarded from instruction
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_fates`
- Sources: `cork-horticulture1`, `qqi-5m2586`
- Range: Growing-media dry-solids fate check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: dry mass of discarded matched growing medium after separating newly added roots and contaminants divided by documented beginning plus issued and transferred-in growth-medium dry solids available in the same batch, including separately measured medium additions. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Collected glasshouse drainage sent to wastewater treatment (`glasshouse_drainage_to_treatment`)

Use a verified outlet and measured or reconciled treatment-bound water only when this route applies. Internally recirculated irrigation water does not leave the system. Record discharge to a different recipient separately and only on actual evidence.

- Selected flow: Collected glasshouse drainage sent to wastewater treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_fates`
- Sources: `cork-horticulture1`, `eu-pef-2021`

### Process: Shared glasshouse and campus utilities (`glasshouse_services`)

#### Inputs

##### Product flows

###### Mains water supplied for glasshouse irrigation (`glasshouse_mains_irrigation`)

Include only when utility evidence confirms this source. Record actual inflow, local or reused supply separately, and the appropriate batch and site period. Do not sum recycled water passes as fresh water withdrawn.

- Selected flow: Mains water supplied for glasshouse irrigation
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_utilities`
- Sources: `cork-horticulture1`, `eu-pef-2021`
- Range: Mains irrigation withdrawal subset check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: m3/m3
  - Basis: fresh mains water allocated to the applicable study glasshouse irrigation zone divided by positive independently metered fresh mains inflow to that supply circuit in the same irrigating period, excluding recirculated or internally recovered volume. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Grid electricity supplied to the shared glasshouse (`glasshouse_grid_electricity`)

Record actual meter supply and physical loads. Check climate, circulation, irrigation and any lighting by end-use and operating state. Subtract already assigned meter quantities before sharing across users and batches.

- Selected flow: Grid electricity supplied to the shared glasshouse
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_utilities`
- Sources: `cork-horticulture1`, `eu-pef-2021`
- Range: Shared glasshouse electrical pool check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: horticulture teaching grid electricity attributed from a shared glasshouse feeder divided by the same feeder’s independently metered total in the same weather and operation interval less separately modelled heater and unrelated circuits. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Purchased delivered heat supplied to the glasshouse (`glasshouse_purchased_heat`)

Activate only with a verified separately purchased heat service and delivery meter or equivalent contract quantification. If the site instead runs its own heating, record the actual separate energy inputs and releases as applicable and do not add this purchased heat exchange.

- Selected flow: Purchased delivered heat supplied to the glasshouse
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_utilities`
- Sources: `eu-pef-2021`
- Range: Delivered glasshouse heat-pool check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kWh/kWh
  - Basis: study-zone heat attributed from a separately delivered common heating loop divided by the positive independently recorded thermal kWh on that same delivery loop and interval after direct other-zone allocations. Calculate only for a matched positive pool after excluding meter overlap.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `eu-pef-2021`

###### Grid electricity for Tramore Road horticultural classrooms (`college_classroom_electricity`)

Use separately traceable college room electricity quantities and actual teaching or assessment use from matched room and meter records. Keep commercial host and glasshouse electricity out of this meter share.

- Selected flow: Grid electricity for Tramore Road horticultural classrooms
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_utilities`
- Sources: `cork-horticulture1`, `eu-pef-2021`

### Process: Shared horticulture estate over service life (`horticulture_assets`)

#### Inputs

##### Product flows

###### Glasshouse structure used by Tramore Road horticultural teaching (`shared_glasshouse_asset`)

Identify the actual structure, ownership and physical configuration with the relevant component or asset inventory. Use its full-life area-time or otherwise justified physical driver across all uses. Allocate repairs, replacement and disposal only as separate uncovered stages.

- Selected flow: Glasshouse structure used by Tramore Road horticultural teaching
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `collect_assets`
- Sources: `cork-horticulture1`, `eu-pef-2021`

### Applying the inventory

Activate an exchange only with evidence of actual activity and distinct physical resource use. Add other material growing inputs, containers, energy, transport and releases from records of verified purpose, supplied form, measurement basis and treatment. Faculty sale and facility descriptions provide no quantity or destination proxy.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_educational_tasks` | Programme, training hosts and other users | Assign distinct teaching, assessment, propagation and supervised work-practice activities directly from actual tasks and meters first. Separate school, glasshouse and enterprise roles, distinct programmes and host routine commercial work. For mixed events, share only the remaining attributable pool using measured batch inputs, task equipment duty, nursery bed-time or another causal physical driver. Include all users and label unsupported shares as gaps. | `cork-horticulture1`, `qqi-5m2586`, `eu-pef-2021` |
| `allocate_market_and_training` | Sold plants, external supply and service activities | Separate documented teaching-only and commercial-only tasks and quantities before joint treatment. Require batch identity and an observed market release or another documented external delivery, with count, grade, date and handover. If burdens remain genuinely shared, use a physical causal basis such as directly attributable inputs, batch-specific served area-time within a compatible climate zone, equipment duty or separately observed incremental resources. Reconcile all shares. Do not infer that labelled market plants or a charity event were sold or yield an automatic avoided production credit. Withhold a complete result when material separation cannot be established. | `cork-horticulture1`, `cork-plant-sale-2025`, `eu-pef-2021` |
| `allocate_stocks_by_batch` | Tracked stock, teaching use and loss | Distinguish resale and supplied stock from the fraction retained or consumed in learning. Carry remaining live plants or reusable material with prior accumulated stages where appropriate. Link crop transfers over reporting periods or to a different course with the same lot and record receiving responsibility, state and remaining use. Keep physical plant fates independent of environmental burden allocation. A repot, loss or internal transfer creates no additional output of teaching or marketed plants. | `cork-horticulture1`, `cork-plant-sale-2025`, `eu-pef-2021` |
| `allocate_shared_glasshouse` | Glasshouse heat, irrigation and electricity | Start with meters attributable to actual batch or duty. For common equipment and shared climate control, use time-matched zone measurements and served area for heat or light, observed duty for pumps or fans and measured delivered water for irrigation. Account for shared climate operation outside class hours, dormant batches, reserve capacity and other users and properties. Remove separately metered end uses before residual allocation. Match recirculation, tanks and discharges to the appropriate boundaries and retain justified idle or unassigned shares. | `cork-horticulture1`, `eu-pef-2021` |
| `allocate_full_life` | Glasshouse, campus and enterprise capital | Include materially relevant documented capital stages under the chosen study method. Allocate actually used long-lived structures, common plant, equipment or verified packaging assets over complete service lives using the physically appropriate area-time, device duty or reuse cycles. Include historical and supported future uses, other users, spare capacity, downtime and replacement. A lease duration, annual fee or single crop window cannot establish asset life. Keep maintenance, utilities, reused components and final treatment only once across owner, host and training inventory. | `cork-horticulture1`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_path` | `plc_delivery` | Complete pathway, taught and assessment use | Authorized course, timetable and cohort-stage record | course ID and module version, eligible learner key, starts and actual classroom and practical intervals, placement and assessed participation, attendance, deferral, transfer and withdrawals, method, print issue and stock | Reconcile stage participation by pseudonymous identity, course, site, actual dates, verified host events and integrated assessment. Reconcile nonduplicated taught and practical events, track unsuccessful and partial delivery and retain supported actual stock and paper quantities. | item, min and kg | Per learner episode, stock event and programme close | Whole actual academic year and linked preparation and closure | Tramore Road campus and verified delivery and host spaces | per reference flow | Verified actual module, work practice, assessment records and stock matching |
| `collect_batches` | `instructional_batches` | Propagation, growing and actual crop stock | Plant batch record, purchases and tasks, issue and returns, harvest and stage counts | batch ID, site, crop identity and received form, opening stock and propagation transitions, timing and area, actual substrate and consumables, moisture or media grade, irrigation and other actual resource use, movements, losses and closing stock | Join actual tasks and meters to cultivation batch and programme. Distinguish growing space and shared work or student events, measured or counted stock, seedling emergence and verified transfers and reuse. Verify supply form and site separately. | min, kg, Item(s), m2 and m3 as applicable | By propagation and batch transition and stock closure | Actual crop cycle and relevant cohort overlap with carryover | Verified glasshouse, nursery or outdoor teaching location | per reference flow | Actual task, documented stock and supplier basis and measured utilities |
| `collect_host` | `enterprise_practice` | Verified work practice and host resource contribution | Placement agreement, supervised task record, evidence of participation and enterprise resource log | learner and cohort, qualified supervisor, actual task, place and time, assessment and interruption, regular commercial task and documented release, shared and actual resource activity, verified trips, equipment and site boundaries | Trace host and school worksheet or logs to each delivered learner and actual activity. Establish attributable supervision and dedicated practice, exclude activities independent of teaching and allocate only defensible joint loads. Record procured transport with verified mode and passenger-distance or agreed native unit when material. | min, kg, kWh, m3 and person-km where applicable | Per supervised shift, task and allocation interval | Actual assigned placement and linked records, not planned calendar only | Each actual enterprise, other approved sites and any transport | per reference flow | Matched attendance, training records and actual task or procurement measurements |
| `collect_fates` | `batch_fates` | Plant retention, external output and actual residue route | Dated stock, transfer and sale record plus outgoing or drainage receipt | batch and recipient, market unit grade and actual transfer, sold or provided status, quantities, plant biomass and media moisture, soil contamination, retained material, water classification and route, opening and closing balances, verified handling | Follow the stock from preparation, transfers and market release or waste. Validate actual quantities and timing, and distinguish physically sold from listed or kept for learning and on-site recycling from an external treatment flow. | Item(s), kg and m3 | Per lot, stock count date, sale event or waste handover | Production and growing intervals, closing or carryover and documented recipient | Actual college, glasshouse and enterprise site and recipient facilities | per reference flow | Inventory concordance, confirmed actual sale or transfer and treatment documentation |
| `collect_utilities` | `glasshouse_services` | Glasshouse and school utilities and climate | Meter and contract records, actual site use logs and water balance | site, meter lineage, supply and technology, calibration, dates and weather, observed electricity duty and heat delivery, water source and recirculation, zones and area, time, all users and crop stages, outlets and drainage or retained water | Reconcile utility quantities at site and affected end uses and record observed common plant and reserve. Distinguish supplier from user controlled equipment and match water routes to the actual stock and treatment and baseline. Use documented direct measurements first. | m3, kWh and served area-time | By meter interval, operating state and each bill close | Actual batch, idle and teaching use calendar in the modelled periods | Distinct classroom, glasshouse zones and shared supplier or owner boundaries | per reference flow | Bills and end-use reconciliation, zone and equipment state, actual supplier heat configuration and physical water route |
| `collect_assets` | `horticulture_assets` | Attributable estate, structure and equipment phases | Asset or lease inventory, physical description, operations and retirement | asset ID, actual structures and materials, controlled area and customers, hardware condition and full life, maintenance and replacement, all users and observed and forecast use and idle, ownership and actual disposition | Use technical inventory and documented lifetime operating records or credible forecast. Reconcile full lifetime and shared physical driver, remove any phase already modelled with bought cultivation, heating or site service. | Item(s), kg, m2 or use-hours on the matching basis | On asset or contract change and inventory closure | Full elapsed and supported expected remaining useful life | Actually used campus, hired glasshouse and verified host equipment | per reference flow | Actual structure and technical identity, service records and use coverage and fate |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `derive_pathway_count` | Verified curriculum coverage and complete delivery count D | Reconcile authorized registrations, actual starts, participation in delivered modules and required practical activities, Work Practice attendance and assessment, withdrawals, interruptions, transferred activity and deferred or independent reassessments. Count a distinct learner only once when the required education activities and applicable assessments were delivered and actually attended or completed. Include a transfer or authorized substitute only with matched delivery scope and physical boundary evidence. Keep D independent of results, award and plant activity totals. | Validated individual course stage, practice and assessment observations | Deduplicated verified complete delivered pathways D in item | `susi-horticulture1`, `cork-horticulture1`, `qqi-5m2586` |
| `close_batch_counts` | Live plant stock by stage and custody | For each consistently counted plant stage, reconcile opening live stock plus documented inward transfers and new eligible entries to closing stock, actual sold and other outward transfers, use in instruction and verified losses. Code stage transitions using linked lot IDs and reconcile outgoing versus incoming transfers once. Distinguish units of seed or liner from plants reaching a market grade. Do not force a direct count balance across germination, division or replacement without observed transitions. Report physical plant output independent of burden shares. | Opening, propagation and stage records, custody ledgers and actual next use | Stage-specific observed stock, loss and handover quantities | `cork-horticulture1`, `cork-plant-sale-2025` |
| `close_physical_supplies` | Growing media, water and residues | Match receipts and opening stock to actual net issue, documented transfer, loss and closing stock under the same mass and moisture basis. Keep installed, retained, reused and discarded quantities distinguishable. For water, reconcile observed separately supplied inflows and opening storage to closing stock, discharge, consumed or evaporated water and other measured or supported fates. Treat contained plant moisture and reused water consistently and do not multiply makeup water by circulation passes. Distinguish no material use from unresolved records. | Procurement, meters, measured stock and media moisture, actual routes and quantity evidence | Reconciled material, water and material-specific waste quantities | `cork-horticulture1`, `qqi-5m2586`, `eu-pef-2021` |
| `allocate_common_pools` | Shared activities and lifetime stages | Subtract distinctly measured allocations from each physically matched pool. Multiply residual quantity by the eligible attributable driver share of the whole driver covering all users, including corroborated idle or residual roles. Apply the eligible share of complete useful-life device time, covered area-time or validated use cycles to each relevant physical capital phase. Maintain weight, count, heat, electricity and water in their native compatible units. Reconcile both period and lifetime totals without adding commercial counts to D. | Reconciled measured quantities, physical drivers, stock flows and asset phase evidence | Physically attributed resource quantities and matched residual shares | `cork-horticulture1`, `eu-pef-2021` |
| `normalize_horticultural_plc` | Applicable cohort exchange quantities and D | Sum separately identified physically compatible exchanges across full cohort preparation, actual teaching, work practice and final assessment. Include associated cancellation, repeated work, withdrawals and idle or closed-period resources where incurred and attributable. Use normal cultivation and cohort windows with actual stock transfers across periods. Divide eligible attributable totals by the same checked positive whole D. Do not substitute crop batches, certified completions or seats. Disclose partial supply and unknown site or market scope before comparing results. | Attributable cohort and linked batch quantities, reconciled scope and D | Physical quantity per complete Horticulture 1 pathway | `cork-horticulture1`, `qqi-5m2586`, `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `verify_route_and_classes` | Curriculum, entrant and delivery evidence | Use the actual complete curriculum and scoped work practice, tied to the specific PLC and cohort. Release aggregate anonymized counts for delivered participation and retain distinct cohort outcomes. Confirm that a student shown in a horticulture programme or event is not assumed to belong to Horticulture 1. | Authorized provider records and assessments, enrolment, actual delivery and site logs |
| `verify_physical_plant_record` | Stock, utility and operator decisions | Disclose source measurement, presence or absence of material parts and their actual grade or scope. Explain physical allocations, seasonality and unexplained batch or utility splits. Evidence of a plant sale announcement cannot prove cultivar, receipts, quantity, production or disposal. | Batch event, stock movement, meters and actual receiver or use record |
| `confirm_estate_and_commercial` | Shared premises, commercial operation and capital | Check only actual supplied facilities, independent crop and landscape services and market data. Document ownership, user groups, phase coverage, geography, interval, expiry or replacement and sensitivity for shared attribution drivers. Confirm that missing material measurements are abstract limits rather than used as zeroes. | Provider and use diaries, contract and supplier meter data, allocation and life record |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `check_named_plc` | Course and level applicability | Require exact Horticulture 1 school, course identity and occupational PLC, verified ISCED 4 and actual academic year delivery with applicable placement and assessment evidence. Reject Sustainable Food Production under CC35M2586A, Horticulture 2, short courses, general post-secondary non-tertiary education, tertiary study and standalone testing. Do not infer ISCED from the NFQ level. | `unsd-cpc-92420`, `ireland-plc-isced4`, `susi-horticulture1`, `cork-horticulture1`, `qqi-5m2586` |
| `reject_invalid_pathway_count` | Cohort and functional denominator | Reject missing, zero, negative, fractional or non-finite D and unsupported participation or stage gaps. Reject counts based only on trainees registered, placement arranged, qualifications awarded, long-term host production or public plant sale. Require documented transfer and approved alternative and cohort reconciliation before counting as complete delivery. | `cork-horticulture1`, `qqi-5m2586`, `cork-plant-sale-2025` |
| `reject_physical_or_allocation_error` | Plant fates, markets, water and utility burden | Reject unresolved stock discrepancies, undifferentiated sale and retained plants, duplicate flows, unverified waste destination, unsupported co-product credits and materially unknown metering or commercial boundaries. Reject shares outside zero to one and incompatible, nonpositive or non-finite complete driver totals. A partial verified subinventory must be identified as partial. | `cork-horticulture1`, `cork-plant-sale-2025`, `eu-pef-2021` |
| `check_equivalent_education_and_estate` | Product use and comparability | Compare only programmes with verified equivalent complete occupational delivery, the same education counting and actual role and assessment, and materially consistent batch, hosted practice, resource, disposal and seasonal site attribution. Disclose scope or coverage differences separately. Do not interpret a per-pathway inventory as horticultural output or student success. | `unsd-cpc-92420`, `cork-horticulture1`, `qqi-5m2586` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Environmental inventory for the delivered Cork Tramore Road Horticulture 1 vocational education pathway |
| allowed_use | A documented cohort in the named programme with equivalent modules, practice, assessment, use of school and host resources and identified plant fates |
| excluded_use | Independent sale plants, unrelated college and host activities, next-level training, general preparation or educational outcomes |
| required_metadata | SUSI programme and curriculum version, sites and seasons, required work and assessment evidence, cohort D, school and commercial fates, resource and waste boundaries and lifetime source |
| required_quality_disclosure | Measured and estimated data, source and physical quantity coverage, unknowns and actual zeroes, relevant lifetime and shared allocation sensitivity |
| update_trigger | Programme, plant and seasonal cycle, estate and meter arrangement, delivery mode, host participation, handling or market arrangements change |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-92420` | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), June 2025, pp. 502–503 | Vocational post-secondary non-tertiary education and adjacent subclasses |
| `ireland-plc-isced4` | official_guidance | [Ireland Department of Education and Youth, Education at a Glance 2025 briefing note](https://assets.gov.ie/static/documents/f49f8c57/Education_at_a_Glance_OECD_Indicators_2025__Briefing_Note.pdf), PDF p. 18, §11, ISCED coding | Irish PLC at ISCED 4, distinct from Higher Certificate tertiary education |
| `susi-horticulture1` | official_guidance | [SUSI, Cork College of FET Tramore Road approved PLC courses](https://www.susi.ie/eligibility-criteria/approved-courses/-plc-students-approved-centres-and-courses/cork/cork-college-fet-tramore-road-campus-/), Horticulture 1 and Horticulture 2 and Sustainable Food Production rows | Exact CC35M2586 identifier and distinct CC35M2586A route and level 6 programme |
| `cork-horticulture1` | official_guidance | [Cork College of FET Tramore Road Campus, Horticulture 1](https://tramoreroadcampus.ie/our-courses/environment-horticulture/horticulture-1-horticulture/), Introduction, Entry Requirements, Duration, Certification, Course Content and Special Features | Actual named programme, offering and supervised work practice and practical facilities, with cohort use subject to records |
| `qqi-5m2586` | official_guidance | [Quality and Qualifications Ireland, Certificate Specification Horticulture 5M2586](https://qsdocs.qqi.ie/sites/docs/AwardsLibraryPdf/5M2586_AwardSpecifications_English.pdf), PDF pp. 1–3 | NFQ 5 vocational award and applicable components including mandatory Work Practice 5N1433 |
| `cork-plant-sale-2025` | official_guidance | [Cork College of FET Tramore Road Campus, 40th Annual Plant Sale](https://tramoreroadcampus.ie/tramore-road-campus-40th-annual-plant-sale/), May 2025 event notice | Shared horticulture faculty sale context, without cohort or transaction evidence |
| `eu-pef-2021` | official_guidance | [European Commission Recommendation (EU) 2021/2279, PEF Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), §§4.4.3, 4.4.4 and 4.5, PDF pp. 54, 59 and 87 | Generic transport, conditional capital relevance and physical allocation. No Irish programme coefficients. |
