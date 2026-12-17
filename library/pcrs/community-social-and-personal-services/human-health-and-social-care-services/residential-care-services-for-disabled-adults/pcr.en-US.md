---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.residential-care-services-for-disabled-adults
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Residential care services for disabled adults

## 1. Scope and Applicability

This PCR covers the whole category of round-the-clock care by residential institutions for adults with physical or intellectual disabilities, including disabilities in seeing, hearing or speaking. Accommodation and actual personal assistance/supervision for daily living are the classified service, across institutions, ownership arrangements, brands and adult disability profiles. The category is not restricted to a mobility aid, an intellectual-disability diagnosis or a single care task. Intellectual, physical, sensory, communication and combined needs require actual recipient/function and task-quality strata rather than one generic adult-care average. [unsd-cpc3-2025]

The original note supplies no numerical adult-age boundary or maximum age. Declare the actual jurisdiction/study definition, source, individual age, eligibility and dates of transition from young-person residential care or to elderly care. Separate 93222 and 93221 functions at actual responsibility transitions; neither turning a presumed global age nor having an adult-sized body establishes the category. Where adult and elderly populations overlap, review the actual principal care function and applicable convention, with unresolved cases explicit. A younger-adult or older-adult subgroup cannot stand for the entire adult category. [unsd-cpc3-2025]

Exclude combined accommodation and medical services under medical doctors (9311), or without a doctor supervising on the premises (93210), and education (92), as stated by UN. Distinguish 93303 facilities whose actual purpose is addiction treatment, psychiatric convalescence, mental-health halfway accommodation or the particular institutional functions named there; an intellectual or psychosocial disability label alone does not move every residence between 93223 and 93303. Other social accommodation 93304, young/elderly services and nonresidential/day support are separate when their actual function applies. Independent medical, nursing, therapy, education, employment/day activity and community-support outputs do not become this residential output because the adult receives them while resident. Separate responsible stages and review genuine mixed-function institutions. [unsd-cpc3-2025]

Adult support needs and environmental or information barriers vary. Record actual individual communication/access requirements, assistance versus supervision, participation choices and required/delivered task quality; adult status does not imply self-sufficiency or constant high dependence. Privacy-preserving evidence of resident preferences and actual provider/family responsibilities supports interpretation, not a new clinical or legal prescription. The source describes diverse disability needs; the following service-accounting rules are authored LCA methods. Lower support or fewer community outings is not automatically equal-quality care or an environmental improvement. [who-disability-2026; who-assistive-technology]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.residential-care-services-for-disabled-adults |
| classification_refs | CPC 3.0: 9 Community, social and personal services > 93 Human health and social care services > 932 Residential care services for the elderly and disabled > 9322 Residential care services for the elderly and persons with disabilities > 93223 Residential care services for disabled adults |
| covered_products | Cross-provider/brand adult round-the-clock residential care for actual physical/intellectual/sensory/combined needs |
| excluded_products | Medical accommodation 9311/93210; education 92; function-specific 93303/93304; young/elderly 93222/93221; nonresidential/day support; goods-only supply |
| representative_product | One F disabled-adult resident-day of 24 actual eligible occupied resident-hours, with care-function/need/quality and away-support scope specified |
| production_route | Adult eligibility and function/need assessment > individual residential support and actual presence > leave/community or separate-service intervals > return/transfer/exit and resource reconciliation |
| market_state | Provided residential service with actual responsibilities; not independent living achieved, cure, avoided hospitalization or a newly sold aid |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | F adult residential accommodation and actual personal assistance/supervision, defined by actual daily-living support tasks and responsibility |
| How much | 1 Item(s)=24 actual eligible occupied resident-hours (one resident-day); aggregate actual partial hours, not a count of calendar nights |
| How well | Adult definition/transition source; actual physical/intellectual/sensory/combined need; assistance or supervision intensity; delivered personal-care, communication, accessibility, safeguarding and participation scope; required versus actual quality |
| How long or cycle | W=[t0,t1), actual resident presence at the declared institution, intake/open stays/temporary leave/return/hospital/transfer/exit; 24 h is dimensional service extent, not assumed stay length |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Disabled-adult residential-care resident-day service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Adult-age/eligibility/source and transitions; care function and specific neighboring exclusions; individual need, tasks, intensity and required/actual quality; actual presence, work/day/community or other absence and provider away-care scope; W/H_occ/D; capacity/reserved/vacancy; supplier/native R/stages; personal/borrowed/shared aid and textile history; actual food/hygiene/transport/fates; uncertainty |

