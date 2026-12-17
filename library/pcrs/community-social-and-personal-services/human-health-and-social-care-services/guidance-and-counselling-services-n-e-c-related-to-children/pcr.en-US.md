---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.guidance-and-counselling-services-n-e-c-related-to-children
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Guidance and counselling services n.e.c. related to children

## 1. Scope and Applicability

This PCR covers the whole UN subclass of guidance and counselling n.e.c. related to children delivered to individuals and families, generally the parents of children, in their homes or elsewhere. It includes behavioural and other child-related problems, for example broken-home, school and development problems, prevention of cruelty to children, crisis intervention and adoption. Cover the actual social guidance/counselling function across public/private/voluntary and other providers and brands, not one programme, diagnosis, counselling theory, institution or device. The UN examples are not a closed task list. [unsd-cpc3-2025]

School problems are expressly included when the actual function is child/parent/family social guidance. Exclude education-related guidance/counselling 92920 supporting the education process or system; neither the word school, a school location nor a provider’s job title alone decides the boundary. An actual family/school conflict or child development guidance task is not automatically excluded, while educational-process assessment/counselling is not automatically included because a parent attends. Declare the actual task/purpose, recipient and responsible stage; mixed or uncertain functions require applicability review. [unsd-cpc3-2025]

Generally parents does not mean exclusively parents: document actual child/parent/caregiver roles, family/individual case responsibility and local eligibility/source without imposing a universal child-age threshold or family structure. Distinguish independent physician psychiatric/other medical 93121/93122, qualified non-physician clinical/paramedical 93199, nursing 93192, legal advice/representation 82120, childcare 93510, residential/foster 932/933, welfare-eligibility 93530 and separately functional other 93590 services. Adoption counselling may belong here; adoption legal proceedings, actual foster/residential care and later medical care are separate functions, not all bundled by topic. Clinical need or safety/effectiveness is not established by this LCA method. [unsd-cpc3-2025]

The UN alternative-care guidelines provide narrower family-support, participation, home-visit, group-meeting and case-conference context, including risk of separation; their broader medical, education, financial and alternative-care components do not redefine 93520. Remote/asynchronous delivery is a conditional actual path, not mandated or assumed effective by that source. No clinical protocol, crisis/safeguarding legal rule, age, session/course/group length or effectiveness/resource factor is imported. Outcomes such as better family relationships, prevented abuse, successful adoption, reduced care or avoided medical/legal burdens are separately disclosed, never default reference outputs or credits. [un-alternative-care-2009]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.guidance-and-counselling-services-n-e-c-related-to-children |
| classification_refs | CPC 3.0: 9 Community, social and personal services > 93 Human health and social care services > 935 Other social services without accommodation > 9352 Guidance and counselling services n.e.c. related to children > 93520 Guidance and counselling services n.e.c. related to children |
| covered_products | Whole child-related individual/family social guidance/counselling function; actual topic/need/task-quality/duration/channel/case responsibility |
| excluded_products | Education-related 92920; independent medical/clinical/nursing 931, legal 82120, childcare 93510,residential 932/933,welfare 93530 and distinct 93590 functions |
| representative_product | One actually fulfilled finite guidance encounter for one defined individual-case OR family-caseF |
| production_route | Actual case/purpose/need assessment > agreed task and preparation > qualified actual guidance endpoint > bounded liaison/follow-up/handoff and resource fates |
| market_state | Delivered guidance, not registration, attendance, family-member counts, resolved crisis or adoption outcome |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | F child-related individual/family social guidance with actual topic/task/recipient-case responsibility |
| How much | 1 Item(s), one actually fulfilled finite specified encounter under one declared individual-case OR family-case convention |
| How well | Actual eligibility/source; child/parent/caregiver needs, participation/access/privacy; required/delivered task extent/quality, qualified role, individual/family/group/remote endpoint |
| How long or cycle | Actual encounter start/end/duration and W; finite preparation/failure/follow-up/handoff scope. A full support programme or ongoing family case is not automatically one encounter or fixed number of sessions |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Child-related individual-or-family guidance encounter |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Actual social function/topic and education/clinical/legal neighbors; eligibility/jurisdiction/source and child/parent/caregiver roles; individual-case OR family-case convention; need/task/extent/quality/qualified role/duration/channel; fulfilled endpoint and group/case uniqueness; W/N_F; preparation/failure/standby/travel/bounded follow-up/handoff responsibility; all-user physical shares; quantity_state, actual native R/stages; stock/device/power/life/fates and uncertainty |

