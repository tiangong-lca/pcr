---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.residential-care-services-for-adults-suffering-from-mental-retardation-mental-health-il-ca06ebbb
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Adult residential services for intellectual disability, mental health conditions and substance use disorders

## 1. Scope and Applicability

This PCR covers the complete adult residential institutional functions specified by UN: facilities for alcohol or drug addiction treatment, psychiatric convalescent homes for people experiencing emotional or mental-health difficulties, the particular intellectual-disability facilities named in the note, and mental-health halfway houses. Cover all these functions across providers, brands, institutional models and actual needs. It is not one diagnosis, one drug or one therapy. The historical English classification title and canonical ID are retained for identity; the descriptive text uses contemporary terms such as intellectual disability, mental health conditions and substance use disorders. A diagnosis never defines the person or, alone, the statistical service boundary. [unsd-cpc3-2025; who-supported-living-2021]

Define F by actual adult eligibility/source, institutional purpose, accommodation and delivered treatment/rehabilitation/social-support responsibilities, needs, phase, task intensity, quality and actual presence. The UN note supplies no universal adult-age cutoff, standard programme, sequence or duration. Admission/assessment, residential engagement or stabilization support, convalescence/recovery, halfway transition and linked discharge support are phase labels only where actually delivered; they are not prescribed clinical steps or interchangeable day profiles. Preserve individual choice, communication/accessibility, privacy, required versus delivered support and actual clinical/social accountability. [unsd-cpc3-2025; who-supported-living-2021; who-unodc-drug-treatment-2020]

Hospital inpatient psychiatric services under medical doctors are 93113/9311. Combined accommodation and medical services whose actual function is residential health care belong to 93210 or the appropriate hospital category, rather than automatically 93303. Distinguish general disabled-adult round-the-clock residential care 93223, other adult social accommodation/rehabilitation 93304, child-specific 93301/93302, elderly/young-person care, and nonresidential/outpatient services by actual institutional purpose, setting and responsible stage. Intellectual disability or substance use alone does not settle overlap with 93223/93304. A visiting medical practitioner, prescribed medicine or a site name alone neither converts a social residence into hospital care nor proves that medical accommodation belongs here; genuinely mixed or uncertain institutions require applicability review. Standalone education, employment/day activity, diagnostic or medical treatment outputs remain separate even when received by a resident. [unsd-cpc3-2025]

The WHO sources describe broader supported living and drug-treatment systems, including settings outside this category. Use their context for actual individualized support and continuity; do not import a national case model, hospital pathway or clinical recommendation as a universal 93303 rule. This LCA PCR prescribes no withdrawal medication/dose, abstinence target, therapy mix, length of stay, treatment-success or readmission rate. Reduced care, fewer activities, faster discharge, abstinence or avoided hospitalization is not a default environmental credit or proof of equal quality.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.residential-care-services-for-adults-suffering-from-mental-retardation-mental-health-il-ca06ebbb |
| classification_refs | CPC 3.0: 9 Community, social and personal services > 93 Human health and social care services > 933 Other social services with accommodation > 9330 Other social services with accommodation > 93303 Residential care services for adults suffering from mental retardation, mental health illnesses or substance abuse |
| covered_products | All actual adult addiction-treatment, psychiatric-convalescent, specific intellectual-disability institutional and mental-health-halfway residential functions specified by UN |
| excluded_products | Hospital inpatient 93113/9311; primary medical accommodation 93210; functionally distinct 93223/93304; child-specific/other-age services; standalone nonresidential/education/clinical outputs |
| representative_product | One F adult institutional recovery/support resident-day of 24 actual eligible occupied resident-hours, with specific function/phase/need/quality |
| production_route | Actual eligibility/referral and assessment > selected residential support phases > actual leave/return/transfer or discharge/failure > bounded responsible linkage and material fates |
| market_state | Actually delivered residential service; not clinically successful treatment, cured resident or a complete course by default |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | F adult institutional accommodation with actual specified treatment/rehabilitation/social-support function and responsible phases |
| How much | 1 Item(s)=24 actual eligible occupied resident-hours (one resident-day), including actual fractional days |
| How well | Adult eligibility; institution/function and clinical/social responsibility; actual needs/phase/tasks/intensity; required/delivered quality, privacy, communication/access and person-centred support; actual unsuccessful or interrupted work disclosed |
| How long or cycle | W=[t0,t1), actual residence presence intersected with eligibility/function/phase. Open stays, temporary leave, hospital referral, planned/actual discharge, interrupted transition and readmission are separately timestamped; no assumed stay/course length |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Adult residential recovery-and-support resident-day service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Actual adult definition/source; institution purpose/neighbor review; individual function/need/phase/tasks/intensity/quality; clinical/social accountability; W/H_occ/D; presence/absence/retained/vacant capacity; planned versus actual discharge and failed/partial transitions; responsible pre/post-residence support limits; own/external modules/native R/stages; medicine/formulation/stock, assets/loans, food/laundry/travel/fates; uncertainty |

