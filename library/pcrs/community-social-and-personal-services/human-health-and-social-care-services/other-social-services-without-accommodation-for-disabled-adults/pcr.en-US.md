---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.other-social-services-without-accommodation-for-disabled-adults
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Other social services without accommodation for disabled adults

## 1. Scope and Applicability

This PCR covers the full category of non-residential visiting and assistance social services for adults with disabilities. The original statistical note uses the historical term “invalid”; the original identity/title are retained while this text uses contemporary respectful language. Declare actual adult eligibility, jurisdiction/period, disability-related cognition, communication, sensory, mobility, daily-living/self-care and participation needs, primary social-assistance purpose, task responsibility and delivered quality. Neither a diagnosis, wheelchair, employment status, venue name, provider type, paid status, brand nor model defines this category. [un-cpc-2025]

Review interfaces with old-age visiting/assistance 93491, child/young-person social support 93492, predominant social vocational rehabilitation 93411 and education-dominant 92, residential disability care 93223, specified adult treatment/convalescent/halfway-house services 93303, combined residential medical care 9311/93210, and other non-residential welfare/counselling functions 935. Doctor care 9312, nursing 93192, physiotherapy/occupational therapy 93193 and other distinct health services 931 retain their actual functions; a disabled recipient does not turn every health or employment encounter into this social product. A practical household task can be a component of documented disability social assistance, while standalone cleaning, domestic work, purchased goods or transport retain their principal products. CPC 98000 concerns private households acting as employers of household personnel and excludes independent units providing household services under their principal products: actual provider/employer relationship and principal function need review, not an automatic rule for every home visit. [un-cpc-2025]

| delivery_function_route | Actual scope and condition |
| --- | --- |
| visiting_assistance | Actual finite social visit or assistance package with declared communication, daily-living, access, relationships or participation tasks and required availability/quality; not every check-in or completed form as a whole equivalent output. |
| home_community_day | Actual non-residential assistance in the adult's existing home, community or day setting; document function, shared/private resources and responsibility. A day-centre label alone does not classify the service. |
| remote_hybrid | Only an actual eligible social-assistance function with evidenced accessibility, communication suitability, task extent, delivered quality and endpoint. A message, connection or general carer consultation alone is not a complete support window; review independent health/vocational/welfare interfaces. No universal remote equivalence or avoided travel. |

NHS homecare guidance supplies broader contextual examples of daily assistance, separate home-help tasks, needs matching, agreed visit timing, respectful access and missed/poor delivery. Its scope includes older people, paid care, nursing, domestic and night/live-in arrangements; these are not wholesale 93493 and do not limit this PCR to paid suppliers. Adopt no UK price, funding/benefit, employer/legal rule, suggested service duration, clinical protocol or avoided-accommodation benefit. A worker staying overnight in an existing recipient home does not by itself mean accommodation is supplied to that recipient; actual accommodation provision, function and provider responsibility determine the boundary. WHO assistive-technology context supports varied functional/access needs and actual aids across life stages, not an automatic 93493 identity, universal device, dosage or effect. [nhs-homecare-2024; who-assistive-2024]

Define unit_mode as a finite specified visiting/assistance task package or bounded support window for one eligible adult. Fix actual functional need, every included task/contact/stage, availability, start/end/duration, delivery quality and completion/handoff endpoint. A bounded partial delivery requires its own explicit extent/quality stratum; it is not completion of a promised full window. Unlike needs/functions/tasks/windows/durations/quality cannot be pooled as unconditional equivalents. Registration, attendance, recipient contact time, staff/carer time, group time, messages and completed units remain distinct.

Record adult/family/unpaid-carer/other-beneficiary roles, individual/group/mediated delivery, preparation, no-shows, failed/retried/fallback work, handoff and follow-up responsibility. One physical group/home/trip resource total is counted once across all beneficiaries; accompanying family members do not create extra adult outputs. Completion means actual specified delivery, not improved independence, employment, reduced care needs or avoided placement. No clinical/placement approval, household separation endorsement or care-reduction credit is supplied. [ghg-product-2011]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.other-social-services-without-accommodation-for-disabled-adults |
| classification_refs | CPC 3.0 93493; exact |
| covered_products | Full adult disability non-residential visiting and assistance social services, with actual functional needs and responsibility |
| excluded_products | Old-age/child/vocational/education/health/residential functions as such; independent domestic/retail/transport/welfare products and duplicated components |
| representative_product | One completed finite support unit with fixed actual adult eligibility/need/function/task-or-window extent/duration/quality |
| production_route | Verify eligibility/function → actual preparation/assessment → defined non-residential support/task/window and actual routes → documented completion/handoff and destinations |
| market_state | Delivered defined non-residential social function, not an arbitrary action, attendance, contact-minute or registered full-day place |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the specified adult disability non-residential visiting/assistance social function for one actually eligible adult |
| How much | One completed finite task package or bounded care window of declared actual extent and duration |
| How well | Actual functional/communication/access/assistance needs, task/availability scope, delivered safety/participation/support quality and completion/handoff evidence |
| How long or cycle | Actual start/end, all included contacts/stages/window duration, preparation/failure/handoff responsibility; no prescribed full day/session length |
| reference_flow_link | `support_unit` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed defined non-residential social-support unit for an adult with disabilities |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | actual adult eligibility/disability-related need/age definition/jurisdiction/period; actual 93493 function and old-age/child/education/health/vocational/domestic/welfare/residential interfaces; unit_mode and finite task/window scope; actual duration/contacts/stages/availability; function/communication/access/assistance and delivered quality/endpoint; day/home/community/remote suitability and responsibility; adult/carer/group/all-beneficiary ledgers; completed/partial/no-show/preparation/failure/handoff; original quantity state and native basis; aids owned/loan/pre-existing/new transfer; own device architecture; supplier R/stages; whole-life history/remaining/disposal versus physical retirements |

Declare all qualifiers in metadata. N is actual positive completed matched-unit count; count/time support is not a product-flow identity. The reference-product UUID remains unresolved. No generic conversion maps presence/contact/staff/carer hours, a booked day or registration to a completed unit; any time-based external value requires a matching actual delivery-extent bridge before cohort aggregation. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| unit_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | cp_delivery verifies completed matched function/need/mode/extent/duration/quality units N >0; raw output N Item(s) normalizes to 1 without dividing literal 1 again. |
| native_separation | support_unit | Actual native extent | declared unit | Keep registered/attended/completed units, adult receiving-support duration, staff/carer contact, group-event time and tasks distinct. Matching actual window/task quality and duration is required, not every minute/action as one output. |
| quantity_state | all inventory rows | Actual native quantity/state | declared row unit | Preserve gross issues, usable returns, net consumption, raw already-attributed versus unassigned, already-per-unit and supplier-expanded state. Net values are not reduced by returns again or shared again; scaled supplier vectors are not multiplied by demand again. |
| native_units | all inventory rows | Actual dimension | declared row unit | Match actual item/set/count/mass/density/concentration and dry net/wet basis. kWh-toMJ uses 3.6 once; actual own-device AC/DC/charging, vehicle/passenger-km and GB/meeting-clock/retention need evidence, not unit-count or adult-duration assumptions. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Eligible adult's defined non-residential social function/need/task-or-window/duration/quality and provider/family interface; pre-existing home/aids not newly manufactured per visit |
| starting_condition_role | foreground_start |
| product_classification_scope | Full 93493 adult disability non-residential visiting/assistance social function, with actual age/eligibility/function review |
| recursive_input_rule | Precisely scoped outsourced support/health/transport/digital components replace covered resources once; no duplicate full residential/medical/education output |
| upstream_dataset_requirement | Actual assistance/communication/hygiene materials, food/laundry if applicable, reusable aids/devices/premises, utilities/cooling, actual travel/digital and waste treatment |
| disclosure | Eligibility/need/function/unit mode/actual duration/quality/route, adult-family/group scope, no-show/failure/handoff responsibility, quantity states/native references and whole-life/allocation gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_function | Include full adult disability non-residential visiting/assistance social functions; review old-age/child/health/vocational/domestic/welfare/residential interfaces. No diagnosis, employment status, aid or venue name defines the category. | un-cpc-2025 |
| boundary_routes | Actual home/community/day-setting and evidenced applicable remote/hybrid routes retain functional need, task/time/quality and responsibility. Existing-home use or a live-in worker alone does not establish accommodation supplied to the recipient; actual provision and principal function govern. | nhs-homecare-2024; un-cpc-2025 |
| boundary_delivery | Include actual preparation/assessment, delivered tasks/windows, all included contacts, no-show/consumed-cancelled work, retries/fallbacks and handoff by documented responsibility. Only completed matching extent enters N; failures/unassigned residuals never disappear or create false full delivery. | ghg-product-2011 |
| boundary_resources | Include actual communication/access/daily-living assistance, compatible cleaning/reprocessing, meals/laundry and family/carer support within declared responsibility. Add other actual specific clinical/support materials, aids, transport/digital stages and waste; no universal device or clinical kit. | nhs-homecare-2024; cdc-reprocessing; cdc-environment |
| boundary_modules | Complete purchased transport/laundry/digital/support and owned expanded resources are exclusive for the same coverage. Owned/loan/pre-existing aid use differs from new product provision, and physical stocks/retirements differ from allocated manufacturing/disposal equivalents. | ghg-product-2011 |
| boundary_destinations | Trace actual paper/material/food/contamination and recipient/treatment routes. Non-residential social support is not automatically clinical/infectious waste; transfer is not onsite release, and no avoided-care, institutional-placement or recovery credit applies. | who-healthcare-waste-2024; ghg-product-2011 |

