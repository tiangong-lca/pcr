---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.other-social-services-with-accommodation-for-adults
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Other social services with accommodation for adults

## 1. Scope and Applicability

This PCR covers the full official category: residential social assistance involving round-the-clock care for adults, including homes for single mothers, and other social rehabilitation services within the parent category of social services with accommodation. The example does not restrict the class to mothers, women, one family form, a named facility, provider, brand or model. Retain the second bullet as a broad social-rehabilitation function, not only domestic help or one housing-support task; retain its 933/9330 accommodation context rather than converting all non-residential rehabilitation into this product. [un-cpc-2025]

Define the actual adult eligibility/jurisdiction/period, resident/family needs, principal social-assistance or social-rehabilitation function, accommodation and support responsibility, stages/tasks/availability, quality and delivered endpoint. No global adult age cutoff, admission length or success rate is supplied. Diagnosis, sex, parenthood, tenancy, a bed or a social-housing label alone does not establish this service. Social rehabilitation may involve actual participation/reintegration, daily-life/social skills, relationships/networks or transition coordination within the documented accommodation-linked function; the specific tasks must be evidenced, not assumed universally.

| official_function | Actual applicability and extent |
| --- | --- |
| residential_social_assistance | Adult round-the-clock residential social assistance with declared needs, availability/support/accommodation and quality. Homes for single mothers are an example; actual eligible adults and family members are identified separately. |
| other_social_rehabilitation | Other actual social-rehabilitation functions under the with-accommodation parent, with documented goals/tasks/phase/residential responsibility and quality. Do not narrow to homemaking or treat the first bullet's round-the-clock-care wording as an identical task schedule for every rehabilitation activity. An isolated session without its accommodation interface is not a complete residential output. |

Distinguish 93303's specified adult addiction-treatment/psychiatric-convalescent/intellectual-disability-facility/mental-health-halfway services;93210 combined accommodation/medical services; elderly/disability round-the-clock care 93221/93223; hospital care 9311; pure accommodation 631/632; child residential/protection/education and independent employment/education services. Standalone non-residential assistance/counselling/vocational rehabilitation retains its appropriate 934/935/92 function. In particular,93590 expressly includes disaster-victim/refugee/immigrant assistance including temporary shelter: temporary beds alone do not automatically map such programmes here. Review mixed functions using actual provider purpose/beneficiary/responsibility and the specific original descriptions; do not force every supported-housing or family-shelter scheme into 93304. [un-cpc-2025]

The UK 2020 supported-housing statement supplies contextual examples of accommodation paired with support, varying needs and separate housing/support responsibilities; it explicitly focuses on accommodation and does not cover support services. Its broad client groups, nonstatutory expectations and national arrangements do not define this CPC class or current global legal requirements. HUD's2013 original technical sheet distinguishes site-linked case management, child care, life skills and transportation among other functions; its historical ESG funding rules and age/eligibility/service list are not a mandatory bundle or classification proof here. [uk-supported-housing-2020; hud-service-functions-2013]

Separate eligible adult clients from accompanying children, dependent relatives, companions, staff and visitors. Two adults in a household are separate outputs only where each actually receives the defined eligible adult function; accompanying children do not become extra adult-hours. Child-specific care/education/protection or maternal/infant medical services require their own interfaces and actual scope. Family-support resources necessary for the defined adult service may be attributed by documented responsibility; independent child/family outputs replace their covered resources. Shared mother/infant/family rooms, meals, laundry, transport and activities have one physical total and all beneficiaries, not a whole family total copied to each adult or child.

Stratify actual social function/need/support/quality and phase, including assessment/admission, delivered residential support/rehabilitation, transition and actual endpoint. Failed acceptance/referral, interrupted stays, rework, temporary absence, retained beds and follow-on work retain resource responsibility; they are not automatic completed admission or whole residential time. Completion means delivered service, not successful rehousing, family separation, rehabilitation success or reduced future care. No placement/separation endorsement, avoided-care benefit or displacement credit is inferred.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.other-social-services-with-accommodation-for-adults |
| classification_refs | CPC 3.0 93304; exact |
| covered_products | Full adult round-the-clock residential social assistance including the original single-mother-home example, and other social rehabilitation retaining its with-accommodation context |
| excluded_products | Specific 93303 institutions, combined medical/hospital or elderly/disability care, pure/social housing alone, independent non-residential/education/employment/child-protection functions and duplicate components |
| representative_product | One elapsed hour of defined adult social service with accommodation, fixed eligibility/need/function/phase/extent/quality and responsibility |
| production_route | Verify actual function/eligibility → assessment/referral/admission → actual accommodation/social-support or rehabilitation stages → documented interval/transition/destinations |
| market_state | Actually delivered defined adult residential social function, not a generic bed, household, task, placement or success count |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the declared adult social-assistance or social-rehabilitation function with its accommodation responsibility |
| How much | One actual elapsed hour for one eligible adult in one matched need/function/phase/extent/quality stratum |
| How well | Actual adult/family needs, agreed support/participation/availability/task scope, accommodation/quality and provider responsibility |
| How long or cycle | Actual eligible start/end/phase changes, partial intervals/leave/transfer/reservation and transition responsibility; no standard admission/day/course |
| reference_flow_link | `adult_hour` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Defined adult social service with accommodation |
| Reference flow property | Time / Duration (h) `8f403f24-ce42-5081-a667-f8af0b830254` |
| Reference unit group | Units of time `6a7100d5-6bfe-5fc4-90ca-ff048fe9cf4e` |
| Reference unit | h |
| Required qualifiers | actual adult eligibility/jurisdiction/period; official function and 933/934/935/medical/housing/child/education interfaces; adult/family needs; social-assistance/rehabilitation goals/tasks/phase/extent/availability/quality; accommodation/provider and family/child responsibility; actual elapsed timestamps/partial/absence/transfer/reserved/failed-admission/transition; eligible adult versus accompanying/dependent/other beneficiaries; group/household resource ledgers; travel/digital native quantities; device ownership/architecture; supplier R/stages; whole-life allocation/remaining/capacity responsibility |

