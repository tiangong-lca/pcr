---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.other-social-services-without-accommodation-for-the-elderly
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Other social services without accommodation for the elderly

## 1. Scope and Applicability

The full UN subclass includes old-age visiting and assistance services, within social services without accommodation for the elderly and disabled. Cover actual older-person social visiting and assistance across public, private, voluntary, community and other providers and brands. It is not restricted to housecleaning, one diagnosis, paid homecare, an institution or one aid. ActualF may involve a purposeful social visit/check-in, practical daily-living assistance, support coordination or access to community participation, only when the actual principal function is the qualifying old-age social service. The UN note does not prescribe a global elderly-age threshold, fixed task menu or delivery channel. [unsd-cpc3-2025]

Declare actual jurisdiction/study elderly eligibility and source, individual functional/social needs, preferences and required/delivered assistance, communication/accessibility, worker/volunteer role and actual quality/duration. A home visit, remote contact or group activity is a delivery candidate only when its actual social-support task is documented; older age, being at home, registration, booking, connection, attendance or a message alone does not establish delivery. Caregiver-mediated assistance needs an actual older-person-focused responsibility and endpoint; family/carer/staff participants do not automatically create additional completed outputs. WHO gives broader individual-needs and home/community/caregiver context, not a replacement definition for this UN class or proof that all medical long-term care belongs here. [who-ltc-2021]

Distinguish non-admitted nursing (93192), independent physician/clinical/therapy services (931), medical accommodation (93210/9311), institutional round-the-clock elderly residential care (93221) and other residential functions (932/933). The older person’s ordinary home is not an accommodation output supplied byF; staffing hours or a worker staying overnight alone does not determine institutional accommodation. Pure general housekeeping (85330), standalone transport/education, disability-vocational rehabilitation 93411 and independently defined 935 welfare/other social functions remain separately classified by actual purpose. An older person may also be disabled: review actual old-age versus disability-assistance 93493 scope without duplicating the same activity. Helping with a household or access task may be part of qualifying social assistance; the same task performed as ordinary commercial cleaning/transport or clinical nursing is not automatically 93491. Mixed or uncertain services require applicability review. [unsd-cpc3-2025]

No global age, visit length, care ratio, clinical regimen, diagnosis-based intensity or standard diet is prescribed. Do not infer lower impact/equal quality from fewer visits, reduced assistance, improved welfare or claimed avoided hospitalization/residential care. Changes in needs, access or caregiver burden are disclosed context and separate outcomes, not default denominators or credits.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.other-social-services-without-accommodation-for-the-elderly |
| classification_refs | CPC 3.0: 9 Community, social and personal services > 93 Human health and social care services > 934 Social services without accommodation for the elderly and disabled > 9349 Other social services without accommodation for the elderly and disabled > 93491 Other social services without accommodation for the elderly |
| covered_products | Full old-age visiting and assistance social function without accommodation, actual need/task/quality/duration/channel profiles |
| excluded_products | Independent clinical/nursing 931/93192; institutional/medical accommodation 932/933; pure 85330 or standalone transport/education; distinct 93411/93493/935 functions |
| representative_product | One finite actually fulfilledF social visiting/assistance encounter for a defined older-person need and task extent |
| production_route | Actual eligibility/need and social-function assessment > planned support/preparation > actual visit/assistance/contact endpoint > bounded liaison/follow-up and resource fates |
| market_state | Delivered social support, not registration, institutional residence, welfare improvement or avoided medical care |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | F old-age social visiting/assistance with specified purpose, individual need/task and direct or caregiver-mediated responsibility |
| How much | 1 Item(s), one actually fulfilled finite specifiedF encounter; no automatic visit from a registration/message or standard hour |
| How well | Actual elderly eligibility/source, functional/social/communication/access needs and preferences; required/delivered task extent/quality; appropriate worker/volunteer role; direct/caregiver/group/channel convention |
| How long or cycle | Actual encounter start/end and fulfilled duration, W and finite preparation/failure/liaison/follow-up responsibility; ongoing support/course never assumed one encounter or fixed number of visits |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Older-person social visiting-and-assistance encounter |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Actual elderly/jurisdiction/study eligibility/source; social main function and neighbors; older person/need/task/extent/quality/duration/role; home/community/remote/group/direct-caregiver endpoint; W/N_F; preparation/failed/return/standby/follow-up; all household/carer/staff beneficiaries and physical shares; meal-provision versus assistance-only scope; native R/stages; material/cloth/device history and fates; uncertainty |