## 6. Process Inventory Structure

These small conditional atomic candidates do not prescribe a support plan, support material, assistive technology, menu or hygiene kit. Each actual product/function/composition/configuration, quantity state and supplier scope requires evidence; sources do not verify candidate dataset identities or universal amounts. Add all other actual support/clinical/feeding/aids/packaging, owned laundering/heat/fuels, transport/digital stages, substances/releases and wastes separately. Evidenced absence differs from missing applicable measurement. No invented eligibility age, staff ratio, functional success, duration/resource/lifetime factor or intervention approval is given.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| support | Defined non-residential adult disability social support | required | Actual eligible function and each row condition | foreground_production | per reference flow |
| food | Actual adult/family food preparation | conditional | Actual scoped ingredient/diet/feeding route | foreground_production | per reference flow |
| laundry | Actual supplied cotton-towel laundering | conditional | Actual complete external route; owned resources replace scope | foreground_production | per reference flow |
| assets | Actual reusable communication/support/aids and premises | conditional | Actual own architecture/ownership/use/life scope | foreground_production | per reference flow |
| cooling | Actual substance-specific cooling circuit | conditional | Actual HFC-134a only; other substances separately added | foreground_production | per reference flow |
| routes | Actual adult/carer/staff travel and digital support | conditional | Actual purpose/beneficiary/route/function/quality | foreground_production | per reference flow |
| waste | Actual specific waste handoff | conditional | Actual material/contamination/recipient | foreground_production | per reference flow |


### Process: Defined adult non-residential visiting and assistance social service (`support`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`electricity`)

Actual point-use AC for the declared day/home/community/remote support site, devices, owned preparation/cleaning and attributable standby. Record each device own AC/DC/charging boundary where present, remove supplier-covered stages; no voltage/provider/mix inferred.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility`

###### Tap water for non-residential adult social support (`water`)

Actual supplied water of this quality for personal assistance, support preparation, cleaning or owned food/utility use within the support scope. Other qualities need separate actual rows; recirculation is not fresh supply.

- Selected flow: Tap water for non-residential adult social support
- Flow property / unit: Volume / m3
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Ethanol hand-disinfectant solution (`handrub`)

Only actual hand-hygiene formulation and concentration; not a universal dose per participant or a substitute for every surface/device cleaning agent.

- Selected flow: Ethanol hand-disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Sodium hypochlorite surface-disinfectant solution (`surface_disinfectant`)

Only the actual compatible formulation used on the declared surface; record concentration, diluted versus purchased product basis and actual destination. Not every device or residence must use this substance.

- Selected flow: Sodium hypochlorite surface-disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Printed paper support-planning sheet (`activity_paper`)

Actual specific printed paper for the declared visiting/assistance assessment, support planning, accessible communication or participation task. Retained/reused/user-taken copies distinguished; paperwork or a message is not automatically a completed service unit.

- Selected flow: Printed paper support-planning sheet
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Nitrile examination glove (`glove`)

Only actual nitrile glove design/size/contamination route; pairs, individual gloves and boxes are not silently interchangeable. Other PPE needs actual additions.

- Selected flow: Nitrile examination glove
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

#### Outputs

##### Product flows

###### Completed defined non-residential social-support unit for an adult with disabilities (`support_unit`)

One completed finite adult non-residential visiting/assistance task package or bounded support window with fixed actual eligibility/need, primary social function, task/availability extent, actual duration and delivered quality/endpoint. Raw matched cohort output N Item(s), normalized output 1 Item(s); not each attendance/contact/message/minute or improved independence.

- Selected flow: Completed defined non-residential social-support unit for an adult with disabilities
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery`

### Process: Actual adult/family food preparation (`food`)

#### Inputs

##### Product flows

###### Milled rice (`rice`)

Only actual dry milled-rice ingredient for an evidenced service-user menu; raw/cooked masses and cooking water differ. Other diets/ingredients/enteral feeds need their own actual rows.

- Selected flow: Milled rice
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food`

###### Fresh carrot (`carrot`)

Only actual received fresh carrot ingredient; edible portion, preparation residues and food shared with staff/visitors are reconciled, not assumed universal menu.

- Selected flow: Fresh carrot
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food`

###### Sunflower oil (`oil`)

Actual specific oil only, with stock use and packaging scope. Do not substitute it for all fats/food or add ingredients already covered by a complete purchased meal.

- Selected flow: Sunflower oil
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food`

### Process: Actual supplied cotton-towel laundering (`laundry`)

#### Inputs

##### Product flows

###### Cotton-towel laundering service (`laundry_service`)

Only actual complete external laundering of the specified reusable cotton towels, using the supplier dry net soiled inlet basis, hygiene quality, R/stages/transport. Owned laundering replaces this service with actual specific resources; leased towel lifecycle coverage removes overlapping towel manufacture.

- Selected flow: Cotton-towel laundering service
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_laundry`

### Process: Actual reusable communication/support aids and premises (`assets`)

#### Inputs

##### Product flows

###### Reusable cotton towel (`towel`)

Actual towel design/dry mass, use cycles, repairs/losses and ownership with whole-life allocation; wash return is internal reuse, not a new towel for each adult or wash.

- Selected flow: Reusable cotton towel
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Reusable polypropylene communication board (`communication_board`)

Only an actual specified polypropylene communication board appropriate to recorded communication needs. Collect its actual item/set composition, mass/configuration, compatible cleaning, ownership, all-user use life and retirement. Other materials or communication aids require their own identities; no universal aid or therapeutic effect assumed.

- Selected flow: Reusable polypropylene communication board
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Augmentative communication tablet (`tablet`)

Only actual device/function/configuration appropriate to recorded communication/access needs. Collect its own architecture, measured endpoint AC or supported DC/charging, actual battery if present, repair/lifetime/ownership; not a universal adult-support technology or another device power proxy.

- Selected flow: Augmentative communication tablet
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Manual wheelchair (`wheelchair`)