Declare all qualifiers in metadata. H is positive actual total matched adult-service duration in h, not household/adult/child counts or staff/task time. Technical time/count support never supplies a service-product UUID; the reference identity remains unresolved.24 h-to-day is a physical conversion, not proof that a billed/calendar/partial day delivers a complete defined care day. Actual elapsed timestamps and changed strata remain explicit. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| adult_time | reference product | Time / Duration (h) `8f403f24-ce42-5081-a667-f8af0b830254` | h | cp_adult verifies eligible actual delivered intervals H >0; raw output H h normalizes to 1 h without dividing literal 1 again. |
| native_separation | adult_hour | Actual service duration | h | Adult-client, accompanying-child, household, staff, task, event and bed clocks/counts differ. Sleep/declared availability can deliver actual residential function; reserved capacity/failed intake or an isolated outside task is not automatic whole output. |
| native_units | all inventory rows | Actual dimension | declared row unit | Match item mass/density/concentration and dry net versus wet mass; kWh-toMJ uses 3.6 once at actual AC boundary. Own device DC/battery/charging, vehicle/passenger-km, GB/clock/retention and supplier R need actual support, not adult-hour defaults. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Eligible adult's defined social-accommodation function/need/phase/quality and actual provider/family responsibility; resident/family/pre-existing device not newly manufactured per interval |
| starting_condition_role | foreground_start |
| product_classification_scope | Full 93304 adult social assistance and other social rehabilitation in its with-accommodation context; actual specific-neighbor descriptions retained |
| recursive_input_rule | Precisely scoped purchased support/child/clinical/education components replace covered resources once, not another complete residential/medical episode |
| upstream_dataset_requirement | Actual support/activity materials, food/laundry/utilities, reusable devices/linen/premises, actual cooling/transport/digital and waste treatment |
| disclosure | Adult eligibility/function/need/quality/phase, family and child interfaces, actual interval/capacity/failed-referral/transition responsibilities, supplier R/stages and lifetime/residuals |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_function | Retain both official bullets and the accommodation ancestor. Determine actual adult social-assistance/rehabilitation scope and review specific medical/disability/addiction/protection/education/non-residential/temporary-shelter neighbors; no supported-housing-label equivalence. | un-cpc-2025 |
| boundary_stages | Include actual assessment/referral/admission preparation, residential social support/rehabilitation, activities, interruptions/failed intake/rework, turnover and transition by responsibility. Positive output requires actual declared function/quality, not every attempted contact, retained bed or promised outcome. | uk-supported-housing-2020; ghg-product-2011 |
| boundary_family | Record adult clients, accompanying children/dependants and other household members separately. Necessary shared/child-related support may form part of the declared adult function, but independent child-care/education/medical outputs need separate scope and removal of overlapping resources. No automatic extra adult output for companions or family members. | hud-service-functions-2013; ghg-product-2011 |
| boundary_resources | Include actual accommodation, personal/household support, food, laundry, cleaning, aids/activity resources and any actual clinical supplies by exact scope. Other specific medicines/feeding products/child supplies/devices/fuels/heat/transport/digital/emissions must be added individually when present; no universal household or maternity kit. | uk-supported-housing-2020; cdc-environment; cdc-reprocessing |
| boundary_modules | Complete purchased meals/laundry/transport/digital/support and owned expanded resources are exclusive for the same coverage; reusable assets, ownership/loans/new transfer and current physical stocks/retirements differ from allocated lifetime stages. | ghg-product-2011 |
| boundary_destinations | Actual food/paper/material/contamination and waste recipients are traced. Residential waste is not automatically clinical/infectious; sewer/waste transfer is not onsite release, and no avoided-care/family-separation/recovery credit is assumed. | who-healthcare-waste-2024; ghg-product-2011 |

## 6. Process Inventory Structure

These conditional atomic examples are a small useful inventory, not a prescribed support plan, menu, household/maternity kit or equipment list. Specific materials/devices/laundry/transport/digital products are author candidates needing actual function/composition/configuration, supplier scope and direct identity evidence. Contextual sources do not validate their dataset identities or universal amounts. Add every other actual adult/child/clinical/feeding/activity product, packaging, owned laundry/fuel/heat/device, refrigerant, transport/digital stage, species release and waste separately. Evidenced absence differs from an applicable missing quantity; actual unmeasured resources stay gaps. No default adult age, length, success rate, intensity, staff ratio or lifetime is supplied.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| care | Defined adult social service with accommodation | required | Actual full function and each row condition | foreground_production | per reference flow |
| food | Actual resident/family food preparation | conditional | Actual diet/ingredient/feeding function | foreground_production | per reference flow |
| laundry | Actual supplied cotton-linen laundering | conditional | Actual complete external route, owned route replaces scope | foreground_production | per reference flow |
| assets | Actual reusable accommodation/support assets | conditional | Actual ownership, own architecture and life scope | foreground_production | per reference flow |
| cooling | Actual substance-specific cooling circuit | conditional | Actual HFC-134a only; other substances separately added | foreground_production | per reference flow |
| routes | Actual resident/family support travel and digital work | conditional | Actual purposes, beneficiaries, responsibility and stage scope | foreground_production | per reference flow |
| waste | Actual specific waste handoff | conditional | Actual material/contamination and recipient | foreground_production | per reference flow |

### Process: Defined adult social service with accommodation (`care`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`electricity`)

Actual point-use AC for accommodation/support, food/cleaning/laundry if owned, resident/staff computing and attributable standby. Record each device own AC/DC/charging boundary where applicable and remove supplier-covered power; no voltage/provider/mix inferred.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility`

###### Tap water for adult residential social care (`water`)

Actual water of this supplied quality for meals, personal hygiene, cleaning and owned utilities; additional water qualities require their own actual exchanges. Gross recirculation is not new supply.

- Selected flow: Tap water for adult residential social care
- Flow property / unit: Volume / m3
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Ethanol hand-disinfectant solution (`handrub`)

Only actual hand-hygiene formulation and concentration; not a universal resident dose or a substitute for every surface/device cleaning agent.

- Selected flow: Ethanol hand-disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Printed paper support-planning worksheet (`activity_paper`)

Only actual paper/print for declared assessment, social-participation, practical/life-skill or coordination work; record copies, retention and reuse. It is not a complete education/job-training service or an assumed sheet each hour.

- Selected flow: Printed paper support-planning worksheet
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

#### Outputs

##### Product flows

###### Defined adult social service with accommodation (`adult_hour`)

One actual elapsed hour of the declared adult residential social-assistance or accommodation-linked social-rehabilitation function for one eligible adult with matched need, phase, extent, quality and responsibility. Raw cohort output H h, normalized output 1 h. Companions, children, staff and household/bed/task counts are separate.

- Selected flow: Defined adult social service with accommodation
- Flow property / unit: Time / Duration (h) / h
- Amount rule: 1 h
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_adult`