The reference service product UUID is blank and unresolved under the candidate contract. The independently verified count property/unit group supports counting explicitly defined 24 occupied-resident-hour units only. It supplies no product identity, universal adult age, equal care quality or equivalence to medical/education/day services. Package price, funding label, one message, staff-minute, bed reservation or a change in independence cannot replace this output.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| resident_day | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | D=H_occ/24>0 from actual elapsed eligible presence intervals. Deduplicate resident/stay/unit identities and match adult eligibility transitions, timezone/daylight-saving and W endpoints. Bed counts, midnight occupancy, discharges and nominal calendar days are not this denominator. |
| responsibility_extent | reference_service | Defined adult residential service extent | Item(s) | Keep actual residence presence, direct support/staff task-hours, 24 h readiness, quality, away support and retained/vacant capacity separately. Resident participation/work/day activity is not lost care by default; its absence hours are outside H_occ, while actual residential-provider support remains in the declared numerator and is disclosed. Compare only matching task-quality/away-care conventions. |
| energy_unit | service_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Actual measured AC kWh*3.6=MJ once, with actual point of use, voltage/provider/mix/geography and charging boundary recorded. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented adult eligibility/need and actual round-the-clock institutional residential function, with responsible F/W |
| starting_condition_role | Defines service entry, not permission to omit personal/family-owned inputs, existing assets or upstream provision |
| product_classification_scope | CPC 3.0 93223 |
| recursive_input_rule | For every supplied material/service match actual native unit, function/quality/capacity and stages; include attributable upstream burden and stop duplicate same-stage expansion at verified supplier module |
| upstream_dataset_requirement | Actual utility/food/hygiene/laundry/aid/building/transport/treatment datasets with positive native R and full stock/custody/lifetime and overlap evidence |
| disclosure | Adult/function/need/quality strata; actual presence/work/day/community absence; retained capacity; own/borrowed/shared aids and payment versus responsibility; supplier stages; full-user allocation and uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_actual_adult_care | residence | Include actual assessment/intake, accommodation, personal assistance/supervision, accessible daily tasks and communication, meals/food preparation, hygiene, laundry, aid provision/maintenance/charging, facility and support/documentation, actual care-related outings/transfers and material fates. Independent education/employment/medical/day-service outputs are separate; support performed by the residential provider is attributed by actual stage/responsibility. A narrow billed-support package is not automatically the whole residential LCA boundary: separately paid housing/food/family-supplied aids remain assessed for actual attribution. | `unsd-cpc3-2025`; `ghg-product-2011` |
| sb_away_capacity | all inventory rows | Under this presence convention exclude actual work/day/community outings, leave and hospital intervals from H_occ. Track actual residence-provider away supervision, meal preparation, travel, aid custody and retained-bed/readiness responsibility separately and keep attributable resources; do not claim that fewer outings improves service. Record opening/closing stays, transfers and adult/elderly transitions so providers do not duplicate same interval or aid service. Vacant/retained/failed admission capacity has burden with an explicit responsible cohort or separate capacity account, not fictitious resident-hours; reconcile allocation over all facility beneficiaries and occupancy scenarios. | `ghg-product-2011` |
| sb_individual_inputs | all inventory rows | Conditional cards are a minimal actual-path set, not an adult diet, clinical regimen, pad/glove rate or exhaustive aid catalog. Add each other actual food/menu/ingredient, textile, chemical/formulation/medication, access/assistive device, fuel/refrigerant, package, waste and elementary substance as its own concrete atomic row/protocol. Personal/family ownership, borrowing or resident self-use does not establish zero burden; distinguish the share actually serving F from workplace/day/community or other users and retain aid history across custody changes. No default adult mass, support intensity, lifetime or staffing ratio. | `ghg-product-2011`; `who-assistive-technology` |
| sb_evidence_gaps | all inventory rows | Only evidenced physical absence permits not_applicable. Unknown applicable needs/quality, identity, stock/life history, physical conversion or waste fate is a gap, never zero. Actual onsite cooling/fuel/digital services, if present, require specific substances/resources and native bridges before use; additions are actual paths, not hypothetical recipes. No clinical outcome/avoided-medical or presumed replacement credit is provided. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| residence | Round-the-clock residential care | required | Actual route for selected F | foreground | 1 Item(s) |
| care | Actual individual care and food | conditional | Actual route for selected F | foreground | 1 Item(s) |
| support | Residential support and infrastructure | conditional | Actual route for selected F | foreground | 1 Item(s) |
| transport | Actual resident transport | conditional | Actual route for selected F | foreground | 1 Item(s) |
| waste | Actual material fates | conditional | Actual route for selected F | foreground | 1 Item(s) |

### Process: Round-the-clock residential care (`residence`)

#### Outputs

##### Product flows

###### Disabled-adult residential-care resident-day service (`reference_service`)

One F-profile service unit =24 actual eligible occupied resident-hours; raw output D=H_occ/24, normalized D/D=1 Item(s).

- Selected flow: Disabled-adult residential-care resident-day service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_reference_service`
- Sources: `unsd-cpc3-2025`

### Process: Actual individual care and food (`care`)

#### Inputs

##### Product flows

###### Externally supplied prepared lunch meal (`meal`)

Conditional actual externally supplied lunch of specified menu and portion only, not a universal diet or onsite internal meal background.

- Selected flow: Externally supplied prepared lunch meal
- Flow property / unit: Meal count / meal
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_meal`
- Sources: `ghg-product-2011`

###### Uncooked milled rice (`rice`)

Conditional actual onsite kitchen ingredient example only; no prescribed food, portion or nutritional plan.

- Selected flow: Uncooked milled rice
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_rice`
- Sources: `ghg-product-2011`

###### New cotton bed sheet (`sheet`)

Life-cycle new-sheet-equivalent provision to F, not physical purchases or one new sheet per occupied day.

- Selected flow: New cotton bed sheet
- Flow property / unit: Number of products / Item(s)
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_sheet`
- Sources: `ghg-product-2011`

