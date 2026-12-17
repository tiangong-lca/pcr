---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.residential-care-services-for-children-suffering-from-mental-retardation-mental-health-d85c4c92
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Residential care services for children suffering from mental retardation, mental health illnesses or substance abuse

## 1. Scope and Applicability

This PCR covers the full official child residential-care category: services supplied by alcohol or drug addiction treatment facilities, psychiatric convalescent homes for children with emotional/mental-health needs, facilities for children with intellectual disabilities, and mental-health halfway houses. Preserve the original statistical title and canonical identity; its historical wording is not a preferred description of people. The body uses respectful contemporary terms without changing the statistical function. No one disease, medicine, programme, provider, facility brand or device defines the category. [un-cpc-2025]

Verify the actual child eligibility definition and evidence in the relevant jurisdiction/service, observation period, development/communication/assistance needs, residential treatment/recovery/social-support function, programme phase, practitioner responsibility and delivered quality. No global age cutoff or adult-to-child equivalence is inferred. Child/adolescent ages and treatment statements in a source do not define CPC eligibility worldwide.

Separate psychiatric hospital inpatient services under medical-doctor direction (93113), other combined residential accommodation/medical services (93210), general round-the-clock residential care for young persons with disabilities (93222), other child social accommodation including orphanages/protection homes/juvenile correction and the emotional-impairment examples in 93302, and adult counterpart 93303. Pure accommodation, education-dominant services (92), ordinary child protection/placement or an outpatient encounter alone is not this residential treatment/support product. Shared diagnoses or words such as emotional, residential or nursing do not resolve overlapping descriptions: document the actual predominant facility/service function, eligible group and responsibilities, and review mixed/borderline cases. Hospital withdrawal management or inpatient psychiatry must not be relabelled as an entire social residential service. Exactly scoped clinical components can be inputs, replacing covered resources, not another complete hospital/residential output. [un-cpc-2025]

| facility_function | Actual child-specific scope |
| --- | --- |
| alcohol_drug_treatment | Actual child-appropriate residential alcohol/drug treatment and recovery-support function, substance/needs/phase/quality; medical withdrawal/inpatient interfaces separate; no prescribed medication/dose/course. |
| psychiatric_convalescence | Actual residential convalescence/recovery and emotional/mental-health support, daily functioning/relationships/assistance needs and quality; not automatically hospital inpatient care or every child protection placement. |
| intellectual_disability_facility | Actual specific facility/function for children with intellectual disabilities, communication/adaptive/assistance needs, participation/support and quality; not every disability residence, special school or aid provision. |
| mental_health_halfway | Actual supported residential transition/mental-health function, level of supervision/support, community/family interfaces and eligible time; not every room plus an outpatient appointment. |

Record actual assessment/planning, individual/group psychosocial or life-skill work, daily support, family/guardian involvement where appropriate, care coordination and transitions within the declared function. Each route is conditional and phases can have different resource/quality strata. WHO/UNODC's2020 original child section supports development-specific assessment and family/community coordination for the substance-use subset only; it does not verify all 93301 functions, current drug approval, a regimen, compulsory treatment or a universal length/success rate. [who-unodc-treatment-2020]

The category measures actual supplied services; it does not recommend a placement. WHO/UNICEF's official 2024 article calls for community-based child mental-health care and phasing out institutional care while preserving family/community relationships. Retain this counterevidence: a statistical boundary does not establish clinical/social suitability, benefit or equivalence with community alternatives. The official article supplies this child/family/community context, not a residential LCA factor or clinical regimen. [who-unicef-child-2024]

Fix actual resident need/function/phase, accommodation/support/therapeutic extent, safety/quality/deliverable and provider responsibility. Admissions, bookings, bed capacity/occupied beds, child-hours, guardian-hours, staff/group-session hours, treatment tasks and nights/billing days are distinct. Completion means delivery of the defined interval, not recovery or guaranteed treatment success. Retain failed/interrupted/consumed-cancelled work, preparation, standby and reservation responsibility without creating fictitious child-service output.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.residential-care-services-for-children-suffering-from-mental-retardation-mental-health-d85c4c92 |
| classification_refs | CPC 3.0 93301; exact |
| covered_products | Full official child residential treatment/convalescence/intellectual-disability-facility/mental-health-halfway functions across actual providers and eligible needs |
| excluded_products | Hospital inpatient psychiatry or other medical admission as a whole, general disability/personal/social child placement, orphanage/protection/correction or education alone, adult services, pure accommodation/outpatient encounter and duplicate components |
| representative_product | One actual hour of defined child residential treatment/recovery/support with fixed eligibility, need, phase, extent, quality and responsibility |
| production_route | Verify eligibility/function → assessment/planning/actual residential support stages → actual individual/group/family work and daily resources → documented interval/transition/destinations |
| market_state | Delivered defined residential child-care function, not an arbitrary therapy task/bed/billing or success count |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the declared child residential treatment/recovery/social-support function and accommodation responsibility |
| How much | One elapsed hour for one eligible child in one matched need/function/phase/extent/quality stratum |
| How well | Actual child development/communication/assistance needs, practitioner scope, delivered therapeutic/support tasks/availability, accommodation quality and endpoint |
| How long or cycle | Actual eligible start/end/phase changes, all included stages, accompanied activities, leave/transfer and delivered responsibility; no assumed standard course/day |
| reference_flow_link | `child_hour` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Defined child residential treatment-and-support care service |
| Reference flow property | Time / Duration (h) `8f403f24-ce42-5081-a667-f8af0b830254` |
| Reference unit group | Units of time `6a7100d5-6bfe-5fc4-90ca-ff048fe9cf4e` |
| Reference unit | h |
| Required qualifiers | actual child eligibility/age definition/jurisdiction/period; facility/service function and adjacent-category review; child development/communication/assistance needs; actual treatment/recovery/social-support phase/tasks/availability/scope/quality; accommodation/diet/support extent; actual timestamps/partial/leave/transfer/temporary absence/reservation; practitioner/provider and guardian/family responsibility; group/all-beneficiary ledgers; travel/digital/native-clock scope; aid ownership; supplier R/stages; allocation/asset lifetime/capacity responsibility |