The reference product UUID remains blank and manifest-declared unresolved. Verified count property/group quantify the explicit encounter only, not product identity or service-equivalence. Social visits, personal assistance, meal provision, accompaniment, caregiver-mediated tasks, remote and group delivery with different need/quality/extent/duration are separateF profiles, not interchangeable units. A family member or staff participant is not automatically another older-person output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| encounter_count | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | N_F>0 counts unique actually fulfilledF endpoints with actual task, need, extent/quality and duration. No default elderly age or visit length. Registration, booking, arrival/presence, call/message or welfare/health change alone not endpoint. |
| shared_channel | reference_service | Defined social-support extent | Item(s) | Individual/group/remote/caregiver-mediated delivery needs actual older-person-focused fulfilled task/contact evidence, with recipient-specific endpoint and no duplicate family/carer/staff outputs. Partial/failed and preparatory work not completed encounters, but resources remain in declared responsibility. Count neither group attendance nor connected minutes as automatic fulfilment. |
| energy_unit | service_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Actual AC kWh*3.6=MJ once; actual provider/voltage/mix/point-of-use recorded, DC/battery needs actual own charging/loss bridge. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented older-person eligibility/source, actual social need/purpose and responsible finiteF |
| starting_condition_role | Service entry, not permission to omit preparation/upstream or personal/borrowed existing resources |
| product_classification_scope | CPC 3.0 93491 |
| recursive_input_rule | Match actual supplier function/material/formulation/native unit/quality/capacity and covered stages; retain upstream burden and remove same-stage own/module overlaps |
| upstream_dataset_requirement | Actual task/hygiene/material, cloth/laundry/device/premises, meal/transport/voice and waste datasets with positive native R and stage/history evidence |
| disclosure | Eligibility/social-function/neighbors; actual task/quality/duration/channel; direct/caregiver/group endpoints; failed/preparation/readiness/liaison/return responsibility; all household/carer/staff shares; goods handled versus consumed; native R/stock/life/fate gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_actual_social_tasks | delivery | Include actual need/eligibility planning, visiting or assistance tasks, accessible communication, personal/daily support coordination, necessary hygiene/materials and attributable food provision, household assistance or accompaniment only within the defined social function; documentation, actual assets/utilities and waste responsibility. Clinical nursing/medical/education/transport or residence outputs are independent functions; an old person’s home or a paid-care label does not merge them into 93491. | `unsd-cpc3-2025`; `who-ltc-2021` |
| sb_failed_followup | all inventory rows | Keep actual planning, preparation, accessible-format work, failed entry/calls/no-show, waiting/standby, responsible outbound/return/empty travel and bounded liaison/follow-up resources. Record task/referral/handoff start-stop and open work across W, privacy-preserving older-person/household/provider keys; no successful-visit selection or conversion of a failed visit/appointment into output. No assumption that all subsequent family/community care is the original provider’s responsibility. | `ghg-product-2011` |
| sb_full_beneficiaries | all inventory rows | Measure actual direct task resources first. Full residual pools include the older person, other household members, carers/volunteers/staff, other clients and community users, with one physical driver partition; co-presence does not duplicate whole rooms, vehicles, meals or calls. Do not assign the whole household’s baseline energy/food/washing to a visit. Specify meal/aid provision versus assistance-only resource function and actual responsibility; client/family-supplied or borrowed inputs not zero merely because the provider did not buy them. | `ghg-product-2011`; `who-ltc-2021` |
| sb_atomic_gaps | all inventory rows | Cards are minimal actual-path conditions, not standard diet, hygiene dose, aid choice or a closed list. Each actual additional food/menu/ingredient, cleaning formulation, hygiene item, packaging, clinical/transport/support module, aid/adaptation device, fuel/refrigerant, waste and elementary substance needs its own atomic row/protocol. Actual onsite cooking/laundry versus complete suppliers exclusive by stage. Only evidenced physical absence permits not_applicable; unknown applicability, quantity, identity, quality, native R, life or fate is a gap, not zero. Actual cooling/fuel/digital additions need their own native balance/conversion and overlap evidence. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assistance | Actual older-person visiting and assistance | required | Actual selectedF social function and channel | foreground | 1 Item(s) |
| support | Actual support/premises/laundry | conditional | Actual selectedF social function and channel | foreground | 1 Item(s) |
| delivery | Defined social-support delivery | required | Actual selectedF social function and channel | foreground | 1 Item(s) |
| waste | Actual material fates | conditional | Actual selectedF social function and channel | foreground | 1 Item(s) |

### Process: Actual older-person visiting and assistance (`assistance`)

#### Inputs

##### Product flows

###### Liquid hand soap (`soap`)

Only actual finished hygiene formulation used for qualifying assistance, no dose or clinical regime.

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

###### Liquid household laundry detergent (`detergent`)

Only actual laundry-support formulation if part of qualifying social assistance; pure commercial housekeeping is a separate function.

- Selected flow: Liquid household laundry detergent
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_detergent`
- Sources: `ghg-product-2011`

###### New cotton washcloth (`washcloth`)

Actual reusable washcloth lifetime provision to F, not new purchase for every visit.

- Selected flow: New cotton washcloth
- Flow property / unit: Number of products / Item(s)
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_washcloth`
- Sources: `ghg-product-2011`

###### Uncoated printing paper (`paper`)

Actual accessible support information, task/check-in or liaison records; no required paper per older person.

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

###### Externally supplied prepared lunch meal (`meal`)

Conditional actual specified menu/portion supplied withinF bundle only; assistance with shopping/eating does not automatically include all routine food consumption.

- Selected flow: Externally supplied prepared lunch meal
- Flow property / unit: Meal count / meal
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_meal`
- Sources: `ghg-product-2011`

###### Communication-tablet service (`tablet`)

Only actual task-related device service; personal/family-owned or loaned equipment is not zero or a new asset per encounter.

- Selected flow: Communication-tablet service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_tablet`
- Sources: `ghg-product-2011`