The product UUID remains blank and manifest-declared unresolved under the candidate contract. Verified count support measures explicitly defined 24 occupied-resident-hour units only, not product identity or clinical equivalence. Unlike institutional functions, phases, needs/quality or presence/away-support boundaries cannot be compared just because each is counted as 1. A treatment contact-minute, participant, admission, discharge, improvement or full programme is not automatically this resident-day.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| resident_day | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | D=H_occ/24>0 from deduplicated actual eligible residence-presence intervals for the same F/W/phase. Partial hours use actual elapsed time with timezone/daylight-saving convention. Do not substitute beds, overnight census, discharge count, staff/task-hours or intended programme length. |
| phase_endpoint | reference_service | Defined residential service extent | Item(s) | Record actual phase needs/tasks/quality and transitions. Planned discharge without actual exit does not end presence; failed transition, interrupted treatment, return/readmission and continuing stays retain their actual resources and hours. A complete-episode interpretation requires complete linked actual phases and pre/post-support bounds; never infer it from a completed discharge or multiply a standard stay length. The reference remains one resident-day. |
| energy_unit | service_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Actual AC kWh*3.6=MJ once; record actual provider/voltage/mix/geography and device charging/loss boundaries. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Documented adult eligibility, exact institutional recovery/support purpose and actual assessment/referral/entry responsibility |
| starting_condition_role | Entry condition; prior assets, upstream materials and actually responsible assessment/linkage are not erased |
| product_classification_scope | CPC 3.0 93303 |
| recursive_input_rule | For every actual supplier match function/material/formulation, native unit/quality/capacity and stages; retain upstream inventory, stop same-stage duplicate own expansion |
| upstream_dataset_requirement | Actual specified clinical/support, medicine, food, textile, utility, asset, transport and treatment datasets with positive native R and explicit covered stages |
| disclosure | Institution purpose and neighbor decision; actual phases/needs/quality/accountability; presence/leave/retained capacity; failed/partial discharge and responsible follow-up; native R/stock/asset histories, shared beneficiary pools, overlap and uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_actual_recovery | residence | Include actual referral/assessment/intake and preparation, accommodation and individualized treatment/rehabilitation/social support, individual/group/peer or daily-living activities, actual prescribed medicine provision where responsible, food/hygiene/laundry, documentation, assets/utilities and material fates. Independent hospital/outpatient medical/diagnostic or education/employment outputs remain separate functions; include attributable purchased stages by actual scope rather than reclassify every input as this output. Own staff/support tasks drive foreground resources and shared allocation, not an extra purchased-service or elementary-emission row. | `unsd-cpc3-2025`; `ghg-product-2011`; `who-unodc-drug-treatment-2020` |
| sb_continuity | all inventory rows | Declare finite assessment/intake and post-exit linkage responsibilities tied to the residential cohort. Actual failed admissions, delayed/cancelled discharge, safety referral, transition attempts and provider follow-up resources are retained under their documented responsibility; do not label all future community care as residential or omit referral work because no successful discharge occurred. Actual temporary leave/work/community/hospital absence is outside H_occ under this convention; provider away support/travel/held-bed burden remains separately attributed and disclosed. Track disjoint provider/phase intervals, transfer/return/readmission and open stays across W so the same hour or support stage is not charged twice. | `ghg-product-2011`; `who-unodc-drug-treatment-2020` |
| sb_capacity | all inventory rows | Staff readiness, required support quality, actual contact/task minutes, occupied presence, retained beds and unassigned vacancy are distinct. Full-facility physical pools include all actual residents, other functions, staff and other beneficiaries with actual load/space/time/material drivers. Retained/vacant/failed-entry capacity burden remains in its responsible cohort or explicit separate capacity account and reconciles to the whole facility; it never inflatesD or disappears. Compare only matched function/phase/quality/presence/away-support and capacity conventions. | `ghg-product-2011` |
| sb_atomic_missing | all inventory rows | Concrete cards are conditional actual-path examples, not a prescribed medicine/dose, diet, therapy or closed resource list. Every actual additional medicine/formulation, clinical/support module, activity material, food/menu/ingredient, textile/aid, fuel/refrigerant, packaging, waste and elementary substance has its own atomic identity/protocol. Resident/family supplies and borrowed assets are not zero. Only evidenced physical absence permits not_applicable; unknown applicability, quantity, formulation, life, quality or fate remains a gap. Actual cooling/fuel/digital additions require their own native collection/conversion/balance and covered-stage checks. No default length, staffing/intensity, success rate, life, weight or emission factor. | `ghg-product-2011`; `who-waste-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| residence | Adult residential recovery and support | required | Actual route for selected F | foreground | 1 Item(s) |
| care | Actual residential daily-living support | conditional | Actual route for selected F | foreground | 1 Item(s) |
| recovery | Actual recovery and clinical-support tasks | conditional | Actual route for selected F | foreground | 1 Item(s) |
| support | Residential support and infrastructure | conditional | Actual route for selected F | foreground | 1 Item(s) |
| transport | Actual resident transport | conditional | Actual route for selected F | foreground | 1 Item(s) |
| waste | Actual material fates | conditional | Actual route for selected F | foreground | 1 Item(s) |

### Process: Adult residential recovery and support (`residence`)

#### Outputs

##### Product flows

###### Adult residential recovery-and-support resident-day service (`reference_service`)

One actual adult institutional function/phase/need/quality profile; raw output D=H_occ/24, normalized D/D=1 Item(s), not a successful discharge or cure.

- Selected flow: Adult residential recovery-and-support resident-day service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_reference_service`
- Sources: `unsd-cpc3-2025`