Declare every qualifier in metadata. H is positive actual total matched child-service duration in h, not a child count or staff/guardian/task time. Technical duration/count support never supplies a service-product UUID; reference identity remains unresolved. A physical 24 h-to-day conversion does not validate a calendar/billed or partial care day. Use actual elapsed timestamps and preserve changed needs/phases/quality as distinct strata. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| child_time | reference product | Time / Duration (h) `8f403f24-ce42-5081-a667-f8af0b830254` | h | cp_child verifies actual delivered eligible matched intervals H >0; raw output H h normalizes to 1 h without dividing literal 1 again. |
| native_separation | child_hour | Actual service duration | h | Child/guardian/staff/bed/task/group-event clocks remain distinct. Sleep can deliver evidenced continuous residential availability; an empty/reserved bed or private family visit alone does not deliver the full function. |
| native_units | all inventory rows | Actual dimension | declared row unit | Match item mass/density/concentration and dry net versus wet mass; kWh-toMJ uses 3.6 once at actual AC boundary. Actual device-specific DC/battery/charging bridge, vehicle/passenger-km, digital GB/clock/retention and supplier R require evidence, never child-hour assumptions. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Eligible child's defined residential function/phase/quality and provider responsibility; no newly manufactured child/family/pre-existing aid per interval |
| starting_condition_role | foreground_start |
| product_classification_scope | Full 93301 child facility/service functions from original classification, not all child disability/mental-health/education/hospital care |
| recursive_input_rule | Exact outsourced treatment/support modules replace covered resources once; no second full residential or hospital episode |
| upstream_dataset_requirement | Actual support/activity/clinical materials where used, food/laundry/utilities, reusable devices/linen/premises, actual cooling/travel/digital and waste treatment |
| disclosure | Actual eligibility/needs/phases/quality/provider/guardian responsibility, interval/leave/reservation and group resources, supplier R/stages/lifetime/capacity residuals |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_function | Cover the actual full residential treatment/recovery/social-support function and declared accommodation/support stages, not only a diagnosis, drug or therapy task. Separate hospital/general disability/protection/education/adult interfaces and review actual mixed functions. | un-cpc-2025 |
| boundary_child | Use actual development/communication/assistance need, age eligibility, practitioner scope, delivered tasks/availability/quality and appropriate family/community interfaces. No source age range, regimen, outcome or compulsory institutional route is imported as a global rule. | who-unodc-treatment-2020; who-unicef-child-2024 |
| boundary_interval | Preparation/assessment, individual/group/family work, daily support, actual interruptions/repeats, transition and standby retain responsibility. Accompanied provider activities count only if the declared residential function/quality remains actually delivered; absence/hospital transfer or reserved bed alone is not automatic concurrent whole output. | ghg-product-2011 |
| boundary_resources | Include actual accommodation/personal support/food/laundry/cleaning, aids/activity resources and actual clinical supplies. Add all actual specific medicines/gases/sharps/medical devices if present; no default withdrawal/sedation drug kit. Existing/loan aids, leased linen and new user products differ; actual compatible cleaning/reprocessing applies. | cdc-reprocessing; cdc-environment; ghg-product-2011 |
| boundary_family_routes | Record actual required guardian accompaniment, family-support contacts, rooms/meals, staff/child/family travel legs and digital stages by purpose/responsibility. Guardians are not extra child outputs; privately motivated resources differ from attributable support. Complete purchased modules replace covered resources, and alternatives need their actual native quantities. | who-unodc-treatment-2020; ghg-product-2011 |
| boundary_destinations | Trace actual food/paper/material/body-fluid contamination and waste recipient routes; ordinary residential waste is not automatically infectious. Waste/sewer transfer is not onsite release, and no hospital fraction or automatic recovery credit applies. | who-healthcare-waste-2024 |

## 6. Process Inventory Structure

These small conditional atomic examples do not prescribe a menu, therapy kit, medicine or facility technology. Specific products/devices/transport/digital services are author-initialized candidates needing actual function/composition/configuration, supplier scope and direct identity confirmation. Sources do not validate those dataset identities or universal amounts. Add every other actual clinical/feeding/activity/aid product, packaging, owned laundry/fuel/utility/device, refrigerant, transport/digital stage, pollutant and waste individually. Evidenced absence differs from missing applicable data; unmeasured applicable resources stay gaps. No drug dose, age cutoff, staff ratio, treatment length/success rate, resource intensity or lifetime default is provided.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| care | Defined child residential treatment and support | required | Actual full function and individual row conditions | foreground_production | per reference flow |
| food | Actual child-resident food preparation | conditional | Actual diet/ingredient/feeding function | foreground_production | per reference flow |
| laundry | Actual supplied cotton-linen laundering | conditional | Actual complete external route; onsite replaces scope | foreground_production | per reference flow |
| assets | Actual reusable residential/support devices | conditional | Actual device-specific architecture/ownership/lifetime | foreground_production | per reference flow |
| cooling | Actual substance-specific cooling circuit | conditional | Actual HFC-134a only; others added separately | foreground_production | per reference flow |
| routes | Actual child/family support travel and digital work | conditional | Actual purpose/beneficiary/responsibility and scope | foreground_production | per reference flow |
| waste | Actual specific waste handoff | conditional | Actual material/contamination/recipient | foreground_production | per reference flow |

### Process: Defined child residential treatment and support (`care`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`electricity`)