### Process: Actual resident/family food preparation (`food`)

#### Inputs

##### Product flows

###### Milled rice (`rice`)

Only actual dry milled-rice ingredient for an evidenced resident menu; raw/cooked masses and cooking water differ. Other diets/ingredients/enteral feeds need their own actual rows.

- Selected flow: Milled rice
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food`

### Process: Actual supplied cotton-linen laundering (`laundry`)

#### Inputs

##### Product flows

###### Cotton bed-linen laundering service (`laundry_service`)

Only a complete purchased laundering service for the declared cotton-bed-linen function, hygiene quality and dry-soiled inlet reference. Match actual R/stages/transport; do not add covered wash/dry utilities, chemicals or machines again. Actual onsite operation replaces this service with its specific resources.

- Selected flow: Cotton bed-linen laundering service
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_laundry`

### Process: Actual reusable accommodation/support assets (`assets`)

#### Inputs

##### Product flows

###### Reusable cotton bedsheet (`sheet`)

Actual cotton sheet configuration/use cycles, dry mass, repairs/loss/retirement and whole-life driver; laundry return is reuse, not new manufacture. Actual supplier R and exclusive native-service versus expanded-lifetime stages required.

- Selected flow: Reusable cotton bedsheet
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Residential accommodation bed (`bed`)

Actual resident/household bed design, ownership and use scope. Match actual manual/electric architecture, life drivers, supplier R and covered stages; no new bed for each adult hour or battery assumed for a manual bed.

- Selected flow: Residential accommodation bed
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Laptop computer (`computer`)

Only actual device/configuration for resident support planning, access/coordination, skill or participation work within the declared function. Record its own architecture, measured power/actual battery/charging if present, ownership/loan/new transfer, repair and lifetime. Not a universal digital-rehabilitation device.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Adult social-service accommodation premises (`premises`)

Actual resident/family living space, communal/support areas and adaptations, with whole-life area-time ledger covering adult clients, accompanying children/other beneficiaries, occupied/reserved/vacant capacity and responsibility.

- Selected flow: Adult social-service accommodation premises
- Flow property / unit: Area / m2
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_circuit`

### Process: Actual resident/family support travel and digital work (`routes`)

#### Inputs

##### Product flows

###### Passenger car transport service (`car_transport`)

Only actual scoped car legs for resident/family support, accompanied activities, referral or transition within study responsibility. Retain all purposes, occupants, return/empty/detour/failed legs and private portions. Car is not a bus/rail/ambulance proxy or automatic household travel footprint.

- Selected flow: Passenger car transport service
- Flow property / unit: Transport / vehicle-km
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`

###### IP care-data transmission service (`network`)

Actual family/support/coordination data at one canonical boundary and provider byte convention/directions/retries; duplicate endpoint observations are not added.

- Selected flow: IP care-data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

###### Videoconference media processing service (`video_processing`)

Actual hosted meeting wall-clock service with matching capacity, quality, stage coverage and R for delivered remote family/support work. Participant hours, adult-service duration and CPU time are not equivalent; complete modules replace covered network/endpoints/storage.

- Selected flow: Videoconference media processing service
- Flow property / unit: Time / h
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

### Process: Actual specific waste handoff (`waste`)

#### Outputs

##### Waste flows

###### Discarded paper support-planning worksheet (`paper_waste`)

Actual discarded paper excluding retained/reused resident records; composition/printing/contamination and recipient evidenced. No automatic disposal of each printed copy during the service interval.

- Selected flow: Discarded paper support-planning worksheet
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Adult residential social-care wastewater for treatment (`wastewater`)

Actual sanitary/cleaning/owned-kitchen or owned-laundry wastewater with composition/contamination and recipient. Segregated liquids and supplier-covered washing are not added again; sewer handoff is not onsite elementary release.