Only actual institutional/loan/pre-existing manual-wheelchair use with supported allocation/responsibility, not a newly supplied wheelchair per session. New transferred aids require their own actual product-provision quantity/interface and remove overlapping assets. Manual architecture has no assumed charging; actual powered aids need separate identities and records.

- Selected flow: Manual wheelchair
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Non-residential adult social-support premises (`premises`)

Actual day-site/shared community or attributable home-support space/adaptations and whole-life area-time responsibilities. Include all users/other household purposes/reserved/unused capacity; not a whole newly supplied dwelling per visit or an accommodation output.

- Selected flow: Non-residential adult social-support premises
- Flow property / unit: Area / m2
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

### Process: Actual substance-specific cooling circuit (`cooling`)

#### Inputs

##### Product flows

###### HFC-134a refrigerant (`hfc134a`)

Only if the real circuit uses HFC-134a. Keep the complete external-batch and stored/installed physical ledgers. Under circuit_native, uncovered initial-fill manufacture is a component of the matching asset whole-life allocation; remove stages already covered by the asset package. Actual operational replenishment/loss and physical releases use their actual period responsibilities, not lifetime-weighted physical emissions. Internal recovery/recharge is not newly manufactured supply and unused purchases remain future consumption.

- Selected flow: HFC-134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_circuit`

#### Outputs

##### Elementary flows

###### HFC-134a to air (`hfc134a_air`)

Only reviewed actual physical HFC-134a release; unused stock, onsite recovered stock and installed charge reconciled with disjoint equipment/external transfers and actual inside destruction. Topups are not emissions.

- Selected flow: HFC-134a to air
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_circuit`

### Process: Actual adult/carer/staff travel and digital support (`routes`)

#### Inputs

##### Product flows

###### Passenger car transport service (`car_transport`)

Only actual study-scope adult/carer/staff support, home/community visit or handoff car legs with all purposes, occupancy, returns/empty/detour/failure recorded. Not an ambulance/bus/rail proxy or a default caregiver trip; complete purchased versus owned operation exclusive.