### Process: Actual residential daily-living support (`care`)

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
- Sources: `ghg-product-2011`

### Process: Actual recovery and clinical-support tasks (`recovery`)

#### Inputs

##### Product flows

###### Methadone hydrochloride oral solution (`medicine`)

Conditional actual legally prescribed/supplied formulation example only within documented responsibility, not a recommended drug, indication, dose or universal addiction/mental-health regimen. Every actual other medicine/formulation has its own row.

- Selected flow: Methadone hydrochloride oral solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_medicine`
- Sources: `who-unodc-drug-treatment-2020`

###### Polypropylene oral dosing cup (`oral_cup`)

Actual finished single-use dosing cup only where used; no prescribed capacity or cups per dose/day.

- Selected flow: Polypropylene oral dosing cup
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_oral_cup`
- Sources: `who-waste-2024`

###### Uncoated printing paper (`paper`)

Actual assessment, individual/group recovery work or discharge-linkage documentation; not standalone education output.

- Selected flow: Uncoated printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`

###### Adult recovery case-management session service (`casework`)

Only an actual external case-management contact bought for F, of specified task/recipient/quality; own-provider staff activity is foreground responsibility and resources, not another purchased-service background.

- Selected flow: Adult recovery case-management session service
- Flow property / unit: Session-time / session*min
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_casework`
- Sources: `who-supported-living-2021`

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

###### Residential personal-care sanitary wastewater (`wastewater`)

Actual attributable sanitary/cleaning effluent; retained-in-material liquid, ingested/retained water and collected medicine/chemical residues excluded from sewer balance.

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

###### Waste methadone hydrochloride oral solution (`medicine_waste`)

Only separately collected actual unused/expired/residual solution; drug retained inside cups or separately returned unused stock is not a second copy of this waste.

- Selected flow: Waste methadone hydrochloride oral solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_medicine_waste`
- Sources: `who-waste-2024`

###### Pharmaceutical-contaminated polypropylene oral dosing cup (`cup_waste`)

Only actual contaminated specified cup stream; dry polymer and retained solution/composition disclosed, not generic healthcare waste.

- Selected flow: Pharmaceutical-contaminated polypropylene oral dosing cup
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cup_waste`
- Sources: `who-waste-2024`

###### Waste uncoated paper (`paper_waste`)

Actual paper-specific used/scrap stream; confidential disposal and any coating/ink contamination recorded.