###### Liquid hand soap (`soap`)

Only actual personal-care/hygiene formulation, no standard use rate.

- Selected flow: Liquid hand soap
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_soap`
- Sources: `ghg-product-2011`

###### Nitrile personal-care glove (`glove`)

Only actual protective use; other glove polymers are separate products.

- Selected flow: Nitrile personal-care glove
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_glove`
- Sources: `who-waste-2024`

###### Disposable cellulose-based incontinence pad (`pad`)

Only actual finished pad used for actual individual care needs; not pure cellulose or a universal continence plan.

- Selected flow: Disposable cellulose-based incontinence pad
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pad`
- Sources: `ghg-product-2011`

###### Powered wheelchair service (`wheelchair`)

Conditional actual mobility, communication or transfer aid; no model or impairment defines the whole category.

- Selected flow: Powered wheelchair service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_wheelchair`
- Sources: `who-assistive-technology`

###### Communication-tablet service (`communication`)

Conditional actual mobility, communication or transfer aid; no model or impairment defines the whole category.

- Selected flow: Communication-tablet service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_communication`
- Sources: `who-assistive-technology`

###### Personal transfer-hoist service (`hoist`)

Conditional actual mobility, communication or transfer aid; no model or impairment defines the whole category.

- Selected flow: Personal transfer-hoist service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_hoist`
- Sources: `who-assistive-technology`

### Process: Residential support and infrastructure (`support`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`service_power`)

Actual facility, assistive-device charging, kitchen and support loads only; deduct supplier-contained loads once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_service_power`
- Sources: `ghg-product-2011`

###### Purchased district heat (`heat`)

Only actual purchased heat; onsite fuel and complete supplier heat stages are exclusive.

- Selected flow: Purchased district heat
- Flow property / unit: Energy / MJ
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_heat`
- Sources: `ghg-product-2011`

###### Potable tap water (`water`)

Actual drinking, cooking, personal hygiene and attributable cleaning; separately identify laundry supplier coverage.

- Selected flow: Potable tap water
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ghg-product-2011`

###### Cotton bed-sheet laundering service (`laundry`)

Actual dry-sheet mass at each wash; repeated washes count as real service cycles, not repeated sheet manufacture.

- Selected flow: Cotton bed-sheet laundering service
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laundry`
- Sources: `ghg-product-2011`

###### Sodium hypochlorite disinfectant solution (`disinfectant`)

Only actual cleaning product and concentration if present, not a prescribed disinfectant regime.

- Selected flow: Sodium hypochlorite disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_disinfectant`
- Sources: `who-waste-2024`

###### Residential-care building service (`building`)

Attributable residential rooms and shared accessible facilities only, including assigned readiness/vacancy; not the whole mixed institution by default.

- Selected flow: Residential-care building service
- Flow property / unit: Area-time / m2*year
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_building`
- Sources: `ghg-product-2011`

### Process: Actual resident transport (`transport`)

#### Inputs

##### Product flows

###### Accessible resident road-transport service (`transport`)

Only actual care-related resident journeys, including assigned empty/return or failed legs; staff journeys and other modes added separately when in scope.

- Selected flow: Accessible resident road-transport service
- Flow property / unit: Vehicle-distance / vehicle*km
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: `ghg-product-2011`

### Process: Actual material fates (`waste`)

#### Outputs

##### Waste flows

###### Waste externally supplied prepared lunch (`meal_waste`)

Only specified actual lunch menu/portion residues, separate from uncooked stock spoilage and onsite rice pathway.

- Selected flow: Waste externally supplied prepared lunch
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_meal_waste`
- Sources: `ghg-product-2011`

###### Waste cooked rice (`rice_waste`)

Only actual segregated cooked-rice residue of onsite route; other foods and raw rice spoilage separate.

- Selected flow: Waste cooked rice
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_rice_waste`
- Sources: `ghg-product-2011`

###### Used cellulose-based incontinence pad (`pad_waste`)

Actual finished used pad including measured retained matter; hazardous/infectious classification requires actual evidence and separate route if applicable.

- Selected flow: Used cellulose-based incontinence pad
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_pad_waste`
- Sources: `who-waste-2024`

###### Noninfectious waste nitrile personal-care glove (`glove_waste`)

Only actual noninfectious segregated stream; infectious or chemical contamination requires its own exact stream.

- Selected flow: Noninfectious waste nitrile personal-care glove
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_glove_waste`
- Sources: `who-waste-2024`

###### Residential personal-care sanitary wastewater (`wastewater`)

Actual attributable sanitary/cleaning effluent; pads, ingested/retained water and collected chemical residues excluded from sewer balance.

- Selected flow: Residential personal-care sanitary wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_wastewater`
- Sources: `who-waste-2024`

###### Discarded cotton bed sheet (`sheet_waste`)

F lifecycle disposal share of the specific reusable product, not automatic attribution of all physical retirements in W.

- Selected flow: Discarded cotton bed sheet
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_sheet_waste`
- Sources: `ghg-product-2011`