- Selected flow: Passenger car transport service
- Flow property / unit: Transport / vehicle-km
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`

###### IP social-support data transmission service (`network`)

Actual support/coordination data at one canonical byte boundary with provider GB convention/directions/retries. Distinguish actual completed adult-support function from a technical connection or family/carer-only contact, and remove covered stages.

- Selected flow: IP social-support data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

###### Videoconference media processing service (`video_processing`)

Actual hosted meeting wall-clock service with measured event capacity/quality/stages and R for an evidenced applicable support contact. Participant minutes, CPU time, video connections and completed delivery-unit count are not equivalent.

- Selected flow: Videoconference media processing service
- Flow property / unit: Time / h
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

### Process: Actual specific waste handoff (`waste`)

#### Outputs

##### Waste flows

###### Discarded paper support-planning sheet (`paper_waste`)

Actual discarded paper, excluding retained/reused sheets and user-taken materials; printing/contamination and recipient evidenced. No automatic waste for every issued sheet.

- Selected flow: Discarded paper support-planning sheet
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Used nitrile examination glove (`used_glove`)

Actual nitrile material/contamination and recipient; other PPE streams separate and no glove mass guessed from care hours.

- Selected flow: Used nitrile examination glove
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Discarded cooked rice (`rice_waste`)

Actual discarded rice with water state and recipient; not all food waste or a fraction of purchased dry rice.

- Selected flow: Discarded cooked rice
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Carrot preparation residues (`carrot_residue`)

Actual preparation residues and contamination/recipient, separate from retained edible carrot and other food fractions.

- Selected flow: Carrot preparation residues
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Non-residential adult-support wastewater for treatment (`wastewater`)

Actual attributable hygiene/cleaning/support/owned-food or owned-laundry wastewater, with composition/contamination/destination. Separate liquids and supplier-covered washing are not duplicated; sewer handoff is not onsite environmental release.

- Selected flow: Non-residential adult-support wastewater for treatment
- Flow property / unit: Volume / m3
- Amount rule: Produce native raw cohort totals from matched-unit originals with quantity state preserved; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_direct | Assign adult/task-direct resources first. Only unassigned group/site/home/preparation/support pools use actual causal load, receiving-support time, area-time or supported appropriate drivers. Conserve all adults/other services, carers/staff/private uses, no-shows/failures/idle/reserved responsibility and residuals; direct or net already-attributed totals are not shared again. | ghg-product-2011 |
| allocation_group_family | Count each actual group event/home room/food/trip total once and attribute by all-beneficiary function/responsibility, never a full event per person or automatic attendance/registration headcount split. Guardians/family members do not create extra completed adult units; independent family/health/education services remove covered resources. | ghg-product-2011; nhs-homecare-2024 |
| allocation_failed | Preserve actual responsibility/quantity state for no-show/preparation/retry/interruption/handoff/reserved capacity. Quantities assigned to failed events do not automatically become completed-unit direct amounts; a justified common service pool needs actual all-beneficiary drivers/residual accounts, never falseN or erased consumption. N=0 cannot yield per-unit results. | ghg-product-2011 |
| allocation_lifetime | Conserve asset all-user/period/failed-idle/reserved/early-retirement fractions/history/remaining shares, closing to 1. Manufacture/disposal use the same life fraction while actual period purchases/in-use/loan issues-returns/physical retirements stay separate. Complete/split and already-allocated native service/physical-life expansion are exclusive; no second shared fraction on allocated assets. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_delivery | support | support_unit | Eligibility/finite-delivery-unit and native-clock ledger | anonymous adult and actual eligibility/age jurisdiction; disability-related function/communication/access/assistance needs; social function/neighbors; unit_mode/finite task or window/start-end/duration/all contacts/stages/availability/quality/endpoint; actual completed N, registered/attended/partial/no-show/preparation/failure/handoff; adult receiving/staff/carer/group clocks distinct | Verify each completed matched function/need/mode/extent/actual-duration/quality and endpoint, not each action/minute/attendance/registered full shift as output. Partial service has a distinct completed-extent stratum; N=0 has no per-unit result. | Item(s); min; h; actual task units | each unit/event/batch/leg/measurement period | complete matched completed-unit cohort and all support-responsibility periods | actual adult/home/day-community/supplier responsibility scope | per reference flow | original eligibility/function/duration-quality/quantity-state/measurement/composition/recipient/all-denominator conservation evidence |
| cp_family | support | shared support drivers | Adult-carer-group all-beneficiary ledger | adult/carer/family member/staff/other-client roles; direct/group/mediated function/purpose/responsibility; each clock/event/resource; necessary accompaniment/private use/travel/endpoints; independent family counselling/health/education interface; failed/fallback/residuals | One actual physical total; mediated delivery needs evidenced defined adult function/quality and a family call is not automatically a completed care day. Remove independent-service overlap, no carer/group headcount expandingN. Use only applicable fields for support. Link shared records by source ID and count each quantity once across processes. | actual separate person-time/event/area-time/leg native quantities | each unit/event/batch/leg/measurement period | complete matched completed-unit cohort and all support-responsibility periods | actual adult/home/day-community/supplier responsibility scope | per reference flow | original eligibility/function/duration-quality/quantity-state/measurement/composition/recipient/all-denominator conservation evidence |
| cp_family_routes | routes | shared support drivers | Adult-carer-group all-beneficiary ledger | adult/carer/family member/staff/other-client roles; direct/group/mediated function/purpose/responsibility; each clock/event/resource; necessary accompaniment/private use/travel/endpoints; independent family counselling/health/education interface; failed/fallback/residuals | One actual physical total; mediated delivery needs evidenced defined adult function/quality and a family call is not automatically a completed care day. Remove independent-service overlap, no carer/group headcount expandingN. Use only applicable fields for routes. Link shared records by source ID and count each quantity once across processes. | actual separate person-time/event/area-time/leg native quantities | each unit/event/batch/leg/measurement period | complete matched completed-unit cohort and all support-responsibility periods | actual adult/home/day-community/supplier responsibility scope | per reference flow | original eligibility/function/duration-quality/quantity-state/measurement/composition/recipient/all-denominator conservation evidence |
| cp_utility | support | electricity | Own-device/site power and quantity-state ledger | point-use AC kWh; day/home/community/remote boundary/load/standby; each actual powered/manual/nonpowered architecture and own battery/DC/charging-loss bridge if present; direct/unassigned/already-per-unit state; actual R/coverage | Collect each own device architecture/power boundary. Evidenced nonpowered manual wheelchair/communication board differs from unknown; tablet uses its own supply records. Unsupported DC-toAC remains a gap; whole household meter is not a visit, module-covered power removed. | kWh; actual supported DC/AC units | each unit/event/batch/leg/measurement period | complete matched completed-unit cohort and all support-responsibility periods | actual adult/home/day-community/supplier responsibility scope | per reference flow | original eligibility/function/duration-quality/quantity-state/measurement/composition/recipient/all-denominator conservation evidence |
| cp_material | support | water; handrub; surface_disinfectant; activity_paper; glove | Specific gross-issue/return/net-consumption ledger | actual product/formulation/concentration/composition/design; quantity-state/native basis; actual future unused stock/WIP/opening/additions/release/closing/discard/transfer native resource content and cohort responsibility; opening/closing unused stock including quarantined-awaiting-destination, external receipts/disjoint external returns; gross issues/usable returns/separate unissued loss-disposal or reconciled net consumption; mass/volume/count/item-set bridge/density; adult/family/other uses; retention/reuse/issued/waste; R/scope | Retain gross issues/returns separately; net consumption never subtracts returns again, internal returns already in closing stock not deducted again, stock and issues methods not added. Durable reusable activity-paper uses an actual asset-life route replacing overlapping consumable supply; user-taken material differs from usable provider-stock return. | kg; m3; Item(s) | each unit/event/batch/leg/measurement period | complete matched completed-unit cohort and all support-responsibility periods | actual adult/home/day-community/supplier responsibility scope | per reference flow | original eligibility/function/duration-quality/quantity-state/measurement/composition/recipient/all-denominator conservation evidence |
| cp_food | food | rice; carrot; oil | Actual adult/family food-state and destination ledger | actual diet/feeding quality/ingredient state; gross issue-return/stock or net-consumption state; actual unfinished preparation/WIP native content, opening/addition/release/closing/discard and completed-cohort responsibility; recipe/raw-dry/cooked-wet/cooking water/evaporation/oil residue; intake/preparation residue/unused stock/actual discard; all adults/family/staff/other uses; owned/complete supply/R | Reconcile ingredient net consumption/destinations, no second return deduction on net quantities or meal/kg inferred fromN/contact time. Whole family food is not automatically a home visit; complete meals replace covered ingredients/energy/transport/packaging and other actual feeds added. | kg; m3; actual servings/recipe | each unit/event/batch/leg/measurement period | complete matched completed-unit cohort and all support-responsibility periods | actual adult/home/day-community/supplier responsibility scope | per reference flow | original eligibility/function/duration-quality/quantity-state/measurement/composition/recipient/all-denominator conservation evidence |
| cp_laundry | laundry | laundry_service | Cotton-towel dry-net inlet/reuse ledger | actual cotton-towel design/hygiene scope, dry net soiled inletkg/moisture/wet-dry/tare bridge; tasks/all users; internal wash returns/rewash/failures; assigned/shared raw/per-unit state; supplier R/stages/leased lifecycle coverage | Physical washingkg differs from new purchase/manufacture; not dry-net mass inferred fromN/wet weighing. Complete external and owned water/power/chemicals/machines exclusive; leased towel life coverage removes manufacture/disposal overlap, internal return not new supply. | dry net soiled kg; Item(s); cycles | each unit/event/batch/leg/measurement period | complete matched completed-unit cohort and all support-responsibility periods | actual adult/home/day-community/supplier responsibility scope | per reference flow | original eligibility/function/duration-quality/quantity-state/measurement/composition/recipient/all-denominator conservation evidence |
| cp_circuit | cooling | hfc134a; hfc134a_air | Single-substance sourced consumption/U-K-C physical ledger | external unused lineage/opening/receipts/closing/disjoint returns; first use/handling loss/unused actual disposal and quantity state; unusedU/recoveredK/installedC; initial fill/internal recovery/recharge; charged-device in/out/external bulk/actual inside destruction; residual/R/initial-charge coverage separate initial-fill supply/manufacturing component by asset and stage, including actual commissioning scope and any separately evidenced commissioning loss; asset-package overlap/uncovered supply-stage mass; matched asset whole-life driver L, all users/periods, booked/remaining fractions, dated revisions; operational replenishment/handling/disposal by actual period; | Reconcile sourced first-use consumption and stored-installed release independently; internal recovery/recharge not new supply. Initial device charge/external transfer/destruction disjoint; no release inferred from procurement/topups or unexplained residual set to zero. For each substance, book uncovered initial-fill manufacturing demand by the same asset lifetime ledger under circuit_native/lifetime_close, not entirely at first use. Preserve the complete physical first-use and U/K/C ledger without lifetime weighting; operating supply and actual emissions keep period attribution. Only service_normalization divides resulting raw quantities/vectors by actual positive matched completed-unit N once. | kg | each unit/event/batch/leg/measurement period | complete matched completed-unit cohort and all support-responsibility periods | actual adult/home/day-community/supplier responsibility scope | per reference flow | original eligibility/function/duration-quality/quantity-state/measurement/composition/recipient/all-denominator conservation evidence |
| cp_travel | routes | car_transport | Actual adult/carer/staff trip ledger | each purpose/beneficiary/actual leg distance/vehicle/occupants; outward/return/empty/detour/no-show/failure/handoff; direct/shared/private; raw/assigned/per-unit state; complete purchase/own and actual R/unit/stages | Reconcile all legs/purposes/occupancy without whole trip per adult. Vehicle/passenger-km requires actual same-leg occupancy bridge; N is not distance. Other modes require exact actual flows; complete module exclusive with own fuel/vehicle lifetime/species emissions. | vehicle-km; actual occupancy/other native quantities | each unit/event/batch/leg/measurement period | complete matched completed-unit cohort and all support-responsibility periods | actual adult/home/day-community/supplier responsibility scope | per reference flow | original eligibility/function/duration-quality/quantity-state/measurement/composition/recipient/all-denominator conservation evidence |
| cp_digital | routes | network; video_processing | Actual support-contact/digital-stage and quantity-state ledger | actual adult function/mediation/suitability/access quality/completion evidence; event wall-clock/capacity/participants/failure/retry/fallback; canonical bytes/directions/retries/GB; endpoint/network/processing/storage coverage/actual retention-deletion; raw/per-unit/already-scaled state; actual R/clock/stages | Meeting/participant-time, CPU, adult contact and completed N separate. Actual logs not guessed bitrate/equal per-call usage; duplicate endpoint packet observations not added. Add actual separate storage/stages individually; remove endpoints/power/network already covered by complete modules. | GB; actual hosted meeting h; other native quantities | each unit/event/batch/leg/measurement period | complete matched completed-unit cohort and all support-responsibility periods | actual adult/home/day-community/supplier responsibility scope | per reference flow | original eligibility/function/duration-quality/quantity-state/measurement/composition/recipient/all-denominator conservation evidence |
| cp_waste | waste | paper_waste; used_glove; rice_waste; carrot_residue; wastewater | Specific waste and physical-retirement responsibility ledger | tare-corrected dry-net/wet mass or volume/contamination; gross issue-return/net consumption/actual issued-retained-reused/eaten/loss; recipient/transport/waste-treatmentR/scope; raw/assigned/per-unit state; current reusable physical retirement linked to life share | Actual destination tickets; user-taken/retained paper is not period waste and segregated liquid is not wastewater again. No residential/medical waste rate proxy; separate consumable actual waste from reusable life-disposal/current physical-retirement ledgers using asset_retirement_native. | kg; m3; actual retired Item(s) | each unit/event/batch/leg/measurement period | complete matched completed-unit cohort and all support-responsibility periods | actual adult/home/day-community/supplier responsibility scope | per reference flow | original eligibility/function/duration-quality/quantity-state/measurement/composition/recipient/all-denominator conservation evidence |
| cp_supplier | support | supplier-backed exchanges in support | Actual supplier reference/scope/quantity-state companion record | original native/scaled-vector and raw/assigned/per-unit quantity state; actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage  original native quantity versus already-scaled vector, raw/attributed/per-delivery-unit/per-hour basis and state;| Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for support. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_food | food | supplier-backed exchanges in food | Actual supplier reference/scope/quantity-state companion record | original native/scaled-vector and raw/assigned/per-unit quantity state; actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage  original native quantity versus already-scaled vector, raw/attributed/per-delivery-unit/per-hour basis and state;| Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for food. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_laundry | laundry | supplier-backed exchanges in laundry | Actual supplier reference/scope/quantity-state companion record | original native/scaled-vector and raw/assigned/per-unit quantity state; actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage  original native quantity versus already-scaled vector, raw/attributed/per-delivery-unit/per-hour basis and state;| Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for laundry. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_assets | assets | supplier-backed exchanges in assets | Actual supplier reference/scope/quantity-state companion record | original native/scaled-vector and raw/assigned/per-unit quantity state; actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage  original native quantity versus already-scaled vector, raw/attributed/per-delivery-unit/per-hour basis and state;| Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for assets. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_cooling | cooling | supplier-backed exchanges in cooling | Actual supplier reference/scope/quantity-state companion record | original native/scaled-vector and raw/assigned/per-unit quantity state; actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage  original native quantity versus already-scaled vector, raw/attributed/per-delivery-unit/per-hour basis and state;| Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for cooling. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_routes | routes | supplier-backed exchanges in routes | Actual supplier reference/scope/quantity-state companion record | original native/scaled-vector and raw/assigned/per-unit quantity state; actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage  original native quantity versus already-scaled vector, raw/attributed/per-delivery-unit/per-hour basis and state;| Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for routes. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_waste | waste | supplier-backed exchanges in waste | Actual supplier reference/scope/quantity-state companion record | original native/scaled-vector and raw/assigned/per-unit quantity state; actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage  original native quantity versus already-scaled vector, raw/attributed/per-delivery-unit/per-hour basis and state;| Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for waste. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_asset_support | support | asset use and shared lifetime drivers in support | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched delivery-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation  actual whole-asset life-disposal native quantity Q_EOL/unit/mass bridge, R_EOL/stages; current physical retirement quantities/tickets linked to life responsibility; actual owned/loan/pre-existing/new-transfer and consumable/reusable state; each own manual/powered/nonpowered architecture and battery/charging if present; activity-paper life path only if actually durably reused; gross loan issues/returns are not manufacture; physical purchases/loan issues-returns versus lifetime raw-cohort attributed or already-per-unit quantity state/original basis; initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for support. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_food | food | asset use and shared lifetime drivers in food | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched delivery-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation  actual whole-asset life-disposal native quantity Q_EOL/unit/mass bridge, R_EOL/stages; current physical retirement quantities/tickets linked to life responsibility; actual owned/loan/pre-existing/new-transfer and consumable/reusable state; each own manual/powered/nonpowered architecture and battery/charging if present; activity-paper life path only if actually durably reused; gross loan issues/returns are not manufacture; physical purchases/loan issues-returns versus lifetime raw-cohort attributed or already-per-unit quantity state/original basis; initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for food. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_laundry | laundry | asset use and shared lifetime drivers in laundry | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched delivery-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation  actual whole-asset life-disposal native quantity Q_EOL/unit/mass bridge, R_EOL/stages; current physical retirement quantities/tickets linked to life responsibility; actual owned/loan/pre-existing/new-transfer and consumable/reusable state; each own manual/powered/nonpowered architecture and battery/charging if present; activity-paper life path only if actually durably reused; gross loan issues/returns are not manufacture; physical purchases/loan issues-returns versus lifetime raw-cohort attributed or already-per-unit quantity state/original basis; initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for laundry. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset | assets | towel; communication_board; tablet; wheelchair; premises | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched delivery-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation  actual whole-asset life-disposal native quantity Q_EOL/unit/mass bridge, R_EOL/stages; current physical retirement quantities/tickets linked to life responsibility; actual owned/loan/pre-existing/new-transfer and consumable/reusable state; each own manual/powered/nonpowered architecture and battery/charging if present; activity-paper life path only if actually durably reused; gross loan issues/returns are not manufacture; physical purchases/loan issues-returns versus lifetime raw-cohort attributed or already-per-unit quantity state/original basis; initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for assets. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_cooling | cooling | asset use and shared lifetime drivers in cooling | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched delivery-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation  actual whole-asset life-disposal native quantity Q_EOL/unit/mass bridge, R_EOL/stages; current physical retirement quantities/tickets linked to life responsibility; actual owned/loan/pre-existing/new-transfer and consumable/reusable state; each own manual/powered/nonpowered architecture and battery/charging if present; activity-paper life path only if actually durably reused; gross loan issues/returns are not manufacture; physical purchases/loan issues-returns versus lifetime raw-cohort attributed or already-per-unit quantity state/original basis; initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for cooling. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_routes | routes | asset use and shared lifetime drivers in routes | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched delivery-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation  actual whole-asset life-disposal native quantity Q_EOL/unit/mass bridge, R_EOL/stages; current physical retirement quantities/tickets linked to life responsibility; actual owned/loan/pre-existing/new-transfer and consumable/reusable state; each own manual/powered/nonpowered architecture and battery/charging if present; activity-paper life path only if actually durably reused; gross loan issues/returns are not manufacture; physical purchases/loan issues-returns versus lifetime raw-cohort attributed or already-per-unit quantity state/original basis; initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for routes. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_waste | waste | asset use and shared lifetime drivers in waste | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched delivery-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation  actual whole-asset life-disposal native quantity Q_EOL/unit/mass bridge, R_EOL/stages; current physical retirement quantities/tickets linked to life responsibility; actual owned/loan/pre-existing/new-transfer and consumable/reusable state; each own manual/powered/nonpowered architecture and battery/charging if present; activity-paper life path only if actually durably reused; gross loan issues/returns are not manufacture; physical purchases/loan issues-returns versus lifetime raw-cohort attributed or already-per-unit quantity state/original basis; initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for waste. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |

### Calculation Rules

These are authored operational methods, not age/staffing/function/resource defaults. Non-support_unit rows first form native matched completed-unit cohort totals from original quantity state; For cooling supply, circuit_native separates capital-life initial-fill manufacturing equivalents from actual-route operating demand; physical first-use and U/K/C remain independent unweighted ledgers. native_pool attributes only unassigned pools, supplier_native scalesA by actual positive R, and service_normalization alone dividesA and each raw supplier inventory by N once. Per-delivery-unit data restore matching raw totals or remain separate withN=1; per-hour data need actual matched cohort-duration/function/stage bridging, notN as hours. Native quantities and already-scaled vectors differ; linked supply and expansion of coverage are exclusive.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| delivery_native | support_unit | N = actual completed units matched in eligibility/disability-related need/social function/unit_mode/finite task-or-window/actual duration/quality endpoint. Preserve registration/attendance/receiving-support time, staff/carer/group clocks, no-show/partial/failure/handoff; none automatically converts toN. Completed bounded partial service needs its own matched extent stratum, not completion of an undelivered promised full shift. N finite positive; completion is not improved independence/less care. | cp_delivery; actual function/duration/completion records | raw output N Item(s) |  |
| service_normalization | all inventory rows | Non-reference normalized exchange=A/N, finite nonnegative A and actual same-stratum completed N >0. Raw reference output N Item(s) normalizes to 1 Item(s),never literal 1 divided again. This is sole/N, no extra adult/carer/attendance/staff-hour/day divisor. | cp_delivery; A; N | exchange per reference flow | ghg-product-2011 |
| quantity_state_native | all inventory rows except support_unit | First verify native unit, function/scope/period and gross issues/usable returns/net consumed, unassigned/already-attributed raw, per-unit or already-supplier-scaled-vector state. Net consumption never subtracts returns again; attributed amounts are direct with no overlapping P. Per-unit values restore raw cohort using matching completed quantity orN=1. Per-hour values require actual compatible cohort duration/actual R; N is not hours. Already-scaled vectors retain actualq/R/attribution/coverage lineage and replace that expansion, never anotherq/R or demand multiplication. Unknown state/basis remains unresolved, not assumed gross/net/zero. | all native protocols; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; original basis/state | evidenced native cohort quantity or scoped existing vector |  |
| work_in_progress_native | all inventory rows except support_unit | If actual preparation or unfinished delivery carries resources into a later completed cohort, keep a resource-specific native responsibility ledger: B_close = B_open + B_add - B_release - B_discard - B_transfer, finite nonnegative and mutually exclusive movements. B is traced native resource content/burden responsibility, not physical stored electricity. Link original units, composition, stages and period for opening WIP and each movement; B_release joins only its actual completed cohort once. Direct current completed-cohort resource demand excludes resources assigned to closing WIP; do not add B_add again to that demand. Physical procurement/stock consumption and WIP release are reconciled separately, never both charged as new supplier demand for the same resource. Preserve preparation/no-show/discard/other-cohort responsibility and recipients; closing WIP/future unused stock is not silently divided by current N. Money-only WIP without native content remains unresolved; evidenced absence is not missing evidence. | cp_material; cp_food; cp_delivery; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; native protocols; actual WIP ledger | matched native completed-cohort demand and separate WIP/stock responsibility |  |
| native_pool | all inventory rows except support_unit | A=raw direct matched-cohort quantity+only-unassigned poolP × cohort driver D/all-beneficiary driver T, finite nonnegative, T >0,0 <=D <=T. Remove direct/already-assigned amounts first; T covers all adults/carers/staff/other services/private/no-show/failed/reserved responsibility/residuals. Without pool setP=0,A=direct withoutD/T. No full event per adult or reassignment of net attributed totals; no normalization here. | cp_delivery; cp_family; cp_family_routes; native protocols; P; D; T | raw attributed cohort A | ghg-product-2011 |
| supplier_native | all inventory rows | Whenever importing a supplier inventory vector V_R, record its actual finite positive reference amount R, unit/property, reference flow/function, native extent, quality/state, technology/configuration, geography/period/version and covered life stages. Match these to raw cohort native demand q_native, finite and nonnegative; q_native is the attributed raw native amount A from native_pool; after a documented compatible unit conversion, raw cohort inventory = (q_native / R) × V_R. No assumption R=1 and no fee/function substitution is allowed. This is upstream vector scaling, not division by completed matched delivery-unit count N; service_normalization alone divides the resulting raw cohort inventory by N. Choose either a complete-lifecycle supplier inventory for its declared scope or disjoint stage inventories whose combined coverage is documented; omit duplicate explicit stages/flows. Choose either native_service representation with its true supplier service flow/quantity and already allocated lifetime coverage, or expanded_lifetime physical-asset representation from asset_native. These are exclusive for the same scope: do not divide a per-use service inventory by lifetime again, or apply a service reference to a physical asset card. A native service replacement needs its own exact service exchange and removes covered asset/resources. Unknown R, unit/function/quality or stage coverage is an unresolved supplier input. | cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; applicable native protocols; q_native; R; V_R | raw cohort supplier inventory vector |  |
| asset_native | towel; communication_board; tablet; wheelchair; premises; activity_paper | Only for expanded_lifetime representation, raw cohort physical asset quantity q_asset = actual asset quantity Q_asset × sum of actual matched cohort lifetime-use drivers / supported whole-life driver L. Q_asset is the actual asset quantity and is distinct from supplier reference R. Require finite nonnegative quantities, L >0, matching configuration/driver units and cross-beneficiary fractions <=1. Use occupied area-time for buildings and supported operating-use/cycle drivers for devices, with idle/reserved responsibility and uncertain future use recorded. Pass q_asset first to native_pool as a direct native quantity without an overlapping asset pool; after attribution, supplier_native scales a matching physical-asset supplier vector by resulting A / R, never by asset quantity alone unless documented R=1. Choose complete lifecycle or non-overlapping stage coverage; never combine with an already lifetime-allocated native service for the same scope. This rule produces only unnormalized physical q_asset, not an already scaled supplier vector. After attribution and supplier-vector scaling, service_normalization divides each respective raw quantity by N once. | cp_asset_support; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; Q_asset; all cohort drivers; L; R; V_R | raw cohort physical-asset quantity and matched scaled inventory |  |
| lifetime_close | towel; communication_board; tablet; wheelchair; premises; activity_paper; hfc134a | For each asset and inventory-scope ledger, reconcile sum of all booked beneficiary fractions plus explicit remaining fraction =1 at each revision. Include all users, periods, idle/reserved-capacity responsibility and early-retirement/unfulfilled-use responsibility; a fraction is not erased because no completed service received it. Preserve original denominators, assumptions, dated revisions, previously booked fractions and linked adjustments; never silently overwrite history or restart the asset. At actual lifetime closure, remaining fraction must be zero only after a documented consistent assignment to actual responsible beneficiaries/residual accounts, with no overlap and a closed total of 1. Until then retain the explicit remaining fraction and do not claim complete lifetime allocation. Revised life estimates must reconcile prior booking and future/residual responsibility rather than rescale history invisibly. For HFC-134a this ledger applies only to the associated capital initial-fill manufacturing component under circuit_native; operating supply and physical releases retain their actual documented route/period responsibility. | cp_asset_support; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; original/revised lifetime ledgers; all beneficiaries; residual accounts | auditable lifetime closure or explicit remaining share |  |
| circuit_native | hfc134a | For each actual HFC-134a circuit and external-origin unused batch, physical first-use supply consumed = opening still-unused batch mass + external batch receipts - closing still-unused mass - disjoint unused external returns/exports. Reconcile to actual first equipment use, handling loss and unused disposal; unused purchases and internal stock transfers are not new consumption. Onsite recovered gas/internal recharge is not fresh external manufacture; external reclaimed material uses its actual source/treatment inventory. Keep that complete physical ledger and circuit_physical unchanged by manufacturing allocation. Separately identify actual initial-fill supply/manufacturing mass M_init for each matching asset and declared supply-stage/commissioning scope, including commissioning loss only where actually evidenced as part of that scope; keep operating replenishment/handling/disposal quantities disjoint. For each initial-fill stage already covered by the matching asset/lifecycle supplier package, omit the overlapping separate manufacturing inventory while retaining all physical charge. For an uncovered initial-fill stage, raw cohort manufacturing-equivalent demand q_init = actual M_init × f_asset, where f_asset = sum of actual matched-cohort lifetime drivers / the same asset supported whole-life driver L. Require L >0,matching asset/configuration and driver units, finite nonnegative quantities and all-user/all-period historical fractions plus explicit remaining fraction conserved under lifetime_close. Book initial-fill manufacture once across those beneficiaries/periods, including idle/reserved/early-retirement responsibility; never assign the whole initial fill only to first-period services or apply another shared/lifetime fraction. Operational replenishment and actual handling/disposal supply follow real-period all-beneficiary responsibility. The supply-row upstream equivalent is disjoint life-allocated q_init plus attributed operational demand; keep both components and physical first-use totals separately labelled. Pass already-attributed component totals to native_pool as direct amounts with no overlapping pool, scale each actual supplier/stage inventory once by compatible q_native/R, and normalize once by service_normalization. Missing initial-fill mass/asset life/coverage evidence remains unresolved; no default fill, lifetime or R. Physical stock, installed charge, recovery and actual releases are never multiplied by f_asset. Actual supplier R must be finite positive and native unit/function/stages matched; quantity_state_native preserves raw/attributed/per-unit/per-hour/already-scaled states and their exclusive bridges. Only service_normalization divides respective raw quantities/vectors by actual positive matched completed-unit N once; N is not duration. | cp_circuit; cp_asset_support; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; lifetime_close; M_init; associated capital all-user/all-period and matched completed-unit cohort drivers; L; actual operating supply/handling route; physical first-use lineage | raw matched completed-unit cohort life-allocated initial-fill manufacture and actual-route operating supply equivalents, separate physical mass ledger |  |
| circuit_physical | hfc134a; hfc134a_air | For each substance and physical boundary, total retained mass T = unused stock U + onsite recovered stock K + installed charge C. All mass terms must be finite nonnegative and match boundary/substance/period. Independently reconcile release = T_open + external bulk inflow + charged-equipment inflow - T_close - disjoint external outflows - actual inside-boundary destruction. Charged-equipment initial fill entering the boundary is counted once, never also as the same bulk inflow. External outflows have mutually exclusive records for unused return/export, bulk recovery/waste transfer and charged-equipment export/removal; destruction after external transfer belongs to the recipient and is not subtracted again as onsite destruction. Retain equipment initial charge, fresh and internally recovered additions, internal recovery/removal, direct external removal and device-in/device-out charge separately. Installed-charge sub-balance is C_close = C_open + device-in charge + fresh additions + recovered recharge - internal recovery - direct external bulk removal - device-out charge - installed release - actual installed destruction, using disjoint channels. Internal recovery/recharge transfers between U/K/C cancel in the total balance and are not external supply or release. HFC-134a uses actual applicable records, no assumed destruction/default loss. A negative or unexplained residual requires investigation/review and remains unresolved; never clamp to zero, call it absence or infer release from replenishment. Attribute reviewed physical releases to matching users/period; their raw cohort totals receive one final normalization. | cp_circuit; U; K; C; disjoint boundary inflow/outflow/destruction records; cohort drivers | reviewed raw cohort physical species release, or unresolved residual |  |
| stock_formulation | water; handrub; surface_disinfectant; activity_paper; glove; rice; carrot; oil | For each product raw net consumed=opening unused stock+external receipts-closing unused stock-disjoint unused external returns/transfers. Unused includes quarantined material not yet used/disposed, not erased merely as unusable; internal returns already in closing stock are not subtracted again. Alternatively use gross issues-usable returns to the same unused stock+separate unissued loss/actual disposal not already included in gross issues; never add both methods. Already-net consumed/net issues do not subtract returns or add included losses again. Reconcile actual use/user-retained transfer/loss/disposal; investigate negative/unexplained residuals, never clampzero. Volume×matching positive density, count×actual item/set mass and formulation concentration/fraction bridges need evidence, fractions 0–1;no duplicate packaging/formulation coverage. Actual reusable goods use asset_native instead of overlapping consumable supply; gross loan issues/returns are not consumption/manufacture. | cp_material; cp_food; cp_asset_support; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; original state/stock/issues/returns/destinations | raw net consumed and separate substance/formulation quantities |  |
| food_native | rice; carrot; oil; rice_waste; carrot_residue | For each actual ingredient derive raw cohort consumption by stock or issues/returns, separating dry/raw/cooked-wet state, actual recipe, absorbed/evaporated water/oil residues and destinations. Reconcile sourced ingredients, actual recipient, caregiver, staff and visitor intake as applicable, unused/preparation residues, closing stock/returns; cooked rice mass is not dry rice. Attribute only unassigned kitchen/loss pools with actual diet/feeding quality and all beneficiaries. Complete supplied meals need their own exact function/native serving or mass/quality, actual R and scope, replacing covered ingredients/cooking/utilities/packaging/transport; no universal rice-menu proxy. | cp_food; cp_material; cp_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste | raw cohort specific food/destination quantities |  |
| laundry_native | laundry_service; towel | Raw cohort laundering quantity is actual attributed dry-soiled cotton-towel inlet kg, matching supplier R/hygiene quality/stages; wet weighing requires measured tare/moisture/dry-wet bridge. Do not infer it from registered attendance or completed-unit counts or newly purchased towels. Shared washing allocates only unassigned batches, including all users, rewash/failures and residuals; internal wash returns do not manufacture new linen. Complete purchased washing removes covered energy/water/chemicals/machines/transport; owned operation needs specific atomic resources/waste and machine lifetime. If the laundry module includes leased-linen lifecycle, remove overlapping towel manufacture. Actual towel lifetime quantities differ from current physical laundering kg. | cp_laundry; cp_asset_support; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; actual load/batch/dry mass | raw cohort laundry quantity/exclusive stages | cdc-environment |
| travel_native | car_transport | Raw cohort transport = directly assigned actual vehicle-km plus unassigned shared-leg vehicle-km × supported cohort driver / all-purpose beneficiary driver, with positive denominator and conserved shares/residuals. Count outward/return/empty/detour/failure once. Preserve adult/carer/family/staff/private purposes; no full tour per adult or completed-unit count-to-passenger-km conversion. Passenger-km requires actual same-leg occupancy/compatible flow. Complete purchase and own-operation specific fuel/vehicle lifetime/species releases are exclusive; other modes need exact actual flows/references, not a car proxy. | cp_travel; cp_family; cp_family_routes; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; actual legs/purposes | raw cohort transport |  |
| digital_native | network; video_processing | Network uses one canonical byte boundary and supplierGB/directions/retries; duplicate packet observations are not added. Hosted processing uses actual event wall-clock/capacity/quality/coverage, never CPU inferred from completed-unit count/headcount/participant time. Core/GPU references need their own actual flow/quantity. Actual separate storage/etc is added individually; byte-time retention integrates actual retention/deletion and supplier month conventions, without default retention/30-day months. Remove network/hardware/power/storage already in complete modules, attribute only unassigned pools, scale by actual R and normalize by N once. | cp_digital; cp_family; cp_family_routes; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; actual usage clocks/bytes | raw cohort stage-native quantities/vectors |  |
| reprocessing_native | water; handrub; surface_disinfectant; electricity; wastewater | Rooms/surfaces/aids/actual medical devices use their own compatible cleaning/disinfection/reprocessing process, batch load and specific resources/waste. Shared batches cover all beneficiaries/rework/failures/residuals and only unassigned pools; no full batch per adult or dose/cycle/temperature inferred from completed-unit count. Complete supply covering the stage removes overlap. | cp_material; cp_utility; cp_asset_support; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_waste | raw cohort actual cleaning resources | cdc-reprocessing; cdc-environment |
| waste_native | paper_waste; used_glove; rice_waste; carrot_residue; wastewater | Reconcile raw dry net/wet material mass, paper issues/retention/reuse, glove body-fluid contamination, food cooking-water/residues and wastewater destinations/recipient tickets. Segregated liquids are not mixed wastewater again; actual infectious classification needs evidence. Treatment matchesR/stages, external-treatment emissions are not onsite releases, and recovery gives no automatic credit. Physical asset retirement differs from lifetime manufacturing equivalents, removing covered lifecycle stages. | cp_waste; cp_material; cp_food; cp_asset_support; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; actual recipients | raw cohort specific waste | who-healthcare-waste-2024 |
| asset_retirement_native | towel; communication_board; tablet; wheelchair; premises; activity_paper | For expanded_lifetime with disjoint disposal stages, use the same raw cohort life fractionf as manufacture: matched cohort life drivers/L, and disposal native demand q_EOL=evidenced whole-asset disposal native quantity Q_EOL × f, finite nonnegative with matching units/configuration. Treat q_EOL as an already-attributed raw direct quantity in native_pool with no overlapping disposal pool. After actual mass/count bridging, supplier_native scales once by actual positiveR_EOL (the disposal-stage supplier R), then normalize by N once. Q_EOL can have different units fromQ_asset; never assume items=kg. Complete-lifecycle or native per-use service covering disposal removes the separate stage. Actual current retired items/mass/destination/timing remain a physical stock ledger; their own actual-native retirement process may be linked once to the life ledger. Never add an entire current retirement/N again to already life-allocated disposal. Conserve unused/remaining/early-retirement responsibility and historic disposal bookings; no current retirement does not imply zero lifetime disposal. | cp_asset_support; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; Q_asset; Q_EOL; f; L; R_EOL | life-share disposal inventory and separate physical-retirement ledger |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | support_unit | Match actual adult eligibility, disability-related needs, nonresidential social function, mode/task-or-window/actual duration/quality/endpoint; review old-age/child/education/health/vocational/domestic/welfare/residential interfaces. Registration/attendance/each action is not an equivalent completed unit. | cp_delivery; un-cpc-2025 |
| quality_state | all inventory rows | Document original quantity state/scope; do not mix gross issues-returns/net consumption, re-share direct attribution, or misrestore per-unit/per-hour/scaled vectors. Require actual native bridges, positive R/exclusive coverage; unknown state stays a gap. | all native protocols; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste |
| quality_lifetime | all inventory rows | Evidence own device architecture/owned-loan-pre-existing responsibility, life history/remaining/closure/same-fraction manufacture-disposal versus separate physical retirement. Activity-paper life route only for actual durable reuse; complete supply overlap removed. | cp_asset_support; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_waste |
| quality_routes | all inventory rows | One adult/carer/group physical resource total with all-beneficiary/private/failed residuals, actual legs/digital quality/clocks/bytes/retention; remote/old sources establish no universal equivalence or care-reduction credit. | cp_family; cp_family_routes; cp_travel; cp_digital; nhs-homecare-2024 |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_scope | Verify full 93493 adult disability non-residential visiting/assistance social function, not diagnosis/device-limited. Review actual adult eligibility/jurisdiction/needs/principal purpose and 93491/93492/93411/93223/93303/931/935/92/98000 and independent domestic/retail/transport interfaces; do not wholesale import broader homecare/nursing/domestic provision or classify accommodation by clock alone. | un-cpc-2025; nhs-homecare-2024 |
| validate_reference | Require unique support_unit product output 1 Item(s),all qualifiers, finite mode/extent/actual duration/quality and matched completed N >0. No automatic action/minute/registration/attendance/carer/staff-clock equivalence; partial window not full shift, and failed/no-show/preparation/handoff responsibility retained. | ghg-product-2011 |
| validate_quantities | Trace each gross issue-return/net-consumed/unassigned-attributed/per-unit/per-hour/scaled-vector state. Unused future stock/WIP/loan movements are not current completed-cohort consumption; reconcile work_in_progress_native original resource content and actual release without double supplier demand; direct/net amounts not re-deducted/re-shared. Conserve all-beneficiary/residual totals, match actual positive R/unit/function/quality/stages, normalize by N once, no undefined denominator or counts as duration. | actual records; ghg-product-2011 |
| validate_life_routes | Verify own architecture, life history/remaining/closure/same-share manufacture-disposal versus physical retirements, food/laundry dry-net/wet/supply coverage, cooling dual ledgers, legs/digital native quantities/recipients; complete-split and purchased-owned alternatives exclusive, no parent-stage duplication. Verify uncovered HFC-134a initial-fill manufacture uses the same associated capital all-user/all-period driver, booked/remaining shares and lifetime closure once; remove package-covered supply stages and require actual finite positive native R/unit/function/stage match. Keep physical external-batch/U/K/C masses and actual releases unweighted; later replenishment/handling/maintenance supply follows its own evidenced route/period. Preserve quantity_state_native bridges; apply supplier q_native/R once and normalize solely by actual positive matched completed-unit N, not hours. Missing fill/lifetime/coverage/R blocks numerical linkage rather than adopting defaults. | actual supplier/site records |
| validate_gaps | Verify each actual condition/identity/property-unit and all actual additions; blank UUIDs/applicable unmeasured resources remain gaps. No invented age/staff/resource/success parameters or placement/clinical-education endorsement/care-reduction credit; candidate claims no scientific approval/complete actual inventory/publication. | nhs-homecare-2024; who-healthcare-waste-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground nonresidential support inventory for fixed adult eligibility/disability-related social need/task-or-window/actual duration/quality |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Actually matched function/need/unit-mode/extent/duration/quality service or exact component, removing parent coverage |
| excluded_use | Universal general-care/school/health/residential/independent family counselling proxy, arbitrary action-minute/registration-attendance equivalence, independence-improvement/care-reduction/placement credits, re-deducted net consumption/re-scaled vectors/duplicate life stages |
| required_metadata | All qualifiers, actual function/need/mode-task-window/duration-quality/completion, original quantity state, adult-family-group responsibility, own devices/ownership, supplier R/life-disposal/physical ledgers |
| required_quality_disclosure | Measured/missing/unresolved classification/remote suitability, UUID/property-unit, gross-net-state bridges, allocation/residuals, life history/physical stocks-retirements, actual recipients/uncertainty |
| update_trigger | Material change in eligibility/disability-support needs/function/finite-unit extent-duration/quality, route/responsibility/quantity state, device ownership/supply/life or destinations |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 506–512, 534;93493 and 93491/93492/93411/93223/93303/931/935/98000 interfaces. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full category/neighbors, no global age/support-duration/staff ratio/unit conversion |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), printedpp. 28, 31, 36, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service extent/quality/duration/shared attribution context, GHG only;finite-unit/quantity-state/nativeR/stock/life/family/travel-digital etc authored methods, not all-impact factors |
| cdc-reprocessing | official_guidance | CDC Recommendations for Disinfection and Sterilization in Healthcare Facilities (7 December 2023), sections 2/3. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html | Actual compatible device/surface hygiene context, no universal agent-concentration-cycle or all-social-support-is-medical assumption |
| cdc-environment | official_guidance | CDC Environmental Infection Control, PartII Recommendations, G Laundry and BeddingII–VII. https://www.cdc.gov/infection-control/hcp/environmental-control/recommendations.html | Actual textile handling/laundering/storage/maintenance context, no US law/universal temperature-duration/disposable-reuse preference |
| who-healthcare-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Actual material/contamination/recipient distinctions, no hospital fractions/automatic infectious class/default releases |
| nhs-homecare-2024 | official_guidance | NHS, Help at home from a paid carer, page reviewed 18 January 2024. https://www.nhs.uk/social-care-and-support/care-services-equipment-and-care-homes/homecare/ | Broader daily assistance/home-help distinction, needs matching, timing/reliability/respectful access only; not all 93493,paid-only, local legal/funding/price/duration/clinical or avoided-care rules |
| who-assistive-2024 | official_guidance | WHO, Assistive technology, 2 January 2024, Overview/Who can benefit/Benefits opening. https://www.who.int/news-room/fact-sheets/detail/assistive-technology | Functional cognition/communication/hearing/mobility/self-care/vision needs and adult aids background only; no universal device, effect, resource factor or 93493 identity |
