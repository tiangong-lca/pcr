---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.nursing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Nursing services

## 1. Scope and Applicability

This category covers nursing care without admission, nursing advice and prevention, including care at home, maternity nursing and children’s hygiene, delivered by qualified practitioners other than medical doctors. It spans providers, brands, age groups, clinical needs, qualified nursing task bundles and actual suitable settings/channels; it is not restricted to one bedside procedure, adult housebound care or a named organisation. A separable non-admitted nursing service may be delivered at a home, clinic or residential/care setting, but co-location does not make all medical or social services nursing output. Accountable practitioner qualifications and actual delegated/team roles must be recorded; unqualified domestic assistance alone is not this output. [unsd-cpc3-2025]

Exclude nursing bundled into hospital inpatient services (9311); whole accommodation/medical or residential-care packages (93210/9322,9330); stand-alone social/personal assistance; doctor-provided medical consultation/treatment (93121/93122); childbirth and related pregnancy/birth/post-birth supervision services (93191); physiotherapy/occupational therapy (93193); independent ambulance, laboratory and image acquisition services (93194/93195/93196). Maternity/child nursing hygiene, advice or prevention remains 93192 when its actual function is nursing rather than birth supervision or a whole maternity service. Classify mixed tasks by the documented function and provider/stage responsibility, split separable functions and retain unresolved overlap for review instead of automatically assigning the whole visit to one code. Care after hospital discharge is eligible only after admission has ended and the delivered function is non-admitted nursing.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.nursing-services |
| classification_refs | CPC 3.0: 9 Community, social and personal services > 93 Human health and social care services > 931 Human health services > 9319 Other human health services > 93192 Nursing services |
| covered_products | Non-admitted qualified nursing assessment, practical care, advice/prevention and maternal/child hygiene profiles across actual needs/settings |
| excluded_products | Inpatient-bundled nursing; whole residential-care package; medical/birth/physiotherapy functions and pure social care |
| representative_product | One explicitly defined homogeneous nursing service unit F |
| production_route | Referral/need assessment > qualified actual nursing task or advice/coverage > documented completion/handover |
| market_state | Delivered qualified nursing function; clinical benefit is not guaranteed or an environmental credit |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Selected F nursing function: defined practical-task bundle, qualified assessment/advice/prevention episode, maternal/child hygiene nursing episode, or specified-duration nursing coverage package |
| How much | 1 Item(s), one completed qualified F unit with its actual task/extent/duration; no conversion across unlike needs or nursing profiles |
| How well | Recipient age/need/acuity and dependence; task complexity/intensity; actual qualified practitioner/team; required versus delivered quality, staffing/responsibility, communication/accessibility and safety outcomes |
| How long or cycle | Actual task/episode start-end or explicitly defined coverage interval; planned, delivered, incomplete and standby time are distinct; care-plan series boundaries declared |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified non-admitted nursing service unit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | F function/task bundle/extent; age/need/acuity/dependence; intensity/duration; qualification and team roles; non-admitted status; setting/channel; actual delivery endpoint; planned/delivered/standby/failed work; care-plan and maternity/social-care split; W/N_F; provider/referral responsibility; travel; stock/assets/supplier stages; allocation/uncertainty |