Required qualifiers must be present in actual dataset metadata or equivalent notes. The reference product UUID is blank and manifest-declared unresolved; verified count property/unit group supports this explicit quantity only, not product identity or equivalence. Individual-case and family-case outputs are separate bases; co-parents/children/staff do not multiply one family-case encounter. Group, remote, crisis, adoption, behavioural, school and other tasks with unlike scope/quality/duration remain separateF. Mere registration, connected minutes/messages, presence or outcome does not satisfy the endpoint.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| case_endpoint | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | PositiveN_F counts unique actual fulfilledF case endpoints, under one explicit individual/family basis, not attendance/registration/messages or family outcomes. |
| group_remote | reference_service | Defined guidance extent | Item(s) | One family-case meeting not multiplied by participants; group needs case-specific fulfilment evidence; remote/asynchronous task evidence distinct from native network quantity. Actual required/delivered quality and duration recorded. |
| energy_unit | service_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Actual ACkWh*3.6=MJ once; provider/voltage/mix/boundary and own device charging/loss bridge evidenced. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual eligible individual/family child-related guidance need and finite responsibleF |
| starting_condition_role | Entry description, not omission of preparation/upstream/personal or borrowed resources |
| product_classification_scope | CPC 3.0 93520 |
| recursive_input_rule | Match actual supplier function/material/formulation/native unit/quality/capacity and stages; retain upstream burden, remove same-stage own/module overlap |
| upstream_dataset_requirement | Actual specific materials/hygiene, device/premises, digital/transport and waste native datasets with positive R and life/stage/identity evidence |
| disclosure | Whole function and neighbors; actual recipients/family-case responsibility; task/quality/duration/channel endpoints; failed/preparation/follow-up/open cases; all-user partition; native R/stocks/assets/fates/gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_actual_guidance | guidance | Include actual need/task assessment, preparation/access formats, individual/family guidance, actual group/home/community/remote paths, case documentation and responsible liaison/handoff. Preserve behavioural, broken-family, school/development, cruelty-prevention, crisis and adoption functions when actual guidance, not only one activity. Clinical diagnosis/treatment, educational-process guidance, legal representation, actual placement/residence and other independent services remain distinct stages/functions. | `unsd-cpc3-2025`; `un-alternative-care-2009` |
| sb_failed_followup | all inventory rows | Keep responsible preparation, assessment without completed encounter, accessibility work, no-show/failed entry/call, interruption, retry, standby and outbound/return/empty travel. Define finite follow-up/referral/handoff start-stop and open-case work crossingW using privacy-preserving keys. No successful-case-only sampling, no conversion of all preparation/attendance into output, and no assumption all later medical/legal/family support belongs to original provider. | `ghg-product-2011` |
| sb_all_beneficiaries | all inventory rows | Direct-measure tasks first, partition remaining shared resources once across actual children/parents/caregivers/staff, other cases/users and activities. Whole group/family calls, rooms/devices/vehicles not repeated per member; ordinary household/school baseline not assigned solely by location. Client/family/worker-owned, donated and borrowed actual resources are not zero merely because provider did not purchase them. | `ghg-product-2011` |
| sb_atomic_gaps | all inventory rows | Cards are minimal conditional resource examples, not a required counselling recipe or exhaustive list. Each actual additional paper/format, exact soap/cleaner/ink formulation, packaging component, aid/toy/material/device, phone/text/storage/accessibility module, fuel/refrigerant, waste or elementary substance has its own atomic row/protocol and own native calculation. Actual cooling adds gas-specific input/emission stock balance only if present, with overlapping building/device stages removed. Evidence-backed absence permits not_applicable; unknown applicability, quantity, identity, quality, native R, life or fate is a gap, not zero or absent. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| guidance | Actual guidance tasks | required | Actual selectedF and responsible stages; conditional cards only when evidenced | foreground | Attributable native resources per reference flow |
| support | Actual resources and premises | conditional | Actual selectedF and responsible stages; conditional cards only when evidenced | foreground | Attributable native resources per reference flow |
| delivery | Defined case delivery | required | Actual selectedF and responsible stages; conditional cards only when evidenced | foreground | 1 Item(s) |
| waste | Actual resource fates | conditional | Actual selectedF and responsible stages; conditional cards only when evidenced | foreground | Attributable native resources per reference flow |

### Process: Actual guidance tasks (`guidance`)

#### Inputs

##### Product flows

###### Uncoated printing paper (`paper`)

Actual case forms, accessible guidance handouts or family materials, not a compulsory paper bundle per encounter.

- Selected flow: Uncoated printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`

###### Black printing toner (`toner`)

Only the actual finished black-toner formulation in printing; each other formulation or cartridge component separately identified.

- Selected flow: Black printing toner
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_toner`
- Sources: `ghg-product-2011`

###### Laptop-computer service (`laptop`)

Only actual guidance/preparation/record/accessible-material device service; no mandated device per case or brand/model.

- Selected flow: Laptop-computer service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laptop`
- Sources: `ghg-product-2011`

###### Document-printer service (`printer`)

Only actual guidance/preparation/record/accessible-material device service; no mandated device per case or brand/model.

- Selected flow: Document-printer service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_printer`
- Sources: `ghg-product-2011`