###### Electric-kettle service (`kettle`)

Only actual task-related device service; personal/family-owned or loaned equipment is not zero or a new asset per encounter.

- Selected flow: Electric-kettle service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_kettle`
- Sources: `ghg-product-2011`

###### Walking-frame service (`frame`)

Only actual task-related device service; personal/family-owned or loaned equipment is not zero or a new asset per encounter.

- Selected flow: Walking-frame service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_frame`
- Sources: `ghg-product-2011`

### Process: Actual support/premises/laundry (`support`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`service_power`)

Actual attributable social-support task/device/office/community loads only, not the entire dwelling merely because visited.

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

Only actual attributable purchased heat, with dwelling baseline and other beneficiaries separately justified.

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

Actual task/hygiene/attributed cleaning or meal-support water only, not all household use.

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

###### Cotton washcloth laundering service (`laundry`)

Only actual dry washcloth kg per wash/rewash ofF responsibility; not all household laundry.

- Selected flow: Cotton washcloth laundering service
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laundry`
- Sources: `ghg-product-2011`

###### Older-person social-support premises service (`building`)

Only actual attributable office/community/meeting or task-space capacity, with dwelling baseline and all users disclosed; not total home ownership simply because visited.

- Selected flow: Older-person social-support premises service
- Flow property / unit: Area-time / m2*year
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_building`
- Sources: `ghg-product-2011`

### Process: Defined social-support delivery (`delivery`)

#### Inputs

##### Product flows

###### Social-support worker road-transport service (`staff_travel`)

Actual worker/volunteer visit or liaison legs, including responsible failed/return/empty legs, not one assumed round-trip per visit.

- Selected flow: Social-support worker road-transport service
- Flow property / unit: Vehicle-distance / vehicle*km
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_staff_travel`
- Sources: `ghg-product-2011`

###### Accompanied older-person road-transport service (`elder_travel`)

Only actual transport resource in a defined social-assistance path; standalone transport output and medical ambulance functions remain separate.

- Selected flow: Accompanied older-person road-transport service
- Flow property / unit: Vehicle-distance / vehicle*km
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_elder_travel`
- Sources: `ghg-product-2011`

###### Voice-call transmission service (`voice`)

Only actual remote social-support transmission, not evidence that a welfare check or assistance endpoint was fulfilled merely because dialled.

- Selected flow: Voice-call transmission service
- Flow property / unit: Call-time / call*min
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_voice`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Older-person social visiting-and-assistance encounter (`reference_service`)

One actually fulfilled finiteF social visiting/assistance encounter, with need/function/task extent/quality/duration/channel. RawN_F normalizedN_F/N_F=1 Item(s), not improved welfare or avoided care.

- Selected flow: Older-person social visiting-and-assistance encounter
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

###### Waste externally supplied prepared lunch (`meal_waste`)

Only actual specifiedF meal residues, not the entire household food waste or a fixed meal waste ratio.

- Selected flow: Waste externally supplied prepared lunch
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_meal_waste`
- Sources: `ghg-product-2011`

###### Discarded cotton washcloth (`cloth_waste`)

F lifetime disposal share of actual reusable cloth, not all physical retirement inW and not an extra disposal if complete lifecycle already covers it.

- Selected flow: Discarded cotton washcloth
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cloth_waste`
- Sources: `ghg-product-2011`

###### Social-assistance task washing wastewater (`wastewater`)

Only actual attributable task/hygiene/laundry drain, with retained/drinking/evaporated/collected liquid excluded from sewer.

- Selected flow: Social-assistance task washing wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_wastewater`
- Sources: `ghg-product-2011`

###### Waste uncoated paper (`paper_waste`)

Only the actual specific material stream; other materials/contamination streams separately identified.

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

###### Waste corrugated cardboard (`cardboard`)