- Selected flow: Waste uncoated paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by D once, per reference flow; already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper_waste`
- Sources: `who-waste-2024`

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
| cp_communication | care | communication | Native records and explicit physical bridge | communication-tablet ID/type/capacity; resident/provider owner/custodian; opening new/used/borrowed stock; issue/return/transfer; direct-F versus shared all-user assigned/active hours; actual own power/charging/battery architecture and measured AC or DC-to-AC charging/loss bridge where present; supplier-covered stages; evidenced absence versus unknown; H_life and prior shares; standby/outage; repair/end fate; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_aid; actual assigned-service driver and matching lifetime; incoming used aid not free and not a second new manufacture | device*h | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_building | support | building | Native records and explicit physical bridge | actual areas; W overlap years; full facility user/functional zones; actual load/area-time shares; all-period life L; construction/fitout/maintenance/retirement vectors and allocation history; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_building; native area-time service OR lifetime vector, exclusive | m2*year | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_transport | transport | transport | Native records and explicit physical bridge | route/leg/stop; vehicle/mode; km; actual passengers/load/space/accessibility needs; all-client responsibility; failed/return; purchased versus own stages; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_transport; do not add full own fuel/vehicle stages to a complete purchased module | vehicle*km | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_meal_waste | waste | meal_waste | Native records and explicit physical bridge | net menu-specific wet waste; containers tare; edible/inedible/composition/moisture; served/unserved; fate and supplier-covered collection; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_waste; no assumed meal-to-waste rate or avoided-food credit | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_rice_waste | waste | rice_waste | Native records and explicit physical bridge | cooked rice wet net mass; moisture/added water; raw-rice batch; fate; retained liquid and sewer separation; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_waste and kitchen mass reconciliation; no duplicate lunch-waste copy | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_wastewater | waste | wastewater | Native records and explicit physical bridge | measured drain or matched inlet/output balance; resident presence; liquids/composition; storage delta; retained/excreted/evaporated/nonsewer outlets; actual treatment; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_liquid; any pollutant/elementary emission needs a separate actual substance/fate/compartment bridge | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_sheet_waste | waste | sheet_waste | Native records and explicit physical bridge | sheet ID/dry retire mass/end route; F lifetime driver; prior beneficiaries; physical retirement ledger versus cohort lifecycle share; supplier life-stage coverage; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_textile; no addition if complete sheet-lifecycle module already includes matched disposal | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_cardboard | waste | cardboard | Native records and explicit physical bridge | dry net cardboard; moisture; supplier packaging/collection scope; tare; recycling/disposal receipt; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_waste; no automatic recycling substitution credit | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_reference_service | residence | reference_service | Native records and explicit physical bridge | resident/stay/unit keys; adult definition/source; institution purpose and neighboring-function review; actual phase/needs/tasks/intensity/quality and clinical/social responsibility; entry/presence/leave/return/transfer; planned/actual/failed/partial discharge; readmission; W/H_occ/D; reserved/vacant capacity; bounded pre/post support responsibility | cp_census; deduplicate overlaps; actual partial hours, not discharge, bed count, staffing hours or improved independence | Item(s) | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | Raw output D Item(s); normalized D/D=1 Item(s) | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_medicine | recovery | medicine | Native records and explicit physical bridge | actual labelled formulation/lot/strength and salt/base basis; finished-solution density/volume; opening/closing unused stock; external receipts/unused returns/transfers; administered/dispensed/discarded/lost; resident/phase; discharge-supply versus outside aftercare; actual package and supplier stages; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_medicine; finished solution mass distinct from active ingredient, drug-container and waste; no clinical dose inferred | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_oral_cup | recovery | oral_cup | Native records and explicit physical bridge | cup specification/polymer/finished dry unit mass; opening/closing unused; receipt/return/transfer; actual used count; retained solution; supplier sterilization/packaging stages; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_stock; measured dry product mass and separate retained medicine fate | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_paper | recovery | paper | Native records and explicit physical bridge | actual sheets/grammage/size/dry mass; stock/use/returns; resident/group/phase; print ink/toner/package stages; copies and offcuts; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_stock; actual other exercise material and ink/toner added separately, no session material rate | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_casework | recovery | casework | Native records and explicit physical bridge | supplier/contact/recipient/group IDs; actual completed contact minutes and convention; phase/tasks/qualification/quality; preparation/retries/failed contact/records/follow-up; actual supplier R session*min and all covered stages; shared participants and prior attribution; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_casework; actual function/extent/native R matched, a minute or participant is not a complete residential output | session*min | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_medicine_waste | waste | medicine_waste | Native records and explicit physical bridge | lot/strength/salt-base basis; separately collected net solution volume/density/mass; expiry/discard versus return/transfer; cup-retained amount; treatment manifest and supplier disposal scope; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_medicine_fate; no automatic sewer or elementary pharmaceutical emission | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_cup_waste | waste | cup_waste | Native records and explicit physical bridge | cup count/dry finished mass; actual retained solution/formulation; net gross/tare; contamination classification; treatment/collection; same residue not separately medicine_waste or sewer; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_medicine_fate and calc_waste; actual classification and exact treatment scope | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_paper_waste | waste | paper_waste | Native records and explicit physical bridge | dry paper net mass; moisture/tare; coating/ink; confidential treatment; actual fate and supplier scope; quantity_state; F/W/D; direct-F versus full-user d/H; actual supplier R and native U/function/material/quality/capacity/stages; prior attribution/normalization proof; overlaps | calc_waste; no automatic recycling credit | kg | Each actual event/lot/cycle/meter interval; reconcile W | W=[t0,t1) | Actual selected F and full relevant beneficiary/system pool | per reference flow | Identity/unit/stock/life/fate trace; actual F quality; all-user stages; unresolved residual |
| cp_census | residence | occupied_resident_hours | Timestamped residential care and capacity ledger | resident/stay/unit keys; actual adult eligibility/source; institutional purpose and exact-neighbor review; phase and clinical/social responsibility; needs/task intensity/required-delivered quality; planned versus actual/failed/partial discharge; readmission; bounded pre/post support and clinical handoff; admission/entry/exit; actual presence/away/return/hospital/transfer endpoints; open stays before/after W; timezone/daylight-saving; licensed/available/reserved/vacant capacity; staff task-hours; away-care tasks/resources; receiving-provider overlap | Intersect actual presence with F/W, remove away intervals and deduplicate overlapping stay/unit identities; audit entry/exit and open stays; reconcile capacity/absence separately and trace all responsibilities | resident*h | Each actual interval/transition and W reconciliation | W and opening/closing histories | One F institution/function/phase/need/quality stratum; all facility beneficiaries for pools | H_occ=sum actual eligible presence hours; D=H_occ/24>0; output D/D=1 Item(s) | Actual eligibility/function; presence/absence dedup; intake/transfer/exit; delivered quality/accessibility; capacity and missing intervals; privacy |

### Calculation Rules

These are PCR-authored foreground operations pending scientific review. UN defines the statistical category; GHG provides general service-LCA unit/boundary/allocation context; WHO provides individualized supported-living/residential-treatment, continuity or actual waste context. They do not prescribe these occupancy/lifetime/resource equations, age thresholds, care plans, diet or industry ranges. Use finite quantities, nonnegative elapsed times/material amounts and positive matching density/unit mass/lifetime/driver/supplier/D denominators. Unknown is a gap, not zero or not_applicable.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_census | reference_service | For one F and W=[t0,t1), H_occ=sum duration_h of deduplicated actual resident-presence intervals intersected with W and eligible adult residential-care responsibility. Remove hospital/away/leave intervals; actual partial days remain fractional. D=H_occ/24 h>0. Overnight census, licensed beds, reserved-vacant hours, staff time and discharges cannot replace this measured denominator. Output raw D then D/D=1 Item(s). Report separate actual away-supervision hours, retained-bed hours, vacancy/capacity and unsuccessful admission/preparation; do not turn them into occupied hours. | cp_census; cp_reference_service | D Item(s) | `ghg-product-2011` |
| calc_share | all inventory rows | Tag native quantity_state as pool_unallocated, cohort_attributed or per_F. For disjoint pools X_attr=X_direct_F+(d/H)*X_shared_all; H>0, 0<=d<=H. Full-user drivers cover every beneficiary and matched period, including other ages/services/staff where relevant; full allocation sums to 1. Already attributed native quantities have shared residual 0 and receive no second fraction. Use measured task/load/area-time/mass/route responsibility, not assumed identical needs. Assigned vacant/reserved/standby burden remains visible in its responsible cohort or separately disclosed capacity account; no disappearance and no inflated D. | each native protocol; cp_census | X_attr | `ghg-product-2011` |
| calc_power | service_power | E_MJ=(end_kWh-start_kWh)*3.6, reconciled for meter resets/import/export and AC boundary. Attribute direct and disjoint full-user measured load pools once, including standby/vacancy. Device DC energy requires actual AC input/charging efficiency/loss records. Remove supplier-contained kitchen/laundry/heat/charging energy once. | cp_service_power | E_attr MJ | `ghg-product-2011` |
| calc_heat | heat | Measured purchased heat in MJ; GJ*1000=MJ when actual native unit is GJ. Attribute zone/load/area-time to all beneficiaries once, retain empty-but-heated responsibility. No conversion from electricity or ambient temperature alone. | cp_heat | heat_attr MJ | `ghg-product-2011` |
| calc_water | water | m_kg=V_m3*rho_kg_per_m3 with actual documented positive density/conditions, or measured mass; reconcile storage, drinking/cooking and sewer/nonsewer outlets. Direct task amount or residual all-user pool is attributed once, including actual staff/other-service use. | cp_water | water_attr kg | `ghg-product-2011` |
| calc_stock | rice, soap, disinfectant, oral_cup, paper | For each exact product/formulation/lot, Q_cons=opening_unused+external_receipts-closing_unused-unused_returns-external_transfers; reconcile used+attributable discarded+evidenced loss. Unused purchases are stock, not consumption. Count converts by measured dry finished-product/unit-material mass matching flow; solution m_kg=V_mL/1000*rho_kg_per_L, rho>0. Concentration w_active=m_active/m_solution does not replace finished-solution mass; dilution concentrate+water versus purchased finished formulation exclusive. Product, package, active constituent, waste and supplier stages remain distinct. Each actual extra food/chemical/material is its own atomic row/protocol; no universal diet or care dose. | each stock protocol | native consumed amounts | `ghg-product-2011` |
| calc_meal | meal, meal_waste, rice, rice_waste | External menu-specific meal provision q=opening_unused_meals+received-closing_unused-returned/transferred; reconcile actual served and attributable spoiled/unserved, actual portion/quality and all recipients. Onsite cooking instead has separate raw ingredient stock, measured cooking water/energy and batch mass/yield: raw ingredients+added water=served food+food waste+evaporated/other evidenced outputs+storage change. Allocate actual batch by measured portions/mass/need; do not infer rice mass from generic meal counts or assume uniform diets. Internal onsite meal output is not external purchased-meal background. Each actual other menu/ingredient and its specific waste is added separately. | cp_meal; cp_rice; exact kitchen/waste records | menu meals and actual food kg | `ghg-product-2011` |
| calc_textile | sheet, sheet_waste | Physical sheet stock accounts separately for opening unused/in-use, new/used receipts, loans/transfers, returns and retirement; internal issue is not another purchase. For each sheet j, alpha_jF=u_jF/H_jlife with the SAME evidenced all-user lifetime service driver (e.g. actual wash cycles), H_jlife>0; entering new-sheet-equivalent card Q_newEq=sum alpha_jF. Include opening in-use/borrowed/used sheets with preserved prior shares and actual remaining-life scenarios, not all new purchases or only current retirements. Split-route F disposal kg=sum alpha_jF*m_jretire with actual dry retirement mass/fate or documented scenario; current physical retirement M_ret, W is a different ledger and is not additionally charged to F. Full-life module OR split manufacture/laundry/repair/disposal stages exclusive. Across all users and periods cumulative lifetime shares<=1; full-life closure reconciles to 1. Revised life/early retirement requires re-estimating remaining shares, retaining history, no reset or clipped excess. An unused item still held for later use remains in stock. For verified loss or retirement before first use with no positive lifetime service driver, trace one physical item’s manufacturing burden and any actual separately scoped disposal to the evidenced responsibility pool. Reconcile returns, replacements and supplier-covered stages. Do not invent a use count or also charge a lifetime fraction for that same item. | cp_sheet; cp_sheet_waste | new-sheet equivalents; lifecycle disposal kg | `ghg-product-2011` |
| calc_laundry | laundry | q_dry=sum actual dry sheet kg per wash/rewash cycle attributed to F. Wet shipment mass needs measured moisture/dry-mass bridge. Shared loads use actual dry load responsibility and all users; existing F-attributed kg receives no second share. Match supplier R dry kg and covered wash/dry/chemical/energy/transport stages; outsourced complete stages and onsite expanded water/detergent/energy/fuel not both. Sheet manufacture is separate unless explicitly bundled. | cp_laundry | q_attr dry kg | `ghg-product-2011` |
| calc_aid | communication | For each actual aid, record new/used/borrowed opening stock, ownership/custody and loan/transfer responsibility intervals. Choose documented assigned availability-hours (including assigned idle/outage) or active-use-hours; use exactly the SAME driver for F numerator and full-life H_life, never active hours divided by calendar life. Q_device=sum F-attributed device-hours is the native service exchange; direct F custody/availability hours already attributed, no further s or calc_share. Shared pool hours split once using full-user responsibility. Native service with actual supplier R device*h OR expanded B_attr=B_life*(Q_device/H_life) are exclusive; no second lifetime division. Resident/family ownership and outside work/day/community use require explicit F responsibility; do not allocate the entire personally owned device to residence merely because stored there. Actual communication-device power architecture determines AC/charging/battery presence; battery manufacture is included in full device lifecycle or separate evidenced battery-life provision, never both. Borrowing/used transfer retains prior life shares, is neither zero-burden nor another new manufacture; transfer/return is not disposal or avoided-new credit. Manufacturing, maintenance, charging, repair and disposal covered in supplier vector are removed from duplicate foreground stages. All-user/all-period cumulative whole-life shares<=1, complete-life closure at 1; preserve historical allocations and recalculate remaining shares on changed life/early retirement or uncertain history. | cp_communication | Q_device device*h OR B_attr | `ghg-product-2011` |
| calc_building | building | Q_area=A_directF*y_W+sum A_shared*y_W*s_F is already F-attributed native m2*year; y_W is actual W overlap in documented year convention and s_F uses full-facility beneficiaries/area-time/load responsibility including vacancy. No second share. Native supplier service R m2*year OR expanded B_attr=B_life*Q_area/(A_all*L_year), A_all, L_year>0, exclusive; Q_area is service quantity, B_attr alternative inventory vector, not another exchange nor divided by life again. Full-user/all-period cumulative whole-life shares<=1, complete-life closure at 1. Changed lifetime/early retirement/overrun requires remaining-share re-estimation with immutable past allocation history, no lifetime reset. | cp_building | Q_area m2*year OR B_attr | `ghg-product-2011` |
| calc_transport | transport | q_vehiclekm=sum actual leg distance*F responsibility share, based on actual all-passenger load/space/accessible capacity and stop/empty/return causality. Already F-attributed leg distance no second share. Passenger-km or tonne-km cannot be substituted without actual load bridge and matching supplier function/R. Complete purchased vehicle service and same-leg own fuel/vehicle manufacture/maintenance/emissions exclusive; own route instead collects each exact fuel, energy, vehicle-life and actual emission separately. | cp_transport | q_attr vehicle*km | `ghg-product-2011` |
| calc_waste | meal_waste, rice_waste, cup_waste, paper_waste, cardboard | Per exact stream measure net mass=gross-tare, matching moisture/composition/contamination and actual collection/treatment. Allocate measured shared waste once using actual source/batch responsibility, not default resident rates. Container, retained liquid and dry material partitions explicit; vendor-covered disposal not repeated; no automatic recycling/avoided production credit. Sheet retirement uses calc_textile, not current waste assignment. | each exact waste protocol | specific waste kg | `ghg-product-2011` |
| calc_liquid | water, wastewater, disinfectant, medicine_waste, cup_waste | Prefer measured actual drain. Alternative matched balance: drain=attributable incoming water+other actual liquid inputs/body outputs-storage increase-ingested/exported/evaporated/retained/collected nonsewer outputs, with mutually exclusive measured terms and consistent boundary. Do not infer excretion from drinking water alone or subtract it twice. Disclose unexplained residual; do not clip negative balance to 0. Sewer treatment waste exchange differs from elementary substance emission; latter requires exact composition/fate/receiving compartment. | cp_water; cp_wastewater; cp_medicine_waste; cp_cup_waste | drain kg | `ghg-product-2011` |
| calc_supplier | all inventory rows | Record actual supplier native reference R, unit U, exact function/material/quality/capacity and lifecycle stages; require finite R>0 and q dimensionally/semantically matched. Raw-cohort route: attribute q_attr first, scale supplier vector B_cohort=(q_attr/R)*B_R, then divide cohort exchange/vector by D once. Already per_F route: q_F/R*B_R with proven prior attribution/normalization and no further D. Never multiply both routes, add complete module and split same stages, or assume R=1. For native versus expanded asset routes choose one matching pipeline. | each actual supplier protocol; cp_census | matched supplier inventory | `ghg-product-2011` |
| calc_normalize | all inventory rows | For cohort_attributed native quantities and expanded inventories, final amount=attributed cohort amount/D once, with D=H_occ/24>0 for the same F, W. Already per_F quantities bypass division and retain provenance; output D/D=1 Item(s). Vacant capacity is never added to D. If D=0, report capacity burden and no occupied-service intensity; zero or missing denominator cannot yield 0 footprint. | cp_census; each native protocol | amount per resident-day | `ghg-product-2011` |
| calc_medicine | medicine | For each actual prescribed formulation/lot use Q_cons=opening_unused+external_receipts-closing_unused-unused_returns-outside_scope_unused_transfers; reconcile administered/dispensed plus attributable discard and evidenced loss. Document whether discharge supply belongs to this residential responsibility or a separate future service, never both. Finished solution m_kg=V_mL/1000*rho_kg_per_L; labelled active concentration c_mg_per_mL gives active_salt_kg=c*V/1000000 only on the actual salt/base basis. Active mass is not finished formulation mass; use supplier data for exact formulation or separately evidenced constituents, not both. Unknown concentration/density/actual prescription is a gap, not a dose assumption or zero. | cp_medicine | finished solution and actual active basis | `ghg-product-2011` |
| calc_medicine_fate | medicine, medicine_waste, oral_cup, cup_waste, wastewater | Reconcile consumed solution=administered or dispensed actual mass+separately collected residual/expired waste+cup/material-retained solution+in-process storage change excluding unused-store stock+independently evidenced loss, mutually exclusive. Cup waste wet kg=actual dry cup kg+retained solution/other matter; residue inside cup is not also separate medicine_waste or drain. Administered medicine is not automatically sewer/air emission; any metabolite/unchanged drug elementary emission needs separately evidenced chemical identity, quantity, fate and compartment. Keep returned unused stock, internal movement and outside-scope take-home transfers distinct from waste/consumption. | cp_medicine; cp_medicine_waste; cp_oral_cup; cp_cup_waste | actual formulation and container fate | `ghg-product-2011` |
| calc_casework | casework | Use actual supplier-defined contact convention and task/quality/qualification: q_attr=sum actual contact minutes assigned to F only; preparation, retries, failed-contact and documentation resources are separately reconciled. They enter supplier B_R only if explicitly covered per delivered native R, otherwise their actual distinct foreground/supplier stages are included without converting failed or preparation time into delivered contact minutes. Group/session resource is allocated once across all actual participants by task/time responsibility; multiplying the whole group session by every participant duplicates burden. Actual R session*min>0 and supplier covered stages required; a session, participant, message or complete recovery programme cannot substitute without actual extent/history conversion. Own staff tasks drive actual foreground resources and are not additionally bought as the external service. | cp_casework | q_attr session*min | `ghg-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function_phase | reference_service | Actual adult eligibility and institutional function, not diagnosis-only classification. Retain individual needs, clinical/social accountability, actual phase and required/delivered support/quality, communication/access/privacy. Report failed/partial intake/discharge/transition, open stays and bounded follow-up; do not select only successful cases or assume phase equivalence. | `unsd-cpc3-2025`; `who-supported-living-2021`; `who-unodc-drug-treatment-2020` |
| dq_trace | all inventory rows | Representative actual workload/phase/need mix and season; sample size, measured native dimensions/formulations/stock/asset histories, all-user drivers, positive supplier R/covered stages and failure/readiness/capacity responsibility retained. Disclose unknown identity/fate, uncertainty and scenario limits. Personal supplied resources are traced; no dose, phase duration, staffing, lifetime or resource/outcome factor invented. | `ghg-product-2011` |

