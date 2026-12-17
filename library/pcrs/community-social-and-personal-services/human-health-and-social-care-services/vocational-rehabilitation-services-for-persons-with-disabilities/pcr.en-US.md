---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.vocational-rehabilitation-services-for-persons-with-disabilities
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Vocational rehabilitation services for persons with disabilities

## 1. Scope and Applicability

The complete UN category is vocational rehabilitation for persons with disabilities where the social assistance component is predominant. The note explicitly excludes vocational rehabilitation where education predominates. This PCR covers the whole qualifying function across providers, brands, disability/functional needs and actual delivery settings; neither one diagnosis, one course nor an assistive-device model defines it. Record why the actual service has a predominant social-assistance vocational-rehabilitation function, using purpose, responsible tasks/roles and delivered support, rather than assuming a numerical threshold or relying on a service label. Uncertain mixed functions require review. [unsd-cpc3-2025]

Actual needs may concern entering, returning to, retaining or progressing in work. The ILO workplace code gives broader context for individualized assessment, rehabilitation, technical advice, accessible information, work/task/equipment or schedule adjustments and cooperation with the worker. Such functions enter F only if actually delivered within this UN social-assistance-predominant category; they are not mandatory stages or proof that every person needs an equipment adjustment. Actual assessment, supported skill/work-capacity practice, adaptation work and bounded work-linkage/follow-up are separate function/stage profiles. Record eligibility, functional/communication/access needs, required/delivered quality, role/qualification and duration without a universal age, impairment, class-hour, group-size or employment-success assumption. [ilo-workplace-disability-2002]

Exclude education-predominant services (92), including qualifying nonacademic training, as well as independent medical treatment/physiotherapy/occupational therapy (931/93193), pure recruitment/placement or labour-supply functions (851), accommodation (932/933) and ordinary goods production/sales as this reference output. An employment goal or an occupational-therapy job title alone does not determine the category. Vocational rehabilitation for unemployed persons 93412 is a neighboring function; a person may be both disabled and unemployed, so record the actual target/function and disability-related needs rather than duplicate the same service under both categories. Job linkage can be part of the actual rehabilitation support when social assistance predominates; pure placement remains independently classified. Workshop goods, even sold to fund support, have their own product function and allocation; they are not rehabilitation encounters. [unsd-cpc3-2025]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.vocational-rehabilitation-services-for-persons-with-disabilities |
| classification_refs | CPC 3.0: 9 Community, social and personal services > 93 Human health and social care services > 934 Social services without accommodation for the elderly and disabled > 9341 Vocational rehabilitation services > 93411 Vocational rehabilitation services for persons with disabilities |
| covered_products | Whole disability vocational-rehabilitation function with predominant social assistance; actual need/task/quality/stage/channel strata |
| excluded_products | Education-predominant 92; independent clinical/93193, pure 851, accommodation 932/933 or goods-only functions; distinct 93412 |
| representative_product | One actually fulfilled finite F support encounter of specified function/need/task extent/quality/duration/channel |
| production_route | Actual eligibility/function and need assessment > selected support task/stage > evidenced delivered endpoint > bounded actual work-linkage/follow-up and material fates |
| market_state | Delivered support, not a job placement, completed qualification, successful employment or a manufactured commodity by default |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | F social-assistance-predominant vocational-rehabilitation support encounter for a defined person/functional need and actual stage/task |
| How much | 1 Item(s), one actually fulfilled specified support encounter; one F has a finite predeclared task extent and duration convention, not a standard class hour |
| How well | Actual eligibility and disability-related functional/communication/access needs; social-assistance predominance; role/qualification; required/delivered support and task completion quality; individual/group/channel convention |
| How long or cycle | Actual task/encounter start/end and active delivered duration; W plus explicit preparation, interruption and bounded follow-up responsibility. A whole programme and its separate encounters require actual linked history, not a fixed multiplier |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Disability vocational-rehabilitation support encounter |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | F purpose/predominance and neighbor decision; actual eligibility/need/function/stage/tasks/extent/quality/duration/role; channel/location/individual-group-asynchronous completion; W/N_F; preparation/partial/failed and bounded placement-tracking responsibility; supplier native R/stages; goods/model_route and full-beneficiary allocation; actual stock/assets/energy/travel/digital/fates; uncertainty |