Only the actual specific material stream; other materials/contamination streams separately identified.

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

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| alloc_all_users | all inventory rows | Direct-measure/subdivide actual tasks first. One residual physical partition includes all older persons/household/family/carers/workers/volunteers and other service users, matching task/load/space-time/dry-load/route/capacity and period; shares sum to 1. Direct or already F-attributed native quantity gets no second share. Group or family attendance does not multiply whole sessions/rooms/vehicles/calls. No automatic equal-visit allocation across unequal needs. | `ghg-product-2011` |
| alloc_life_stages | all inventory rows | Complete purchased meal/laundry/voice/transport/device stages versus same onsite split resources exclusive. Native device/space service and expanded lifetime vector exclusive; historical personal/borrowed cloth/device provision distinct from physical purchases, transfers and current retirement. Retain all-user/all-period cumulative lifetime shares<=1 and closure/history. Economic fallback only after justified physical-driver failure and sensitivity. No avoided-hospital/residential/benefit/food credit or equivalence from less support/fewer visits. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service_power | support | service_power | Native assistance/task/asset/material records and explicit bridge | AC start/end kWh; reset/import/export; task/device/office submeter; actual household/family/carer/staff/other user pools; failed/preparation/standby; charging scope; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_power; actual AC boundary and own-device loss bridge | MJ | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_heat | support | heat | Native assistance/task/asset/material records and explicit bridge | thermal MJ/GJ meter; actual zones/period; task/space-time/load; other household/community/office beneficiaries; readiness; supplier stages; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_heat; no whole-home or fixed heat-per-visit assumption | MJ | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_water | support | water | Native assistance/task/asset/material records and explicit bridge | actual meter/collected volume; density/conditions; task and all-user source; retained/drinking/evaporated/drain/nonsewer/storage outlets; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_water and calc_liquid; provider/recipient-supplied quantities equally traced | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_soap | assistance | soap | Native assistance/task/asset/material records and explicit bridge | formulation/lot; unused U0/U1; external receipts/returns/transfers; gross issueG/internal returnR; unused in-process W0/W1; actual used/discard/loss; volume/rho; package stages; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap; unused-store discard/loss S outside G; disjoint process discard/loss | calc_stock; finished solution versus active ingredient/container separate | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_detergent | assistance | detergent | Native assistance/task/asset/material records and explicit bridge | actual formulation/concentration/lot; U0/U1/external flows; gross issue/internal unused return; W0/W1; actual use/discard/loss; volume/rho; dilution water and supplier coverage; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap; unused-store discard/loss S outside G; disjoint process discard/loss | calc_stock; onsite split washing versus covered complete laundry stages exclusive | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_washcloth | assistance | washcloth | Native assistance/task/asset/material records and explicit bridge | specific cloth ID/composition/dry mass; opening unused/in-use; new/used/borrowed receipt; issue/return/transfer; actual F and all-beneficiary lifetime use/wash driver; history/remaining life; repair/end fate; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_textile; manufacturing equivalent separate from physical stock/retirement | Item(s) | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_laundry | support | laundry | Native assistance/task/asset/material records and explicit bridge | cloth ID/dry mass/cycle; household/recipient/carer/staff/mixed load; actual dry-mass driver; supplier R drykg and washing/drying/chemicals/water/energy/transport stages; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_laundry; supplier complete stages versus onsite detergent/water/power expansion exclusive | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_paper | assistance | paper | Native assistance/task/asset/material records and explicit bridge | actual format/sheets/grammage/size/dry mass; stock U0/U1 and external flows; issue/unused return/in-process; recipient/carer/copies; actual print/ink/packaging stages; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap; unused-store discard/loss S outside G; disjoint process discard/loss | calc_stock; actual other format/ink/printer resource added separately when present | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_meal | assistance | meal | Native assistance/task/asset/material records and explicit bridge | actual menu/portion/composition/texture; provided versus merely handled household groceries; opening/closing unused meals; receipts/unused returns/transfers; served/spoiled; older person/carer/staff/other recipients; supplier R meal and kitchen/coldchain/packaging/heating/waste stages; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_meal; meal provision versus assistance-only boundaries declared, each actual other menu/ingredient separate | meal | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_tablet | assistance | tablet | Native assistance/task/asset/material records and explicit bridge | own assetID/type; custodian/owner; opening new/used/in-use/loaned; issue/return/transfer; actual F versus personal/family/carer/staff/other use and reserved/idle responsibility; SAME-driver H_life; own tablet power/charging/battery and accessible audio/display architecture; actual measuredAC or DC-to-AC charging/loss bridge only where present; evidenced absence versus unknown; past/remaining shares; maintenance/retirement; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_device; each own architecture/lifetime/stages, no generic care-device assumption | device*h | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_kettle | assistance | kettle | Native assistance/task/asset/material records and explicit bridge | own assetID/type; custodian/owner; opening new/used/in-use/loaned; issue/return/transfer; actual F versus personal/family/carer/staff/other use and reserved/idle responsibility; SAME-driver H_life; own kettle heat/capacity/power/control/standby architecture; actual measuredAC input for its task; actual supplier module energy coverage; evidenced absence versus unknown; past/remaining shares; maintenance/retirement; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_device; each own architecture/lifetime/stages, no generic care-device assumption | device*h | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_frame | assistance | frame | Native assistance/task/asset/material records and explicit bridge | own assetID/type; custodian/owner; opening new/used/in-use/loaned; issue/return/transfer; actual F versus personal/family/carer/staff/other use and reserved/idle responsibility; SAME-driver H_life; own frame manual/mechanical/electric components and load/capacity; actual power/charging/battery only if present, actual AC/DC-loss bridge; no battery imposed on manual device; evidenced absence versus unknown; past/remaining shares; maintenance/retirement; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_device; each own architecture/lifetime/stages, no generic care-device assumption | device*h | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_building | support | building | Native assistance/task/asset/material records and explicit bridge | actual areas/W overlap years; own/home/community zones; additional task or shared actual load/area-time driver; older persons/family/carers/staff/other activities; readiness; A_all/L_year/lifetime stages/history; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_building; native service OR expanded whole-life vector, no overlap or second share | m2*year | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_staff_travel | delivery | staff_travel | Native assistance/task/asset/material records and explicit bridge | actual mode/route/leg/stops; km; all clients/workers/tasks; failed/return/empty; load/space/stop causal responsibility; supplier R/stages; own versus purchased; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_transport; actual dispatch/route and stage exclusion | vehicle*km | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_elder_travel | delivery | elder_travel | Native assistance/task/asset/material records and explicit bridge | actual older-person/group/escort/family route/leg; km/load/accessibility/space; purpose and all beneficiaries; return/empty; provider handoff; supplier R vehiclekm/covered stages; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_transport; same shared journey not duplicated per person or added again as staff_travel | vehicle*km | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_voice | delivery | voice | Native assistance/task/asset/material records and explicit bridge | actual call/thread/connection IDs; connected or network-occupied minutes convention; participants/endpoints/accessibility; failed/ring/setup/retry/idle separately; actual supplier R nativeunit/voice/network/endpoint stages; own tablet/AC overlap; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_voice; actual native convention and unfulfilled-contact resources, not messages/minutes as reference output | call*min | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_meal_waste | waste | meal_waste | Native assistance/task/asset/material records and explicit bridge | actual menu-specific net wetkg; composition/moisture; edible unused stock versus waste; elder/carer/staff source; gross/tare; real treatment and supplier coverage; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_waste; no avoided-food credit, unused edible returns remain stock | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_cloth_waste | waste | cloth_waste | Native assistance/task/asset/material records and explicit bridge | specific clothID/dry retiremass/end fate; F/all-beneficiary lifetime driver; prior shares and actual remaining-life scenario; physical retirement ledger versus lifecycle share; supplier coverage; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_textile; manufacture/laundry/disposal scope reconciled | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_wastewater | waste | wastewater | Native assistance/task/asset/material records and explicit bridge | actual measured drain or full liquid balance; volume/rho/composition; older person/family/carer/staff/task; inlet/storage/retained/drinking/nonsewer/evaporated outputs; actual treatment; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_liquid; no automatic product-to-water/air elementary emission | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_paper_waste | waste | paper_waste | Native assistance/task/asset/material records and explicit bridge | dry netpaperkg; moisture/tare; ink/coating; confidentiality; actual source/treatment; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_waste; actual treatment, no automatic recycling/substitution credit | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_cardboard | waste | cardboard | Native assistance/task/asset/material records and explicit bridge | dry-basis net cardboard mass; moisture/tare/composition/contamination; actual material delivery source; supplier treatment/collection scope; quantity_state; F/W/N_F; direct F versus full-beneficiary physical driver d/H; actual supplier R/U/function/material/quality/capacity/covered stages; prior attribution/normalization; overlap | calc_waste; actual treatment, no automatic recycling/substitution credit | kg | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | per reference flow | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_reference_service | delivery | reference_service | Native assistance/task/asset/material records and explicit bridge | older-person/encounter/provider keys; actual jurisdiction/study elderly eligibility/source and needs; social support function/neighbor decision; task/extent/quality/duration/channel; direct or caregiver-mediated endpoint and evidence; planned/actual/delivered/partial/failed; group participants; preparation/travel/readiness/follow-up bounds; W/N_F | cp_service; actual fulfilled agreed social task/contact, not registration/booking/presence/message | Item(s) | Each actual task/lot/event/interval, reconcileW | W=[t0,t1) | SelectedF and all actual older-person/household/carer/staff beneficiaries | Raw outputN_F; normalizedN_F/N_F=1 Item(s) | Actual identity/function/unit/stock/life/fate, delivery quality and native R/stage evidence; unresolved residuals |
| cp_service | delivery | qualified_F_endpoint | Finite actual social visiting/assistance and responsibility ledger | older-person/encounter/household/provider keys; actual elderly/jurisdiction/study eligibility/source; social main function and neighbor review; actual individual functional/social/communication/access needs/preferences; required/delivered task extent/quality/worker-volunteer role/active duration; planned versus actual start/end; home/community/remote/group/direct-caregiver-mediated channel; actual fulfilled/partial/failed/registration/preparation; actual task/social-contact endpoint evidence; all participants/beneficiaries; failed entry/call, waiting/outbound-return/standby and bounded referral/follow-up handoffs; actual resource keys; W | Verify actual older-person-focused agreed task or social contact fulfilled with appropriate evidence, including caregiver corroboration where relevant, no universal verbal acknowledgment requirement. Deduplicate target encounters/provider records and group/family roles; preserve incomplete/failed/preparatory and bounded liaison resources, not booking/presence/message or welfare improvement | Item(s) | Each actual endpoint and all failed/preparation work | W and linked responsibility history | One homogeneous social function/need/task-quality/duration/channelF | N_F=count actually fulfilled defined F endpoints>0, not registration or welfare improvement | Elderly eligibility/social function; actual recipient quality/access/preferences/privacy; worker role; direct/caregiver/group endpoint; failed/open/follow-up resources and all-user drivers; unknowns not zero |