Phase and endpoint quality disclosure: retain actual individualized function, clinical/social responsibility, support extent and person-centred access/communication. Phase labels, symptom change, abstinence, planned discharge, reduced contact or fewer readmissions are not service-equivalence evidence. Report failed/interrupted transitions and follow-up limits without success-based denominator selection. Protect privacy; source programme examples and numerical clinical guidance are not resource defaults. [who-supported-living-2021; who-unodc-drug-treatment-2020]

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_function | reference_service | Verify exact adult institutional addiction-treatment, psychiatric-convalescent, intellectual-disability-specific or mental-health-halfway function; actual need/phase/quality and responsible stages. Review 93223/93210/93113/93304 and child/nonresidential/independent outputs by function, never diagnosis or brand alone. | `unsd-cpc3-2025` |
| validate_native_pipeline | all inventory rows | Require actual positiveD, matching F/W/phase, raw versus attributed/per F state, one full-user physical share for residual pools only, actual positive dimension/function-matched supplier R and one normalization. Actual solution/formulation, stock-consumption, clinical contact minutes, material fate and historical whole-life shares must reconcile. No supplier/foreground, medication/cup/residue/sewer, lifecycle/purchase/retirement or provider-stage duplication. D0 and unexplained/negative or missing applicable records remain unresolved, not 0 or not_applicable. | `ghg-product-2011` |
| validate_endpoint_identity | all inventory rows | Track actual admission/presence/leave/discharge/failure/return and bounded follow-up, not abstinence, symptom change or treatment success as output. Before UUID-bound handoff verify each exact atomic identity/type/official localized name/property-unit chain; candidate reference remains explicitly unresolved. Mechanical pass is not scientific/clinical approval or service-quality equivalence. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional adult residential recovery/support resident-day inventory for one actual institution/function/phase/need/qualityF |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched actual institutional function/phase/need/support-quality and residence/away/capacity boundary after applicability/study/identity review |
| excluded_use | Clinical regimen/dose or efficacy endorsement; universal mental-health/addiction footprint; successful-discharge count substitution; avoided-hospital or less-support credit; unlike phase/quality equivalence |
| required_metadata | F/W/H_occ/D; exact institution/neighbor and adult-definition source; actual phase/needs/tasks/clinical-social accountability/quality; presence/leave/retained capacity; failed/partial transition and linkage bounds; native R/stock/formulation/life histories and fates |
| required_quality_disclosure | Actual support quality/accessibility; phase/case-mix and observation limits; applicable missing identity/quantity/fates; failed/open stays/follow-up/capacity responsibility; lifetime/native R/scenario uncertainty |
| update_trigger | Institution purpose/classification, adult eligibility, phase/need/quality/support plan, discharge/linkage responsibility, actual formulation/supplier/native R/stages, asset/life/capacity or waste-route change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), original PDF pages 510 (93303/93301/93304), 509 (93210/93223) and 506 (93113/9311). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full adult facility-function category and exact neighboring hospital/medical/general-adult/social/child boundaries; historical identity preserved |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), PDF 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General GHG service unit/boundary/physical allocation context only; presence/phase/lifetime/stock/nativeR equations are PCR-authored LCA operations |
| who-supported-living-2021 | official_guidance | WHO Supported living services for mental health: Promoting person-centred and rights-based approaches (2021), original PDF 25 terminology and 27–29 introduction. https://www.who.int/publications/i/item/9789240025820 | Diverse supported accommodation, actual individual basic/daily-living needs and changing support extent; broader than CPC 93303. No national model, case-study benefit or universal intensity adopted |
| who-unodc-drug-treatment-2020 | official_guidance | WHO/UNODC International standards for the treatment of drug use disorders (2020 revised edition), original PDF 52–61 section 4.1.5 and 79–81 section 4.2.6. https://www.unodc.org/documents/drug-prevention-and-treatment/UNODC-WHO_International_Standards_Treatment_Drug_Use_Disorders_April_2020.pdf | Actual residential psychosocial/pharmacological variants, individualized assessment/accountability, transition/discharge/failure and continuity context; broader hospital/outpatient/clinical prescriptions and all numeric regimen/duration/outcome advice not imported |
| who-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), actual Types of waste/Waste management body. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Actual pharmaceutical/chemical/material/sharps waste segregation and treatment where present; residential waste not automatically infectious, no hospital waste rate adopted |