The product UUID remains blank and individually manifest-declared unresolved. Verified number-of-items property/group supports a count of the explicitly defined encounter only, not product identity or equal effectiveness. Different assessments, work-practice tasks, adaptations, job-linkage stages, needs, durations or channels are not interchangeable merely because each counts as 1. No default employment outcome, avoided benefit/healthcare, earnings or goods substitution credit.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| encounter_count | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | N_F>0 counts unique actually fulfilled F recipient endpoints inW, with actual duration/task extent. Booking, presence, message, staff time, qualification or job success alone does not satisfy the endpoint. Partial/failed records are not silently completed. |
| group_channel | reference_service | Defined support extent | Item(s) | Group participants require individual qualifying task/quality completion, not automaticN_F=attendance. Shared group resources allocated once over all actual beneficiaries; a repeated whole-session background per participant duplicates burden. Remote/asynchronous endpoint requires actual qualified task/review/report delivery evidence; connecting video or sending one message is insufficient. |
| energy_unit | service_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Actual AC kWh*3.6=MJ once; generic flow does not specify provider/voltage/mix/geography; DC measurement requires actual charging/loss bridge. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Recorded disability-related eligibility/need and actual social-assistance-predominant vocational function, selected finiteF and responsible provider |
| starting_condition_role | Defines service entry, not permission to omit actual assessment/preparation/upstream or existing assets |
| product_classification_scope | CPC 3.0 93411 |
| recursive_input_rule | Exact actual function/material/native unit/quality/capacity and stage matching at every supplier, retain upstream inventory and remove same-stage own/module overlaps |
| upstream_dataset_requirement | Actual task material, device/premises, utility, accessible digital, travel and treatment module with finite positive native R and lifecycle/covered-stage evidence |
| disclosure | Predominance and neighbors; actual needs/tasks/quality/duration/channel; failed/preparation/follow-up responsibility; recipient/group endpoint; full-user/goods split/model_route; stock/life history; native R/stages; identities/fates/uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_function | delivery | Include actual eligibility/need assessment, planning and preparation, delivered vocational support/practice/adaptation and necessary hygiene, documentation, provider travel, remote support, actual assets and material fates, plus explicitly bounded work/placement follow-up. These are actual task candidates, not a mandatory sequence. Distinct academic/training, clinical treatment, pure employment agency, accommodation and goods functions stay separate; shared site/staff does not settle category. | `unsd-cpc3-2025`; `ilo-workplace-disability-2002` |
| sb_failed_followup | all inventory rows | Preparation, accessible-format conversion, incomplete/failed visits/connections, standby and cancelled delivery retain actual resources with documented responsibleF or explicit capacity/failure account. They do not create delivered encounters. Define follow-up contacts/workplace liaison and stop/transfer limits, open work across W and recipient/provider keys; do not add all future employment/employer production or omit unsuccessful work. N_F=0 yields no encounter intensity, never zero burden. | `ghg-product-2011` |
| sb_products_assets | all inventory rows | Actual useful workshop goods and sales have independent functionality, full physical production/stock/waste ledger and one explicit functional allocation. Service-allocated and joint multi-output source routes are exclusive, no sale revenue or avoided-product shortcut. Personal/employer/family-owned or loaned aids, adaptation assets and tools are traced across actual users and lifetime; permanence at a workplace does not mean a new asset charged wholly to one encounter. | `ghg-product-2011` |
| sb_atomic_gaps | all inventory rows | Cards are minimum conditional physical examples, not required sewing, computer training, care recipe or exhaustive resource list. Add each actual other task material/product, assistive/adaptation asset, package, food/formulation, purchased clinical/education/employment module, utility/fuel/refrigerant, waste and elementary substance separately with exact scope. Only evidenced physical absence permits not_applicable; missing applicable identity, quantity, supplier R, life, quality or fate is a gap, never 0. Actual cooling/combustion/other digital service requires its own native balance/conversion and overlap evidence, no invented emission/resource/lifetime factor. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| rehab | Actual vocational support | required | Actual selectedF route; joint goods only with declared model_route | foreground | 1 Item(s) |
| workshop | Conditional practical work and goods | conditional | Actual selectedF route; joint goods only with declared model_route | foreground | 1 Item(s) |
| support | Actual support and premises | conditional | Actual selectedF route; joint goods only with declared model_route | foreground | 1 Item(s) |
| delivery | Defined support delivery | required | Actual selectedF route; joint goods only with declared model_route | foreground | 1 Item(s) |
| waste | Actual material fates | conditional | Actual selectedF route; joint goods only with declared model_route | foreground | 1 Item(s) |

### Process: Actual vocational support (`rehab`)

#### Inputs

##### Product flows

###### Uncoated printing paper (`paper`)

Actual assessment, accessible instructions, practice or job-linkage records, not assumed paper per trainee.

- Selected flow: Uncoated printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`

###### Black printing toner (`toner`)

Actual specified finished black-toner formulation only if printing occurs; no generic cartridge composition assumed.

- Selected flow: Black printing toner
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_toner`
- Sources: `ghg-product-2011`

###### Laptop-computer service (`laptop`)

Only the actual asset used for specified assessment/support/practical work; no fixed device per person or model.

- Selected flow: Laptop-computer service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laptop`
- Sources: `ghg-product-2011`

###### Document-printer service (`printer`)

Only the actual asset used for specified assessment/support/practical work; no fixed device per person or model.

- Selected flow: Document-printer service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_printer`
- Sources: `ghg-product-2011`

### Process: Conditional practical work and goods (`workshop`)

#### Inputs

##### Product flows

###### Woven cotton fabric (`fabric`)

Conditional actual sewing/work-simulation material example only; neither a required activity nor the entire category. Every actual other material/task is separate.

- Selected flow: Woven cotton fabric
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_fabric`
- Sources: `ghg-product-2011`

###### Cotton sewing thread (`thread`)

Only actual thread within that specific practical task; synthetic thread/dyes/coatings or other materials have separate identities.

- Selected flow: Cotton sewing thread
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_thread`
- Sources: `ghg-product-2011`

###### Sewing-machine service (`machine`)

Only the actual asset used for specified assessment/support/practical work; no fixed device per person or model.

- Selected flow: Sewing-machine service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_machine`
- Sources: `ghg-product-2011`

###### Adjustable-workbench service (`workbench`)

Only the actual asset used for specified assessment/support/practical work; no fixed device per person or model.

- Selected flow: Adjustable-workbench service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_workbench`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Cotton tote bag (`bag`)

Only actual separately functional goods from the conditional joint practical-work process. Joint multi-output route only; allocated service-only route keeps goods in a separate linked production ledger/model, without a second positive-output credit.

- Selected flow: Cotton tote bag
- Flow property / unit: Number of products / Item(s)
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_bag`
- Sources: `ghg-product-2011`

### Process: Actual support and premises (`support`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`service_power`)

Actual assessment/work-task/ICT/premises loads only; supplier-covered device/digital/production energy not duplicated.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_service_power`
- Sources: `ghg-product-2011`

###### Purchased district heat (`heat`)