###### Waste corrugated cardboard (`cardboard`)

Actual separately collected delivery packaging only; other materials separate.

- Selected flow: Waste corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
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
| alloc_physical | all inventory rows | Direct-measure/subdivide first; only unallocated residual pools get one causal physical share. Full facility includes all actual residents, other age/function units, staff and nonresidential users where relevant; use actual area/load/meal mass/wash mass/task/route capacity and period. Separate direct intense-care tasks from common readiness; an equal resident share requires evidence of equivalent driver demand, not assumption. Disclose vacant/reserved responsibility and sensitivity. | `ghg-product-2011` |
| alloc_life_overlap | all inventory rows | Preserve all-user/all-period whole-life ledgers for buildings, durable aids and reusable textiles. Custody transfer is not new manufacture or disposal; purchases, life equivalents and physical retirement are separate. Complete supplier stages versus split onsite/asset stages are exclusive; retained-bed/away-care transfers and receiving facilities do not duplicate resources. Economic fallback needs justified physical-driver failure and sensitivity. No credit for improved independence, avoided hospital/education, less care or presumed aid replacement without a separately reviewed matched model. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service_power | support | service_power | Native records and explicit physical bridge | AC start/end kWh; resets; import/export; device/kitchen/submeter; direct-F versus all-user pool; load/area/time d/H; standby/vacant responsibility; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_power; actual AC point-of-use; DC/battery needs measured charging/loss bridge | MJ | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_heat | support | heat | Native records and explicit physical bridge | heat meter start/end MJ or GJ; network/service scope; zone/load/area-time; all-user/vacant pools; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_heat; measured thermal energy, not inferred from electricity | MJ | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_water | support | water | Native records and explicit physical bridge | water meter volume; density/conditions; direct-F task versus all-user pool; ingested/evaporated/retained/drain/storage; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_water and calc_liquid; no assumption all water becomes wastewater | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_meal | care | meal | Native records and explicit physical bridge | menu/portion/ingredients/allergen/texture specification; delivered/served/unused return/spoilage meals; resident/staff/other recipients; supplier R meals and kitchen/cold-chain/package/waste stages; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_meal; every actual other menu/meal needs its own matching atomic product; supplier-contained ingredients/energy not repeated | meal | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_rice | care | rice | Native records and explicit physical bridge | rice lot; opening/closing unused; receipts/returns/transfers; raw dry mass used/discarded; kitchen all-user portions/batch allocation; cooking water and retained mass; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_stock; each actual other ingredient/oil/food separate; internal cooked meal not another external background | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_sheet | care | sheet | Native records and explicit physical bridge | sheet ID/specification/mass; opening unused/in-use; new/used receipt; issue/return/transfer/retirement; actual all-user lifetime wash/use driver H_life; F driver u_F; prior allocations; repair/end fate; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_textile; physical stock reconciled separately from new-sheet-equivalent and disposal share | Item(s) | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_laundry | support | laundry | Native records and explicit physical bridge | sheet IDs; dry mass/cycle; mixed load/all-user share; reject/rewash; supplier R dry kg; wash/dry/transport/chemical/water/energy stages; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_laundry; purchased laundry versus onsite expansion exclusive for each covered stage | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_soap | care | soap | Native records and explicit physical bridge | formulation/lot; unused stock; receipts/returns/transfers; dispensed/discarded volume; density; concentration; package scope; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_stock; finished formulation versus active substance and container separate | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_disinfectant | support | disinfectant | Native records and explicit physical bridge | stock formulation/concentration/lot; actual volume/rho; dilution water; unused returns/loss; applied/residue/drain pathways; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_stock; supplied solution mass or split concentrate/water mutually exclusive | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_glove | care | glove | Native records and explicit physical bridge | stock/used/returned count; actual dry nitrile unit mass; task; contamination and disposal classification; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_stock; no gloves-per-resident-day assumption | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_pad | care | pad | Native records and explicit physical bridge | finished pad specification/composition/dry unit mass; stock/use/returns; resident/task; retained liquid/excreta measured separately; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_stock; matched finished-product supplier scope, each different actual product added separately | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_wheelchair | care | wheelchair | Native records and explicit physical bridge | asset ID/type/capacity; owner/custodian; new/used/borrowed/opening in-use; loan/return/transfer timestamps; F assigned availability hours versus shared all-user hours; resident/family owner; offsite work/day/community use and custody; measured powered-chair AC charging/battery scope; standby/outage; same-driver H_life; life history/maintenance/end fate; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_aid; actual assigned-service driver and matching lifetime; incoming used aid not free and not a second new manufacture | device*h | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_communication | care | communication | Native records and explicit physical bridge | asset ID/type/capacity; owner/custodian; new/used/borrowed/opening in-use; loan/return/transfer timestamps; F assigned availability hours versus shared all-user hours; resident/family owner; offsite work/day/community use and custody; actual communication-tablet power architecture; own measured AC input or measured DC/battery output with actual charging/loss bridge to AC input; own charging/battery scope only where present; supplier-included stages; evidenced absence versus unknown; standby/outage; same-driver H_life; life history/maintenance/end fate; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_aid; actual assigned-service driver and matching lifetime; incoming used aid not free and not a second new manufacture | device*h | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_hoist | care | hoist | Native records and explicit physical bridge | asset ID/type/capacity; owner/custodian; new/used/borrowed/opening in-use; loan/return/transfer timestamps; F assigned availability hours versus shared all-user hours; resident/family owner; offsite work/day/community use and custody; actual hoist drive architecture and manual/hydraulic/electric components; own power/charging/battery scope only where present; measured AC input or measured DC/battery output with actual charging/loss bridge to AC input for the electric path; supplier-included stages; manual/hydraulic architecture does not imply a battery, evidenced absence versus unknown; standby/outage; same-driver H_life; life history/maintenance/end fate; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_aid; actual assigned-service driver and matching lifetime; incoming used aid not free and not a second new manufacture | device*h | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_building | support | building | Native records and explicit physical bridge | actual areas; W overlap years; full facility user/functional zones; actual load/area-time shares; all-period life L; construction/fitout/maintenance/retirement vectors and allocation history; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_building; native area-time service OR lifetime vector, exclusive | m2*year | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_transport | transport | transport | Native records and explicit physical bridge | route/leg/stop; vehicle/mode; km; actual passengers/load/space/accessibility needs; all-client responsibility; failed/return; purchased versus own stages; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_transport; do not add full own fuel/vehicle stages to a complete purchased module | vehicle*km | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_meal_waste | waste | meal_waste | Native records and explicit physical bridge | net menu-specific wet waste; containers tare; edible/inedible/composition/moisture; served/unserved; fate and supplier-covered collection; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_waste; no assumed meal-to-waste rate or avoided-food credit | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_rice_waste | waste | rice_waste | Native records and explicit physical bridge | cooked rice wet net mass; moisture/added water; raw-rice batch; fate; retained liquid and sewer separation; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_waste and kitchen mass reconciliation; no duplicate lunch-waste copy | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_pad_waste | waste | pad_waste | Native records and explicit physical bridge | dry pad mass; retained urine/excreta/liquid; gross/tare; contamination; collection/treatment; partition against wastewater; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_pad_fate; do not also send retained liquid to sewer | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_glove_waste | waste | glove_waste | Native records and explicit physical bridge | dry nitrile/retained matter; actual contamination classification; net weighing/tare; treatment; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_waste; actual material and fate, no generic medical-waste selector | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_wastewater | waste | wastewater | Native records and explicit physical bridge | measured drain or matched inlet/output balance; resident presence; liquids/composition; storage delta; retained/excreted/evaporated/nonsewer outlets; actual treatment; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_liquid; any pollutant/elementary emission needs a separate actual substance/fate/compartment bridge | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_sheet_waste | waste | sheet_waste | Native records and explicit physical bridge | sheet ID/dry retire mass/end route; F lifetime driver; prior beneficiaries; physical retirement ledger versus cohort lifecycle share; supplier life-stage coverage; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_textile; no addition if complete sheet-lifecycle module already includes matched disposal | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_cardboard | waste | cardboard | Native records and explicit physical bridge | dry net cardboard; moisture; supplier packaging/collection scope; tare; recycling/disposal receipt; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_waste; no automatic recycling substitution credit | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_reference_service | residence | reference_service | Native records and explicit physical bridge | pseudonymous resident/stay and unit IDs; age/adult definition and transitions; need/task/intensity/quality; actual entry/exit/presence/away/transfer intervals; W; capacity/reserved/vacancy; H_occ/D | cp_census; deduplicate overlaps; actual partial hours, not discharge, bed count, staffing hours or improved independence | Item(s) | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | Raw output D Item(s); normalized D/D=1 Item(s) | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_census | residence | occupied_resident_hours | Timestamped residential care and capacity ledger | resident/stay/unit keys; actual age/eligibility source and adult-entry/elderly transition; needs/task intensity/required-delivered quality; admission/entry/exit; actual presence/away/return/hospital/transfer endpoints; open stays before/after W; timezone/daylight-saving; licensed/available/reserved/vacant capacity; staff task-hours; away-care tasks/resources; receiving-provider overlap | Intersect actual presence with F/W, remove away intervals and deduplicate overlapping stay/unit identities; audit entry/exit and open stays; reconcile capacity/absence separately and trace all responsibilities | resident*h | Each actual interval/transition and W reconciliation | W and opening/closing histories | One F need/quality/age stratum; all facility beneficiaries for pools | H_occ=sum actual eligible presence hours; D=H_occ/24>0; output D/D=1 Item(s) | Actual eligibility/function; presence/absence dedup; intake/transfer/exit; delivered quality/accessibility; capacity and missing intervals; privacy |