Each foreground package must declare applicable qualifiers. The reference nursing product UUID is unconfirmed and stays blank. Verified count property/group quantify one defined F unit only and never supply the nursing product identity. A minute, a text, an attempted visit, an appointment booking or each team member is not automatically one complete nursing unit. Do not pool wound care, complex continuous care and brief advice as equivalent count intensity without their explicit homogeneous F strata.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| nursing_unit | reference_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | N_F>0 counts distinct actually completed F endpoints, not recovery. A practical care bundle has specified tasks and recorded delivered extent; advice/prevention has documented qualified assessment/advice and receipt/closure endpoint; remote multi-message/call threads share one episode key and are counted once when that episode definition is fulfilled. Administrative messages/automated replies alone do not fulfill it. |
| duration_and_team | reference_service | Service duration and staff activity kept separate | h | For specified-duration F, declare coverage hours, task/intensity and staffing responsibility; record actual delivered coverage separately from summed staff-hours. Overlapping team members do not duplicate recipient coverage. Partial unfulfilled coverage is disclosed as incomplete/separate defined profile, never rounded to a completed block; do not count standby as delivered intervention. Standby/failed-work resource responsibility remains in the numerator. |
| power_unit | nursing_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | AC kWh*3.6=MJ once; supply mix/voltage/geography remain actual qualifiers, not established by this generic flow. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Non-admitted recipient with assessed nursing need, declared qualified responsibility and selected F; prior discharge/referral and supplied materials recorded |
| starting_condition_role | Nursing function entry, not permission to omit upstream materials, travel, capital or preparation |
| product_classification_scope | CPC 3.0 93192 |
| recursive_input_rule | Bound purchased nursing/transport/digital/maintenance modules by actual function, quantity, quality and covered provider stages; stop recursion at the verified module while retaining upstream inventory and removing overlaps |
| upstream_dataset_requirement | Matched actual product/formulation, utilities, asset lifecycle, digital, travel and waste-treatment datasets with finite positive native R and stage coverage |
| disclosure | F/need/intensity/channel; non-admission and neighboring function splits; delivered versus unsuccessful/standby work; W/cohort; outsourcing/home resources; stock, asset, travel and identity gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_tasks | delivery | Cover actual qualified assessment, practical nursing, advice/prevention, long-term-condition, wound/continence/medication administration, palliative nursing and maternal/child hygiene tasks when they fall within 93192. Clinical/pathway examples do not mandate an intervention, drug, age restriction or frequency. Pure domestic assistance, birth supervision, therapy and physician functions remain outside; nursing specimen collection is distinct from independent laboratory analysis. | `unsd-cpc3-2025`; `nhs-district-nursing`; `gov-health-visiting` |
| sb_complete_resources | all inventory rows | Include actual preparation, service/contact, monitoring, documentation/handover, physical supplies, travel, assigned readiness/failed attempts, asset lifecycles and waste treatment attributable to F. Add every actual prescribed medicine/formulation, food/enteral product, linen/laundry, energy/fuel, material, component, waste and elementary emission individually when applicable; patient-provided resources are not zero merely because the nurse did not purchase them. Cards are the smallest concrete route examples, not an exhaustive clinical recipe or permission to omit other actual flows. | `ghg-product-2011`; `who-waste-2024` |
| sb_absence | all inventory rows | Only evidenced physical absence permits not_applicable. Applicable but unmeasured data, unknown method/route, unexplained balance or unavailable identity remains a gap, not zero. Create stock/charge/carbon and actual native-unit bridges for any added refrigerant, fuel, own vehicle or on-site gas path; separate internal recovery/production and supplier-covered stages instead of inferring emissions from replenishment or clinical activity. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| support | Nursing support | conditional | Actual attributable premises/utilities | foreground | 1 Item(s) |
| tasks | Nursing tasks and material handling | conditional | Actual physical task/material route | foreground | 1 Item(s) |
| mobile | Nurse visiting travel | conditional | Actual visit travel | foreground | 1 Item(s) |
| digital | Remote nursing and documentation | conditional | Actual qualified remote/recording route | foreground | 1 Item(s) |
| delivery | Qualified nursing delivery | required | Every selected F | foreground | 1 Item(s) |

### Process: Nursing support (`support`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`nursing_power`)

Actual nursing premises, home-task equipment and digital terminals/charging under the declared boundary; avoid metered-device/supplier overlap.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_nursing_power`
- Sources: `ghg-product-2011`

###### Purchased hot-water heat (`heat`)

Only actual attributable purchased heat; do not assume all household/facility heating is nursing-induced.

- Selected flow: Purchased hot-water heat
- Flow property / unit: Energy / MJ
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_heat`
- Sources: `ghg-product-2011`

###### Potable tap water (`water`)

Actual task, hand hygiene or attributable cleaning water; not all dwelling water by default.

- Selected flow: Potable tap water
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ghg-product-2011`

###### Non-admitted nursing premises service (`building`)

Actual attributed clinic, team base and home task space; exclude accommodation package already outside this service.

- Selected flow: Non-admitted nursing premises service
- Flow property / unit: Area-time / m2*year
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_building`
- Sources: `ghg-product-2011`

### Process: Nursing tasks and material handling (`tasks`)

#### Inputs

##### Product flows

###### Ethanol-based hand-rub solution (`handrub`)

Only the actual commercial formulation used; exact concentration/composition is declared, not a universal clinical recipe.

- Selected flow: Ethanol-based hand-rub solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_handrub`
- Sources: `who-waste-2024`

###### Sterile cotton gauze dressing (`gauze`)

Actual wound-care route only; other dressing materials, compression products and packaging are individually added.

- Selected flow: Sterile cotton gauze dressing
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_gauze`
- Sources: `nhs-district-nursing`

###### Sodium chloride 0.9% wound-irrigation solution (`irrigation_saline`)

Only if this actual irrigation product is used; it is distinct from injectable formulations or other concentrations.