Actual purchased heat for relevant premises only; not inferred from electricity or a default class-hour rate.

- Selected flow: Purchased district heat
- Flow property / unit: Energy / MJ
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_heat`
- Sources: `ghg-product-2011`

###### Potable tap water (`water`)

Only actual task/hygiene/attributed cleaning water, with other facility users and process use separated.

- Selected flow: Potable tap water
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ghg-product-2011`

###### Liquid hand soap (`soap`)

Only actual hygiene product formulation consumed, not a fixed use per encounter.

- Selected flow: Liquid hand soap
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_soap`
- Sources: `ghg-product-2011`

###### Vocational-rehabilitation premises service (`building`)

Actual attributable assessment rooms, accessible/workshop space and support capacity, not whole factory/school/clinic/home by co-location.

- Selected flow: Vocational-rehabilitation premises service
- Flow property / unit: Area-time / m2*year
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_building`
- Sources: `ghg-product-2011`

### Process: Defined support delivery (`delivery`)

#### Inputs

##### Product flows

###### Vocational-rehabilitation practitioner road-transport service (`travel`)

Actual practitioner workplace/home/site visits, failed dispatches and assigned return/empty legs; recipient travel is a separate actual row if in scope.

- Selected flow: Vocational-rehabilitation practitioner road-transport service
- Flow property / unit: Vehicle-distance / vehicle*km
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Sources: `ghg-product-2011`

###### Video support transmission service (`video`)

Actual qualified remote support transmission only, not an assumed completed vocational-rehab encounter from connecting video.

- Selected flow: Video support transmission service
- Flow property / unit: Session-time / session*min
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_video`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Disability vocational-rehabilitation support encounter (`reference_service`)

One actually fulfilled specifiedF support encounter, with finite task/extent/duration/need/quality/channel; raw output N_F, normalized N_F/N_F=1 Item(s). Employment success is not the endpoint.

- Selected flow: Disability vocational-rehabilitation support encounter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_reference_service`
- Sources: `unsd-cpc3-2025`

### Process: Actual material fates (`waste`)

#### Outputs

##### Waste flows

###### Waste woven cotton fabric offcut (`fabric_waste`)

Only the actual specified material stream and treatment; every actual other material/contamination route separately identified.

- Selected flow: Waste woven cotton fabric offcut
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_fabric_waste`
- Sources: `ghg-product-2011`

###### Waste cotton sewing-thread cutting (`thread_waste`)

Only the actual specified material stream and treatment; every actual other material/contamination route separately identified.

- Selected flow: Waste cotton sewing-thread cutting
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_thread_waste`
- Sources: `ghg-product-2011`

###### Waste uncoated paper (`paper_waste`)

Only the actual specified material stream and treatment; every actual other material/contamination route separately identified.

- Selected flow: Waste uncoated paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper_waste`
- Sources: `ghg-product-2011`

###### Waste black printing toner (`toner_waste`)

Only the actual specified material stream and treatment; every actual other material/contamination route separately identified.

- Selected flow: Waste black printing toner
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_toner_waste`
- Sources: `ghg-product-2011`

###### Waste corrugated cardboard (`cardboard`)

Only the actual specified material stream and treatment; every actual other material/contamination route separately identified.