### Process: Actual resources and premises (`support`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`service_power`)

Actual guidance, communication, printing, preparation and attributable premises loads; covered supplier stages excluded once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_service_power`
- Sources: `ghg-product-2011`

###### Purchased district heat (`heat`)

Only actual purchased heat attributable to guidance premises; no assumed room or visit factor.

- Selected flow: Purchased district heat
- Flow property / unit: Energy / MJ
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_heat`
- Sources: `ghg-product-2011`

###### Potable tap water (`water`)

Actual task and attributable hygiene/cleaning water, separated from whole household or school baseline.

- Selected flow: Potable tap water
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ghg-product-2011`

###### Liquid hand soap (`soap`)

Actual finished hygiene formulation only if used; no fixed dose.

- Selected flow: Liquid hand soap
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_soap`
- Sources: `ghg-product-2011`

###### Child-family guidance premises service (`building`)

Actual attributable guidance/preparation/privacy/accessibility/support space or assigned capacity; not whole home, school, clinic or community centre by co-location.

- Selected flow: Child-family guidance premises service
- Flow property / unit: Area-time / m2*year
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_building`
- Sources: `ghg-product-2011`

### Process: Defined case delivery (`delivery`)

#### Inputs

##### Product flows

###### Child-family guidance practitioner road-transport service (`staff_travel`)

Actual practitioner travel under declared responsibility, including attributable failed/outbound/return/empty legs; same shared leg never duplicated.

- Selected flow: Child-family guidance practitioner road-transport service
- Flow property / unit: Vehicle-distance / vehicle*km
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_staff_travel`
- Sources: `ghg-product-2011`

###### Child-family guidance participant road-transport service (`family_travel`)

Actual child/parent/caregiver/escort travel under declared responsibility, including attributable failed/outbound/return/empty legs; same shared leg never duplicated.

- Selected flow: Child-family guidance participant road-transport service
- Flow property / unit: Vehicle-distance / vehicle*km
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_family_travel`
- Sources: `ghg-product-2011`

###### Voice-call transmission service (`voice`)

Actual actual supplier connected-call or network-occupied-call minute convention; connection, minutes or messages are resource quantities, not proof of fulfilled guidance.

- Selected flow: Voice-call transmission service
- Flow property / unit: Call-time / call*min
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_voice`
- Sources: `ghg-product-2011`

###### Video guidance transmission service (`video`)

Actual actual supplier session/endpoint/network convention and measured minutes; connection, minutes or messages are resource quantities, not proof of fulfilled guidance.

- Selected flow: Video guidance transmission service
- Flow property / unit: Session-time / session*min
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_video`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Child-related individual-or-family guidance encounter (`reference_service`)

One actually fulfilled finiteF encounter for one declared individual-case OR family-case, with task/extent/quality/duration/channel and social child-related purpose. Raw outputN_F, normalizedN_F/N_F=1 Item(s).

- Selected flow: Child-related individual-or-family guidance encounter
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_reference_service`
- Sources: `unsd-cpc3-2025`

### Process: Actual resource fates (`waste`)

#### Outputs

##### Waste flows

###### Waste uncoated paper (`paper_waste`)

Only actual specific material stream crossing the waste boundary, separately from reusable stock and supplier-covered stages.

- Selected flow: Waste uncoated paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper_waste`
- Sources: `ghg-product-2011`

###### Waste black printing toner (`toner_waste`)

Only actual specific material stream crossing the waste boundary, separately from reusable stock and supplier-covered stages.

- Selected flow: Waste black printing toner
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_toner_waste`
- Sources: `ghg-product-2011`

###### Waste corrugated cardboard (`cardboard`)

Only actual specific material stream crossing the waste boundary, separately from reusable stock and supplier-covered stages.