- Selected flow: Sodium chloride 0.9% wound-irrigation solution
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_irrigation_saline`
- Sources: `nhs-district-nursing`

###### Nitrile examination glove (`glove`)

Actual nursing infection-prevention use; contamination-specific fates remain separate.

- Selected flow: Nitrile examination glove
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_glove`
- Sources: `who-waste-2024`

###### Silicone urinary catheter (`catheter`)

Only this actual catheter-care material; other catheter materials/routes are independent rows.

- Selected flow: Silicone urinary catheter
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_catheter`
- Sources: `nhs-district-nursing`

###### PVC urinary drainage bag (`drainage_bag`)

Actual continence/catheter-care route only; collected urine is not new purchased bag mass.

- Selected flow: PVC urinary drainage bag
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_drainage_bag`
- Sources: `nhs-district-nursing`

###### Polypropylene syringe barrel (`syringe`)

Only actual medicine administration, sampling or other nursing intervention using this component; each actual medicine is separately instantiated, not inferred from this card.

- Selected flow: Polypropylene syringe barrel
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_syringe`
- Sources: `nhs-district-nursing`

###### Hypodermic steel needle (`needle`)

Actual prescribed injection/sampling route; needle specification/size is a qualifier, not a default clinical instruction.

- Selected flow: Hypodermic steel needle
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_needle`
- Sources: `nhs-district-nursing`

###### Electronic blood-pressure monitor service (`bp_monitor`)

Conditional actual nursing-assessment instrument; each different monitor/device separately represented.

- Selected flow: Electronic blood-pressure monitor service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_bp_monitor`
- Sources: `ghg-product-2011`

###### Infant weighing-scale service (`infant_scale`)

Actual child growth-monitoring nursing route; no default assessment or visit frequency.

- Selected flow: Infant weighing-scale service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_infant_scale`
- Sources: `gov-health-visiting`

#### Outputs

##### Waste flows

###### Infectious waste cotton gauze dressing (`gauze_waste`)

Only when actual contamination is classified infectious; noninfectious dressing waste gets its own row if present.

- Selected flow: Infectious waste cotton gauze dressing
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_gauze_waste`
- Sources: `who-waste-2024`

###### Used silicone urinary catheter (`catheter_waste`)

Only actual retired catheter; a care visit without change is not another device disposal.

- Selected flow: Used silicone urinary catheter
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_catheter_waste`
- Sources: `who-waste-2024`

###### Used hypodermic steel needle (`needle_waste`)

Only actual used sharps; container and nonsteel parts have separate material/flow identities.

- Selected flow: Used hypodermic steel needle
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_needle_waste`
- Sources: `who-waste-2024`

###### Waste kraft-paper dressing wrapper (`wrapper_waste`)

Actual paper wrapper only, with its own contamination/fate; polymer laminates/coatings separately recorded if present.

- Selected flow: Waste kraft-paper dressing wrapper
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_wrapper_waste`
- Sources: `who-waste-2024`

###### Nursing-task wastewater (`wastewater`)

Actual attributable washing/irrigation liquid stream only; match sewer versus collected clinical-waste routes. Patient-origin fluids are separate balance inputs, not purchased water or assumed elementary emissions.

- Selected flow: Nursing-task wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_wastewater`
- Sources: `who-waste-2024`

### Process: Nurse visiting travel (`mobile`)

#### Inputs

##### Product flows

###### Community nurse road transport service (`nurse_travel`)

Only actual road-travel legs of delivered/failed visits, route preparation and assigned return/deadhead; no assumed car trip per nursing unit.

- Selected flow: Community nurse road transport service
- Flow property / unit: Vehicle-distance / vehicle*km
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_nurse_travel`
- Sources: `ghg-product-2011`

### Process: Remote nursing and documentation (`digital`)

#### Inputs

##### Product flows

###### Telephone call transmission service (`telephone`)

Actual qualified remote nursing episode and associated attempts; call minutes are resource quantities, not complete nursing units.

- Selected flow: Telephone call transmission service
- Flow property / unit: Call-time / call*min
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_telephone`
- Sources: `nhs-digital-health-visiting`

###### SMS-segment transmission service (`sms`)

Actual nursing text support only; count physical supplier-native segments, not completed nursing episodes or automatically one per logical message.

- Selected flow: SMS-segment transmission service
- Flow property / unit: Segment count / segment
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_sms`
- Sources: `nhs-digital-health-visiting`

###### Smartphone service (`phone_device`)

Actual nursing communication/documentation device only; shared private or other-provider use and assigned idle are explicit.