Actual point-use AC for residential rooms/support, activity/communication devices, cooking, cleaning and attributable standby only; actual device architecture and AC/DC charging boundary recorded. Remove covered supplier stages; no voltage/provider/mix or battery inferred.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility`

###### Tap water for child residential care (`water`)

Actual supplied drinking/food preparation, personal care, cleaning and owned utility water at this quality only; separate other actual water qualities. Gross recirculation is not new supply.

- Selected flow: Tap water for child residential care
- Flow property / unit: Volume / m3
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Printed paper activity sheet (`activity_paper`)

Actual paper/print for the declared psychosocial, communication or life-skill activity, if used. Record reusable/issued copies; this material does not turn the residential function into a complete school programme.

- Selected flow: Printed paper activity sheet
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

#### Outputs

##### Product flows

###### Defined child residential treatment-and-support care service (`child_hour`)

One actual elapsed hour of the defined residential treatment/recovery/social-support function for one child with matched eligibility, needs, phase, quality and delivered responsibility. Raw cohort output H h, normalized output 1 h; guardian/staff/bed/task hours are separate.

- Selected flow: Defined child residential treatment-and-support care service
- Flow property / unit: Time / Duration (h) / h
- Amount rule: 1 h
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_child`

### Process: Actual child-resident food preparation (`food`)

#### Inputs

##### Product flows

###### Milled rice (`rice`)

Only actual dry milled-rice ingredient for an evidenced child-resident menu; raw/cooked masses and cooking water differ. Other diets/ingredients/enteral feeds need their own actual rows.

- Selected flow: Milled rice
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_laundry`

### Process: Actual reusable residential/support devices (`assets`)

#### Inputs

##### Product flows

###### Reusable cotton bedsheet (`sheet`)

Actual cotton sheet configuration/use cycles, dry mass, repairs/loss/retirement and whole-life driver; laundry return is reuse, not new manufacture. Actual supplier R and exclusive native-service versus expanded-lifetime stages required.

- Selected flow: Reusable cotton bedsheet
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Residential care bed (`bed`)

Actual bed configuration and ownership, whole-life all-user/period/use responsibility and actual supplier R/stages. Manual/electric architecture is recorded, not assumed; no new bed per child hour and no device charging inferred from another asset.

- Selected flow: Residential care bed
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Augmentative communication tablet (`tablet`)

Only actual communication device/function/configuration appropriate to the recorded child need, not a universal therapy technology. Collect its own supply/repair/lifetime and measured endpoint power/actual battery/charging evidence if present; owned/loan/pre-existing versus newly transferred product scope differs.

- Selected flow: Augmentative communication tablet
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Child residential care premises (`premises`)

Actual accommodation, shared activity/support and any attributable guardian space/adaptations; supported area-time lifetime ledger covers occupied, reserved, vacant and other users.

- Selected flow: Child residential care premises
- Flow property / unit: Area / m2
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_circuit`

### Process: Actual child/family support travel and digital work (`routes`)

#### Inputs

##### Product flows

###### Passenger car transport service (`car_transport`)

Only actual scoped car legs for accompanied child activities, provider/family support or care transitions included by responsibility. Actual purpose, occupants, return/empty/detour and shared trips recorded. Not an ambulance/bus/rail proxy or automatic visitor footprint.

- Selected flow: Passenger car transport service
- Flow property / unit: Transport / vehicle-km
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

###### Videoconference media processing service (`video_processing`)

Actual hosted meeting wall-clock service with matching capacity, quality, stage coverage and R for delivered remote family/support work. Participant hours, child-service duration and CPU time are not equivalent; complete modules replace covered network/endpoints/storage.

- Selected flow: Videoconference media processing service
- Flow property / unit: Time / h
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

### Process: Actual specific waste handoff (`waste`)

#### Outputs

##### Waste flows

###### Discarded paper activity sheet (`paper_waste`)

Actual paper disposed after activity, excluding retained/reused sheets; actual printing/contamination and recipient. Not every printed sheet is waste during the interval.

- Selected flow: Discarded paper activity sheet
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Child residential care wastewater for treatment (`wastewater`)

Actual sanitary/cleaning/owned-kitchen or owned-laundry wastewater with composition/contamination and recipient. Segregated liquids and supplier-covered washing are not added again; sewer handoff is not onsite elementary release.