### Calculation Rules

These are PCR-authored foreground operations pending scientific review. UN defines the statistical category; GHG provides general service-LCA unit/boundary/allocation context; WHO provides individualized assistive-function or actual waste context. They do not prescribe these occupancy/lifetime/resource equations, age thresholds, care plans, diet or industry ranges. Use finite quantities, nonnegative elapsed times/material amounts and positive matching density/unit mass/lifetime/driver/supplier/D denominators. Unknown is a gap, not zero or not_applicable.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_census | reference_service | For one F and W=[t0,t1), H_occ=sum duration_h of deduplicated actual resident-presence intervals intersected with W and eligible adult residential-care responsibility. Remove hospital/away/leave intervals; actual partial days remain fractional. D=H_occ/24 h>0. Overnight census, licensed beds, reserved-vacant hours, staff time and discharges cannot replace this measured denominator. Output raw D then D/D=1 Item(s). Report separate actual away-supervision hours, retained-bed hours, vacancy/capacity and unsuccessful admission/preparation; do not turn them into occupied hours. | cp_census; cp_reference_service | D Item(s) | `ghg-product-2011` |
| calc_share | all inventory rows | Tag native quantity_state as pool_unallocated, cohort_attributed or per_F. For disjoint pools X_attr=X_direct_F+(d/H)*X_shared_all; H>0, 0<=d<=H. Full-user drivers cover every beneficiary and matched period, including other ages/services/staff where relevant; full allocation sums to 1. Already attributed native quantities have shared residual 0 and receive no second fraction. Use measured task/load/area-time/mass/route responsibility, not assumed identical needs. Assigned vacant/reserved/standby burden remains visible in its responsible cohort or separately disclosed capacity account; no disappearance and no inflated D. | each native protocol; cp_census | X_attr | `ghg-product-2011` |
| calc_power | service_power | E_MJ=(end_kWh-start_kWh)*3.6, reconciled for meter resets/import/export and AC boundary. Attribute direct and disjoint full-user measured load pools once, including standby/vacancy. Device DC energy requires actual AC input/charging efficiency/loss records. Remove supplier-contained kitchen/laundry/heat/charging energy once. | cp_service_power | E_attr MJ | `ghg-product-2011` |
| calc_heat | heat | Measured purchased heat in MJ; GJ*1000=MJ when actual native unit is GJ. Attribute zone/load/area-time to all beneficiaries once, retain empty-but-heated responsibility. No conversion from electricity or ambient temperature alone. | cp_heat | heat_attr MJ | `ghg-product-2011` |
| calc_water | water | m_kg=V_m3*rho_kg_per_m3 with actual documented positive density/conditions, or measured mass; reconcile storage, drinking/cooking and sewer/nonsewer outlets. Direct task amount or residual all-user pool is attributed once, including actual staff/other-service use. | cp_water | water_attr kg | `ghg-product-2011` |
| calc_stock | rice, soap, disinfectant, glove, pad | For each exact product/formulation/lot, Q_cons=opening_unused+external_receipts-closing_unused-unused_returns-external_transfers; reconcile used+attributable discarded+evidenced loss. Unused purchases are stock, not consumption. Count converts by measured dry finished-product/unit-material mass matching flow; solution m_kg=V_mL/1000*rho_kg_per_L, rho>0. Concentration w_active=m_active/m_solution does not replace finished-solution mass; dilution concentrate+water versus purchased finished formulation exclusive. Product, package, active constituent, waste and supplier stages remain distinct. Each actual extra food/chemical/material is its own atomic row/protocol; no universal diet or care dose. | each stock protocol | native consumed amounts | `ghg-product-2011` |
| calc_meal | meal, meal_waste, rice, rice_waste | External menu-specific meal provision q=opening_unused_meals+received-closing_unused-returned/transferred; reconcile actual served and attributable spoiled/unserved, actual portion/quality and all recipients. Onsite cooking instead has separate raw ingredient stock, measured cooking water/energy and batch mass/yield: raw ingredients+added water=served food+food waste+evaporated/other evidenced outputs+storage change. Allocate actual batch by measured portions/mass/need; do not infer rice mass from generic meal counts or assume uniform diets. Internal onsite meal output is not external purchased-meal background. Each actual other menu/ingredient and its specific waste is added separately. | cp_meal; cp_rice; exact kitchen/waste records | menu meals and actual food kg | `ghg-product-2011` |
| calc_textile | sheet, sheet_waste | Physical sheet stock accounts separately for opening unused/in-use, new/used receipts, loans/transfers, returns and retirement; internal issue is not another purchase. For each sheet j, alpha_jF=u_jF/H_jlife with the SAME evidenced all-user lifetime service driver (e.g. actual wash cycles), H_jlife>0; entering new-sheet-equivalent card Q_newEq=sum alpha_jF. Include opening in-use/borrowed/used sheets with preserved prior shares and actual remaining-life scenarios, not all new purchases or only current retirements. Split-route F disposal kg=sum alpha_jF*m_jretire with actual dry retirement mass/fate or documented scenario; current physical retirement M_ret, W is a different ledger and is not additionally charged to F. Full-life module OR split manufacture/laundry/repair/disposal stages exclusive. Across all users and periods cumulative lifetime shares<=1; full-life closure reconciles to 1. Revised life/early retirement requires re-estimating remaining shares, retaining history, no reset or clipped excess. An unused item still held for later use remains in stock. For verified loss or retirement before first use with no positive lifetime service driver, trace one physical item’s manufacturing burden and any actual separately scoped disposal to the evidenced responsibility pool. Reconcile returns, replacements and supplier-covered stages. Do not invent a use count or also charge a lifetime fraction for that same item. | cp_sheet; cp_sheet_waste | new-sheet equivalents; lifecycle disposal kg | `ghg-product-2011` |
| calc_laundry | laundry | q_dry=sum actual dry sheet kg per wash/rewash cycle attributed to F. Wet shipment mass needs measured moisture/dry-mass bridge. Shared loads use actual dry load responsibility and all users; existing F-attributed kg receives no second share. Match supplier R dry kg and covered wash/dry/chemical/energy/transport stages; outsourced complete stages and onsite expanded water/detergent/energy/fuel not both. Sheet manufacture is separate unless explicitly bundled. | cp_laundry | q_attr dry kg | `ghg-product-2011` |
| calc_aid | wheelchair, communication, hoist | For each actual aid, record new/used/borrowed opening stock, ownership/custody and loan/transfer responsibility intervals. Choose documented assigned availability-hours (including assigned idle/outage) or active-use-hours; use exactly the SAME driver for F numerator and full-life H_life, never active hours divided by calendar life. Q_device=sum F-attributed device-hours is the native service exchange; direct F custody/availability hours already attributed, no further s or calc_share. Shared pool hours split once using full-user responsibility. Native service with actual supplier R device*h OR expanded B_attr=B_life*(Q_device/H_life) are exclusive; no second lifetime division. Resident/family ownership and outside work/day/community use require explicit F responsibility; do not allocate the entire personally owned device to residence merely because stored there. Power-assisted mobility includes actual AC charging; battery manufacture is included in device lifecycle or separate exact battery-life provision, never both. Borrowing/used transfer retains prior life shares, is neither zero-burden nor another new manufacture; transfer/return is not disposal or avoided-new credit. Manufacturing, maintenance, charging, repair and disposal covered in supplier vector are removed from duplicate foreground stages. All-user/all-period cumulative whole-life shares<=1, complete-life closure at 1; preserve historical allocations and recalculate remaining shares on changed life/early retirement or uncertain history. | cp_wheelchair; cp_communication; cp_hoist | Q_device device*h OR B_attr | `ghg-product-2011` |
| calc_building | building | Q_area=A_directF*y_W+sum A_shared*y_W*s_F is already F-attributed native m2*year; y_W is actual W overlap in documented year convention and s_F uses full-facility beneficiaries/area-time/load responsibility including vacancy. No second share. Native supplier service R m2*year OR expanded B_attr=B_life*Q_area/(A_all*L_year), A_all, L_year>0, exclusive; Q_area is service quantity, B_attr alternative inventory vector, not another exchange nor divided by life again. Full-user/all-period cumulative whole-life shares<=1, complete-life closure at 1. Changed lifetime/early retirement/overrun requires remaining-share re-estimation with immutable past allocation history, no lifetime reset. | cp_building | Q_area m2*year OR B_attr | `ghg-product-2011` |
| calc_transport | transport | q_vehiclekm=sum actual leg distance*F responsibility share, based on actual all-passenger load/space/accessible capacity and stop/empty/return causality. Already F-attributed leg distance no second share. Passenger-km or tonne-km cannot be substituted without actual load bridge and matching supplier function/R. Complete purchased vehicle service and same-leg own fuel/vehicle manufacture/maintenance/emissions exclusive; own route instead collects each exact fuel, energy, vehicle-life and actual emission separately. | cp_transport | q_attr vehicle*km | `ghg-product-2011` |
| calc_waste | meal_waste, rice_waste, glove_waste, cardboard | Per exact stream measure net mass=gross-tare, matching moisture/composition/contamination and actual collection/treatment. Allocate measured shared waste once using actual source/batch responsibility, not default resident rates. Container, retained liquid and dry material partitions explicit; vendor-covered disposal not repeated; no automatic recycling/avoided production credit. Sheet retirement uses calc_textile, not current waste assignment. | each exact waste protocol | specific waste kg | `ghg-product-2011` |
| calc_pad_fate | pad, pad_waste, wastewater | Used-pad wet mass=actual dry finished pad+retained urine/excreta/water/other matter, each measured/reconciled. Track the same liquid/body-output basis and times: retained in pads versus sewer/other destination mutually exclusive. Never treat pad wet waste as dry pad manufacture, nor all inlet water as sewer water. If pathogen/chemical classification differs, create separate actual product-waste route. | cp_pad; cp_pad_waste; cp_wastewater | pad/water fate kg | `ghg-product-2011` |
| calc_liquid | water, wastewater, disinfectant, pad_waste | Prefer measured actual drain. Alternative matched balance: drain=attributable incoming water+other actual liquid inputs/body outputs-storage increase-ingested/exported/evaporated/retained/collected nonsewer outputs, with mutually exclusive measured terms and consistent boundary. Do not infer excretion from drinking water alone or subtract it twice. Disclose unexplained residual; do not clip negative balance to 0. Sewer treatment waste exchange differs from elementary substance emission; latter requires exact composition/fate/receiving compartment. | cp_water; cp_wastewater; cp_pad_waste | drain kg | `ghg-product-2011` |
| calc_supplier | all inventory rows | Record actual supplier native reference R, unit U, exact function/material/quality/capacity and lifecycle stages; require finite R>0 and q dimensionally/semantically matched. Raw-cohort route: attribute q_attr first, scale supplier vector B_cohort=(q_attr/R)*B_R, then divide cohort exchange/vector by D once. Already per_F route: q_F/R*B_R with proven prior attribution/normalization and no further D. Never multiply both routes, add complete module and split same stages, or assume R=1. For native versus expanded asset routes choose one matching pipeline. | each actual supplier protocol; cp_census | matched supplier inventory | `ghg-product-2011` |
| calc_normalize | all inventory rows | For cohort_attributed native quantities and expanded inventories, final amount=attributed cohort amount/D once, with D=H_occ/24>0 for the same F, W. Already per_F quantities bypass division and retain provenance; output D/D=1 Item(s). Vacant capacity is never added to D. If D=0, report capacity burden and no occupied-service intensity; zero or missing denominator cannot yield 0 footprint. | cp_census; each native protocol | amount per resident-day | `ghg-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_residence | reference_service | Retain adult definition/source, actual adult eligibility ages/transitions, full disability/need scope and homogeneous care-task/intensity/quality/accessibility strata. Institutional round-the-clock capability differs from presence quantity. Disclose away-care, partial days, vacant/retained capacity and mixed medical/education boundaries. No lifetime, standard diet/staffing/care intensity or age cutoff invented. | `unsd-cpc3-2025`; `who-assistive-technology` |
| dq_records | all inventory rows | Observe representative actual workload/season and need mix; disclose sample size, actual stock/life/loan and physical driver evidence, future-life scenarios, incomplete/failure/standby responsibilities, supplier-stage uncertainty and missing identity/fates. Use privacy-preserving resident keys. Classification and LCA do not approve a clinical care plan or justify removal of needed support. | `ghg-product-2011` |

Adult-specific quality disclosure: retain actual self-directed versus assisted daily tasks, accessible communication/information, privacy and individual participation/away-care boundaries. Do not treat adult status, aid ownership, reduced support or institutional discharge as proof of unchanged quality or independence achieved. A mixed adult case average needs actual case-mix weights and uncertainty, not a universal adult-resident multiplier. [who-disability-2026]

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_category | reference_service | Require actual disabled-adult round-the-clock residential function and explicit age/eligibility/need/quality/source. Review education/medical/other-age or social-institution overlaps by function; do not classify by impairment, brand or co-location alone. | `unsd-cpc3-2025` |
| validate_pipeline | all inventory rows | Check actual H_occ and D>0; absence/vacancy not output; full-user physical allocation exactly once; actual positive dimension/function-matched supplier R; one cohort normalization versus proven per_F route; inventory consumption versus purchases; reusable aid/textile/building history cumulative share<=1; no provider/loan/disposal/supplier-stage duplication. Negative/unexplained balances and missing applicable data remain unresolved, not clipped or marked absent. | `ghg-product-2011` |
| validate_identity | all inventory rows | Each actual exchange needs exact flow identity/type, official localized name and unit-property chain verified before UUID-bound handoff. Candidate unresolved reference service stays explicit; count support is not product identity. Machine pass does not establish scientific approval, quality equivalence or complete UUID evidence. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional disabled-adult residential-care resident-day inventory for one actual F |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched actual F need/age/task/intensity/quality/presence boundary after study and identity review |
| excluded_use | Universal disabled-person footprint; clinical plan/age threshold; interchangeable care quality; assumed avoided hospital/education or new-aid credits |
| required_metadata | All F qualifiers; age/eligibility source; W/H_occ/D; presence/leave/capacity; actual tasks/quality; full-user share; supplier R/native state/stages; stock/life/loan and fates |
| required_quality_disclosure | Actual quality/accessibility and need strata; missing identities/measurements/fates; mixed-function review; vacant/away-care responsibility; life/occupancy scenarios and uncertainty |
| update_trigger | Age/function/need/quality definition, actual care tasks, occupancy convention/capacity, menu/formulation, supplier, aid custody/life, building use or waste route changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), PDF 509–510: 93210, 93221–23 and 93301–04; adult 93223 continues on PDF 510;931–933 neighboring functions. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Complete adult physical/intellectual/sensory residential category and actual neighboring function/age exclusions; no numerical adult threshold provided |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), PDF 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service unit/boundary/allocation context; occupancy, physical driver, inventory, supplier and reusable-life equations are author operationalization; source itself is GHG-specific |
| who-assistive-technology | official_guidance | WHO Assistive technology, Overview/Who can benefit/What needs to be done. https://www.who.int/news-room/fact-sheets/detail/assistive-technology | Individual cognition/communication/hearing/mobility/self-care/vision needs and physical/digital product context; no fixed aid list, lifetime, care plan or avoided-medical credit adopted |
| who-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste/Waste management. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Actual sanitary/contaminated/chemical waste classification and treatment when applicable; do not presume residential waste infectious or import global hospital waste rates |
| who-disability-2026 | official_guidance | WHO Disability (1 December 2026), Overview/Factors contributing to health inequities/WHO response. https://www.who.int/news-room/fact-sheets/detail/disability-and-health | Diverse individual adult needs, environmental/information/participation barriers and decision-making context; no health rate, economic benefit, legal claim or care recipe imported |