- Selected flow: Smartphone service
- Flow property / unit: Device-time / device*h
- Amount rule: Attributed raw native amount divided by N_F once, per reference flow; an already per_F quantity is not divided again
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_phone_device`
- Sources: `ghg-product-2011`

### Process: Qualified nursing delivery (`delivery`)

#### Outputs

##### Product flows

###### Qualified non-admitted nursing service unit (`reference_service`)

Raw output=N_F completed units of one defined nursing function/extent profile F; normalized output=N_F/N_F=1 Item(s), not one message, nurse-minute or uncompleted visit.

- Selected flow: Qualified non-admitted nursing service unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_reference_service`
- Sources: `unsd-cpc3-2025`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| alloc_physical | all inventory rows | Subdivide/directly measure first; only unallocated residual pools receive the documented causal share once. Staff task-time or intensity may help explain a physical support/standby driver but is not automatically the output quantity, a universal allocation weight or an environmental emission itself. Keep like F cohorts separate from other needs, clinical functions and provider responsibilities. Economic allocation requires justified failure of physical relationships and sensitivity disclosure. | `ghg-product-2011` |
| alloc_boundaries | all inventory rows | Purchased nursing/digital/transport/asset modules and disaggregated resources are exclusive for the same stage. Map shared home/facility resources and joint visits across providers once; one recipient covered by two nurses is not two identical full outputs. Retain aborted access, readiness, reserved capacity and actual escalation/referral workloads. No automatic credit for clinical improvement, prevented admission, fewer visits, shorter duration or released staff capacity. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_nursing_power | support | nursing_power | Measured records and explicit native bridge | AC meter start/end kWh; nursing versus other home/facility load; charging boundary; shared d/H; idle responsibility; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Calibrated AC metering; calc_power; battery/DC energy alone does not establish wall energy | MJ | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_heat | support | heat | Measured records and explicit native bridge | thermal meter; conversion to MJ; treated area/load-time; d/H; delivered heat stages; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Meter delivered heat and causal share; calc_utilities; exclude supplier-covered fuel | MJ | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_water | support | water | Measured records and explicit native bridge | water meter/collected volume; rho at actual conditions; task log; storage/nonsewer flows; d/H; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Measure kg or volume*matched density; calc_utilities | kg | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_building | support | building | Measured records and explicit native bridge | asset; A_all; evidenced L; y_W; direct A_F*y_F or all-user pool; idle/reserved responsibility; life-stage/history ledger; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Asset and measured area-time register; calc_building; service versus expanded lifecycle mutually exclusive | m2*year | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_handrub | tasks | handrub | Measured records and explicit native bridge | formulation; stock open/close; receipts/returns/transfers; used solution volume; rho/concentration; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Stock/formulation reconciliation; calc_consumption; active ethanol mass is not finished solution mass | kg | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_gauze | tasks | gauze | Measured records and explicit native bridge | dressing specification; used count; dry dressing-only unit mass; stock/returns; wrapper mass; supplier packaging/sterilization stages; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Count/stock and weighed product mass; calc_consumption; no fixed dressings per task | kg | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_irrigation_saline | tasks | irrigation_saline | Measured records and explicit native bridge | product/strength; opened/administered/discarded volume; stock/returns; rho; drainage route; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Solution stock/volume-density reconciliation; calc_consumption; no prescribed use amount | kg | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_glove | tasks | glove | Measured records and explicit native bridge | used count; unused returns; dry nitrile unit mass; contamination class; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Stock/count times measured unit mass; calc_consumption | kg | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_catheter | tasks | catheter | Measured records and explicit native bridge | catheter material/specification; issued versus unused-return count; unit dry mass; prior/in-use device ID; change/retirement record; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Record actual newly consumed catheters and opening in-use status; calc_consumption; no assumed replacement each visit | kg | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_drainage_bag | tasks | drainage_bag | Measured records and explicit native bridge | bag material; actual new bag count; unit dry PVC mass; reuse/change log; contained liquid; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Bag stock/count and dry mass; calc_consumption; distinguish device and patient-origin liquid | kg | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_syringe | tasks | syringe | Measured records and explicit native bridge | used barrel count; barrel-only mass; stock/returns; medicine/formulation or sample linkage; component boundaries; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Weigh separate barrel/count*unit mass; calc_consumption; do not include needle/seal/packaging in same PVC/PP mass | kg | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_needle | tasks | needle | Measured records and explicit native bridge | needle count; steel-only dry unit mass; gauge; stock/returns; used disposal trace; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Count and verified steel mass; calc_consumption; material and formulation additions remain atomic | kg | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_bp_monitor | tasks | bp_monitor | Measured records and explicit native bridge | asset ID; direct-F h or all-user pooled h; assigned idle; H_life; calibration/maintenance/retirement; opening in-use; cumulative shares; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Use/event and asset register; calc_device; no new monitor per visit | device*h | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_infant_scale | tasks | infant_scale | Measured records and explicit native bridge | scale ID; actual active/assigned idle h; direct-F or pool; H_life; calibration; opening in-use; lifetime ledger; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Clinical measurement and device log; calc_device; retain weight as clinical qualifier not service output | device*h | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_gauze_waste | tasks | gauze_waste | Measured records and explicit native bridge | net gauze waste kg; gross/tare; retained fluid; dry/wet basis; local contamination classification; treatment; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Segregated weighing and fate; calc_waste; do not infer infection from product type alone | kg | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_catheter_waste | tasks | catheter_waste | Measured records and explicit native bridge | retired catheter ID/count; net silicone mass; retained liquid; infection class; transfer/treatment; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Actual retirement register and net weighing; calc_waste; identify prior-use and current responsibility | kg | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_needle_waste | tasks | needle_waste | Measured records and explicit native bridge | needle gross kg; container tare; nonsteel kg; drug contamination; disposal manifest; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Segregate and weigh actual needle stream; calc_waste | kg | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_wrapper_waste | tasks | wrapper_waste | Measured records and explicit native bridge | paper-only dry kg; wrapper count; moisture; contamination; supplier packaging coverage; treatment; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Material-specific weighing; calc_waste; do not add packaging manufacture twice if the dressing supplier already includes it | kg | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_wastewater | tasks | wastewater | Measured records and explicit native bridge | liquid source volumes/densities; irrigation administered/drained; patient-origin fluid; retained volume; stock changes; sewer/collected destination; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Measure stream or close documented mass balance; calc_liquid; avoid counting retained liquid twice in solid wastes | kg | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_nurse_travel | mobile | nurse_travel | Measured records and explicit native bridge | route/leg ID; actual mode; leg km; stop/service keys; failed stops; shared responsibilities d/H; own versus purchased transport stages; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | GPS/dispatch logs and causal route responsibility; calc_transport; whole transport module versus own vehicle/fuel stages exclusive | vehicle*km | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_telephone | digital | telephone | Measured records and explicit native bridge | call/thread key; provider native call/bearer minutes; connection/setup/failed attempts; supplier R/unit/stages; endpoints; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Actual call/provider activity; calc_digital; reflect setup/idle if not in module rather than declaring zero | call*min | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_sms | digital | sms | Measured records and explicit native bridge | logical thread/message key; actual encoded segment count; retries; delivery/failed status; supplier segment-versus-message definition; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Provider/logged actual segments and evidence conversion if supplier unit differs; calc_digital | segment | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_phone_device | digital | phone_device | Measured records and explicit native bridge | asset; direct-F h or full-user pool h; idle; H_life; charging boundary; repair/retirement; cumulative all-user ledger; quantity_state; direct-F versus full-user pool; actual driver d/H if shared; supplier R/U/function/quality/capacity/covered stages; prior attribution/normalization proof; F/W/N_F | Actual activity/asset-life evidence; calc_device; no duplicate device stages inside digital supplier module | device*h | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | per reference flow | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_reference_service | delivery | reference_service | Measured records and explicit native bridge | F task/need/intensity/duration/recipient; unique nursing case/encounter key; qualified accountable practitioner; completion record; actual task/coverage extent; handover/referral; failures; W | cp_service deduplicated clinical nursing record; administrative contact or attempt alone does not count | Item(s) | Each task/event/meter interval; reconcile W | W=[t0,t1) | Selected F and its actual provider/system stages | Raw completed output N_F Item(s); normalized N_F/N_F=1 Item(s) | Record identity; unit/state; stock/lifetime history; stage overlap; uncertainty and reconciliation |
| cp_service | delivery | nursing_endpoint | Qualified task/coverage and care-record ledger | F need/recipient/task/intensity/duration; non-admitted status; accountable qualification; staff person-hours versus recipient coverage-hours; clinical thread/care-plan keys; planned/delivered/failed/cancelled/standby; actual start/end; handover/referral; provider stages; W | Deduplicate signed nursing records and delivered task/coverage/remote-episode endpoints; reconcile dispatch, contact and staffing logs, including open episodes and shared team work | Item(s) | Each actual endpoint; continuous coverage interval log where applicable | W=[t0,t1) | One homogeneous F; case mix and responsibility declared | N_F=count distinct actually completed F endpoints; partial/failed/standby counts and workloads separate | Pseudonymous keys; qualification evidence; actual extent; clinical record closure; no message-to-service shortcut |