- Selected flow: Waste corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cardboard`
- Sources: `ghg-product-2011`

###### Vocational-rehabilitation washing wastewater (`wastewater`)

Actual attributable hygiene/task drain; collected toner/chemical waste and retained liquid excluded from sewer balance.

- Selected flow: Vocational-rehabilitation washing wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_wastewater`
- Sources: `ghg-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| alloc_function_physical | all inventory rows | Subdivide direct task/material/device/support functions first. One residual all-beneficiary physical partition covers actual rehabF, goods, other services/users and assigned standby/failure, with matched driver and period; shares sum 1. Keep physical stock/output/mass ledgers before burden allocation. Neither equal participant share nor sales allocation is automatic. Already attributed native quantities and already allocated supplier vectors get no second share. | `ghg-product-2011` |
| alloc_route_overlap | all inventory rows | Choose one export: joint-source process with actual separate service/goods outputs and total burdens pending its explicit allocation, OR service-only allocated inventory linked to separate goods production. Do not include a second positive goods-output/avoided-product credit in service-allocated export. Complete supplier stages versus split foreground, native asset service versus expanded life, external travel/digital versus same own stages exclusive. Economic fallback only after documented physical-driver failure and sensitivity. No employment/earnings/benefit/avoided-healthcare credit or equal-quality assumption from reduced assistance. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service_power | support | service_power | Native task/asset/material records and explicit bridge | actual AC start/end kWh; reset/import/export; device/workshop/support submeter; all-user and goods/service load pools; preparation/failed/standby; actual charging losses; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_power; actual AC boundary and own-device architecture | MJ | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_heat | support | heat | Native task/asset/material records and explicit bridge | thermal meter MJ/GJ; actual zone/period; room/workshop/other users; area/load/time share; standby and supplier stages; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_heat; purchased heat versus onsite fuel stages exclusive | MJ | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_water | support | water | Native task/asset/material records and explicit bridge | meter/collected volume; actual density/conditions; tasks and shared pool; retained/nonsewer/drain/storage outlets; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_water; no full building water assigned by attendance alone | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_soap | support | soap | Native task/asset/material records and explicit bridge | lot/formulation; opening/closing unused stock; receipt/return/transfer; actual volume/density/use/discard; package stages; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_stock; finished solution and container/active ingredient separate | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_paper | rehab | paper | Native task/asset/material records and explicit bridge | sheets/size/grammage/dry mass; unused stock and returns; task/recipient/group; prints/copies/offcuts; supplier stages; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_stock; confidential copies and actual formats reconciled | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_toner | rehab | toner | Native task/asset/material records and explicit bridge | actual toner formulation/lot; opening/closing unused mass; receipts/returns/transfers; refill/cartridge residual; used/discarded mass; cartridge/printing-module stages; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_stock; finished toner versus cartridge casing or full outsourced printing exclusive for covered stages | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_fabric | workshop | fabric | Native task/asset/material records and explicit bridge | cotton specification/finish; lot; U0/U1 opening/closing unused store excluding in-process; external receipts X_in, external unused returns X_ret and external transfers X_out; gross store-to-workshop issues G; internal reusable return R to the same unused store; actual unused-store discard/evidenced loss S not already in G; W0/W1 opening/closing in-process; dry kg or area*areal mass; task/group; goods versus rehab drivers; retained product/scrap; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap; event W versus complete linked batch W_B, material/task/goods IDs; batch opening/closing WIP/finished stock and closure evidence; historical issues/processing/native supplier q and R/B_R versions/stages; prior attribution/charged-burden references; all functional beneficiaries and once-only drivers; actual F output cohort K and unique endpoint IDs/N_F_K; open batch gaps/responsibility | calc_stock/calc_workshop; reconcile G/R/Q_net and disjoint unused-store/in-process boundaries; actual product and service functions distinct; preserve existing G/R/Q_net and U/W physical ledgers, match burdens by complete linked closed batch in calc_workshop, not single-window Q_net/current N_F or automatic deduction of all WIP | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_thread | workshop | thread | Native task/asset/material records and explicit bridge | actual composition/lot; U0/U1 opening/closing unused store excluding in-process; external receipts X_in, external unused returns X_ret and external transfers X_out; gross store-to-workshop issues G; internal reusable return R to the same unused store; actual unused-store discard/evidenced loss S not already in G; W0/W1 opening/closing in-process; dry mass or measured length*linear density; incorporated/thread-cut/reusable remainder; goods/service task responsibility; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap; event W versus complete linked batch W_B, material/task/goods IDs; batch opening/closing WIP/finished stock and closure evidence; historical issues/processing/native supplier q and R/B_R versions/stages; prior attribution/charged-burden references; all functional beneficiaries and once-only drivers; actual F output cohort K and unique endpoint IDs/N_F_K; open batch gaps/responsibility | calc_stock/calc_workshop; reconcile G/R/Q_net and disjoint unused-store/in-process boundaries; no arbitrary thread per encounter; preserve existing G/R/Q_net and U/W physical ledgers, match burdens by complete linked closed batch in calc_workshop, not single-window Q_net/current N_F or automatic deduction of all WIP | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_laptop | rehab | laptop | Native task/asset/material records and explicit bridge | asset ID/type/capacity; owner/custodian; new/used/borrowed/opening in-use; issue/return/transfer; direct-F versus all-user/goods-service active or assigned-availability hours; own laptop supply/charging/battery architecture; measured AC input or actual DC-to-AC charging/loss bridge; supplier endpoint coverage; evidenced absence versus unknown; matching H_life; past shares/maintenance/retirement; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_device; actual own asset history and physical stage overlap | device*h | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_printer | rehab | printer | Native task/asset/material records and explicit bridge | asset ID/type/capacity; owner/custodian; new/used/borrowed/opening in-use; issue/return/transfer; direct-F versus all-user/goods-service active or assigned-availability hours; own printer supply/standby/consumable architecture; measured own AC input; actual battery only if present; supplier print-stage coverage; evidenced absence versus unknown; matching H_life; past shares/maintenance/retirement; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_device; actual own asset history and physical stage overlap | device*h | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_machine | workshop | machine | Native task/asset/material records and explicit bridge | asset ID/type/capacity; owner/custodian; new/used/borrowed/opening in-use; issue/return/transfer; direct-F versus all-user/goods-service active or assigned-availability hours; own sewing-machine manual/mechanical/electric drive architecture; actual power/charging/battery only where present, measured AC or evidenced DC bridge; no battery imposed on manual drive; evidenced absence versus unknown; matching H_life; past shares/maintenance/retirement; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_device; actual own asset history and physical stage overlap | device*h | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_workbench | workshop | workbench | Native task/asset/material records and explicit bridge | asset ID/type/capacity; owner/custodian; new/used/borrowed/opening in-use; issue/return/transfer; direct-F versus all-user/goods-service active or assigned-availability hours; own workbench adjustment/load/drive architecture; actual manual/hydraulic/electric components, own power/charging/battery only if present with measured AC bridge; evidenced absence versus unknown; matching H_life; past shares/maintenance/retirement; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_device; actual own asset history and physical stage overlap | device*h | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_building | support | building | Native task/asset/material records and explicit bridge | actual areas; W overlap years; all users/activities/goods; direct-F area-time or shared load/space-time; readiness/vacancy; construction/fitout/maintenance/end vectors; L_year and past allocations; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_building; native service OR expanded lifetime vector, not both | m2*year | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_travel | delivery | travel | Native task/asset/material records and explicit bridge | actual mode/route/leg/stop; km; all-client stop/load/space responsibility; failed/return legs; supplier R vehicle*km and covered fuel/vehicle/driver stages; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_transport; own operations versus complete purchased stages exclusive | vehicle*km | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_video | delivery | video | Native task/asset/material records and explicit bridge | actual connection/session keys; connected minutes/convention; participants/endpoints; retries/setup/idle; accessibility channel; supplier R/unit/endpoint/network/storage stages; device and AC overlap; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_digital; native transmission convention and stage boundaries, not minutes/messages as service success | session*min | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_bag | workshop | bag | Native task/asset/material records and explicit bridge | actual accepted bag specification/quality/count/dry unit mass; defects/rework; produced versus opening/closing finished stock/sales/transfer; task/batch and all inputs; actual goods and rehab functions/driver shares; model route; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap; event W versus complete linked batch W_B, material/task/goods IDs; batch opening/closing WIP/finished stock and closure evidence; historical issues/processing/native supplier q and R/B_R versions/stages; prior attribution/charged-burden references; all functional beneficiaries and once-only drivers; actual F output cohort K and unique endpoint IDs/N_F_K; open batch gaps/responsibility | calc_goods/calc_workshop; physical output counts not multiplied by burden allocation share; no avoided-production credit; link all cross-period production/finished goods exits or disposal and closed batch W_B; actual accepted production counts not recomputed from sales/burden shares; link earlier fulfilled rehab endpoints and later goods separately | Item(s) | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_fabric_waste | waste | fabric_waste | Native task/asset/material records and explicit bridge | dry offcut kg; finish/composition; reused remainder versus actual waste; tare/moisture; goods/rehab origin; treatment; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_waste; actual waste not a generic selector or automatic recycling credit | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_thread_waste | waste | thread_waste | Native task/asset/material records and explicit bridge | actual dry thread-cut kg; composition/finish; reused remainder; tare; treatment/source batch; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_waste; actual waste not a generic selector or automatic recycling credit | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_paper_waste | waste | paper_waste | Native task/asset/material records and explicit bridge | actual dry paper kg; moisture/tare; coating/ink; confidential disposal; collection/treatment stage; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_waste; actual waste not a generic selector or automatic recycling credit | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_toner_waste | waste | toner_waste | Native task/asset/material records and explicit bridge | actual separately collected residual/spilled black-toner formulation kg; cartridge-retained amount; contamination/tare; treatment; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_waste; actual waste not a generic selector or automatic recycling credit | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_cardboard | waste | cardboard | Native task/asset/material records and explicit bridge | dry-basis net cardboard mass; moisture/tare; actual packaging composition/contamination; supplier collection scope and fate; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_waste; actual waste not a generic selector or automatic recycling credit | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_wastewater | waste | wastewater | Native task/asset/material records and explicit bridge | actual measured drain or matched liquid balance; volume/density; liquid composition; nonsewer/retained/storage/evaporation; actual treatment; quantity_state/model_route; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_liquid; no automatic elementary pollutant emission from product use | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_reference_service | delivery | reference_service | Native task/asset/material records and explicit bridge | recipient/encounter key; eligibility and actual social-assistance predominance; F need/function/stage; agreed task/extent/quality/duration/channel; actual qualified delivery and recipient endpoint; individual/group/asynchronous; completed/partial/failed/preparation; follow-up bounds; W/N_F | cp_service; actual delivery evidence, not attendance/job offer/message or standard class hour | Item(s) | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all relevant users/functions including goods | Raw outputN_F; normalizedN_F/N_F=1 Item(s) | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_service | delivery | qualified_F_endpoint | Finite actual support encounter and responsibility ledger | recipient/encounter/provider keys; disability-related eligibility/need; purpose/social-assistance predominance and neighbor review; stage/tasks/extent/quality/qualification/active duration; planned versus actual start/end; individual/group/asynchronous and channel; actual fulfilled/partial/failed/preparation; recipient-specific task/review/report endpoint; workplace/placement follow-up limits and handoffs; staff/task/asset/material resource links; actual group participants; W; actual unique endpoint IDs for output cohort K, output window versus linked resource batch W_B map; each batch closure/open status; dedup same encounter across batches and preserve failure/preparation responsibility | Verify actual finiteF tasks delivered and recorded endpoint, not employment result; deduplicate recipient encounters/copies/provider records; preserve incomplete/failure and preparation resources, bounded follow-up and true all-user workload | Item(s) | Each actual endpoint and all failed/preparation work | W and linked responsibility history | One homogeneous function/need/task-quality/duration/channelF | N_F=count actually fulfilled defined F endpoints>0, not class hours or job success | Predominance/eligibility; recipient-specific delivered quality; staff qualification; accessibility/privacy; failed/cancelled and open/follow-up responsibilities; no outcome selection |

### Calculation Rules

These are authored foreground LCA operations pending scientific review. UN defines the statistical category; ILO gives broader workplace/individual-needs/actual-adjustment context; GHG provides general service/boundary/physical-allocation context. None prescribes this encounter unit, material task, group size, duration, device, lifetime or resource/employment factor. Inputs finite, amounts/time nonnegative; measured density/unit mass/life/native R/driver and N_F denominators positive with matching F/function/unit/period. Unknown applicable conversion or quality remains a gap.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_count | reference_service | For one predeclared F and W, N_F=count unique recipient-encounter endpoints with actual agreed function/task extent, quality and duration fulfilled. Count actual delivered support, not employment, attendance alone, booking, message or staff-minute. Assessment, practical task support, adaptation and job-linkage encounters have separateF profiles. Individual/group/remote/asynchronous completion must be evidenced against thatF; a whole course is not a default encounter. Partial/failed contacts are separately recorded and their resources assigned to actual responsibleF or explicit failure/capacity account; do not relabel them completed. N_F>0 required; raw outputN_F thenN_F/N_F=1 Item(s). | cp_service; cp_reference_service | N_F Item(s) | `ghg-product-2011` |
| calc_share | all inventory rows | Declare raw pool_unallocated, cohort_attributed orper_F and model_route. For disjoint pools q_attr=q_directF+s_F*q_shared, s_F=d_F/H_all, H_all>0,0<=d_F<=H_all. One full-beneficiary physical partition includes all actual rehab cohorts, education/clinical/other users, goods-production and standby/failed responsibility as relevant; shares sum 1. Use actual task/load/area-time/material/route drivers, not assumed equal disability/attendance intensity. AlreadyF-attributed quantities receive no second shared or goods fraction. In joint-source route leave joint service/goods pools unallocated between functions until the one declared functional split; do not export it also as already allocated service. | each native protocol; cp_service | q_attr | `ghg-product-2011` |
| calc_power | service_power | E_MJ=(end_kWh-start_kWh)*3.6 with actual reset/import/export and AC boundary; direct loads and disjoint residual pools assigned once including preparation/failed/standby and goods responsibility. Own device DC/battery data requires measured AC input or actual charging/loss bridge, not assumed 100% efficiency. Supplier-contained device/digital/print/production energy removed once. | cp_service_power | E_attr MJ | `ghg-product-2011` |
| calc_heat | heat | Use measured thermalMJ; actualGJ*1000=MJ. Match zones/period and all-beneficiary load/area-time responsibility including idle capacity; actual native R and covered heat-network stages. Onsite fuel and purchased complete heat stage are exclusive. | cp_heat | heat_attr MJ | `ghg-product-2011` |
| calc_water | water | Use measured mass or m_kg=V_m3*rho_kg_per_m3 with actual positive density/conditions. Retain task/source and storage/retained/nonsewer/drain balance, direct F versus full-beneficiary pool and actual goods/other-user scope; one attribution. | cp_water | water_attr kg | `ghg-product-2011` |
| calc_stock | soap, paper, toner, fabric, thread | For each exact product/formulation/lot, Q_net=U0+X_in-U1-X_ret-X_out is net unused-store withdrawal, not gross workshop issue or final product incorporation. U0/U1 are opening/closing unused stock excluding in-process; X_ret/X_out are external unused returns/transfers only. Internal reusable return R enters the unused-store balance and is reflected in U1 or subsequent gross reissue G; it must not be deducted again as external X_ret/X_out. Internal issue is not an external receipt. For fabric/thread reconcile U0+X_in+R=U1+G+X_ret+X_out+S, hence Q_net=G-R+S, where G is gross store-to-workshop issue and S is actual unused-store discard/evidenced loss outside G. Keep W0/W1 in-process stock outside U0/U1 and in calc_workshop only. For fabric/thread, Q_net is only physical net unused-store withdrawal; environmental attribution requires the complete linked closed batch/function/cohort match in calc_workshop, not automatic division by current-window N_F. G and R remain bridge records, not additional exchanges. Unused purchases are not withdrawals. Paper/item mass=count*measured dry unit mass; fabric mass=actual area*measured positive areal mass; thread mass=actual length*measured positive linear density, with matching units. Solutionm=V*rho at actual conditions, not active mass or cartridge casing mass. Finished product versus constituents and complete printing/module stages exclusive. Reusable stock/returned remnants are not waste. | each exact stock protocol | native net unused-store withdrawals | `ghg-product-2011` |
| calc_workshop | fabric, thread, machine, workbench, bag, fabric_waste, thread_waste | For each actual task/batch and material on a matching dry-mass/composition basis, W0+G=P_mat+D_proc+R+W1+L_proc. W0/W1 are opening/closing in-process, G is gross issue from the unused store, P_mat is that material incorporated in accepted goods, D_proc is actual process reject/scrap, R is reusable material physically returned to the same unused store, and L_proc is evidenced process loss; these terms are disjoint. Reusable material retained in the workshop remains W1, not also R or U1. Thus G-R=P_mat+D_proc+L_proc+W1-W0 and Q_net=G-R+S; do not use already-net Q_net as gross input while counting R again as an output. Unused-store S stays outside the workshop balance. Preserve the full physical ledgers before functional burden allocation. Rehab assistance/task support and separately useful/sold goods are distinct functions. First subdivide direct material/device/support burdens; partition only residual joint burdens once using evidenced all-beneficiary physical task/material/load/time relations. Preserve independent physical quantities while splitting burden vectors. Economic fallback requires documented inability of physical drivers, actual prices/period and sensitivity, never a default split or sale-income offset. For cross-period stock-dependent workshop resources choose a complete linked closed-batch route: define resource window W_B and actual functional/output cohorts K per batch, retaining event windows W and existing physical ledgers. W_B covers first material use, all processing/support/rework/failure and declared functional endpoints; selected-boundary batch opening/closing WIP and finished stock must close to zero, with actual completion/exits/disposal and functional resources fully linked. If opening WIP/finished goods exist, reconstruct/extend W_B to their actual earlier material/processing and all functional history; never default opening burden zero, incomplete history remains open/unresolved. Unused U0/U1 keep existing ledgers and actual supplier lot history, not unused procurement charges; physical G/R/S and W0/W1 equations unchanged. Gather every actual period native input/processing vector within W_B with period-specific supplier R/unit/source version/stages and past allocation references, never rebook previously charged items; single-window Q_net is recorded, not divided by current N_F. First subdivide direct functions under existing rules, then allocate complete batch residual joint burden once over all actual rehab cohorts, goods and other beneficiaries using evidenced physical relations. Resources already used to fulfil earlier rehab tasks belong once to their actual K; WIP does not automatically defer all such resources to goods, and never mechanically subtract all WIP change. Only actual K-attributed B_F_K after complete batch matching enters calc_normalize; goods burdens and physical counts separate. Resource window W_B differs from output cohort window; never divide whole batch burden by one period N_F or only later goods-completion encounters. Every linked batch must be complete; open/zero-completion batches retain physical/processing and pending burden/residual records, not zero or complete intensity, and must not disappear through successful/closed-batch-only selection. | cp_fabric; cp_thread; cp_machine; cp_workbench; cp_bag; exact wastes | physical batch and separate functional burdens | `ghg-product-2011` |
| calc_goods | bag | N_bag counts actual accepted independently functional bags, not sales alone; opening_finished+accepted_produced=closing_finished+sold/transferred+discarded, disjoint terms. Joint multi-output source route records actualN_F andN_bag physical outputs with total joint burdens and an explicit one-time allocation rule; bag count is not multiplied by burden share. Service-allocated route exports only service-attributed burden and reference output; goods are in a separate linked production ledger/model, not an additional positive coproduct credit in that allocated service. Do not combine both routes or infer avoided conventional goods. N_F=0 does not create a service intensity even if goods exist. For stock-dependent workshop use calc_workshop complete linked closed batch; opening/closing finished stock, accepted production, exits/disposal and actual functional history close over W_B, not manufacture recharged by single-period sales/stock change. Link goods and burdens to unique batch/production records, not new production burden on later sale/transfer; N_bag remains actual accepted production count, never burden-share multiplied. Existing joint-source versus service-allocated-only routes remain exclusive. | cp_bag; cp_service; actual batch and sales ledger | N_bag and chosen model_route | `ghg-product-2011` |
| calc_device | laptop, printer, machine, workbench | Per actual asset retain opening new/used/in-use/borrowed stock, custodian/transfer/return, all-user productive/rehab/other functions, actual capacity and SAME lifetime driver. Choose active device-hours or assigned availability-hours including assigned standby/outage, use identical numerator/lifetimeH_life>0. Q_device is already F-attributed native device*h, no second shared fraction. Native supplier serviceR device*h OR expanded B_attr=B_life*Q_device/H_life exclusive; no further life division. Covered manufacture/repair/power/battery/end stages not duplicated. Incoming used/loaned asset not zero or new manufacture; transfer not retirement/avoided purchase. All-user/all-period cumulative whole-life shares<=1, full-life closure at 1; life changes/early retirement/overrun require remaining-share re-estimation with prior history retained, not reset/clipped excess. Collect only each own actual drive/supply/charging/battery architecture; manual/hydraulic absence needs evidence, unknown remains gap. | cp_laptop; cp_printer; cp_machine; cp_workbench | Q_device device*h OR B_attr | `ghg-product-2011` |
| calc_building | building | Q_area=A_directF*y_W+sum A_shared*y_W*s_F is already attributed native m2*year for matched actual W/year convention and all-beneficiary functions/readiness. No second share. Native supplier R m2*year OR expanded B_attr=B_life*Q_area/(A_all*L_year),A_all, L_year>0, exclusive; service quantity and expanded vector not both exchanged or divided by life again. Preserve all-user/all-period cumulative whole-life shares<=1 and closure at 1, historic allocation, revised remaining-life/early-retirement/unused-capacity responsibility. Actual adaptation construction/fitout is in lifetime vector or separately evidenced assets/materials, not both. | cp_building | Q_area m2*year OR B_attr | `ghg-product-2011` |
| calc_transport | travel | q_vehiclekm=sum actual legkm*one actual F responsibility share over all client stops/load/space, including attributable failed visits/empty/return legs. AlreadyF-attributed legs no second share; passengerkm/tonnekm needs actual load and matched supplier reference, never substitution by label. Complete purchased service and same-leg own fuel/vehicle/driver/emission stages exclusive; own route separately measures exact fuel, unit conversion/density/energy, vehicle-life and actual emissions with evidence. | cp_travel | q_attr vehicle*km | `ghg-product-2011` |
| calc_digital | video | q_sessionmin=sum actual connected duration under actual supplier session/endpoint convention, including recorded retries/idle only if native reference covers them. Group connection versus participant-minutes/bytes/compute/storage cannot be mixed without measured conversion and matching function. SupplierR>0, quality/accessibility and actual covered endpoint/network/data-retention stages recorded; exclude duplicate own-device/power stages. Transmission time is resource quantity, notN_F or proof of fulfilled tasks. | cp_video | q_attr session*min | `ghg-product-2011` |
| calc_waste | fabric_waste, thread_waste, paper_waste, toner_waste, cardboard | Actual exact material/formulation netkg=gross-tare with moisture/composition/contamination and real treatment route. Reusable remnants/unused returns are not waste. Reconcile toner separately collected powder versus retained-in-cartridge residue; cartridge casing/retained mixture is a separate actual stream, not a second copy of loose toner. Partition source-specific waste responsibility once; supplier-covered disposal not repeated, no automatic recycling/substitution credit. | each exact waste protocol | specific waste kg | `ghg-product-2011` |
| calc_liquid | water, soap, wastewater | Prefer measured drain or matched balance: drain=incoming actual liquid-storage increase-retained/evaporated/collected/exported nonsewer outputs, disjoint actual terms with positive density/unit bridges. Collected toner/chemical waste not sent again to sewer. No default product-to-air/water emission; each actual elementary constituent needs quantity/fate/compartment evidence. Negative/unexplained residual is gap, not clipped 0. | cp_water; cp_soap; cp_wastewater | drain kg | `ghg-product-2011` |
| calc_supplier | all inventory rows | Require actual supplier native reference R>0 finite, unitU, exact function/material/formulation/quality/capacity and covered lifecycle stages, matched dimensionally and semantically. Cohort route: produce actual native q, attribute once, B_cohort=(q_attr/R)*B_R then divide byN_F once. Alreadyper_F route: B_F=(q_F/R)*B_R, retain prior attribution/normalization evidence and do not divide again. Do not assumeR=1, combine complete module with split same stages or double-count joint-source versus allocated-service routes. Stock-dependent workshop first completes W_B under calc_workshop; build batch vectors from actual period-specific matched q_attr_t/R_t*B_R_t, not single-window Q_net or all cross-period quantity with a latest supplier factor/current N_F. After one functional allocation, B_F_K is normalized only by matching N_F_K once; proven per_F results not rescaled/renormalized and closed batch results not added to already charged events. Missing supplier history/batch links remain unresolved. | each supplier/native protocol; cp_service | matched supplier inventory | `ghg-product-2011` |
| calc_normalize | all inventory rows | Final cohort quantities/vectors divided by same positiveN_F once after actual native production/one physical allocation/supplier scaling; alreadyper_F bypasses division. Raw outputN_F normalizedN_F/N_F=1 Item(s). Failed/preparation/unused-capacity work remains in actual responsible cohort or explicit account, not converted to delivered encounters; N_F=0 gives no encounter intensity, not 0 footprint. Joint-source physical goods rateN_bag/N_F is disclosed without burden-share multiplication; allocated-service export does not add that goods output/credit. For stock-dependent resources only after complete linked W_B and one functional attribution, use B_F_K/N_F_K for the matching actual F output cohort K. N_F_K counts unique actual qualifying fulfilled endpoints in K, including homogeneous F already fulfilled in earlier W; one encounter across multiple batches/resource records counts once, never sum batch N_F duplicates. Different F keep separate cohorts. If required batches remain open or history incomplete, the affected cohort result remains incomplete/gap with actual burdens retained, not complete or zero intensity; N_F_K=0 also never removes preparation/failure/open resources. | cp_service; each native protocol | amount per defined F encounter | `ghg-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | reference_service | Actual social-assistance predominance, disability-related need/eligibility, selected function/stage/task extent, qualified role, required/delivered quality/access/communication and measured duration. Distinct stages/needs/channels not interchangeable. Do not classify all disability training or occupational therapy here. No universal employment readiness, age or class length. | `unsd-cpc3-2025`; `ilo-workplace-disability-2002` |
| dq_trace | all inventory rows | Representative workload/task/need and season; sample size, actual group/digital convention, native stock/asset/power/supplier R and goods/functional allocation evidence. Retain preparation/failed/open/follow-up scope, uncertainty, missing identity/fates and life/capacity scenarios. Protect participant privacy. Employment outcomes may be separately measured but neither select the denominator nor give default credit. | `ghg-product-2011` |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_applicability | reference_service | Require actual disability vocational-rehabilitation with predominant social assistance; review education 92,93412,931/93193,851,932/933 and workshop goods by actual function. Document mixed-function decision andF need/tasks/quality/duration/role/channel. | `unsd-cpc3-2025` |
| validate_pipeline | all inventory rows | Positive actualN_F and delivered endpoints; incomplete/preparation not completed. Raw/attributed/per F and one full-beneficiary physical partition, actual positive matched supplier R, one normalization and exclusive joint/service-allocated routes. Stock/physical goods/waste and whole-life shares reconcile; no copied device provenance or duplicate source/module/asset/stages. Negative/unexplained or missing applicable evidence remains unresolved, not clipped 0 or absence. For stock-dependent workshop require complete linked closed batch W_B, opening/closing WIP/finished stock closure, actual past supply/processing and prior attribution history; physical closure alone is not burden/function linkage. Actual earlier rehab fulfilment resources assigned once, not all WIP mechanically subtracted or single-window net withdrawal/N_F. Complete batch all-beneficiary one functional allocation, matching cohort K unique N_F_K and open batch responsibility must reconcile. | `ghg-product-2011` |
| validate_identity_outcome | all inventory rows | Verify every atomic flow/type/official localized name/property-unit chain before UUID-bound handoff. Candidate reference unresolved explicitly; count support not product identity. Machine pass does not approve methodology, employment efficacy/equivalence or goods substitution. No successful-employment, benefit-saving or reduced-support denominator/credit. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional disability vocational-rehabilitation support encounter inventory for one homogeneous F |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Actual matched social-assistance vocational function/need/task extent/quality/duration/channel after applicability, model-route and identity review |
| excluded_use | Universal training/diagnosis footprint; fixed class hour/group/programme; successful-job substitution; academic/clinical/placement equivalence; allocated-service plus goods credit |
| required_metadata | AllF qualifiers; predominance/neighbor rationale; W/N_F and delivered/failed/preparation/follow-up records; group/remote convention; model_route/goods physical and burden ledgers; native R/stages, stock/assets/power/travel/digital/fates |
| required_quality_disclosure | Actual need/qualification/access/quality/duration; sampling/case mix; failed/open/follow-up responsibilities; unknown identities/measurements/fates; whole-life/physical-driver/supplier/scenario uncertainty |
| update_trigger | Function/predominance/eligibility, actual task/extent/quality/duration/channel, group/endpoint/follow-up, goods/model_route, supplier/native R/stages, materials/assets/power or waste changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), original PDF pages 511 (93411/93412), 510 (parent 934/residential), 508 (93193), 445–446 (851), 498/505 (education). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole category requires predominant social assistance and excludes education-predominant function; actual neighboring function distinctions |
| ilo-workplace-disability-2002 | official_guidance | ILO Managing disability in the workplace: ILO code of practice (2002), original PDF 12–15 objective/definitions and 40–47 job retention/assessment/rehabilitation/adjustments/confidentiality, PDFium text. https://www.ilo.org/sites/default/files/wcmsp5/groups/public/%40ed_emp/documents/publication/wcms_103324.pdf | Broader workplace individual-needs, collaboration, actual assessment/adjustment context, notCPC definition or universal need for equipment adjustment. No legal requirement, course/group/employment/resource factor adopted |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), PDF 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | GeneralGHG service unit/boundary/physical coproduct allocation only; encounter, task, inventory/lifetime/nativeR and model-route equations are PCR-authored LCA operations |