- Selected flow: Waste corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cardboard`
- Sources: `ghg-product-2011`

###### Guidance-task hygiene wastewater (`wastewater`)

Only actual attributable drain; collected toner/chemical waste and retained liquids not simultaneously sewer.

- Selected flow: Guidance-task hygiene wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; proven already per_F quantity is not divided again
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
| alloc_physical | all inventory rows | Direct-measure/subdivide actual functions first. One residual physical partition includes all child/parent/caregiver/staff/other-user loads, not equal encounters where task/quality/duration differ. Group attendance, two parents or two workers do not duplicate entire resources or create extra family-case outputs; all shares sum 1, already attributed quantity gets no second share. Economic fallback requires justified failure of physical causality and sensitivity. | `ghg-product-2011` |
| alloc_stage_life | all inventory rows | Complete purchased guidance/support/printing/digital/transport stages and same own split stages exclusive. Native device/premises service and expanded life vector exclusive; personal/borrowed/used history, physical purchase/transfer/retirement and lifetime burdens separate. Retain all-user/all-period cumulative whole-life<=1, closure at 1 and history on life changes. No credits for less guidance, improved behaviour, prevented abuse, successful adoption or avoided care/legal work. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service_power | support | service_power | Actual task/material/asset native record and explicit bridge | actual AC start/end kWh, reset/import/export; own device submeter or measured load/time; direct case and full-user residual pools; failed/setup/standby; native supplier R/MJ/stages; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_power; own architecture and supplier-covered charging/network stages reconciled | MJ | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_heat | support | heat | Actual task/material/asset native record and explicit bridge | thermal meter MJ/GJ; actual zone/W; all room/home/community/office activities; load or area-time driver; standby; supplier R and covered stages; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_heat; purchased heat versus same onsite fuel stages exclusive | MJ | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_water | support | water | Actual task/material/asset native record and explicit bridge | measured mass or volume/density/conditions; task/source/W; direct and residual all-user pools; drain/retained/drinking/evaporation/storage/nonsewer fates; supplier R/stages; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_water; measured actual balance, no water per family default | kg | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_soap | support | soap | Actual task/material/asset native record and explicit bridge | exact product/formulation/lot; unused store U0/U1 excluding in-process W0/W1; external receipts/unused returns/transfers; gross issues G/internal reusable return R; unused-store discard/lossS outsideG; process used/discard/loss; actual mass or count/dryunitmass or volume/density; package and supplier R/stages; actual solution density/concentration; retained/drain/collected fates; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_stock; finished formulation distinct from active ingredient/container | kg | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_paper | guidance | paper | Actual task/material/asset native record and explicit bridge | exact product/formulation/lot; unused store U0/U1 excluding in-process W0/W1; external receipts/unused returns/transfers; gross issues G/internal reusable return R; unused-store discard/lossS outsideG; process used/discard/loss; actual mass or count/dryunitmass or volume/density; package and supplier R/stages; actual sheet dimensions/grammage, drymass, print/copy/unused/offcut; confidentiality fate; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_stock; full outsourced printing versus same split paper/toner/device stages exclusive | kg | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_toner | guidance | toner | Actual task/material/asset native record and explicit bridge | exact product/formulation/lot; unused store U0/U1 excluding in-process W0/W1; external receipts/unused returns/transfers; gross issues G/internal reusable return R; unused-store discard/lossS outsideG; process used/discard/loss; actual mass or count/dryunitmass or volume/density; package and supplier R/stages; exact toner specification; cartridge/refill opening/closing residual; cartridge casing coverage; printed versus separately collected/spilled toner; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_stock; count of cartridges needs actual toner mass/residual bridge, not generic cartridge weight | kg | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_laptop | guidance | laptop | Actual task/material/asset native record and explicit bridge | assetID/type/capacity, owner/custody; opening new/used/in-use/personal/borrowed; purchase/issue/return/transfer/retirement; direct F versus all-user active or assigned-availability h; own laptop AC/DC supply, charging/battery and standby architecture; measured own AC or evidenced DC/charging-loss bridge; absence evidence versus unknown; same-driverH_life; historical shares, maintenance, EOL, supplier R/stages; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_device; native service OR expanded lifetime vector, own-device power not assumed | device*h | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_printer | guidance | printer | Actual task/material/asset native record and explicit bridge | assetID/type/capacity, owner/custody; opening new/used/in-use/personal/borrowed; purchase/issue/return/transfer/retirement; direct F versus all-user active or assigned-availability h; own printer drive/power/standby/consumable architecture; measured own AC; charging/battery only if actually present; absence evidence versus unknown; same-driverH_life; historical shares, maintenance, EOL, supplier R/stages; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_device; native service OR expanded lifetime vector, own-device power not assumed | device*h | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_building | support | building | Actual task/material/asset native record and explicit bridge | actual areas/W-overlap years/year convention; direct area-time or shared task/space/load; all family/child/caregiver/staff/other users; readiness/vacancy; construction/fitout/maintenance/EOL vector; A_all/L_year/past shares; supplier R/stages; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_building; native area-time service or expanded life vector exclusive | m2*year | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_staff_travel | delivery | staff_travel | Actual task/material/asset native record and explicit bridge | actual mode/route/leg/stop/km; all practitioner and other clients/passengers; actual load/space/stop/accessibility causal share; home/site/group/failed/return purpose; supplier R/unit/fuel-vehicle-driver-emission stages; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_transport; full transport module versus same own fuel/vehicle/emissions exclusive | vehicle*km | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_family_travel | delivery | family_travel | Actual task/material/asset native record and explicit bridge | actual mode/route/leg/stop/km; all child/parent/caregiver/escort and other clients/passengers; actual load/space/stop/accessibility causal share; home/site/group/failed/return purpose; supplier R/unit/fuel-vehicle-driver-emission stages; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_transport; full transport module versus same own fuel/vehicle/emissions exclusive | vehicle*km | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_voice | delivery | voice | Actual task/material/asset native record and explicit bridge | actual supplier connected-call or network-occupied-call minute convention; connection/session keys, start/end; all child/parent/caregiver/staff endpoints/group roles; setup/ringing/retry/failed/idle; accessibility; supplier R/nativeU/covered endpoint-network-storage stages; own device/power overlap; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_digital; actual matching native unit and failure resources, no assumed byte-minute or per-person equivalence | call*min | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_video | delivery | video | Actual task/material/asset native record and explicit bridge | actual supplier session/endpoint/network convention and measured minutes; connection/session keys, start/end; all child/parent/caregiver/staff endpoints/group roles; setup/ringing/retry/failed/idle; accessibility; supplier R/nativeU/covered endpoint-network-storage stages; own device/power overlap; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_digital; actual matching native unit and failure resources, no assumed byte-minute or per-person equivalence | session*min | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_paper_waste | waste | paper_waste | Actual task/material/asset native record and explicit bridge | actual dry paper kg; source/form/copy; tare/moisture; ink/coating/contamination; confidential collection/treatment; source task/all-user pools; supplier R/unit/stages; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_waste; exact material/fate and one physical attribution, no recycling credit | kg | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_toner_waste | waste | toner_waste | Actual task/material/asset native record and explicit bridge | actual separately collected/spilled finished black toner kg; cartridge-retained amount; tare/contamination; exact treatment; source task/all-user pools; supplier R/unit/stages; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_waste; exact material/fate and one physical attribution, no recycling credit | kg | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_cardboard | waste | cardboard | Actual task/material/asset native record and explicit bridge | dry-basis net cardboard mass; moisture/tare; actual packaging composition/contamination; collection/treatment coverage and fate; source task/all-user pools; supplier R/unit/stages; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_waste; exact material/fate and one physical attribution, no recycling credit | kg | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_wastewater | waste | wastewater | Actual task/material/asset native record and explicit bridge | measured drain mass or actual volume/density; incoming liquids; storage change/drinking/retained/evaporation/collected/nonsewer fates; composition/treatment/native R; all actual users/task sources; quantity_state, F/W/N_F; direct F versus full-user d/H; actual finite positive supplier R/nativeU/function/material/quality/capacity/stages; prior share/normalization and overlap | calc_liquid; matched actual liquid balance; unknown fate not elementary emission | kg | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | per reference flow | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_reference_service | delivery | reference_service | Actual task/material/asset native record and explicit bridge | case/encounter/provider keys; actual child/parent/caregiver roles, eligibility/jurisdiction/source; individual versus family case convention and main purpose/topic; required/delivered task/extent/quality/qualified role/duration/channel; fulfilled/partial/failed/preparation evidence; group endpoints and all participants; finite follow-up/handoff responsibility; W/N_F | calc_service; actual fulfilled case endpoint, not registration/connection/attendance/number of family members or welfare result | Item(s) | Each actual event/lot/interval, reconcileW | W=[t0,t1) | SelectedF and all actual child/parent/caregiver/staff/other beneficiaries | Raw outputN_F; normalizedN_F/N_F=1 Item(s) | Actual identity/function/unit/delivery/stock/life/fate/native R/stage evidence; unresolved residuals |
| cp_service | delivery | qualified_case_endpoint | Finite actual child-related case/task and responsibility ledger | privacy-preserving case/encounter/provider keys; eligibility/jurisdiction/source; actual social topic/purpose and school/education/clinical/legal review; child/parent/caregiver roles and family boundaries; explicit individual-case OR family-case basis; actual required/delivered task/extent/quality/qualified role/access/privacy/duration; planned versus actual start/end; home/elsewhere/group/remote/asynchronous channel; fulfilled/partial/failed/preparation endpoint evidence; all participants and group case-specific endpoints; actual open/failed/no-show/standby/outbound-return and finite follow-up/referral/handoff scope across W; resource links | Verify actual agreed child-related guidance task fulfilment with appropriate record, not automatic parental attendance or outcome; actual child/family participation/access under local role and privacy practice. Deduplicate case endpoints across co-parents/providers; no universal verbal confirmation requirement. Keep preparation/failed/interrupted and bounded liaison resources and actual service-quality gaps | Item(s) | Each actual endpoint and all incomplete/preparatory work | W and linked responsibility history | One homogeneous F with one case-unit convention | N_F=count unique actually fulfilled defined F case endpoints>0 | Social function/neighbors, actual needs/quality/qualified role/participation/access/privacy, duration/channel/case endpoint; failed/open/follow-up/all-user evidence; unknown not zero |

### Calculation Rules

The following are PCR-authored foreground LCA operations pending scientific review. UN defines the full social-guidance category; alternative-care guidance provides narrower family-support context, not clinical/legal/placement requirements; GHG gives general service/boundary/physical-allocation methods. None prescribes the encounter unit, age, session/group/course length, programme, equipment, lifetime, resource or outcome factor. Inputs finite and quantities/time nonnegative; actual density/unitmass/physical driver/life/native R and N_F denominators positive and scope/unit consistent. Unknown applicable quantity/conversion/quality remains a gap.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_service | reference_service | Define one homogeneous F and W before counting. N_F is the number of unique actually fulfilled finite case encounters under ONE explicit individual-case OR family-case convention; different topic/function/need/task extent/quality/duration/channel profiles are separateF. Generally parents are recipients, but actual child/other caregiver responsibility may qualify. Specify required/delivered guidance task and endpoint evidence, qualified role/access/privacy and actual start/end/duration, not registration, connection, presence or outcome. Co-parents, children, caregivers and staff in one family-case encounter do not multiply outputs; addresses/legal household/member count are not automatic case counts. Group delivery counts unique qualifying case endpoints, not attendance; remote/asynchronous advice needs actual task review/advice/plan/communication endpoint, not a message/minute. A predeclared crisis/referral guidance endpoint may be fulfilled without resolving the crisis or finalizing adoption, but an interrupted ordinary session cannot be relabelled completed. Partial/failed/preparation and bounded follow-up keep actual resources. N_F>0, raw outputN_F -> N_F/N_F=1 Item(s). | cp_service; cp_reference_service | N_F Item(s) | `ghg-product-2011` |
| calc_share | all inventory rows | Record quantity_state as pool_unallocated, cohort_attributed or per_F. Disjoint pools q_attr=q_directF+(d_F/H_all)*q_shared, H_all>0 and 0<=d_F<=H_all. Actual task/load/space-time/route/capacity drivers cover all child/parent/caregiver/staff and other clients/activities, with shares sum 1 across the complete pool. Staff participation is a resource beneficiary/use, not a second delivered family case. AlreadyF-attributed quantity receives no further fraction. Group meetings, case conferences or joint parental calls do not duplicate entire rooms/devices/vehicles/network sessions per participant. Preparation/failed/standby/follow-up resources retain actual responsibleF or explicit failure/capacity account, not invented completed outputs. | each native protocol; cp_service | q_attr | `ghg-product-2011` |
| calc_power | service_power | E_MJ=(end_kWh-start_kWh)*3.6 with actual resets/import/export reconciled. Meter own actualAC point-of-use for laptop/printer/premises and direct task versus residual full-user pool once. ActualDC/battery quantity needs measuredAC input or evidenced own charger/loss bridge, no assumed 100% efficiency. Remove energy already covered in same digital/printing/device/premises supplier stage, not both full supplier and own component electricity. No entire household/school electricity by co-location or family count. | cp_service_power | E_attr MJ | `ghg-product-2011` |
| calc_heat | heat | Use measured thermalMJ or actualGJ*1000, matching zone, W and actual full-user task/load/space-time responsibility including assigned readiness. Purchased heat and same onsite fuel/combustion stages exclusive; any actual fuel needs its own identity/quantity/energy-emission bridge. No heat-per-encounter default. | cp_heat | heat_attr MJ | `ghg-product-2011` |
| calc_water | water | Use measured mass or m_kg=V_m3*rho_kg_per_m3 with actual positive density/conditions. Reconcile incoming, drinking/retained/evaporated/storage/nonsewer/drain amounts under same scope. Direct task or residual full-user pool attributed once; whole-home/school baseline not inferred from an encounter. | cp_water | water_attr kg | `ghg-product-2011` |
| calc_stock | soap, paper, toner | Per exact product/formulation/lot keep unused store U0/U1 excluding unconsumed in-process W0/W1. With external receiptsX_in, external unused returnsX_ret, external transfersX_out, gross issuesG, reusable unconsumed internal returnR and actual unused-store discard/lossS outsideG: U0+X_in+R=U1+G+X_ret+X_out+S. Hence Q_net=U0+X_in-U1-X_ret-X_out=G-R+S. Gross process W0+G=used+process_discard+R+W1+process_loss, actual terms disjoint. Input material-useQ_use=Q_net+W0-W1=used+process_discard+process_loss+S enters native pipeline. InternalR already in store balance/U1 or laterG, never an extra external deduction or second process loss. Carry unused/in-process stock and upstream history until actual use, not current procurement or double-charged closing stock. Convert measured sheet/count*actual positive dryunitmass or actual volume*positive density with exact formulation/concentration; cartridge count needs actual toner content/residual, active ingredient/casing not finished toner/soap. Complete purchased printing/supply stages versus same paper/toner/water/device split exclusive. | cp_soap; cp_paper; cp_toner | Q_use native material quantity | `ghg-product-2011` |
| calc_device | laptop, printer | Per actual own device retain opening new/used/in-use/personal/loaned, owner/custody, issue/return/transfer, actual all-user use/assigned capacity, maintenance/retirement and cumulative history. Select one physically justified active-device-hour OR assigned-availability-hour driver including assigned standby/outage; numerator and positiveH_life use SAME convention. Q_device is already F-attributed native device*h; no second share. Native supplier R device*h service OR expanded B_attr=B_life*Q_device/H_life exclusive, no second life division. Own architecture controls power/charging/battery presence; actualAC or evidencedDC/charging-loss bridge only, no forced battery where absent, unknown not absent. Covered manufacture/operating power/battery/maintenance/repair/EOL stages not repeated. Personal/loaned/used asset is neither zero nor new manufacture on every handover; transfer not retirement/avoided purchase. Across all users and periods cumulative whole-life shares<=1 and closure at 1; life change/early retirement/overrun requires preserved past ledger and re-estimated remaining shares, not life reset/clipped excess. | cp_laptop; cp_printer | Q_device device*h OR B_attr | `ghg-product-2011` |
| calc_building | building | Q_area=A_directF*y_W+sum A_shared*y_W*s_F under actual W/year convention and one measured all-user task/space/load partition includes children, parents, caregivers, staff and other school/home/community/office activities. It is already F-attributed m2*year, no second share and no whole-dwelling/school attribution by location. Native supplier R m2*year service OR expanded B_attr=B_life*Q_area/(A_all*L_year),A_all, L_year>0, exclusive, not both and not another life division. Across all users/periods cumulative whole-life shares<=1 and closure at 1; life/occupancy/capacity/retirement changes require preserved past ledger and re-estimated remaining responsibility, not life reset. | cp_building | Q_area m2*year OR B_attr | `ghg-product-2011` |
| calc_transport | staff_travel, family_travel | q_vehiclekm=sum actual legkm*one physicalF responsibility fraction over all children/parents/caregivers/escorts/practitioners/other passengers and stops using actual route/load/space/accessibility causality. Include responsible failed/empty/outbound/return legs. Same shared leg entered once, not duplicated whole in staff_travel/family_travel or per family member. Already attributed leg no second share. Passengerkm/tonnekm requires actual load/function/unit bridge and compatible supplier R. Complete purchased fuel/vehicle/driver/emission stages versus same own-operation resources exclusive; own operations separately add each exact fuel/density/energy bridge, vehiclelife and evidenced substance/emissions. No standard distance/occupancy. | cp_staff_travel; cp_family_travel | q_attr vehicle*km | `ghg-product-2011` |
| calc_digital | voice, video | Use actual native call*min or session*min supplier convention, actual duration and endpoint/group/network coverage. Participant-minutes, messages, bytes, call-minutes and session-minutes not interchangeable without evidenced dimensional/function bridge. Ringing/setup/retry/failed/idle resources separately measured: those covered in actual supplier vector stay there, uncovered actual stages need their own exact native exchange, not zero or silent conversion into connected minutes. Partition whole multiparty sessions once across real beneficiaries; actual R>0 must match native convention/covered endpoint-network-storage stages. Covered own laptop/phone/charging/network energy not repeated. Additional actual text/storage/accessibility resource gets separate atomic exchange; no assumed media factors. These resource amounts do not establishN_F or social/clinical effectiveness. | cp_voice; cp_video | q_attr native digital quantity | `ghg-product-2011` |
| calc_waste | paper_waste, toner_waste, cardboard | Per actual exact stream netkg=gross-tare with measured moisture/drybasis, composition/contamination/source and actual fate. Reusable/unused stock or retained toner not also discarded waste. Separately collected toner versus waste cartridge-contained toner must reconcile, not duplicate same mass; casing/material components need separate actual flows. Attribute direct source and full-user residual once; supplier-covered collection/treatment stages not repeated, no automatic recycling/avoided-production credit. Physical device retirement is a separate ledger from allocated same-lifetime EOL vector. | cp_paper_waste; cp_toner_waste; cp_cardboard | specific waste kg | `ghg-product-2011` |
| calc_liquid | water, soap, wastewater | Prefer measured attributable drain, otherwise matched balance drain=incoming liquids-storageincrease-retained/drinking/evaporated/collected/exported nonsewer outputs, actual terms disjoint with measured mass/positive density bridge. Retained-in-product or collected chemical waste not also sewer. Unknown fate is gap, no assumed product-to-elementary emission; each actual pollutant requires substance/amount/fate/compartment. Negative/unexplained residual not clipped 0. | cp_water; cp_soap; cp_wastewater | drain kg | `ghg-product-2011` |
| calc_supplier | all inventory rows | Require finite actual native supplier R>0,U, function/formulation/material/quality/capacity and exact covered lifecycle stages, dimensionally/semantically matched to quantity. Cohort route: actual nativeq -> one physical attribution -> B_cohort=(q_attr/R)*B_R -> /N_F once. Proven alreadyper_F route B_F=(q_F/R)*B_R, without another share or /N_F; preserve prior attribution/normalization trace. No assumedR=1, complete counselling/printing/digital/transport/support module plus same split own stages, nativeasset service plus lifetime expansion, or physical purchase/current retirement plus allocated lifecycle. Reference output count unchanged by input allocation. | each actual native supplier protocol; cp_service | matched supplier inventory | `ghg-product-2011` |
| calc_normalize | all inventory rows | Cohort-attributed native quantities/vectors divided by same positiveN_F once after actual production/one physical share/supplierqR; provenalreadyper_F bypasses division. Raw outputN_F normalizedN_F/N_F=1 Item(s). Keep actual preparation/failed/no-show/retry/standby/travel/bounded liaison and follow-up responsibility, not fictitious delivered encounters. N_F=0 no encounter intensity, not zero footprint. Individual and family cases, group/remote channels and different tasks/quality/duration/courses not exchangeable without actual service equivalence and conversion evidence; outcomes or reduced assistance not credit. | cp_service; each native protocol | amount per defined F encounter | `ghg-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_case | reference_service | Actual child-related social purpose, needs and qualification/source; school problems not blanket excluded, educational-process function separately reviewed; actual individual/family case basis, roles, qualified delivery/task-quality/access/privacy/duration/channel evidence. Family participation and viewpoint context not automatic legal or clinical rules. | `unsd-cpc3-2025`; `un-alternative-care-2009` |
| dq_trace | all inventory rows | Representative actual topic/needs/workload/channel and season/sample size; failed/preparation/open-case/follow-up responsibility; all-user physical drivers, exact stock/formulations and native supplier R/stages, asset/power/life/fate history. Disclose uncertainty and unknowns, privacy limits and sensitivity; no successful-family-only selection or invented default. | `ghg-product-2011` |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | reference_service | Verify whole child-related individual/family purpose, generally-parent role without exclusive parent/age assumption, actual school-social versus education-process 92920 boundary, and independent clinical/legal/residential/childcare/welfare functions. Actual task/quality/extent/duration/channel/case convention and fulfilled endpoint required; uncertain applicability remains review. | `unsd-cpc3-2025` |
| validate_pipeline | all inventory rows | PositiveN_F and unique case endpoint, no registration/attendance/messages/family-member multiplication. Nativequantity/state -> one all-user share -> actual positive matched supplier R -> one normalization or provenper_F. Gross/internal return/net withdrawal/WIP, own-device power and lifetime historical conservation reconcile; same travel legs/full module/split stages not duplicated. Failed/preparation resources retained, missing notzero. | `ghg-product-2011` |
| validate_identity_outcomes | all inventory rows | Verify each exact atomic identity/type/official local name/property-unit chain before UUID-bound use; candidate reference remains declared unresolved, count support not product identity. Actual canonical parser controlled EN/ZH metadata and blank-row/manifest sets equal. Mechanical pass is not scientific approval, effectiveness/safety/equivalence or reduced-guidance/avoided-care/abuse/adoption credit. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional child-related social guidance encounter inventory for one homogeneous F and explicit case basis |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched actual social function, recipient-case need/task/quality/extent/duration/channel and scope after applicability/study/identity review |
| excluded_use | Universal counselling/parenting footprint; all school problems excluded; clinical/legal/placement/education merger; attendance/messages as delivery; reduced support or avoided burden credit |
| required_metadata | AllF qualifiers/case basis; actual recipients/social-purpose/neighbors; W/N_F; endpoint/channel/group/failure/preparation/follow-up; full-user shares; raw/native R/stages; materials/stocks/assets/ownpower/life/travel/digital/fates |
| required_quality_disclosure | Actual needs/quality/qualified role/participation/access/privacy/duration; sampling/topic mix; open/failed/standby/follow-up responsibility; identity/quantity/life/fate gaps and scenarios |
| update_trigger | Function, qualification/case basis, actual task/quality/duration/channel/endpoint/follow-up; all-user drivers, materials/supplier R/stages/stocks/asset architecture/life or fates change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), original PDF pages 512 (93520/9352/93510/93530/93590), 511 (parent 935), 505 (92920), 507 (medical), 508 (nursing), 509 (paramedical/residential), 410 (legal). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full category and school-social/education-process and other actual function boundaries; all five classification levels |
| un-alternative-care-2009 | official_guidance | United Nations Guidelines for the Alternative Care of Children, A/RES/64/142, adopted 18 December 2009, published 24 February 2010, complete original PDF 2–4, 6–8 (purpose/principles, scope,family-support paras 32–38). https://digitallibrary.un.org/record/673583/files/A_RES_64_142-EN.pdf | Narrower family-support/participation/home-visit/group/case-conference context; not full 93520 definition, all its medical/education/financial/residential components, clinical/legal rules or outcome/resource defaults |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), complete original PDF 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | GeneralGHG service-unit, boundary and physical-allocation context only. All case-encounter/nativeR/stock/lifetime/failure equations are PCR-authored LCA operations pending scientific review |