### Calculation Rules

These are PCR-authored foreground operational methods pending independent scientific review. UN defines the category; nursing/health-visiting sources illustrate tasks and varying needs/channels; GHG guidance supplies general functional-unit/boundary/allocation principles. None prescribes these equations, an inventory dose/range or universal clinical recipe. All inputs are finite; native quantities and time are nonnegative, densities/unit masses/lifetime and supplier/driver denominators are positive with matching F, unit, composition, site/system and period. Unknown conversions/residuals remain explicit gaps. Native production, one physical assignment, supplier q/R scaling and one N_F normalization are distinct stages.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| native_state | all inventory rows | Every producer declares quantity_state: pool_unallocated is a raw all-user native pool; cohort_attributed is already assigned to F; per_F is already normalized. For disjoint pools only X_attr=X_direct_F+(d/H)*X_shared_all, H>0, 0<=d<=H and all-user shares sum to 1. Direct or already-attributed device/area/travel/waste outputs are NOT multiplied by another share: remaining shared pool=0. A per_F quantity has documented prior attribution/normalization and bypasses further N_F division. Physical driver and responsibility include failed work, necessary readiness/standby and idle capacity; no equal-intensity assumption across nursing strata. | all native protocols; cp_service | X_attr | `ghg-product-2011` |
| calc_power | nursing_power | E=(meter_end_kWh-meter_start_kWh)*3.6 MJ/kWh with meter reset/export signs reconciled. Derive either direct-F AC quantity or disjoint all-user pool, then apply native_state once. Measured battery/DC load requires an actual charging/loss bridge to wall AC, not assumed perfect efficiency. Supplier-covered/device-submeter stages are deducted once. | cp_nursing_power | E_attr MJ | `ghg-product-2011` |
| calc_utilities | heat, water | Heat Q=(meter_end-meter_start)*u_to_MJ with a documented finite positive factor. Water m=V_m3*rho_kg_per_m3 with finite positive density matched to temperature/composition, or direct kg measurement. These are different dimensions and cannot substitute for each other. Attribute only documented nursing-task/support demand; direct-F versus shared pool is explicit and allocated once. | cp_heat; cp_water | native MJ; kg separately | `ghg-product-2011` |
| calc_consumption | handrub, gauze, irrigation_saline, glove, catheter, drainage_bag, syringe, needle | For each exact material/formulation, consumed=opening_unused+external_receipts-closing_unused-unused_returns-external_transfers. Reconcile actual issued/opened product with used plus attributable discarded product, without counting remaining future stock as current consumption. Count/length uses measured positive unit material mass; solution m_kg=V_mL/1000*rho_kg_per_L, rho>0, or direct mass. Active ingredient or medicine IU does not replace formulation mass. Existing in-use catheters/bags are tracked but not repurchased per care visit; record actual new replacements only. Purchased finished-product packaging/sterilization stages versus split components are mutually exclusive; each other polymer, drug/formulation, packaging piece and administered prescribed medicine (including patient-supplied medicine) requires its own atomic row and stock/formulation bridge when actually part of F. No arbitrary medicine inventory is prescribed here. | each exact stock/formulation protocol | native consumed kg | `ghg-product-2011` |
| calc_device | bp_monitor, infant_scale, phone_device | Choose time mode: all-user Q_device=(h_active_all+h_idle_all)*(d/H), H>0, with both times covering the complete shared pool; direct-F Q_device=h_active_F+h_idle_F with NO additional d/H. Mixed routes use disjoint direct/shared times once. Result is cohort_attributed device*h. Opening in-use assets contribute their current F lifetime shares even without a new purchase. With evidenced H_life>0 and the same lifetime driver/idle convention, alternative expanded B_attr=B_life*Q_device/H_life. Native service supplier scaling and expanded lifecycle are exclusive; no second life division. Across all users/periods cumulative sum(Q_device/H_life)<=1 and complete-life closure reconciles all beneficiaries to 1, including assigned idle/early retirement. Unknown lifetime requires a declared evidence/uncertainty scenario pending review, never a default life. Preserve historical shares and reassess remaining shares on life revisions without silently rewriting history. | cp_bp_monitor; cp_infant_scale; cp_phone_device | Q_device device*h OR expanded B_attr | `ghg-product-2011` |
| calc_building | building | All-user pool Q_area=A_all*y_W*(d/H), H>0; direct-F Q_area=sum A_F*y_F without another share. Disjoint spaces only, including assigned reserved/idle responsibility. Result is cohort_attributed m2*year. With full asset area A_all>0 and evidenced life L>0, choose native service q/R OR alternative expanded B_attr=B_life*Q_area/(A_all*L), not both or another lifetime division. All-user/all-period cumulative sum(Q_area/(A_all*L))<=1; complete-life allocation closes to 1, including assigned nonproductive/early-retirement responsibilities. Preserve old ledger, reassess remaining shares when life changes; unknown life is a declared pending-review scenario. Home/facility co-location alone does not assign every building burden to nursing. | cp_building | Q_area m2*year OR expanded B_attr | `ghg-product-2011` |
| calc_transport | nurse_travel | Q_vehicle_attr=sum_leg km_leg*a_legF, where leg shares use an evidenced causal route/stop/service responsibility driver d_legF/H_leg with H_leg>0 and sum across recipients=1. Preserve linked multi-stop routes, actual transport mode and failed/aborted visits; assign return/deadhead/ready duty once, not an invented one-car-trip-per-unit average. Multiple nursing tasks at one stop are not duplicate whole trips. Result is cohort_attributed and not multiplied by another shared fraction. Complete purchased transport q/R and own-operation expansion are exclusive per leg/stage. For owned vehicles instantiate separate actual fuel/electricity, vehicle lifecycle and each evidenced combustion emission, with physical meter/carbon or energy bridge; do not add these again if supplier module covers them. No actual route evidence means a gap, not zero travel. | cp_nurse_travel | Q_vehicle_attr vehicle*km | `ghg-product-2011` |
| calc_digital | telephone, sms | Keep native resources distinct: telephone q_call is actual supplier-compatible call/bearer minutes; q_SMS is actual encoded transmission segments including retries to the extent of supplier coverage. A logical message may use multiple segments; actual evidence is required if supplier counts messages, bytes, connected legs or another unit. Map each resource to clinical thread/episode and shared standby/duty responsibility; never treat one message, call-minute or staff response as automatically one nursing output. Declared source quantities are pool_unallocated/cohort_attributed/per_F and follow one attribution path. Data/server/storage/other channels require separate exact native quantities and actual supplier R/stages when present; no default bytes, replication or retention. Match endpoint lifecycle and AC charging stages to avoid double coverage. | cp_telephone; cp_sms; cp_phone_device | q_call call*min; q_SMS segment separately | `ghg-product-2011` |
| calc_liquid | wastewater | m_out=m_task_water+m_irrigation+m_patient_origin+m_other_actual_inputs-m_retained-m_nonsewer_outlets-delta_storage, all mass terms independently measured or volume converted by matched state/composition density. Patient-origin liquid is not purchased nursing water. Do not duplicate retained liquid in catheter/gauze/bag waste and this stream. Declare sewer versus collected clinical-waste treatment. Negative/unexplained residual remains unresolved; do not clip it. Any elementary pollutant emission needs substance/fate/compartment evidence and its own atomic row; no universal factor from wastewater kg. | cp_water; cp_irrigation_saline; cp_wastewater; relevant solid-waste records | m_out kg | `ghg-product-2011` |
| calc_waste | gauze_waste, catheter_waste, needle_waste, wrapper_waste | Physical waste_i=gross_i-container_tare_i-nonselected_components_i or actual retired/used count*verified unit mass, with contamination/moisture/residual composition matched to treatment dataset. Record physical current retirement/transfer separately from lifecycle-attributed disposal when reusable assets/products span users/periods. Chosen attribution view must match F: for a complete lifecycle module its included disposal is not added again; split manufacture/use/disposal must allocate the same actual or evidenced lifetime responsibility, retaining historical and scenario ledger. Patient fluids, drug residue, nonselected polymer/metal and packaging each remain explicit separate identities; no generic medical-waste collection flow. | each exact waste protocol | native or lifecycle-attributed waste kg with view declared | `ghg-product-2011` |
| supplier_scale | all inventory rows | Each actual supplier inventory vector B_R has finite positive native reference R, native unit U, function/quality/capacity, covered stages and boundary recorded. Quantity q must match U and service/material semantics; cross-dimension conversion requires actual evidence, otherwise pending review. Raw cohort route: multiplier=X_attr/R, B_cohort=B_R*multiplier, B_perF=B_cohort/N_F once. Already-per-F route: x_perF=X_attr/N_F or verified prior normalized quantity; multiplier=x_perF/R, B_perF=B_R*multiplier with NO further N_F division. Routes are exclusive for the same stage. Native service supplier vector and expanded lifetime inventory are alternatives, never additive. Do not assume R=1 or interchange device count/hour, material kg, transport distance or nursing units. Record excluded overlapping stages before scaling. | each actual supplier protocol; quantity_state; N_F | B_perF | `ghg-product-2011` |
| normalize_service | all inventory rows | For one homogeneous F with N_F>0, first derive native raw quantities and assign unallocated pools once to X_attr; cohort_attributed non-reference amount per service=X_attr/N_F exactly once. Already per_F quantities are not divided again. Raw reference output=N_F Item(s), normalized output=N_F/N_F=1 Item(s); literal 1 is not divided again. Preserve failures, unsuccessful access, cancelled/partial work and readiness burdens in the matching numerator/responsibility ledger; they are not fabricated complete output. Whole nursing plan/course results require complete linked tasks/resources and explicit start/end/handover across providers/windows, not annual resources divided by discharges. | cp_service; all native protocols | native quantities per one F | `ghg-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_need | delivery | Retain recipient need/acuity/dependence, task composition, intensity, actual duration, team qualification, delivered extent and outcomes; no pooled nursing-minute or visit factor across unlike services. Describe representative sampling, seasons, sample size, incomplete/open episodes and uncertainty while protecting patient privacy. | `unsd-cpc3-2025`; `gov-health-visiting`; `nhs-district-nursing` |
| dq_trace | all inventory rows | Preserve stock, meter, actual supplier R, asset history, route/contact and service endpoint links. Disclose estimates, missed tasks, insufficient capacity, unavailable identities and missing stages rather than manufacturing rates, factors or clinical equivalence. Actual absent flow needs evidence; an applicable missing flow cannot become zero. | `ghg-product-2011` |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_boundary | delivery | Verify non-admitted status, qualified nursing responsibility and actual task function; split birth supervision, physician/therapy, social-care and whole-facility outputs. Co-location, staff title or billing label alone does not prove 93192 applicability. | `unsd-cpc3-2025` |
| validate_quantity | all inventory rows | Require homogeneous F and positive N_F; no duplicate team/remote/message/service count. Native state, one allocation, actual same-dimension supplier R and one normalization must be traceable; service raw N_F becomes 1, never 1/N_F. Reconcile stock changes, consumed versus purchased products, wastewater and reusable life history. Unexplained/negative balances or unknown applicable routes remain study blockers. | `ghg-product-2011` |
| validate_identity | all inventory rows | Before UUID-bound delivery, verify each atomic flow/type/localized name and property/unit chain against direct official records. Reference product identity remains unresolved under the candidate contract; count/energy support does not supply a product flow. Machine pass is not identity completeness, scientific approval or evidence of therapeutic benefit. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional homogeneous non-admitted nursing service inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched F service modelling after study and identity review |
| excluded_use | Clinical prescribing; social-care substitution; whole institutional footprint relabelled nursing; universal visit/minute factors or provider/channel superiority claims |
| required_metadata | All reference qualifiers; N_F/W; actual tasks/needs/duration/team; non-admission/function splits; failed/standby work; stock/asset/transport/digital/native-state/supplier-R stages |
| required_quality_disclosure | Missing applicable resources/identity/stages; uncertainty; care quality/comparability; unused capacity; privacy and sample representativeness |
| update_trigger | Nursing task/need/intensity/channel/team responsibility, stock/formulation, route, assets, supplier or disposal changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 506–510 (93192 and neighbors on 508). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full category/function and neighboring output boundaries |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, PDF pp. 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service functional unit, scope and allocation only; nursing equations/capital/travel/digital choices are authored extensions |
| who-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste and Waste management. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Segregation and actual treatment routes; no universal hospital/nursing waste intensity adopted |
| nhs-district-nursing | official_guidance | Sandwell and West Birmingham NHS Trust, District Nursing, Services / What happens during your visit? https://www.swbh.nhs.uk/services/district-nursing/ | Actual nursing assessment/task/advice examples; local adult/housebound eligibility is not imposed on the entire category, and no specific material/dose is prescribed |
| gov-health-visiting | official_guidance | GOV.UK Part 2: health visiting (ages 0 to 5), updated 12 March 2026, needs/levels/reviews/growth monitoring. https://www.gov.uk/government/publications/delivery-of-the-healthy-child-programme/part-2-health-visiting-ages-0-to-5 | Maternal/child preventive nursing, varying needs/intensity and accountability; local statutory schedule and age limits not universalized |
| nhs-digital-health-visiting | official_guidance | Kent Community Health NHS Foundation Trust, Contact health visiting. https://family.kentcht.nhs.uk/support/your-family/health-visiting-services-for-you/contact-health-visiting/ | Actual telephone/text/clinic advice access example only; a channel/contact invitation does not prove a qualified completed nursing episode |