- Selected flow: Adult residential social-care wastewater for treatment
- Flow property / unit: Volume / m3
- Amount rule: Produce native raw cohort totals from matched adult-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_direct | Assign adult/task-direct resources first. Only unassigned accommodation/common-area/family or group-event/kitchen/laundry/support pools use supported causal load/space-time/support drivers, covering all adults, accompanying children/dependants, staff/visitors, other strata and idle/reserved/failed/transition/residual responsibility. Direct quantities do not receive an adult-hour share again. | ghg-product-2011 |
| allocation_household | Count each physical household room/meal/linen/trip total once and attribute shared quantities with actual all-beneficiary/function/necessity evidence. Accompanying children create no automatic adult output; multiple adults each have H only with their own eligible function/delivery, while shared totals remain conserved. Remove covered independent child/education components and retain private purposes in denominators/residuals. | ghg-product-2011; hud-service-functions-2013 |
| allocation_capacity | Reservation/vacancy/failed acceptance/referral follow-on is not automatic output, but consumed resources retain actual service/facility responsibility or explicit residual accounts, never disappearing or zeroed. H includes only eligible delivered declared residential social function/quality; changed phases or standalone external support have separate scope, not output invented from beds/billing/promised success. | ghg-product-2011 |
| allocation_lifetime | Conserve whole-life all-user/period/idle/reserved/early-retirement responsibility, history/revisions and remaining shares, closing to 1. Manufacture/repair/disposal environmental shares use consistent life drivers; current purchases/in-use stocks/physical retirements are separate ledgers. Complete/split stages and already-allocated native service/expanded physical life are exclusive. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_adult | care | adult_hour | Adult eligibility/function/interval and acceptance-transition ledger | anonymous actual adult client/eligibility source/jurisdiction/period; two official branches/neighbor review; need/social function/phase/goals/tasks/availability/quality/responsibility; actual elapsed start/end/partial/leave/transfer/reservation; rejected/failed-referral/follow-on resources/responsibility; H/strata; household roles | Verify each adult eligible delivered function, not H from household headcount/beds/tasks/billed days. Record first-bullet round-the-clock and actual second-bullet rehabilitation scopes distinctly; identify standalone outside/93590 temporary-shelter interfaces, retain failed resources without false output. | h; actual task/event units | each adult interval/event/batch/leg/meter/retirement record | complete matched adult-time cohort and attributed support period | actual adult/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition/recipient evidence, complete denominators/conservation |
| cp_family | care | shared support drivers | Adult-accompanying-child-household all-beneficiary ledger | each client/companion/dependant/staff/visitor role/eligibility; adultH/actual child presence/support time/household events/rooms/meals/linen/trips; necessity/purpose/provider responsibility; direct/shared and independent child/education/clinical scope; other/private purposes/residuals | Count physical shared totals once with all beneficiaries/actual functional responsibility. Separate necessary adult-service subfunctions from independent child outputs and remove overlap; companions/all relatives are not automatic extra adult outputs or equal headcount shares. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | actual distinct person-time/area-time/meal/leg native units | each adult interval/event/batch/leg/meter/retirement record | complete matched adult-time cohort and attributed support period | actual adult/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition/recipient evidence, complete denominators/conservation |
| cp_family_routes | routes | shared support drivers | Adult-accompanying-child-household all-beneficiary ledger | each client/companion/dependant/staff/visitor role/eligibility; adultH/actual child presence/support time/household events/rooms/meals/linen/trips; necessity/purpose/provider responsibility; direct/shared and independent child/education/clinical scope; other/private purposes/residuals | Count physical shared totals once with all beneficiaries/actual functional responsibility. Separate necessary adult-service subfunctions from independent child outputs and remove overlap; companions/all relatives are not automatic extra adult outputs or equal headcount shares. Use only applicable fields for routes. Link shared records by source ID and count each quantity once across processes. | actual distinct person-time/area-time/meal/leg native units | each adult interval/event/batch/leg/meter/retirement record | complete matched adult-time cohort and attributed support period | actual adult/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition/recipient evidence, complete denominators/conservation |
| cp_utility | care | electricity | Own-device/site AC supply ledger | raw point-use AC kWh; rooms/cooking/cleaning/owned washing/computer/support/standby; each actual manual/electric architecture/battery/charging if present; measured DC/loss bridge; all-beneficiary/load drivers; supplier R/coverage | Measure each device own boundary without another asset battery/charging assumptions; unsupported DC-toAC remains a gap. Remove direct/module-covered power from shared pools; actual other heat/fuels need distinct substance/stage rows. | kWh; actual supported DC/AC units | each adult interval/event/batch/leg/meter/retirement record | complete matched adult-time cohort and attributed support period | actual adult/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition/recipient evidence, complete denominators/conservation |
| cp_material | care | water; handrub; surface_disinfectant; activity_paper; glove | Specific stock/formulation/support-material ledger | specific product/formulation/concentration/composition/design; opening/receipts/closing unused/disjoint external returns or issues/returns; mass/volume/count/item mass/positive density; adult/child/other use/issued/retained/reused/loss/waste; packaging/print; R/coverage | Reconcile consumption, not purchases; internal returns already in closing stock not deducted again. Actual compatible hygiene/cleaning/reprocessing batches/all beneficiaries evidenced. Extra child/clinical/feeding supplies added specifically, no default household kit. | kg; m3; Item(s) | each adult interval/event/batch/leg/meter/retirement record | complete matched adult-time cohort and attributed support period | actual adult/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition/recipient evidence, complete denominators/conservation |
| cp_food | food | rice; carrot; oil | Actual adult/family food-destination ledger | actual adult/child/staff/visitor diet/texture/feeding quality; recipe/raw-dry/cooked-wet state; unused stock/procurement/issues/returns; intake/preparation residues/discard; cooking water/evaporation/oil residue; own/complete supply/R/coverage | Reconcile each ingredient/all beneficiaries, not ingredient kg inferred from households/adultH/calories. Infant/child/special feeds need exact actual additions; complete meals replace covered ingredients/cooking/transport/packaging. | kg; m3; actual servings/recipe | each adult interval/event/batch/leg/meter/retirement record | complete matched adult-time cohort and attributed support period | actual adult/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition/recipient evidence, complete denominators/conservation |
| cp_laundry | laundry | laundry_service | Actual household linen-laundry batch ledger | actual cotton linen/hygiene scope; dry net soiled inlet kg; moisture/wet-dry/tare bridge; actual adult/child/staff/etc linen quantities; rewash/failures/internal returns; supplied/own; R/stages/transport/leased manufacture coverage | Match actual supplier dry net soiled-linen reference/quality, not adultH/new purchases/wet weighing. Complete supply/owned resources exclusive; leased-linen lifecycle removes duplicate sheet and internal return is not new manufacture. | dry net soiled kg; Item(s); cycles | each adult interval/event/batch/leg/meter/retirement record | complete matched adult-time cohort and attributed support period | actual adult/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition/recipient evidence, complete denominators/conservation |
| cp_circuit | cooling | hfc134a; hfc134a_air | Substance-specific unused-batch and U/K/C ledger | external-origin unused lineage/opening/receipts/closing/disjoint returns; first equipment use/handling loss/unused disposal; unusedU/onsite recoveredK/installedC; initial fill/internal recovery/recharge; charged-device in/out/external bulk in/out/actual inside destruction; residual; R/initial-charge coverage separate initial-fill supply/manufacturing component by asset and stage, including actual commissioning scope and any separately evidenced commissioning loss; asset-package overlap/uncovered supply-stage mass; matched asset whole-life driver L, all users/periods, booked/remaining fractions, dated revisions; operational replenishment/handling/disposal by actual period; | Independently reconcile first-use sourced consumption and full stored-installed release; internal recovery/recharge not new supply, equipment charge/external transfer/destruction disjoint, no emissions from topups. Local stockK differs from durationH. For each substance, book uncovered initial-fill manufacturing demand by the same asset lifetime ledger under circuit_native/lifetime_close, not entirely at first use. Preserve the complete physical first-use and U/K/C ledger without lifetime weighting; operating supply and actual emissions keep period attribution. Only service_normalization divides the resulting raw manufacturing/operating quantities by actual positive adult-service duration H once. | kg | each adult interval/event/batch/leg/meter/retirement record | complete matched adult-time cohort and attributed support period | actual adult/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition/recipient evidence, complete denominators/conservation |
| cp_travel | routes | car_transport | Actual adult/family trip-leg/purpose ledger | each role/purpose/actual places/distance/vehicle/occupants; outward/return/empty/detour/failure/handover; direct/shared/private/other purposes; complete purchase/own; actual R/unit/configuration/stages | Reconcile all legs/purposes/same-leg occupancy, no whole household trip per adult or adultH-to-passengerkm conversion. Other actual modes need exact flows; complete purchase and own fuel/vehicle/species emissions are exclusive. | vehicle-km; actual occupancy/other native quantities | each adult interval/event/batch/leg/meter/retirement record | complete matched adult-time cohort and attributed support period | actual adult/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition/recipient evidence, complete denominators/conservation |
| cp_digital | routes | network; video_processing | Actual coordination/support digital-stage ledger | actual adult/family function/necessity/quality; event wall-clock/capacity/participants; canonical boundary bytes/directions/retries/GB; endpoint/network/processing/storage coverage; actual retention/deletion/provider month convention; R/stages | Actual clocks/bytes, never CPU/GB inferred from adultH/participant time; duplicate endpoint packet observations not summed. Add actual separate storage/stages individually, removing hardware/power/network/storage already in complete modules. | GB; actual hosted meeting h; other stage-native quantities | each adult interval/event/batch/leg/meter/retirement record | complete matched adult-time cohort and attributed support period | actual adult/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition/recipient evidence, complete denominators/conservation |
| cp_waste | waste | paper_waste; used_glove; rice_waste; carrot_residue; wastewater | Specific waste/recipient and physical-retirement ledger | tare-corrected dry net/wet mass/volume; paper retained/reused; material/body-fluid/chemical contamination; food/residual/wastewater destinations; external transport/waste treatment; R/coverage; actual current asset-retirement tickets linked to life-stage responsibility | Reconcile each actual stream, no automatic infectious residential waste or segregated liquids also as wastewater; transfer is not onsite release. Physical current asset retirement differs from adult_hour lifetime disposal shares; close/remove overlap using asset_retirement_native. | kg; m3; actual retired Item(s) | each adult interval/event/batch/leg/meter/retirement record | complete matched adult-time cohort and attributed support period | actual adult/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition/recipient evidence, complete denominators/conservation |
| cp_supplier | care | supplier-backed exchanges in care | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_food | food | supplier-backed exchanges in food | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for food. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_laundry | laundry | supplier-backed exchanges in laundry | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for laundry. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_assets | assets | supplier-backed exchanges in assets | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for assets. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_cooling | cooling | supplier-backed exchanges in cooling | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for cooling. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_routes | routes | supplier-backed exchanges in routes | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for routes. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_waste | waste | supplier-backed exchanges in waste | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for waste. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_asset_care | care | asset use and shared lifetime drivers in care | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation  actual whole-asset life-disposal native quantity Q_EOL/unit/mass bridge, R_EOL/stages; current physical retirement quantities/tickets linked to life responsibility; initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_food | food | asset use and shared lifetime drivers in food | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation  actual whole-asset life-disposal native quantity Q_EOL/unit/mass bridge, R_EOL/stages; current physical retirement quantities/tickets linked to life responsibility; initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for food. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_laundry | laundry | asset use and shared lifetime drivers in laundry | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation  actual whole-asset life-disposal native quantity Q_EOL/unit/mass bridge, R_EOL/stages; current physical retirement quantities/tickets linked to life responsibility; initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for laundry. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset | assets | sheet; bed; computer; premises | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation  actual whole-asset life-disposal native quantity Q_EOL/unit/mass bridge, R_EOL/stages; current physical retirement quantities/tickets linked to life responsibility; initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for assets. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_cooling | cooling | asset use and shared lifetime drivers in cooling | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation  actual whole-asset life-disposal native quantity Q_EOL/unit/mass bridge, R_EOL/stages; current physical retirement quantities/tickets linked to life responsibility; initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for cooling. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_routes | routes | asset use and shared lifetime drivers in routes | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation  actual whole-asset life-disposal native quantity Q_EOL/unit/mass bridge, R_EOL/stages; current physical retirement quantities/tickets linked to life responsibility; initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for routes. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_waste | waste | asset use and shared lifetime drivers in waste | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation  actual whole-asset life-disposal native quantity Q_EOL/unit/mass bridge, R_EOL/stages; current physical retirement quantities/tickets linked to life responsibility; initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for waste. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |

### Calculation Rules

These are authored operational methods, not age/stay/success/resource defaults. Each non-adult_hour row first produces native raw matched adult-time cohort totals. For cooling supply, circuit_native separates capital-life initial-fill manufacturing equivalents from actual-route operating demand; physical first-use and U/K/C remain independent unweighted ledgers. native_pool attributes only unassigned pools; supplier_native scalesA by actual positive R; service_normalization alone dividesA and each raw supplier inventory by actual positiveH once. Previously per-hour data restore matching raw totals or remain separate withH=1, never another cohortH division. Linked supply and expansion of its coverage are exclusive.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| adult_native | adult_hour | H = sum of actual elapsed delivered adult intervals in one matched eligibility/social-function/need/phase/extent/quality stratum. Record each start/end/stratum change/leave/hospital transfer/reservation/handover responsibility, avoiding overlapping whole outputs. Accompanying children/relatives without the same eligible function do not enter adultH; multiple adults need individual delivery evidence while physical shared totals remain once. Sleep/applicable accompanied activities count only during actual declared residential social-function delivery; retained beds/rejected intake/standalone outside tasks do not automatically produce wholeH. Require positiveH, verify first-bullet round-the-clock and actual second-bullet rehabilitation scopes separately. | cp_adult; cp_family; cp_family_routes; actual interval/delivery evidence | raw adult-service H h |  |
| service_normalization | all inventory rows | Non-reference normalized exchange=A/H, finite nonnegative A and actual same-stratum service durationH >0; raw reference outputH h normalizes to 1 h, never dividing literal 1 again. This is sole/H, with no extra adult/accompanying-child/household/bed/staff/task-hour/day divisor. | cp_adult; A; H | exchange per reference flow | ghg-product-2011 |
| native_pool | all inventory rows except adult_hour | A=raw direct cohort quantity+unassigned poolP × matched driver D/all-beneficiary driver T. Remove direct assignments fromP first; finite nonnegative terms, T >0 and 0 <=D <=T. T covers all adult strata/accompanying children/other relatives/staff/visitors/private/idle/reserved/failed/transition responsibility; shares plus residuals conserve totals. Without a pool setP=0,A=direct without evaluatingD/T. No whole household/event per person or equal load assumed from equal adulth; no normalization here. | cp_adult; cp_family; cp_family_routes; applicable native protocols; P; D; T | attributed raw cohort A | ghg-product-2011 |
| supplier_native | all inventory rows | Whenever importing a supplier inventory vector V_R, record its actual finite positive reference amount R, unit/property, reference flow/function, native extent, quality/state, technology/configuration, geography/period/version and covered life stages. Match these to raw cohort native demand q_native, finite and nonnegative; q_native is the attributed raw native amount A from native_pool; after a documented compatible unit conversion, raw cohort inventory = (q_native / R) × V_R. No assumption R=1 and no fee/function substitution is allowed. This is upstream vector scaling, not division by adult social-service duration H; service_normalization alone divides the resulting raw cohort inventory by H. Choose either a complete-lifecycle supplier inventory for its declared scope or disjoint stage inventories whose combined coverage is documented; omit duplicate explicit stages/flows. Choose either native_service representation with its true supplier service flow/quantity and already allocated lifetime coverage, or expanded_lifetime physical-asset representation from asset_native. These are exclusive for the same scope: do not divide a per-use service inventory by lifetime again, or apply a service reference to a physical asset card. A native service replacement needs its own exact service exchange and removes covered asset/resources. Unknown R, unit/function/quality or stage coverage is an unresolved supplier input. | cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; applicable native protocols; q_native; R; V_R | raw cohort supplier inventory vector |  |
| asset_native | sheet; bed; computer; premises | Only for expanded_lifetime representation, raw cohort physical asset quantity q_asset = actual asset quantity Q_asset × sum of actual matched cohort lifetime-use drivers / supported whole-life driver L. Q_asset is the actual asset quantity and is distinct from supplier reference R. Require finite nonnegative quantities, L >0, matching configuration/driver units and cross-beneficiary fractions <=1. Use occupied area-time for buildings and supported operating-use/cycle drivers for devices, with idle/reserved responsibility and uncertain future use recorded. Pass q_asset first to native_pool as a direct native quantity without an overlapping asset pool; after attribution, supplier_native scales a matching physical-asset supplier vector by resulting A / R, never by asset quantity alone unless documented R=1. Choose complete lifecycle or non-overlapping stage coverage; never combine with an already lifetime-allocated native service for the same scope. This rule produces only unnormalized physical q_asset, not an already scaled supplier vector. After attribution and supplier-vector scaling, service_normalization divides each respective raw quantity by H once. | cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; Q_asset; all cohort drivers; L; R; V_R | raw cohort physical-asset quantity and matched scaled inventory |  |
| lifetime_close | sheet; bed; computer; premises; hfc134a | For each asset and inventory-scope ledger, reconcile sum of all booked beneficiary fractions plus explicit remaining fraction =1 at each revision. Include all users, periods, idle/reserved-capacity responsibility and early-retirement/unfulfilled-use responsibility; a fraction is not erased because no completed service received it. Preserve original denominators, assumptions, dated revisions, previously booked fractions and linked adjustments; never silently overwrite history or restart the asset. At actual lifetime closure, remaining fraction must be zero only after a documented consistent assignment to actual responsible beneficiaries/residual accounts, with no overlap and a closed total of 1. Until then retain the explicit remaining fraction and do not claim complete lifetime allocation. Revised life estimates must reconcile prior booking and future/residual responsibility rather than rescale history invisibly. For HFC-134a this ledger applies only to the associated capital initial-fill manufacturing component under circuit_native; operating supply and physical releases retain their actual documented route/period responsibility. | cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; original/revised lifetime ledgers; all beneficiaries; residual accounts | auditable lifetime closure or explicit remaining share |  |
| circuit_native | hfc134a | For each actual HFC-134a circuit and external-origin unused batch, physical first-use supply consumed = opening still-unused batch mass + external batch receipts - closing still-unused mass - disjoint unused external returns/exports. Reconcile to actual first equipment use, handling loss and unused disposal; unused purchases and internal stock transfers are not new consumption. Onsite recovered gas/internal recharge is not fresh external manufacture; external reclaimed material uses its actual source/treatment inventory. Keep that complete physical ledger and circuit_physical unchanged by manufacturing allocation. Separately identify actual initial-fill supply/manufacturing mass M_init for each matching asset and declared supply-stage/commissioning scope, including commissioning loss only where actually evidenced as part of that scope; keep operating replenishment/handling/disposal quantities disjoint. For each initial-fill stage already covered by the matching asset/lifecycle supplier package, omit the overlapping separate manufacturing inventory while retaining all physical charge. For an uncovered initial-fill stage, raw cohort manufacturing-equivalent demand q_init = actual M_init × f_asset, where f_asset = sum of actual matched-cohort lifetime drivers / the same asset supported whole-life driver L. Require L >0,matching asset/configuration and driver units, finite nonnegative quantities and all-user/all-period historical fractions plus explicit remaining fraction conserved under lifetime_close. Book initial-fill manufacture once across those beneficiaries/periods, including idle/reserved/early-retirement responsibility; never assign the whole initial fill only to first-period services or apply another shared/lifetime fraction. Operational replenishment and actual handling/disposal supply follow real-period all-beneficiary responsibility. The supply-row upstream equivalent is disjoint life-allocated q_init plus attributed operational demand; keep both components and physical first-use totals separately labelled. Pass already-attributed component totals to native_pool as direct amounts with no overlapping pool, scale each actual supplier/stage inventory once by compatible q_native/R, with actual finite R >0 and matched native unit/function/stages; only service_normalization divides respective raw quantities/vectors by actual positive adult-service duration H once. Missing initial-fill mass/asset life/coverage evidence remains unresolved; no default fill, lifetime or R. Physical stock, installed charge, recovery and actual releases are never multiplied by f_asset. | cp_circuit; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; lifetime_close; M_init; associated capital all-user/all-period and matched adult-interval drivers; L; actual operating supply/handling route; physical first-use lineage | raw adult-time-cohort life-allocated initial-fill manufacture and actual-route operating supply equivalents, separate physical mass ledger |  |
| circuit_physical | hfc134a; hfc134a_air | For each substance and physical boundary, total retained mass T = unused stock U + onsite recovered stock K + installed charge C. All mass terms must be finite nonnegative and match boundary/substance/period. Independently reconcile release = T_open + external bulk inflow + charged-equipment inflow - T_close - disjoint external outflows - actual inside-boundary destruction. Charged-equipment initial fill entering the boundary is counted once, never also as the same bulk inflow. External outflows have mutually exclusive records for unused return/export, bulk recovery/waste transfer and charged-equipment export/removal; destruction after external transfer belongs to the recipient and is not subtracted again as onsite destruction. Retain equipment initial charge, fresh and internally recovered additions, internal recovery/removal, direct external removal and device-in/device-out charge separately. Installed-charge sub-balance is C_close = C_open + device-in charge + fresh additions + recovered recharge - internal recovery - direct external bulk removal - device-out charge - installed release - actual installed destruction, using disjoint channels. Internal recovery/recharge transfers between U/K/C cancel in the total balance and are not external supply or release. HFC-134a uses actual applicable records, no assumed destruction/default loss. A negative or unexplained residual requires investigation/review and remains unresolved; never clamp to zero, call it absence or infer release from replenishment. Attribute reviewed physical releases to matching users/period; their raw cohort totals receive one final normalization. | cp_circuit; U; K; C; disjoint boundary inflow/outflow/destruction records; cohort drivers | reviewed raw cohort physical species release, or unresolved residual |  |
| stock_formulation | water; handrub; surface_disinfectant; activity_paper; glove; rice; carrot; oil | For each specific product raw cohort consumption = opening attributable stock + external receipts - closing usable stock - usable external returns/transfers out. Internal returns already in closing stock are not subtracted again. Alternatively use reconciled issues - usable returns to the same stock; never add both methods. Reconcile consumption to resident clinical/support or food use, opened-unused loss, waste and other evidenced destinations. Volume × positive matching density gives mass. Active ingredient/solute mass = formulation mass × supported mass fraction, or volume × mass-per-volume concentration with compatible units; fractions within 0–1. Do not duplicate full-formulation packaging with explicit bag/packaging rows. | cp_material; cp_food; stock/issue/destination records | raw cohort product consumption and separate ingredient quantity |  |
| food_native | rice; carrot; oil; rice_waste; carrot_residue | For each actual ingredient derive raw cohort consumption by stock or issues/returns, separating dry/raw/cooked-wet state, actual recipe, absorbed/evaporated water/oil residues and destinations. Reconcile sourced ingredients, resident/staff/visitor intake, unused/preparation residues, closing stock/returns; cooked rice mass is not dry rice. Attribute only unassigned kitchen/loss pools with actual diet/feeding quality and all beneficiaries. Complete supplied meals need their own exact function/native serving or mass/quality, actual R and scope, replacing covered ingredients/cooking/utilities/packaging/transport; no universal rice-menu proxy. | cp_food; cp_material; cp_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste | raw cohort specific food/destination quantities |  |
| laundry_native | laundry_service; sheet | Raw cohort laundering quantity is actual attributed dry-soiled cotton-linen inlet kg, matching supplier R/hygiene quality/stages; wet weighing requires measured tare/moisture/dry-wet bridge. Do not infer it from resident hours or newly purchased sheets. Shared washing allocates only unassigned batches, including all users, rewash/failures and residuals; internal wash returns do not manufacture new linen. Complete purchased washing removes covered energy/water/chemicals/machines/transport; owned operation needs specific atomic resources/waste and machine lifetime. If the laundry module includes leased-linen lifecycle, remove overlapping sheet manufacture. Actual sheet lifetime quantities differ from current physical laundering kg. | cp_laundry; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; actual load/batch/dry mass | raw cohort laundry quantity/exclusive stages | cdc-environment |
| travel_native | car_transport | Raw cohort transport = directly assigned actual vehicle-km plus unassigned shared-leg vehicle-km × supported cohort driver / all-purpose beneficiary driver, with positive denominator and conserved shares/residuals. Count outward/return/empty/detour/failure once. Preserve adult/dependent/family/staff/private purposes; no full tour per adult or adulth-to-passenger-km conversion. Passenger-km requires actual same-leg occupancy/compatible flow. Complete purchase and own-operation specific fuel/vehicle lifetime/species releases are exclusive; other modes need exact actual flows/references, not a car proxy. | cp_travel; cp_family; cp_family_routes; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; actual legs/purposes | raw cohort transport |  |
| digital_native | network; video_processing | Network uses one canonical byte boundary and supplierGB/directions/retries; duplicate packet observations are not added. Hosted processing uses actual event wall-clock/capacity/quality/coverage, never CPU inferred from adulth/headcount/participant time. Core/GPU references need their own actual flow/quantity. Actual separate storage/etc is added individually; byte-time retention integrates actual retention/deletion and supplier month conventions, without default retention/30-day months. Remove network/hardware/power/storage already in complete modules, attribute only unassigned pools, scale by actual R and normalize byH once. | cp_digital; cp_family; cp_family_routes; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; actual usage clocks/bytes | raw cohort stage-native quantities/vectors |  |
| reprocessing_native | water; handrub; surface_disinfectant; electricity; wastewater | Rooms/surfaces/aids/actual medical devices use their own compatible cleaning/disinfection/reprocessing process, batch load and specific resources/waste. Shared batches cover all beneficiaries/rework/failures/residuals and only unassigned pools; no full batch per adult or dose/cycle/temperature inferred from adulth. Complete supply covering the stage removes overlap. | cp_material; cp_utility; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_waste | raw cohort actual cleaning resources | cdc-reprocessing; cdc-environment |
| waste_native | paper_waste; used_glove; rice_waste; carrot_residue; wastewater | Reconcile raw dry net/wet material mass, paper issues/retention/reuse, glove body-fluid contamination, food cooking-water/residues and wastewater destinations/recipient tickets. Segregated liquids are not mixed wastewater again; actual infectious classification needs evidence. Treatment matchesR/stages, external-treatment emissions are not onsite releases, and recovery gives no automatic credit. Physical asset retirement differs from lifetime manufacturing equivalents, removing covered lifecycle stages. | cp_waste; cp_material; cp_food; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; actual recipients | raw cohort specific waste | who-healthcare-waste-2024 |
| asset_retirement_native | sheet; bed; computer; premises | For expanded_lifetime with disjoint disposal stages, use the same raw cohort life fractionf as manufacture: matched cohort life drivers/L, and disposal native demand q_EOL=evidenced whole-asset disposal native quantity Q_EOL × f, finite nonnegative with matching units/configuration. Treat q_EOL as an already-attributed raw direct quantity in native_pool with no overlapping disposal pool. After actual mass/count bridging, supplier_native scales once by actual positiveR_EOL (the disposal-stage supplier R), then normalize byH once. Q_EOL can have different units fromQ_asset; never assume items=kg. Complete-lifecycle or native per-use service covering disposal removes the separate stage. Actual current retired items/mass/destination/timing remain a physical stock ledger; their own actual-native retirement process may be linked once to the life ledger. Never add an entire current retirement/H again to already life-allocated disposal. Conserve unused/remaining/early-retirement responsibility and historic disposal bookings; no current retirement does not imply zero lifetime disposal. | cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; Q_asset; Q_EOL; f; L; R_EOL | life-share disposal inventory and separate physical-retirement ledger |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | adult_hour | Verify both official functions/accommodation context, actual eligibility/need/quality/phase/provider responsibility/H; beds/social-housing labels cannot erase specific 93590 temporary-shelter/93303/medical/education neighbors. | cp_adult; un-cpc-2025 |
| quality_household | all inventory rows | Verify adult-client/accompanying-child/dependant/other-beneficiary roles/necessity; mother-infant/household totals once, remove independent child/etc coverage; preserve failed acceptance/handover/private/residual responsibility. | cp_family; cp_family_routes; actual records |
| quality_native | all inventory rows | Preserve raw→only-unassigned attribution→actualq/R→soleH; verify own device architecture, stock/dry-net bridges, life history/remaining/closure/same-fraction disposal versus separate physical retirements, cooling dual ledgers and recipients; no invented missing quantities. | cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; applicable native protocols |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_scope | Preserve original title/ID and full adult residential social assistance/other accommodation-linked social rehabilitation, not mothers/women/homemaking only; review actual eligibility/principal function/specific neighbors with no global age/regimen/stay/success default. | un-cpc-2025 |
| validate_reference | Require unique adult_hour output 1 h/all qualifiers/positive matchedH; accompanying children/relatives/staff/beds/tasks/billing days are not automatic output and multiple adults need distinct functional evidence while shared totals remain once. Define leave/reserved/failed/handover responsibility, no placement/separation/avoided-care credit. | ghg-product-2011 |
| validate_conservation | Do not share direct amounts again; conserve all-beneficiary/residual totals, match actual positive R/unit/function/quality/capacity/stages; complete/split and native-service/lifetime expansion exclusive with soleH normalization. Manufacture/disposal use same life share, physical retirement separate, history/remaining closes to 1. Verify uncovered HFC-134a initial-fill manufacture uses the same associated capital all-user/all-period driver, booked/remaining shares and lifetime closure once; remove package-covered supply stages and require actual finite positive native R/unit/function/stage match. Keep physical external-batch/U/K/C masses and actual releases unweighted; later replenishment/handling/maintenance supply follows its own evidenced route/period. Apply supplier q_native/R once and normalize solely by actual adult-service duration H, not an item count. Missing fill/lifetime/coverage/R blocks numerical linkage rather than adopting defaults. | ghg-product-2011 |
| validate_routes | Require native own-device AC/DC architecture, actual food/laundry dry-wet/supply scope, purchased/owned replacement, cooling sourced/physical ledgers, actual legs/digital clocks/bytes/retention and waste recipients, not generic household/resource factors. | actual native records |
| validate_gaps | Verify each actual condition/identity/property-unit/composition-contamination/scope-recipient and all actual additions; blank UUIDs/applicable unmeasured quantities remain gaps, no scientific approval/complete actual inventory/publication. UK/HUD context is not a universal bundle/current global law/classification proof. | uk-supported-housing-2020; hud-service-functions-2013; who-healthcare-waste-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory for fixed adult eligibility/social function/accommodation responsibility/need/phase/quality |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Actually matched adult accommodation-linked social function/quality/time service or exact component, removing parent coverage |
| excluded_use | Mother/women-only category boundary, homemaking/social-housing/temporary-bed/hospital/education/child universal proxy, arbitrary household headcount equivalence, placement/family-separation/avoided-care benefit or duplicate lifecycle stages |
| required_metadata | All qualifiers, adult eligibility/actual branch-function/need/phase/quality/intervals, family-child interfaces/all beneficiaries, failed-handover responsibility, supplier R/stages/own devices/life-disposal ledgers |
| required_quality_disclosure | Measured/missing/unresolved classification, UUID/property-unit, shared/private/residual, lifetime history/physical stocks/retirements, recipients/uncertainty |
| update_trigger | Material change in eligibility/social function/accommodation responsibility, adult-family need/phase/quality, arrival-leave/failed-handover, devices/food-laundry/travel-digital/recipients or life responsibility |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 354–356, 506–512;93304 and specific 93303/93210/93221/23/934/935/631/632 neighbors. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Both full functions/accommodation ancestors/specific neighbors including 93590 temporary-shelter example; no global age/duration/success/resource parameters |
| uk-supported-housing-2020 | official_guidance | UK MHCLG/DWP Supported housing: national statement of expectations (20 October 2020), Introduction/What is supported housing/Referrals. https://www.gov.uk/government/publications/supported-housing-national-statement-of-expectations/supported-housing-national-statement-of-expectations | Actual needs/accommodation-plus-support/responsibility-referral context; original focuses on accommodation/not statutory, not all 93304/current law/clinical-resource intensity |
| hud-service-functions-2013 | official_guidance | US HUD SNAPS-Shots Assigning Essential Services to the Appropriate Program Component (2 July 2013), complete actual PDFpp. 1–2. https://www.hud.gov/sites/dfiles/CPD/documents/SNAPS-Shots_Assigning_Essential_Services_Appropriate_Program_Component.pdf | Historical examples of site-linked case/family-child/skill/transport functions; no ESG eligibility/age/current regulation/universal package/CPC mapping adopted |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), printedpp. 28, 31, 36, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service/shared-attribution context, GHG only; adult-time/nativeR/family/stock/life-disposal/cooling/travel-digital etc equations authored, not all-impact factors |
| cdc-reprocessing | official_guidance | CDC Recommendations for Disinfection and Sterilization in Healthcare Facilities (7 December 2023), sections 2/3. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html | Actual compatible device hygiene context, no universal agent/concentration/cycle or all-residential-is-medical assumption |
| cdc-environment | official_guidance | CDC Environmental Infection Control, PartII Recommendations, G Laundry and BeddingII–VII. https://www.cdc.gov/infection-control/hcp/environmental-control/recommendations.html | Actual linen handling/laundering/storage/maintenance context, no US law/universal temperature-duration/disposable-reuse preference |
| who-healthcare-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Actual material/contamination/recipient distinctions, no hospital fractions/all-residence infectious waste/default releases |