### Calculation Rules

These are authored foreground LCA operations pending scientific review. UN defines old-age visiting/assistance; WHO provides broader individual-needs/home-community/carer context, including independent medical/residential pathways outside this class; GHG provides general service/boundary/physical-allocation context. None prescribes this encounter unit, age, task menu, group size, duration, device, lifetime or resource/health factor. Inputs finite, amounts/time nonnegative; measured density/unit mass/life/native R/driver and N_F denominators positive with matching F/function/unit/period. Unknown applicable conversion or quality remains a gap.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_count | reference_service | For one predeclaredF/W, N_F=count unique actually fulfilled older-person social visiting/assistance encounters with agreed purpose/task extent, quality, actual duration and channel evidenced. Direct social interaction or practical task completion may be the endpoint; no clinical/welfare improvement required. Caregiver-mediated assistance needs actual linkage and fulfilled older-person-focused task, not automatic extra encounters for each family/carer/staff member. Group/remote/asynchronous task endpoints and unlike need/intensity/channel profiles separately defined. Registration, booking, being at home, mere attendance or message not completed output. Partial/failed work separately recorded with actual resources; N_F>0, rawN_F normalizedN_F/N_F=1 Item(s). | cp_service; cp_reference_service | N_F Item(s) | `ghg-product-2011` |
| calc_share | all inventory rows | Tag pool_unallocated, cohort_attributed orper_F. For disjoint raw pools q_attr=q_directF+(d_F/H_all)*q_shared, H_all>0,0<=d_F<=H_all. One actual full-beneficiary physical partition covers older people, household/family/carers, workers/volunteers and other activities/clients; shares sum 1. Use task/load/area-time/dry-load/route/capacity responsibility, not equal age/attendance or full dwelling attribution. AlreadyF-attributed q receives no second share. Preparation/failed/travel/standby responsibility retained in actual F or explicit capacity/failure account; service output count never inflated to absorb it. | each native protocol; cp_service | q_attr | `ghg-product-2011` |
| calc_power | service_power | E_MJ=(end_kWh-start_kWh)*3.6, reconciling reset/import/export and actualAC point-of-use. Direct task/device loads and disjoint residual pools allocated once over true household/centre/office beneficiaries. ActualDC/battery requires measuredAC input or actual charging/loss bridge, not assumed 100% efficiency. Supplier-covered kettle/tablet/laundry/voice stages removed once; whole household consumption not assigned merely because visited. | cp_service_power | E_attr MJ | `ghg-product-2011` |
| calc_heat | heat | Measured thermalMJ, actualGJ*1000=MJ. Match zone/period and physical task/load/area-time pool including assigned readiness, full dwelling/centre/office beneficiaries and actual attribution rationale. Complete purchased heat versus same onsite fuel stages exclusive; no heat-per-age/visit factor. | cp_heat | heat_attr MJ | `ghg-product-2011` |
| calc_water | water | Use measured mass or m_kg=V_m3*rho_kg_per_m3 with actual positive density/conditions; reconcile drinking/retained/evaporated/storage/nonsewer/drain outlets. Attribute actual task quantity or residual all-user pool once, excluding supplier-contained laundry/meal stages; not entire dwelling water by visit count. | cp_water | water_attr kg | `ghg-product-2011` |
| calc_stock | soap, detergent, paper | Per exact formulation/product/lot, Q_net=U0+external_receipts-U1-external_unused_returns-external_transfers is net unused-store withdrawal. Internal reusable unconsumed returnR enters store balance/U1 or later gross issueG, never deducted again externally. With actual unused-store discard/lossS outsideG, Q_net=G-R+S. Keep opening/closing unconsumed in-process W0/W1 outside U0/U1; gross process W0+G=used+process_discard+R+W1+process_loss, disjoint actual terms. Thus material-use quantity Q_use=Q_net+W0-W1=used+process_discard+process_loss+S enters native pipeline; carry unused/in-process stock and its upstream burden history until use, not charge closing stocks then charge again. Count*measured dry unitmass or actual volume*positive density, exact finished formulation/concentration and units; active ingredient/container not finished mass. Actual externally supplied full stages versus split ingredients/water/printing exclusive. | each exact stock protocol | Q_use native material quantity | `ghg-product-2011` |
| calc_meal | meal, meal_waste | Per actual specified menu/portion, q_meal=opening_unused+received-closing_unused-unused_returns-outside_transfers; reconcile served and actual attributable spoiled/discarded meals. Mere shopping/handling of household goods is not their consumption by support; declare meal-provision versus assistance-only function before allocation and compare only matched bundles. Record all older-person/carer/staff/other portions, actual R meal and supply/transport/heating/packaging/waste stages. Onsite preparation from ingredients instead requires each actual ingredient and cooking/energy/water resource, not another external meal background for internal output. No standard diet/portion/waste rate. | cp_meal; cp_meal_waste; actual food records | q_attr menu-specific meals | `ghg-product-2011` |
| calc_textile | washcloth, cloth_waste | Physical cloth purchases/opening unused or in-use/new-used-borrowed receipts/issue/return/transfer/retirement are a separate ledger. For clothj alpha_jF=u_jF/H_jlife uses SAME actual all-beneficiary service/use/wash driver, H_jlife>0; new-cloth-equivalent inputQ_newEq=sum alpha_jF, including opening in-use/personal/borrowed cloths with preserved history/remaining-life scenarios, not current purchases. Split-lifecycle disposal kg=sum alpha_jF*m_jretire with actual dry retirement/fate or evidenced scenario; current physical retirement M_ret, W not additionally charged. Full-lifecycle module OR split manufacture/laundering/repair/disposal exclusive. All-user/all-period cumulative lifetime shares<=1, full-life closure at 1; changed life/early retirement/overrun requires remaining-share re-estimation with past history retained, not reset/clipped excess. An unused item still held for later use remains in stock. For verified loss or retirement before first use with no positive lifetime service driver, trace one physical item’s manufacturing burden and any actual separately scoped disposal to the evidenced responsibility pool. Reconcile returns, replacements and supplier-covered stages. Do not invent a use count or also charge a lifetime fraction for that same item. | cp_washcloth; cp_cloth_waste | new-cloth equivalents and lifecycle disposal kg | `ghg-product-2011` |
| calc_laundry | laundry | q_dry=sum actual dry cloth kg per wash/rewash cycle attributable to F. Actual wet shipment mass needs measured dry/moisture bridge; mixed household/client/carer/staff loads split once by actual dry-load responsibility. ExistingF-attributed kg gets no second fraction. Match actual R drykg and covered washing/drying/chemical/energy/water/transport stages; purchased complete stages versus onsite split detergent/water/power exclusive. Cloth lifetime manufacture/disposal not automatically in laundering. | cp_laundry | q_attr drycloth kg | `ghg-product-2011` |
| calc_device | tablet, kettle, frame | Per actual device retain owner/custody, opening new/used/in-use/loaned, transfer/return, other personal/family/carer/staff use and actual same lifetime driver. Choose active device-hours or assigned availability-hours including assigned standby/outage, numerator andH_life>0 in SAME units. Q_device is already F-attributed native device*h, no second share. Native supplier serviceR device*h OR expanded B_attr=B_life*Q_device/H_life exclusive, no second lifetime division. Covered manufacture/power/battery/maintenance/repair/end stages not repeated. Personal/loaned/used asset not zero or another new manufacture, transfer not retirement/avoided purchase; all-user/all-period cumulative whole-life shares<=1 and closure at 1, preserve historic allocations and revise remaining shares on life changes/early retirement/overrun. Each own actual drive/power/charging/battery architecture controls presence; manual absence evidenced, unknown not absent. | cp_tablet; cp_kettle; cp_frame | Q_device device*h OR B_attr | `ghg-product-2011` |
| calc_building | building | Q_area=A_directF*y_W+sum A_shared*y_W*s_F is already attributed m2*year under actual W/year convention and measured task/space/load duty across all household/community/office beneficiaries. Do not infer whole dwelling attribution from a visit or count caregiver presence as extra entire room use. NativeR m2*year service OR expanded B_attr=B_life*Q_area/(A_all*L_year),A_all, L_year>0, exclusive; no second share or life division. All-user/all-period cumulative whole-life shares<=1 and full-life closure at 1; preserve past allocations, revise remaining life/unused/early-retirement responsibility, no life reset. | cp_building | Q_area m2*year OR B_attr | `ghg-product-2011` |
| calc_transport | staff_travel, elder_travel | q_vehiclekm=sum actual legkm*one F responsibility fraction over all actual clients, workers, older people, escorts and family by route/stop/load/space/accessibility causality, including attributable failed/empty/return. Same shared leg entered once, not whole duplicated staff_travel and elder_travel or per-person backgrounds. AlreadyF-attributed legs no second share; passengerkm/tonnekm need actual load conversion and matching supplier function/R. Complete purchased service versus same-leg own fuel/vehicle/driver/emissions exclusive; own operations add each exact actual fuel/unit-density-energy bridge, vehicle life and evidenced emissions separately. | cp_staff_travel; cp_elder_travel | q_attr vehicle*km | `ghg-product-2011` |
| calc_voice | voice | q_callmin uses actual supplier-defined connected or network-occupied call convention and measured duration; match endpoints/group/accessibility and actual native R>0. Ring/setup/retry/failed-contact resources separately measured: covered supplier stages enter its vector, uncovered actual resource needs its own matched exchange, never silently convert failed/preparation time to connected minutes or assume zero burden. Call-minutes, messages/bytes and participant-minutes not interchangeable without actual dimension/function bridge. Exclude supplier-covered endpoint/own tablet/charging duplicates. Native resource amount is notN_F or proof of fulfilled social contact. | cp_voice | q_attr call*min | `ghg-product-2011` |
| calc_waste | meal_waste, paper_waste, cardboard | Per actual exact stream netkg=gross-tare with actual composition/moisture/contamination/source and treatment. Edible unused meals or reusable stock not waste. Split actual elder/carer/staff/household/other responsibility once by physical source/task, not whole household waste per visit. Supplier-covered waste stages not repeated and no recycling/food-substitution credit. Cloth retirement follows calc_textile, not blanket current physical retirement attribution. | each exact waste protocol | specific waste kg | `ghg-product-2011` |
| calc_liquid | water, soap, detergent, wastewater | Prefer measured attributable drain; otherwise matched balance drain=actual incoming liquids-storage increase-retained/drinking/evaporated/collected/exported nonsewer outputs, disjoint actual terms with measured mass/positive-density bridges. Retained-in-cloth/product or collected chemical waste not also sewer. Unknown fate is gap, no product-use-to-elementary air/water assumption; each actual pollutant needs substance/quantity/fate/compartment. Unexplained/negative residual not clipped 0. | cp_water; cp_soap; cp_detergent; cp_wastewater | drain kg | `ghg-product-2011` |
| calc_supplier | all inventory rows | Actual supplier finiteR>0 and nativeU, function/material/formulation/quality/capacity/covered stages required, dimensionally/semantically matched. Cohort route: produce actualq, physical attribution once, B_cohort=(q_attr/R)*B_R then /N_F once. Proven alreadyper_F route B_F=(q_F/R)*B_R without further /N_F; retain upstream attribution/normalization trace. No assumedR=1, complete module plus same split stages, native device service plus lifetime expansion, or physical purchase/current retirement plus allocated lifecycle. | each actual supplier/native protocol; cp_service | matched supplier inventory | `ghg-product-2011` |
| calc_normalize | all inventory rows | Cohort-attributed native quantities/vectors divided by same positiveN_F once after actual production/one physical share/supplierqR; alreadyper_F bypasses division. Raw outputN_F normalizedN_F/N_F=1 Item(s). Preparation/failed/travel/standby/bounded follow-up resources remain actual responsibleF or explicit account, never converted into fulfilled encounters. N_F=0 no encounter intensity, not 0 footprint. Different task/need/quality/duration/channel bundles remain separate. | cp_service; each native protocol | amount per defined F encounter | `ghg-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_social_need | reference_service | Actual elderly eligibility/source and social visiting/assistance main function; individual functional/social needs, preferences/accessibility/communication, worker/volunteer role and required/delivered task-quality/duration/channel. WHO integratedLTC context does not establish classification or clinical need. No uniform decline/diagnosis/age or mandatory apparatus. | `unsd-cpc3-2025`; `who-ltc-2021` |
| dq_trace | all inventory rows | Representative actual workload/need/season; sample size; direct/group/remote/caregiver convention and fulfilled task evidence; failure/preparation/return/standby/follow-up responsibility; material/formulation stock, textile/device/power histories, native R/stages and physical all-user drivers. Disclose unknown identity/fates, uncertainty, life/capacity scenarios and privacy limits. Do not select only improved or successful-visit cases. | `ghg-product-2011` |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_social_scope | reference_service | Verify actual elderly qualification/source, social main function and finiteF need/task/quality/duration/channel endpoint. Review nursing/clinical 93192/931,medical/residential 93210/93221,93411/93493/935,pure cleaning/transport/education by actual purpose, not older age or being at home. Mixed/unknown applicability remains review. | `unsd-cpc3-2025` |
| validate_pipeline | all inventory rows | Positive actualN_F, unique fulfilled tasks and no automatic registration/presence/message/group-family counts; failed/preparation resources retained. Native quantity/state -> one full-user physical share -> matched finite positive actual R -> unique normalization or provenper_F. Net/gross/internal-return/in-process stocks, cloth/device whole-life versus physical purchase/retirement and own-device power must reconcile; no duplicate supplier/own/split stages or same shared travel leg. Unknown/negative/unexplained applicable evidence remains gap, not 0 or absence. | `ghg-product-2011` |
| validate_identity_outcome | all inventory rows | Before UUID-bound handoff verify each exact atomic identity/type/official localized name/property-unit chain; candidate reference explicitly unresolved and count support not product identity. Check both actual parsed language metadata and blank-row manifest set. Mechanical pass does not approve scientific method, quality/effectiveness equivalence or avoided-hospital/residential/benefit credit; reduced assistance or wellbeing change is not output. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional older-person social visiting/assistance encounter inventory for one homogeneous F |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched actual social main function/need/task/quality/duration/channel and role after applicability/study/identity review |
| excluded_use | Universal elderly/homecare footprint; medical/residential/domestic merger; registration/message as delivery; fewer visits/less support as equivalence; avoided-hospital/residential/benefit/food credit |
| required_metadata | AllF qualifiers and elderly source; social-function/neighbors; W/N_F; direct/group/remote/caregiver delivery and failed/preparation/follow-up; household/carer/staff physical shares; meal/baseline boundary; native R/stages; stock/textile/device/power/travel/voice/fates |
| required_quality_disclosure | Actual task/quality/preferences/access/role/duration; sampling/need mix; unfulfilled/open/standby/return/liaison responsibilities; missing identities/quantities/fates; life/stock/driver/supplier/scenario uncertainty |
| update_trigger | Social function/elderly eligibility/need/task/quality/channel or delivery/follow-up scope; actual materials/meal/laundry/device architecture/life/native R/stages/travel/waste change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), original PDF pages 511 (93491/9349/93411/93493), 508 (93192), 509 (93221/93210), 510–512 (935/residential) and 449 (85330). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full old-age visiting/assistance category and actual medical/nursing/residential/other social/cleaning neighbors |
| who-ltc-2021 | official_guidance | WHO Framework for countries to achieve an integrated continuum of long-term care (2021, ISBN 9789240038844), complete original PDF 16–19 and 38–39. https://iris.who.int/server/api/core/bitstreams/7eea5d40-06e6-4702-b42d-6f89c7c70474/content | Broader individualized functional/social needs, home/community settings and formal/informal caregiver context only. Integrated medical/residential pathways do not define 93491; no clinical/cost/age/care-ratio/benefit or resource default imported |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), original PDF 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | GeneralGHG service unit/boundary/physical allocation only; encounter/nativeR/stock/lifetime/failure/beneficiary operations are PCR-authored LCA methods |