- Selected flow: Child residential care wastewater for treatment
- Flow property / unit: Volume / m3
- Amount rule: Produce native raw cohort totals from matched child-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_direct | Assign child/task-direct resources first. Only unassigned rooms/common areas/group or family events/kitchen/laundry/support pools use actual causal load/area-time/appropriate support drivers, covering all children/other strata, families/staff, idle/reserved/failed responsibility and residuals. Direct assigned quantities do not receive a child-hour/attendance share again. | ghg-product-2011 |
| allocation_family | Attribute guardian accompaniment/family meetings/rooms/meals/multipurpose trips by actual necessity/function/provider responsibility. Guardians create no extra child outputs; multiple-child/family events do not copy whole totals per person. Private purposes outside the study remain in allocation denominators/residuals, preventing the full shared trip from shifting to included children. | ghg-product-2011; who-unodc-treatment-2020 |
| allocation_capacity | Vacancy/reservation/temporary leave/hospital transfer/interruption is not automatic output. Attribute base/reserved/turnover resources by evidenced responsibility or explicit residuals with sensitivity. Accompanied activity intervals enter H only if the declared residential function/quality remains actually delivered, never from billing/capacity/task counts. | ghg-product-2011 |
| allocation_lifetime | Conserve lifetime all-user/period/idle/reserved/early-retirement responsibility, historic revisions and remaining shares, closing to 1. Manufacturing equivalents are not purchases/opening in-use/current physical retirement; complete/split stages and already-allocated native service/expanded physical asset representations are exclusive. Internal laundering return/recovered recharge creates no new manufacture. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_child | care | child_hour | Child eligibility/function/interval/group ledger | anonymous child; actual age eligibility source/jurisdiction/period; function/neighbor review; development/communication/assistance need; phase/tasks/availability/practitioner/safety quality; actual elapsed start/end; arrival/departure/leave/hospital transfer/reservation/accompanied delivery responsibility; completeH; group event/all participants/individual child goals/completion; staff task time/standby | Verify actual eligible delivered child intervals, not beds/billed days/staff or guardian time. Split changed needs/phases/quality, identify hospital/general protection/education interfaces, and do not create extra child-hours from group attendance. | h; staff/guardian h; actual task units | each child interval/event/batch/leg/meter period | complete matched child-time cohort and attributed support period | actual child/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition records, complete denominators and conserved balances |
| cp_family | care | shared support drivers | Child-guardian-family support responsibility ledger | child-linked accompaniment/meetings/contact/rooms/meals/actual support; parties/purpose/necessity/provider responsibility; direct/unassigned shared resources; multi-child/family events/other beneficiaries/private purposes; leave responsibility/quality evidence | Separate attributable support/private purposes, trace already assigned resources and all beneficiaries; no whole meeting/trip per person or guardians as child outputs. Sources support appropriate participation context, not a default accompaniment arrangement. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | actual person-time/contact/space/meal/leg native units | each child interval/event/batch/leg/meter period | complete matched child-time cohort and attributed support period | actual child/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition records, complete denominators and conserved balances |
| cp_family_routes | routes | shared support drivers | Child-guardian-family support responsibility ledger | child-linked accompaniment/meetings/contact/rooms/meals/actual support; parties/purpose/necessity/provider responsibility; direct/unassigned shared resources; multi-child/family events/other beneficiaries/private purposes; leave responsibility/quality evidence | Separate attributable support/private purposes, trace already assigned resources and all beneficiaries; no whole meeting/trip per person or guardians as child outputs. Sources support appropriate participation context, not a default accompaniment arrangement. Use only applicable fields for routes. Link shared records by source ID and count each quantity once across processes. | actual person-time/contact/space/meal/leg native units | each child interval/event/batch/leg/meter period | complete matched child-time cohort and attributed support period | actual child/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition records, complete denominators and conserved balances |
| cp_utility | care | electricity | Actual site/device power ledger | raw point-use AC kWh; room/kitchen/cleaning/communication tablet/activity/standby; each actual manual/electric architecture and battery/charging loss if present, measured DC/AC bridge; direct/shared drivers; actual supplier R/coverage | Record each device own metered boundary/architecture and actual battery/charging pathway only where present. Unsupported DC-toAC remains a gap. Complete hosted/device modules replace covered power. | kWh; actual supported DC/AC units | each child interval/event/batch/leg/meter period | complete matched child-time cohort and attributed support period | actual child/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition records, complete denominators and conserved balances |
| cp_material | care | water; handrub; surface_disinfectant; activity_paper; glove | Specific stock/formulation/activity-support ledger | actual product/formulation/concentration/composition/design; opening/receipts/closing unused stock/disjoint external returns or issues/returns; mass/volume/count/item mass/positive density; task/issued/reused/retained/loss/waste; print/packaging; actual R/stages | Reconcile consumption rather than purchases; internal returns already in closing stock are not subtracted again. Actual compatible hygiene/cleaning/device reprocessing batches required; retained/reused paper is not automatic waste. Actual medicines/gases need distinct specific additions/records. | kg; m3; Item(s) | each child interval/event/batch/leg/meter period | complete matched child-time cohort and attributed support period | actual child/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition records, complete denominators and conserved balances |
| cp_food | food | rice; carrot; oil | Actual diet/ingredient/destination ledger | actual child diet/texture/feeding/quality; ingredient state/recipe/stock/issues/returns; raw/eaten/preparation residue/discard; cooking water/evaporation/oil residues; guardian/staff/visitor shares; complete supply/owned and R/scope | Preserve raw-dry/cooked-wet states/actual recipe/all beneficiaries; complete meals replace covered ingredients/cooking/transport. Servings/kcal/childh do not infer ingredient kg; other actual foods added individually. | kg; m3; actual servings/recipe | each child interval/event/batch/leg/meter period | complete matched child-time cohort and attributed support period | actual child/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition records, complete denominators and conserved balances |
| cp_laundry | laundry | laundry_service | Actual linen-laundry batch ledger | actual cotton linen/hygiene quality; dry net soiled inlet kg/moisture/wet-dry/tare bridge; internal returns/rewash/failures; all child/family/other users; actual R/stages/transport/leased manufacture coverage | Match actual dry net soiled input reference, never inferred from child hours/wet weight/new sheet procurement. Complete purchase and owned specific resources exclusive; return is not manufacture and leased-linen coverage removes duplicate sheet supply. | dry net soiled kg; Item(s); cycles | each child interval/event/batch/leg/meter period | complete matched child-time cohort and attributed support period | actual child/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition records, complete denominators and conserved balances |
| cp_circuit | cooling | hfc134a; hfc134a_air | Single-substance unused-batch and U/K/C ledger | external-origin unused lineage/opening/receipts/closing/disjoint returns; first equipment use/handling loss/unused disposal; unusedU/onsite recoveredK/installedC; initial fill/recovery/recharge; device-in/out charge/external bulk in/out/actual inside destruction; residual; R/initial-charge coverage separate initial-fill supply/manufacturing component by asset and stage, including actual commissioning scope and any separately evidenced commissioning loss; asset-package overlap/uncovered supply-stage mass; matched asset whole-life driver L, all users/periods, booked/remaining fractions, dated revisions; operational replenishment/handling/disposal by actual period; | Independently reconcile first-use supply and full stored-installed physical release; internal recovery/recharge is not new supply, equipment charge/external transfer/destruction disjoint. No release from topups; recovered-stock localK is distinct from service-durationH. For each substance, book uncovered initial-fill manufacturing demand by the same asset lifetime ledger under circuit_native/lifetime_close, not entirely at first use. Preserve the complete physical first-use and U/K/C ledger without lifetime weighting; operating supply and actual emissions keep period attribution. Only service_normalization divides the resulting raw manufacturing/operating quantities by actual positive child-service duration H once. | kg | each child interval/event/batch/leg/meter period | complete matched child-time cohort and attributed support period | actual child/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition records, complete denominators and conserved balances |
| cp_travel | routes | car_transport | Actual trip-leg/purpose ledger | child/family/staff link; start/end/distance/vehicle/occupants; outward/return/empty/detour/failure; direct/shared multipurpose and other beneficiaries; private portion; complete supply/own; actual R/unit/configuration/stages | Reconcile all actual legs/purposes/occupancy and vehicle-km reference. Own operation replaces complete purchase with actual specific fuel/vehicle lifetime/species releases. Car is not an ambulance/other-mode proxy, and childh does not convert to passenger-km. | vehicle-km; actual occupancy/other native quantities | each child interval/event/batch/leg/meter period | complete matched child-time cohort and attributed support period | actual child/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition records, complete denominators and conserved balances |
| cp_digital | routes | network; video_processing | Family/coordination digital-stage native ledger | actual contact function/necessity/quality/event wall-clock/capacity; child/family/staff/other users; canonical boundary bytes/directions/retries/GB convention; local endpoint/network/processing/storage coverage; actual retention trajectory/deletion responsibility; supplier R/clock/capacity/stages | Use actual clocks/bytes, not CPU/GB inferred from child/participant time; duplicate packet observations at endpoints are not added. Actual separate storage/etc needs specific additions/native measurement, and complete-module stages are removed from explicit resources. | GB; actual hosted meeting h; other native quantities | each child interval/event/batch/leg/meter period | complete matched child-time cohort and attributed support period | actual child/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition records, complete denominators and conserved balances |
| cp_waste | waste | paper_waste; used_glove; rice_waste; carrot_residue; wastewater | Specific waste/recipient ledger | actual dry net/wet mass or volume; paper retained/reused; glove material/body-fluid contamination; food/liquid destinations; tare/moisture; recipient/transport/waste treatment; R/stages; actual physical asset retirement | Reconcile actual streams/unused returns/retention/use, without segregated liquid also in the same wastewater. Waste-treatment transfer is not onsite release; no all-residence infectious classification or hospital fractions. | kg; m3 | each child interval/event/batch/leg/meter period | complete matched child-time cohort and attributed support period | actual child/family/facility/supplier responsibility scope | per reference flow | original eligibility/function/quality/measurement/composition records, complete denominators and conserved balances |
| cp_supplier | care | supplier-backed exchanges in care | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_food | food | supplier-backed exchanges in food | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for food. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_laundry | laundry | supplier-backed exchanges in laundry | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for laundry. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_assets | assets | supplier-backed exchanges in assets | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for assets. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_cooling | cooling | supplier-backed exchanges in cooling | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for cooling. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_routes | routes | supplier-backed exchanges in routes | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for routes. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_waste | waste | supplier-backed exchanges in waste | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for waste. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_asset_care | care | asset use and shared lifetime drivers in care | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_food | food | asset use and shared lifetime drivers in food | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for food. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_laundry | laundry | asset use and shared lifetime drivers in laundry | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for laundry. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset | assets | sheet; bed; tablet; premises | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for assets. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_cooling | cooling | asset use and shared lifetime drivers in cooling | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for cooling. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_routes | routes | asset use and shared lifetime drivers in routes | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for routes. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_waste | waste | asset use and shared lifetime drivers in waste | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for waste. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |

### Calculation Rules

These are authored operational methods, not clinical regimens/child ages/intensity defaults. Each non-child_hour row first produces native raw totals for the matched child-time cohort; For cooling supply, circuit_native separates capital-life initial-fill manufacturing equivalents from actual-route operating demand; physical first-use and U/K/C remain independent unweighted ledgers. native_pool attributes only unassigned pools, supplier_native scales A by actual positive R, and service_normalization alone divides A and each raw supplier inventory by actual positive H once. Previously per-hour external data restore matching raw cohort totals or remain separate with H=1, never another cohortH division. Linked supply and expansion of its covered resources are exclusive.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| child_native | child_hour | H = sum of actual elapsed delivered child intervals in one matched eligibility/need/function/phase/extent/quality stratum. Record each child start/end/stratum change/leave/hospital transfer/reservation/responsibility, preventing overlapping double outputs. Sleep/applicable accompanied activities count only while declared residential function/quality is actually delivered; empty/reserved beds, ordinary visits or external components alone do not automatically produce wholeH. Keep changed strata separate, require positiveH and impose no global age/fixed course. | cp_child; cp_family; cp_family_routes; actual interval/delivery evidence | raw child-service H h |  |
| service_normalization | all inventory rows | Non-reference normalized exchange = A/H, with finite nonnegative A and actual same-stratum service duration H >0. Raw outputH h normalizes to 1 h; never divide literal 1 again. This is the soleH division, with no further child/guardian/bed/staff/event-hour/day denominator. | cp_child; A; H | exchange per reference flow | ghg-product-2011 |
| native_pool | all inventory rows except child_hour | A = raw direct cohort quantity + unassigned poolP × matched cohort driver D / all-beneficiary driver T. Remove direct assignments fromP first; terms finite nonnegative, T >0 and 0 <=D <=T. T includes other child strata, guardians/families/staff and idle/reserved/turnover/failed/private-purpose responsibility; shares plus residuals conserve totals. Without a pool setP=0,A=direct without evaluatingD/T. Do not copy group/family totals per person or assume equal load from child-hours; no normalization here. | cp_child; cp_family; cp_family_routes; applicable native protocols; P; D; T | attributed raw cohort A | ghg-product-2011 |
| supplier_native | all inventory rows | Whenever importing a supplier inventory vector V_R, record its actual finite positive reference amount R, unit/property, reference flow/function, native extent, quality/state, technology/configuration, geography/period/version and covered life stages. Match these to raw cohort native demand q_native, finite and nonnegative; q_native is the attributed raw native amount A from native_pool; after a documented compatible unit conversion, raw cohort inventory = (q_native / R) × V_R. No assumption R=1 and no fee/function substitution is allowed. This is upstream vector scaling, not division by child-residential service duration H; service_normalization alone divides the resulting raw cohort inventory by H. Choose either a complete-lifecycle supplier inventory for its declared scope or disjoint stage inventories whose combined coverage is documented; omit duplicate explicit stages/flows. Choose either native_service representation with its true supplier service flow/quantity and already allocated lifetime coverage, or expanded_lifetime physical-asset representation from asset_native. These are exclusive for the same scope: do not divide a per-use service inventory by lifetime again, or apply a service reference to a physical asset card. A native service replacement needs its own exact service exchange and removes covered asset/resources. Unknown R, unit/function/quality or stage coverage is an unresolved supplier input. | cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; applicable native protocols; q_native; R; V_R | raw cohort supplier inventory vector |  |
| asset_native | sheet; bed; tablet; premises | Only for expanded_lifetime representation, raw cohort physical asset quantity q_asset = actual asset quantity Q_asset × sum of actual matched cohort lifetime-use drivers / supported whole-life driver L. Q_asset is the actual asset quantity and is distinct from supplier reference R. Require finite nonnegative quantities, L >0, matching configuration/driver units and cross-beneficiary fractions <=1. Use occupied area-time for buildings and supported operating-use/cycle drivers for devices, with idle/reserved responsibility and uncertain future use recorded. Pass q_asset first to native_pool as a direct native quantity without an overlapping asset pool; after attribution, supplier_native scales a matching physical-asset supplier vector by resulting A / R, never by asset quantity alone unless documented R=1. Choose complete lifecycle or non-overlapping stage coverage; never combine with an already lifetime-allocated native service for the same scope. This rule produces only unnormalized physical q_asset, not an already scaled supplier vector. After attribution and supplier-vector scaling, service_normalization divides each respective raw quantity by H once. | cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; Q_asset; all cohort drivers; L; R; V_R | raw cohort physical-asset quantity and matched scaled inventory |  |
| lifetime_close | sheet; bed; tablet; premises; hfc134a | For each asset and inventory-scope ledger, reconcile sum of all booked beneficiary fractions plus explicit remaining fraction =1 at each revision. Include all users, periods, idle/reserved-capacity responsibility and early-retirement/unfulfilled-use responsibility; a fraction is not erased because no completed service received it. Preserve original denominators, assumptions, dated revisions, previously booked fractions and linked adjustments; never silently overwrite history or restart the asset. At actual lifetime closure, remaining fraction must be zero only after a documented consistent assignment to actual responsible beneficiaries/residual accounts, with no overlap and a closed total of 1. Until then retain the explicit remaining fraction and do not claim complete lifetime allocation. Revised life estimates must reconcile prior booking and future/residual responsibility rather than rescale history invisibly. For HFC-134a this ledger applies only to the associated capital initial-fill manufacturing component under circuit_native; operating supply and physical releases retain their actual documented route/period responsibility. | cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; original/revised lifetime ledgers; all beneficiaries; residual accounts | auditable lifetime closure or explicit remaining share |  |
| circuit_native | hfc134a | For each actual HFC-134a circuit and external-origin unused batch, physical first-use supply consumed = opening still-unused batch mass + external batch receipts - closing still-unused mass - disjoint unused external returns/exports. Reconcile to actual first equipment use, handling loss and unused disposal; unused purchases and internal stock transfers are not new consumption. Onsite recovered gas/internal recharge is not fresh external manufacture; external reclaimed material uses its actual source/treatment inventory. Keep that complete physical ledger and circuit_physical unchanged by manufacturing allocation. Separately identify actual initial-fill supply/manufacturing mass M_init for each matching asset and declared supply-stage/commissioning scope, including commissioning loss only where actually evidenced as part of that scope; keep operating replenishment/handling/disposal quantities disjoint. For each initial-fill stage already covered by the matching asset/lifecycle supplier package, omit the overlapping separate manufacturing inventory while retaining all physical charge. For an uncovered initial-fill stage, raw cohort manufacturing-equivalent demand q_init = actual M_init × f_asset, where f_asset = sum of actual matched-cohort lifetime drivers / the same asset supported whole-life driver L. Require L >0,matching asset/configuration and driver units, finite nonnegative quantities and all-user/all-period historical fractions plus explicit remaining fraction conserved under lifetime_close. Book initial-fill manufacture once across those beneficiaries/periods, including idle/reserved/early-retirement responsibility; never assign the whole initial fill only to first-period services or apply another shared/lifetime fraction. Operational replenishment and actual handling/disposal supply follow real-period all-beneficiary responsibility. The supply-row upstream equivalent is disjoint life-allocated q_init plus attributed operational demand; keep both components and physical first-use totals separately labelled. Pass already-attributed component totals to native_pool as direct amounts with no overlapping pool, scale each actual supplier/stage inventory once by compatible q_native/R, with actual finite R >0 and matched native unit/function/stages; only service_normalization divides respective raw quantities/vectors by actual positive child-service duration H once. Missing initial-fill mass/asset life/coverage evidence remains unresolved; no default fill, lifetime or R. Physical stock, installed charge, recovery and actual releases are never multiplied by f_asset. | cp_circuit; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; lifetime_close; M_init; associated capital all-user/all-period and matched child-interval drivers; L; actual operating supply/handling route; physical first-use lineage | raw child-time-cohort life-allocated initial-fill manufacture and actual-route operating supply equivalents, separate physical mass ledger |  |
| circuit_physical | hfc134a; hfc134a_air | For each substance and physical boundary, total retained mass T = unused stock U + onsite recovered stock K + installed charge C. All mass terms must be finite nonnegative and match boundary/substance/period. Independently reconcile release = T_open + external bulk inflow + charged-equipment inflow - T_close - disjoint external outflows - actual inside-boundary destruction. Charged-equipment initial fill entering the boundary is counted once, never also as the same bulk inflow. External outflows have mutually exclusive records for unused return/export, bulk recovery/waste transfer and charged-equipment export/removal; destruction after external transfer belongs to the recipient and is not subtracted again as onsite destruction. Retain equipment initial charge, fresh and internally recovered additions, internal recovery/removal, direct external removal and device-in/device-out charge separately. Installed-charge sub-balance is C_close = C_open + device-in charge + fresh additions + recovered recharge - internal recovery - direct external bulk removal - device-out charge - installed release - actual installed destruction, using disjoint channels. Internal recovery/recharge transfers between U/K/C cancel in the total balance and are not external supply or release. HFC-134a uses actual applicable records, no assumed destruction/default loss. A negative or unexplained residual requires investigation/review and remains unresolved; never clamp to zero, call it absence or infer release from replenishment. Attribute reviewed physical releases to matching users/period; their raw cohort totals receive one final normalization. | cp_circuit; U; K; C; disjoint boundary inflow/outflow/destruction records; cohort drivers | reviewed raw cohort physical species release, or unresolved residual |  |
| stock_formulation | water; handrub; surface_disinfectant; activity_paper; glove; rice; carrot; oil | For each specific product raw cohort consumption = opening attributable stock + external receipts - closing usable stock - usable external returns/transfers out. Internal returns already in closing stock are not subtracted again. Alternatively use reconciled issues - usable returns to the same stock; never add both methods. Reconcile consumption to resident clinical/support or food use, opened-unused loss, waste and other evidenced destinations. Volume × positive matching density gives mass. Active ingredient/solute mass = formulation mass × supported mass fraction, or volume × mass-per-volume concentration with compatible units; fractions within 0–1. Do not duplicate full-formulation packaging with explicit bag/packaging rows. | cp_material; stock/issue/destination records | raw cohort product consumption and separate ingredient quantity |  |
| food_native | rice; carrot; oil; rice_waste; carrot_residue | For each actual ingredient derive raw cohort consumption by stock or issues/returns, separating dry/raw/cooked-wet state, actual recipe, absorbed/evaporated water/oil residues and destinations. Reconcile sourced ingredients, resident/staff/visitor intake, unused/preparation residues, closing stock/returns; cooked rice mass is not dry rice. Attribute only unassigned kitchen/loss pools with actual diet/feeding quality and all beneficiaries. Complete supplied meals need their own exact function/native serving or mass/quality, actual R and scope, replacing covered ingredients/cooking/utilities/packaging/transport; no universal rice-menu proxy. | cp_food; cp_material; cp_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste | raw cohort specific food/destination quantities |  |
| laundry_native | laundry_service; sheet | Raw cohort laundering quantity is actual attributed dry-soiled cotton-linen inlet kg, matching supplier R/hygiene quality/stages; wet weighing requires measured tare/moisture/dry-wet bridge. Do not infer it from resident hours or newly purchased sheets. Shared washing allocates only unassigned batches, including all users, rewash/failures and residuals; internal wash returns do not manufacture new linen. Complete purchased washing removes covered energy/water/chemicals/machines/transport; owned operation needs specific atomic resources/waste and machine lifetime. If the laundry module includes leased-linen lifecycle, remove overlapping sheet manufacture. Actual sheet lifetime quantities differ from current physical laundering kg. | cp_laundry; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; actual load/batch/dry mass | raw cohort laundry quantity/exclusive stages | cdc-environment |
| travel_native | car_transport | Raw cohort transport = directly assigned actual vehicle-km plus unassigned shared-leg vehicle-km × supported cohort driver / all-purpose beneficiary driver, with positive denominator and conserved shares/residuals. Count outward/return/empty/detour/failure once. Preserve guardian/child/staff/private purposes; no full tour per child or childh-to-passenger-km conversion. Passenger-km requires actual same-leg occupancy/compatible flow. Complete purchase and own-operation specific fuel/vehicle lifetime/species releases are exclusive; other modes need exact actual flows/references, not a car proxy. | cp_travel; cp_family; cp_family_routes; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; actual legs/purposes | raw cohort transport |  |
| digital_native | network; video_processing | Network uses one canonical byte boundary and supplierGB/directions/retries; duplicate packet observations are not added. Hosted processing uses actual event wall-clock/capacity/quality/coverage, never CPU inferred from childh/headcount/participant time. Core/GPU references need their own actual flow/quantity. Actual separate storage/etc is added individually; byte-time retention integrates actual retention/deletion and supplier month conventions, without default retention/30-day months. Remove network/hardware/power/storage already in complete modules, attribute only unassigned pools, scale by actual R and normalize byH once. | cp_digital; cp_family; cp_family_routes; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; actual usage clocks/bytes | raw cohort stage-native quantities/vectors |  |
| reprocessing_native | water; handrub; surface_disinfectant; electricity; wastewater | Rooms/surfaces/aids/actual medical devices use their own compatible cleaning/disinfection/reprocessing process, batch load and specific resources/waste. Shared batches cover all beneficiaries/rework/failures/residuals and only unassigned pools; no full batch per child or dose/cycle/temperature inferred from childh. Complete supply covering the stage removes overlap. | cp_material; cp_utility; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; cp_waste | raw cohort actual cleaning resources | cdc-reprocessing; cdc-environment |
| waste_native | paper_waste; used_glove; rice_waste; carrot_residue; wastewater | Reconcile raw dry net/wet material mass, paper issues/retention/reuse, glove body-fluid contamination, food cooking-water/residues and wastewater destinations/recipient tickets. Segregated liquids are not mixed wastewater again; actual infectious classification needs evidence. Treatment matchesR/stages, external-treatment emissions are not onsite releases, and recovery gives no automatic credit. Physical asset retirement differs from lifetime manufacturing equivalents, removing covered lifecycle stages. | cp_waste; cp_material; cp_food; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; actual recipients | raw cohort specific waste | who-healthcare-waste-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | child_hour | Verify actual child eligibility/function/phase/need/quality/practitioner scope/deliveredH and review hospital/93222/93210/protection/education/adult neighbors, not diagnosis/title alone. | cp_child; un-cpc-2025 |
| quality_family | all inventory rows | Preserve actual guardian/family/group/private-purpose and leg/digital-clock/byte originals; guardians create no extra outputs and whole totals are not duplicated. LCA does not establish child suitability/benefit. | cp_family; cp_family_routes; cp_travel; cp_digital; who-unicef-child-2024 |
| quality_native | all inventory rows | Preserve raw totals→only-unassigned attribution→actualq/R→soleH, with original stock/dry-net bridges, each device own architecture, lifetime history/remaining/closure, cooling dual ledgers and recipients; gaps stay unresolved. | cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_routes; cp_supplier_waste; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_routes; cp_asset_waste; applicable native protocols |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_scope | Preserve all four official 93301 functions and original statistical identity with respectful body terminology; require actual child eligibility/need/phase/quality. Facility/diagnosis labels cannot import hospital/93210/93222/general protection/education/adult proxies. | un-cpc-2025 |
| validate_reference | Require unique child_hour output 1 h/all qualifiers/actual positive matchedH; guardian/staff/bed/event/task/billing counts are not outputs and leave/reservation/hospital creates no automatic whole concurrent service. No invented age/dose/course/success rate or placement endorsement. | ghg-product-2011; who-unicef-child-2024 |
| validate_conservation | Do not share direct quantities again; conserve all child/family/other-purpose shares/residuals, match actual positive R/unit/function/quality/capacity/stages, keep complete/split and native-service/physical-life representations exclusive, normalize byH once, preserve lifetime history/revisions/remaining/closure. Verify uncovered HFC-134a initial-fill manufacture uses the same associated capital all-user/all-period driver, booked/remaining shares and lifetime closure once; remove package-covered supply stages and require actual finite positive native R/unit/function/stage match. Keep physical external-batch/U/K/C masses and actual releases unweighted; later replenishment/handling/maintenance supply follows its own evidenced route/period. Apply supplier q_native/R once and normalize solely by actual child-service duration H, not an item count. Missing fill/lifetime/coverage/R blocks numerical linkage rather than adopting defaults. | ghg-product-2011 |
| validate_routes | Verify each device own power architecture, purchased/owned laundry/complete meals, cooling sourced consumption/physical ledger, actual trip legs/digital clocks/bytes/retention; no parent-covered duplication. | actual native supplier/site records |
| validate_gaps | Verify each row actual conditions/identity/property/unit/composition/contamination/recipient and all actual additions; unverified identity/applicable unmeasured resources remain gaps, precluding scientific-approval/complete-actual-inventory/publication claims. | cdc-environment; who-healthcare-waste-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground child residential treatment/recovery/social-support inventory for actual eligibility/need/phase/extent/quality |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched full-residential-function/actual-responsibility/quality/time service or exact component with parent coverage removed |
| excluded_use | Universal child lodging/education/hospital/adult proxy, arbitrary task/event/person equivalence, unsupported placement endorsement/benefit/default regimen or duplicate stages |
| required_metadata | All qualifiers, child eligibility/need/phase/quality/intervals, family/group responsibility, actual transport/digital native quantities, supplier R/stages/device architecture/lifetime |
| required_quality_disclosure | Measured/missing/unresolved classification, UUID/property/unit, guardian/other-purpose/residuals, lifetime history, actual contamination/recipients and uncertainty |
| update_trigger | Material change in eligibility/function/development need/phase/quality/responsibility, leave arrangements, device/food/laundry supply, family travel/digital or waste treatment |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 506–510;93113/93210/93222/93301–03. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full statistical function/neighbors, no global child age/course/resource parameters |
| who-unodc-treatment-2020 | official_guidance | WHO/UNODC International standards for the treatment of drug use disorders (revised 2020), section 4.1.5 printed 44–45 and 5.2 printed 85–89 (PDF 52–53, 93–97). https://www.unodc.org/documents/drug-prevention-and-treatment/UNODC-WHO_International_Standards_Treatment_Drug_Use_Disorders_April_2020.pdf | Substance-use subset age-appropriate assessment/individual needs/family-community coordination/residential-function context only; no age cutoff/current drug approval/dose/course/success rate or adult regimen proxy |
| who-unicef-child-2024 | official_guidance | WHO/UNICEF official article 9 October 2024: WHO and UNICEF release guidance to improve access to mental health care for children and young people, substantive article body. https://www.who.int/news/item/09-10-2024-who-and-unicef-launch-guidance-to-improve-access-to-mental-health-care-for-children-and-young-people | Child/family/community network and counter-institutional context from actual official article body; not a full-guidance-read claim, CPC equivalence/placement endorsement/LCA factor |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), printed pp. 28, 31, 36, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service/shared-attribution context, GHG only; child-time/nativeR/lifetime/stock/family/food/laundry/travel-digital/cooling equations authored, not all-impact factors |
| cdc-reprocessing | official_guidance | CDC Recommendations for Disinfection and Sterilization in Healthcare Facilities (7 December 2023), sections 2/3. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html | Actual compatible device/surface hygiene context, no universal agent/concentration/cycle |
| cdc-environment | official_guidance | CDC Environmental Infection Control, PartII Recommendations, G Laundry and BeddingII–VII. https://www.cdc.gov/infection-control/hcp/environmental-control/recommendations.html | Actual linen handling/laundering/storage/maintenance context, no US legal/universal temperature-duration/disposable-reuse preference defaults |
| who-healthcare-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Actual material/contamination/destinations, no hospital fractions/all-child-residential infectious classification |
