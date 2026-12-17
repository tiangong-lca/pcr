---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.physiotherapeutic-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Physiotherapeutic services

## 1. Scope and Applicability

This PCR covers the full category of physiotherapy, ergotherapy and occupational therapy services provided by qualified practitioners other than medical doctors. Occupational therapy/ergotherapy includes the actual therapeutic task and activity function, not only movement, massage or use of one rehabilitation machine. The clinical service is independent of provider, brand or device model. Record the practitioner discipline/qualification and actual functional scope; a referral does not turn a non-doctor therapist service into a medical-doctor consultation. [un-cpc-2025]

Fix the actual function/goal, bodily or activity-performance need, health/functional context, task extent, service-user characteristics/support needs, intended quality/deliverable and evaluation endpoint. Applicable domains may concern movement, activity tolerance, self-care or other daily/domestic/work activities, task adaptation and assistive-product use within the qualified physiotherapy/OT function. This is a health-function category, not a requirement that every case use exercises or equipment. WHO rehabilitation is broader than this CPC category; its other professions and interventions are not all imported here. [who-rehabilitation]

Separate medical-doctor evaluation/treatment (93121/93122 or the appropriate inpatient service), nursing (93192), and other separately classified therapies such as speech therapy (93199). A separately supplied qualified physiotherapy/OT component retains its own function; an integrated hospital admission is not another whole physiotherapy output and must replace already-covered component resources. Social rehabilitation/accommodation and vocational rehabilitation with predominant social assistance (933/93411/93412) are distinct; education-dominant vocational services belong to education. A work-related functional OT task is not automatically job-placement/social assistance. Pure sports instruction (92912), non-therapeutic fitness/well-being or massage (97230) is not this service. An actual therapeutic education/self-management task within physiotherapy/OT is not excluded merely because it uses teaching. Review mixed or borderline scope by its actual predominant function and practitioner role. [un-cpc-2025]

Choose service_mode single_session or bounded_course and an exact completed task/function extent for one defined service user. A course includes assessment, planned intervention stages, actual supervised/contact and in-scope independent practice, evaluation, all included visits and actual endpoint. An incomplete course is not a completed whole course; a completed bounded stage can be modelled separately with a new explicit function/interface. Preserve actual duration, assistance, task quality, baseline/end evaluation and failures; completion is delivery, not guaranteed improvement. Minutes, repetitions, exercises, bookings and participant attendance are not automatically reference outputs.

| delivery_route | Actual applicability/extent |
| --- | --- |
| clinic_individual | actual task/function, therapist/user time, devices and shared support |
| group | individual goals/tasks/quality/completion; group event, attendance and completed cases remain distinct; no full shared burden copied to each person |
| home_community | actual home/school/work/community task/environment adaptation; clinician/user trip legs, shared purposes and home resources |
| remote_hybrid | actual phone/video/hybrid task suitability, user support, technical quality, failed/retried/fallback paths; no assumed clinical equivalence with in-person care |
| assistive_product | actual fitting/training and provision/loan; new supply, pre-existing user aids and institutional reusable assets separate |

Home, telephone/video and group routes are documented examples, not a mandate or proof that a particular user/task is suitable. Digital practice depends on the actual health/function issue, user preference/support and delivered quality; retain route-specific professional records. Compare only matched goals, needs, function/extent, quality and course scope. Report an explicit case mix for portfolios rather than an unconditional average physiotherapy service. [nhs-physiotherapy; worldphysio-digital]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.physiotherapeutic-services |
| classification_refs | CPC 3.0 93193; exact |
| covered_products | Full section 1 qualified non-doctor physiotherapy/OT functions across actual settings/delivery routes |
| excluded_products | Independent medical-doctor care/nursing/other classified therapy, social/vocational assistance or pure fitness/education as such, device sale alone and duplicate integrated admission burdens |
| representative_product | One completed user case with fixed function/need/task/quality, actual duration and single-session/bounded-course scope |
| production_route | Assessment/defined goals → actual physiotherapy/OT tasks/support → documented deliverable/evaluation endpoint; actual individual/group/home/remote/assistive routes |
| market_state | Delivered defined health-function service, not an arbitrary exercise/minute/attendance count |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver qualified non-doctor physiotherapy/OT tasks for a defined functional/capability need |
| How much | One completed user case with fixed function/task extent and single-session or bounded-course scope |
| How well | Declare actual professional scope, quality/deliverable, user support and functional evaluation; no assumed equivalent success across needs/routes |
| How long or cycle | Actual start/end, contact and included practice durations, every stage/visit and evaluation endpoint; unobserved independent practice remains explicit |
| reference_flow_link | `therapy_case` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed defined physiotherapeutic service case |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | discipline/qualification; functional goal/health or capability need; user/support stratum; exact task extent; actual quality/deliverable/evaluation; service_mode/durations/all stages/visits; individual/group user-event linkage; clinic/home/community/remote/hybrid route/suitability; endpoint support/device/technical quality; travel/shared purposes; aid ownership; geography/period; supplier R/stages; lifetime allocation/gaps |

Declare every qualifier in metadata. Count property/group supports dimension only, not a service flow; the reference-product UUID remains unresolved until a compatible direct read. No generic conversion maps minutes, group attendees, data traffic, device provision or sessions to a clinically equivalent whole course. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| case_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | cp_case verifies completed matched function/need/task/quality/mode cases N >0; raw output N normalizes to 1 without dividing literal 1 again. |
| native_separation | therapy_case | Native extent | declared native unit | Separate therapist minutes, user contact minutes, group-event duration, clinical completed cases, visits and task extent; attendance/exercises are not completed cases. |
| native_units | all inventory rows | Actual dimension | declared row unit | Count/volume/formulation conversion needs matching item mass, positive density/concentration and basis. Separate AC from DC/charging measurements; kWh-toMJ uses 3.6 once. Vehicle-km is not passenger-km. Digital clock/byte/retention-month conventions match actual R; therapy duration does not infer CPU or data traffic. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Physiotherapy/OT case starts with declared practitioner and user functional need/tasks; patient/pre-existing environment is not newly manufactured per session |
| starting_condition_role | foreground_start |
| product_classification_scope | Full 93193 physiotherapy/OT function by actual profession/task, not all WHO rehabilitation or an entire admission |
| recursive_input_rule | Same-function subcontract components enter once with actual scope/reference, replacing covered resources; no recursive extra complete course/admission |
| upstream_dataset_requirement | Actual equipment/materials/aids, premises/device lifecycle, utilities/cleaning, actual travel/digital and waste-treatment supply |
| disclosure | User goal/need/task, all stages/durations/support, group-individual linkage, route interfaces, aid ownership, shared allocation, actual supplier stages/gaps |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_function | Include actual assessment, task/activity practice, manual/device/environment adaptation, aid fitting/training, evaluation and preparation/documentation support within the declared function. Select by professional scope; do not import entire doctor/nursing/social-assistance services as physiotherapy. | un-cpc-2025; who-rehabilitation |
| boundary_stages | Single-session/bounded-course scope covers all declared stages, actual contact and included independent-home resources. Failed/consumed-cancelled work, standby and fallback paths retain responsibility or residuals, never erased into a false completion rate. | ghg-product-2011 |
| boundary_modes | Actual individual/group, home/community and phone/video paths retain site/user/quality/suitability. Digital delivery can require in-person follow-up or failed-call repeats; it does not automatically eliminate all travel/premises/devices. Compare actual routes with matched function/scope. | nhs-physiotherapy; worldphysio-digital |
| boundary_resources | Include actual materials, relevant device/premises lifetime, preparation/cleaning/disinfection and reuse. New user-provided aids are distinct from pre-existing/loan training aids; no new purchase per session or automatic zero burden for existing assets. Collect actual compatible cleaning/disinfection records. | ghg-product-2011; cdc-reprocessing |
| boundary_routes | Complete purchased transport/digital modules are exclusive with own-operation/expanded resources for the same scope. Record actual outward/return/shared-purpose legs and endpoint/network/processing/storage stages. Waste uses specific material/contamination/recipient; transfer is not onsite elementary release. | ghg-product-2011; who-healthcare-waste-2024 |

## 6. Process Inventory Structure

These small atomic examples are conditional, not a universal clinical kit or a machine-defined category. Specific materials/devices/transport/digital services are author candidates requiring actual function/composition/configuration and direct identity evidence. Add every other actual tool, cleaning agent, consumable, aid, fuel/refrigerant, actual pollutant, digital stage and waste separately. An evidenced physically absent route is not applicable; applicable unmeasured resources stay missing, never zero. A complete purchased leg/service replaces its covered native resources; own-operation or expanded alternatives require their actual specific cards and records.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| therapy | Defined physiotherapy or occupational-therapy case | required | Actual task and row conditions; all routes are not presumed present | foreground_production | per reference flow |
| assets | Actual shared and endpoint assets | conditional | Actual task and row conditions; all routes are not presumed present | foreground_production | per reference flow |
| routes | Actual travel and digital delivery | conditional | Actual task and row conditions; all routes are not presumed present | foreground_production | per reference flow |
| waste | Actual specific waste handoff | conditional | Actual task and row conditions; all routes are not presumed present | foreground_production | per reference flow |

### Process: Defined physiotherapy or occupational-therapy case (`therapy`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`electricity`)

Actual clinic, home-session or digital-endpoint AC supply only; meter equipment/lighting/cleaning/charging and attributed standby by site. Battery/DC energy is not assumed equal to outlet AC and supplier-covered power is not added twice.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Energy / kWh
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility`

###### Tap water for therapy-site cleaning (`water`)

Only actual attributable hygiene/cleaning water; retain site, activity and wastewater destination rather than a universal quantity per appointment.

- Selected flow: Tap water for therapy-site cleaning
- Flow property / unit: Volume / m3
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Ethanol surface disinfectant solution (`ethanol`)

Only this actual device/surface-compatible formulation and concentration; separate solution, active ethanol and wipe consumption. No default concentration or clinical protocol is prescribed.

- Selected flow: Ethanol surface disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Printed paper therapy task sheet (`task_paper`)

Only actual task/adaptation or self-management sheets; record paper mass, printing coverage and reused versus issued copies. Printed exercises are not automatically a completed therapy case.

- Selected flow: Printed paper therapy task sheet
- Flow property / unit: Mass / kg
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Polycaprolactone thermoplastic orthotic sheet (`splint_sheet`)

Only when the actual OT/physiotherapy task includes this material for a fitted aid; record grade, issued/fitted/offcut mass and processing energy. It is not a universal therapy material.

- Selected flow: Polycaprolactone thermoplastic orthotic sheet
- Flow property / unit: Mass / kg
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Aluminium walking frame (`walking_frame`)

Only a product actually supplied/transferred as part of the declared fitting/training case; record actual design and supplier stages. A borrowed/training-stock or pre-existing user device is not another new frame: model its relevant supported use share separately.

- Selected flow: Aluminium walking frame
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Stainless-steel adaptive spoon (`adaptive_spoon`)

Only an aid actually provided for the specified activity-of-daily-living goal; record configuration, fit, supplied quantity and ownership. Reused demonstration tools need actual asset/use allocation rather than repeated purchase.

- Selected flow: Stainless-steel adaptive spoon
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Polypropylene cleaning wipe (`wipe`)

Only the actual disposable wipe; weigh consumed material separately from disinfectant solution and actual waste. Reusable cloths require their own life/laundering scope.

- Selected flow: Polypropylene cleaning wipe
- Flow property / unit: Mass / kg
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

#### Outputs

##### Product flows

###### Completed defined physiotherapeutic service case (`therapy_case`)

One completed qualified-practitioner physiotherapy/OT case for one defined service user/function/need/task/quality and single-session or bounded-course scope; group attendance alone is not this output.

- Selected flow: Completed defined physiotherapeutic service case
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_case`

### Process: Actual shared and endpoint assets (`assets`)

#### Inputs

##### Product flows

###### Therapy treatment plinth (`plinth`)

Only the actual configuration used; retain full-life manufacturing/repair/retirement allocation, use/idle responsibility and separate real cleaning, without a default lifetime.

- Selected flow: Therapy treatment plinth
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Rehabilitation exercise ergometer (`ergometer`)

Only where the actual functional task uses this device; retain configuration, measured operating time/load and lifetime driver. It does not define the whole physiotherapy/OT category.

- Selected flow: Rehabilitation exercise ergometer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Reusable polyurethane therapy mat (`mat`)

Only for the actual mat material/design; distinguish lifetime manufacturing equivalents, in-use stock and actual physical retirement, with its compatible cleaning route.

- Selected flow: Reusable polyurethane therapy mat
- Flow property / unit: Mass / kg
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Therapy service premises (`premises`)

Only actual attributable premises use with supported occupied area-time and full-life closure; home/remote service does not automatically receive a whole clinic footprint or free household space.

- Selected flow: Therapy service premises
- Flow property / unit: Area / m2
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Tablet computer (`tablet`)

Only actual clinician or service-user endpoints within scope; retain owner/configuration, actual use and lifetime allocation separately. Existing equipment is not zero burden or a new purchase for each call.

- Selected flow: Tablet computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

### Process: Actual travel and digital delivery (`routes`)

#### Inputs

##### Product flows

###### Passenger car transport service (`car_transport`)

Only an actual complete purchased transport leg, such as a home-visit journey, matching the provider native reference/occupancy/stages. Own-operation fuel, vehicle and emissions for that same leg are an exclusive alternative requiring their own specific records/exchanges, not extra to this service.

- Selected flow: Passenger car transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`

###### IP data transmission service (`network`)

Only actual in-scope traffic with declared byte convention, both-direction/retry accounting and network stages. A participant-minute or nominal bitrate is not a measured GB and covered hosted-network traffic is not counted twice.

- Selected flow: IP data transmission service
- Flow property / unit: Data / GB
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

###### Videoconference media processing service (`video_processing`)

Only actual hosted meeting processing at specified concurrent capacity/quality and supplier wall-clock reference. CPU/core time is a different native quantity and cannot be inferred from therapy duration; unknown matching support stays a gap.

- Selected flow: Videoconference media processing service
- Flow property / unit: Hosted meeting time / h
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

###### Cloud data storage service (`storage`)

Only records actually retained within declared service responsibility; preserve stored-byte/time trajectory, provider byte/month definition and retention endpoint. No generic thirty-day month or automatic forever/zero storage.

- Selected flow: Cloud data storage service
- Flow property / unit: Data-time / GB-month
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_digital`

### Process: Actual specific waste handoff (`waste`)

#### Outputs

##### Waste flows

###### Discarded paper therapy task sheet (`waste_paper`)

Only actual discarded paper with privacy/contamination and recipient/recycling/disposal specified; issued material retained by users is not immediate clinic waste.

- Selected flow: Discarded paper therapy task sheet
- Flow property / unit: Mass / kg
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Used polypropylene cleaning wipe (`used_wipe`)

Record actual contaminated wipe mass and retained liquid separately from dry polymer/composition where required; trace the actual recipient, not an assumed medical-waste intensity.

- Selected flow: Used polypropylene cleaning wipe
- Flow property / unit: Mass / kg
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Polycaprolactone orthotic-sheet offcut (`splint_offcut`)

Only actual discarded offcuts from the specified aid fabrication; distinguish reusable returned stock, fitted product and actual disposal/recycling.

- Selected flow: Polycaprolactone orthotic-sheet offcut
- Flow property / unit: Mass / kg
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Therapy-site cleaning wastewater for treatment (`wastewater`)

Only actual attributable discharge, with cleaning-chemical composition and destination; a treatment transfer is not an elementary environmental release and segregated liquids are not counted twice.

- Selected flow: Therapy-site cleaning wastewater for treatment
- Flow property / unit: Volume / m3
- Amount rule: Produce the raw native cohort total from matched-case originals; allocate only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_group | Assign direct supplies/contact to user-events first. Allocate unassigned shared room/device/therapist-support/group/fallback pools with supported actual drivers, preserving all participants and other strata. Attendance is not completion; never copy the complete group burden to each person. Equal division needs actual equal-load evidence, not automatic headcount. | ghg-product-2011 |
| allocation_route | Home/user trips retain actual leg routes, outward/return/shared purposes and failed-visit responsibility; all beneficiaries plus residuals conserve totals, with no full tour added per case. Digital shared meetings/network/processing/retention similarly avoid stage duplication; clinical headcount does not multiply host processing time without evidence. | ghg-product-2011 |
| allocation_lifetime | Manufacturing equivalents differ from purchases/opening in-use stock/current physical retirement. Persistent ledgers cover all users/periods, idle/reserved/early-retirement responsibility and uncertain future life, retaining revisions/remaining shares and closure to 1. Native already-per-use lifecycle service and expanded assets are exclusive. | ghg-product-2011 |
| allocation_scope | Clinical components, loan aids, new user-supplied products, complete modules and expanded stages replace actual coverage without duplicate manufacture/energy/network/transport/treatment; recovery gives no automatic credit. | ghg-product-2011; who-healthcare-waste-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | therapy | therapy_case | User-function case/event ledger | anonymous user; discipline/qualification; health/function need/goal/task extent; session/course mode; baseline/endpoint/quality/deliverable; all stages/durations and practice observation; group attendance versus individual completion linkage; route suitability/support; failed/cancelled/fallback; complete N | Verify actual completed professional delivery rather than booking/exercise/attendance; preserve group events, individual goals/completion, incomplete courses and other strata separately. | Item(s); min; h; native task units | each case/stage, group event, leg or digital interval | complete matched cohort and declared support/retention period | actual provider/user sites and supplier scope | per reference flow | original professional/measurement/route/digital logs, complete denominators, scope/conservation evidence |
| cp_utility | therapy | electricity | Site/device meter ledger | raw AC kWh; site/geography/voltage/mix; devices/cleaning/charging; DC records or measured charging relationship; load/standby; cohort/all-user drivers; supplier R/function/quality/stages/version | Measure actual outlet supply boundaries and keep home/user endpoints distinct from clinic; direct/supplier-covered power is not allocated again. | kWh | each case/stage, group event, leg or digital interval | complete matched cohort and declared support/retention period | actual provider/user sites and supplier scope | per reference flow | original professional/measurement/route/digital logs, complete denominators, scope/conservation evidence |
| cp_material | therapy | water; ethanol; task_paper; splint_sheet; walking_frame; adaptive_spoon; wipe | Specific material/aid ledger | specific product/composition/concentration; mass/volume/count/item mass/density; external receipts/opening/closing unused stock/returns/transfers or issues/internal returns; fitting/issued/loan ownership; packaging/loss; supplier R/unit/function/quality/stages/version | Purchases are not use; internal returns in closing stock are not subtracted again. Separate new product provision from pre-existing/loan use and cleaning formulation/ingredient/wipe. | kg; m3; Item(s) | each case/stage, group event, leg or digital interval | complete matched cohort and declared support/retention period | actual provider/user sites and supplier scope | per reference flow | original professional/measurement/route/digital logs, complete denominators, scope/conservation evidence |
| cp_travel | routes | car_transport | Actual travel-leg ledger | leg start/end/distance; vehicle service/occupancy/capacity; outward/return/empty/detour; visit/user/purpose; shared non-therapy purposes and failed/cancelled work; direct/shared legs; complete-purchased versus own-stage choice; actual supplier R/unit/function/quality/coverage | Reconcile actual routes/all beneficiary purposes including empty returns/failures. Complete purchased legs and own resources are exclusive; no unsupported vehicle/passenger-km conversion. | vehicle-km; actual occupancy/native alternatives separately | each case/stage, group event, leg or digital interval | complete matched cohort and declared support/retention period | actual provider/user sites and supplier scope | per reference flow | original professional/measurement/route/digital logs, complete denominators, scope/conservation evidence |
| cp_digital | routes | network; video_processing; storage | Digital-stage native usage ledger | user/meeting event time/concurrency/quality; completed/failed/retry/in-person fallback; supplier processing clock wall/core; canonical traffic boundary bytes/directions/retries and GB/GiB convention; stored-byte/time trajectory/month definition/retention/deletion; endpoint/network/processing/storage coverage; actual R/unit/capacity/stages/version | Use actual native logs; therapy minutes do not infer CPU/bitrate traffic. Do not add the same packet observed at multiple endpoints; remove covered stages. Unknown supplier reference/retention remains a gap. | GB; hosted meeting h; GB-month; actual other clocks separate | each case/stage, group event, leg or digital interval | complete matched cohort and declared support/retention period | actual provider/user sites and supplier scope | per reference flow | original professional/measurement/route/digital logs, complete denominators, scope/conservation evidence |
| cp_waste | waste | waste_paper; used_wipe; splint_offcut; wastewater | Specific waste/recipient ledger | actual composition/contamination; raw mass/volume/tare; reuse return versus disposal; user-retained paper; wipe liquid/dry polymer; fitted/offcut sheet; recipient/transport/treatment; supplier treatment R/unit/stages | Measure each segregated stream and recipient tickets; unused stock is not waste and treatment transfer is not onsite release. Reconcile actual asset retirement separately against lifetime-stage coverage. | kg; m3 | each case/stage, group event, leg or digital interval | complete matched cohort and declared support/retention period | actual provider/user sites and supplier scope | per reference flow | original professional/measurement/route/digital logs, complete denominators, scope/conservation evidence |
| cp_supplier | therapy | supplier-backed exchanges in therapy | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for therapy. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_assets | assets | supplier-backed exchanges in assets | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for assets. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_routes | routes | supplier-backed exchanges in routes | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for routes. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_waste | waste | supplier-backed exchanges in waste | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for waste. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_asset_therapy | therapy | asset use and shared lifetime drivers in therapy | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for therapy. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset | assets | plinth; ergometer; mat; premises; tablet | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for assets. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_routes | routes | asset use and shared lifetime drivers in routes | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for routes. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_waste | waste | asset use and shared lifetime drivers in waste | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all N unit and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for waste. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |

### Calculation Rules

These are authored operational methods, not clinical dose/duration or literature intensity defaults. Produce native raw totals for all N matched completed individual functional cases. native_pool attributes only unassigned shared pools; direct/already assigned quantities have no overlapping pool. supplier_native scales attributed A by actual positive R and matched stages; service_normalization alone divides native A and each raw supplier vector by N once. Previously per-case data either restore a matching raw cohort or remain a separate N=1 calculation, never both. Retain linked supply or expand its covered inventory without duplication.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_normalization | all inventory rows | For every non-reference row normalized exchange = A / N with finite A >=0 and positive actual completed-unit count N in one fixed mode/function/native-extent stratum. Raw service output is N Item(s), normalized output 1 Item(s); never divide literal 1 again. This is the sole division by N. | cp_case; A; N | exchange per reference flow | ghg-product-2011 |
| native_pool | all inventory rows except therapy_case | A = raw direct cohort total + pool P × cohort driver D / all-user driver T when a shared pool is allocated. D sums matched workload over all N units, T covers all users plus assigned idle/QC/failed/cancelled work in the same place/period. Remove direct assignments from P first; require finite nonnegative terms, T >0 and 0 <= D <= T. If no overlapping pool exists, set P=0 and A=direct total without evaluating D/T. Allocations plus residuals conserve each pool; no normalization here. | cp_case; each native protocol; P; D; T | attributed raw cohort total A | ghg-product-2011 |
| supplier_native | all inventory rows | Whenever importing a supplier inventory vector V_R, record its actual finite positive reference amount R, unit/property, reference flow/function, native extent, quality/state, technology/configuration, geography/period/version and covered life stages. Match these to raw cohort native demand q_native, finite and nonnegative; q_native is the attributed raw native amount A from native_pool; after a documented compatible unit conversion, raw cohort inventory = (q_native / R) × V_R. No assumption R=1 and no fee/function substitution is allowed. This is upstream vector scaling, not division by service count N; service_normalization alone divides the resulting raw cohort inventory by N. Choose either a complete-lifecycle supplier inventory for its declared scope or disjoint stage inventories whose combined coverage is documented; omit duplicate explicit stages/flows. Choose either native_service representation with its true supplier service flow/quantity and already allocated lifetime coverage, or expanded_lifetime physical-asset representation from asset_native. These are exclusive for the same scope: do not divide a per-use service inventory by lifetime again, or apply a service reference to a physical asset card. A native service replacement needs its own exact service exchange and removes covered asset/resources. Unknown R, unit/function/quality or stage coverage is an unresolved supplier input. | cp_supplier; cp_supplier_assets; cp_supplier_routes; cp_supplier_waste; applicable native protocols; q_native; R; V_R | raw cohort supplier inventory vector |  |
| stock_formulation | water; ethanol; task_paper; splint_sheet; walking_frame; adaptive_spoon; wipe | For each specific product raw cohort consumption = opening attributable stock + external receipts - closing usable stock - usable external returns/transfers out. Internal returns already in closing stock are not subtracted again. Alternatively use reconciled issues - usable returns to the same stock; never add both methods. Reconcile consumption to administered/analytical use, opened-unused loss, waste and other evidenced destinations. Volume × positive matching density gives mass. Active ingredient/solute mass = formulation mass × supported mass fraction, or volume × mass-per-volume concentration with compatible units; fractions within 0–1. Do not duplicate full-formulation packaging with explicit bag/packaging rows. | cp_material; stock/issue/destination records | raw cohort product consumption and separate ingredient quantity |  |
| asset_native | plinth; ergometer; mat; premises; tablet | Only for expanded_lifetime representation, raw cohort physical asset quantity q_asset = actual asset quantity Q_asset × sum of matched lifetime-use drivers over all N units / supported whole-life driver L. Q_asset is the actual asset quantity and is distinct from supplier reference R. Require finite nonnegative quantities, L >0, matching configuration/driver units and cross-beneficiary fractions <=1. Use occupied area-time for buildings and supported operating-use/cycle drivers for devices, with idle/reserved responsibility and uncertain future use recorded. Pass q_asset first to native_pool as a direct native quantity without an overlapping asset pool; after attribution, supplier_native scales a matching physical-asset supplier vector by resulting A / R, never by asset quantity alone unless documented R=1. Choose complete lifecycle or non-overlapping stage coverage; never combine with an already lifetime-allocated native service for the same scope. This rule produces only unnormalized physical q_asset, not an already scaled supplier vector. After attribution and supplier-vector scaling, service_normalization divides each respective raw quantity by N once. | cp_asset_therapy; cp_asset; cp_asset_routes; cp_asset_waste; cp_supplier; cp_supplier_assets; cp_supplier_routes; cp_supplier_waste; Q_asset; all cohort drivers; L; R; V_R | raw cohort physical-asset quantity and matched scaled inventory |  |
| lifetime_close | plinth; ergometer; mat; premises; tablet | For each asset and inventory-scope ledger, reconcile sum of all booked beneficiary fractions plus explicit remaining fraction =1 at each revision. Include all users, periods, idle/reserved-capacity responsibility and early-retirement/unfulfilled-use responsibility; a fraction is not erased because no completed service received it. Preserve original denominators, assumptions, dated revisions, previously booked fractions and linked adjustments; never silently overwrite history or restart the asset. At actual lifetime closure, remaining fraction must be zero only after a documented consistent assignment to actual responsible beneficiaries/residual accounts, with no overlap and a closed total of 1. Until then retain the explicit remaining fraction and do not claim complete lifetime allocation. Revised life estimates must reconcile prior booking and future/residual responsibility rather than rescale history invisibly. | cp_asset_therapy; cp_asset; cp_asset_routes; cp_asset_waste; original/revised lifetime ledgers; all beneficiaries; residual accounts | auditable lifetime closure or explicit remaining share |  |
| group_native | all inventory rows | Retain each group event actual total load and all user-function strata. Direct materials/contact stay with users; share only unassigned pools using supported load-time/area-use/actual-support drivers with all shares plus residuals conserved, then sum raw quantities for completed matched user cases. Do not copy the whole event to each person, count attendance as completion or mix unlike goal/quality strata in N. Incomplete/failed/idle/fallback work retains explicit responsibility. | cp_case; applicable native protocols; group/all-user drivers | attributed raw cohort quantities or explicit residual | ghg-product-2011 |
| travel_native | car_transport | From actual leg distances and all visit/other-purpose ledgers, raw cohort transport = directly assigned vehicle-km + unassigned shared-tour vehicle-km × supported cohort driver / all-beneficiary driver, with positive denominator and conserved fractions/residuals. Count outward/empty-return/detour/failure once; assigned legs are not shared again. Scale complete purchased service with matching vehicle-km R. Own operation replaces it with actual fuel-specific consumption, vehicle lifetime and species releases/exchanges/methods, not an added purchased module. The car service is a conditional example; every other actual mode needs its own exact exchange/reference, with no car proxy for a bus, rail, cycle or walking route. Passenger-km needs actual occupancy/same-leg functional evidence, never assumed one-person-car or clinical-case count as passenger distance. | cp_travel; actual leg/purpose/occupancy records; cp_supplier; cp_supplier_assets; cp_supplier_routes; cp_supplier_waste | raw cohort matched native transport quantity |  |
| digital_native | network; video_processing; storage | Network quantity uses actual byte logs at one canonical boundary and the declared GB convention; directions/retries follow supplier scope and duplicate packet observations at several endpoints are not added. Hosted processing uses matching actual event wall-clock, concurrent capacity/quality/stages, not CPU inferred from therapy minutes/headcount. A core-time or participant-minute supplier reference requires its matching service and actually measured quantity, not unsupported conversion. Storage is the integral of actual retained bytes over time, converted with provider byte/month conventions and explicit retention/deletion/future unobserved responsibility; no default thirty-day month or zero retention. Scale each stage by actual positive R; remove network/processing/storage/endpoint stages already in a complete hosted module. Allocate only unassigned shares and normalize once. | cp_digital; actual usage/clock/byte-time records; cp_supplier; cp_supplier_assets; cp_supplier_routes; cp_supplier_waste | raw cohort stage-specific native digital quantities/matched vectors |  |
| conversion_native | water; ethanol; task_paper; splint_sheet; walking_frame; adaptive_spoon; wipe | Volume × matching positive density gives raw mass; count × supported matching-configuration item mass; ingredient mass equals actual formulation mass × supported mass fraction or volume × matching mass-per-volume concentration, with consistent units and fractions 0–1. Provided aids use actual transferred quantities and matched R, not clinical sessions as new supply. Loan/pre-existing aids use actual lifetime/use representation rather than another whole new product. | cp_material; measurement/composition/ownership; cp_supplier; cp_supplier_assets; cp_supplier_routes; cp_supplier_waste | raw cohort compatible native material quantities |  |
| waste_native | waste_paper; used_wipe; splint_offcut; wastewater | Reconcile actual tare-corrected raw mass/volume with issues, usable returns, user retention, fitted/offcut material and actual waste recipients. Keep dry material/residual liquid/contamination distinct; segregated liquid is not also mixed wastewater and treatment-module emissions are not duplicate onsite releases. Recovery gives no automatic avoided-production credit. | cp_waste; cp_material; recipient/treatment evidence | raw cohort specific waste quantities | who-healthcare-waste-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | therapy_case | Verify actual qualification, user functional need/goal/task/duration/quality/endpoint and individual/group-event/denominator linkage. Disclose unobserved practice/incomplete courses; clinical counts do not imply success. | cp_case; un-cpc-2025 |
| quality_route | all inventory rows | Retain actual site/group/home/remote records and suitability/support. No full leg/meeting copied per person; match actual supplier unit/capacity/clock/bytes/retention/stages and retain unknowns. | cp_travel; cp_digital; worldphysio-digital |
| quality_life | all inventory rows | Preserve native→attribution→q/R→single normalization, actual device/reuse cleaning, lifetime revisions/remaining shares and separate physical retirement. Trace geography/period/coverage with no default intensity or free existing device. | cp_supplier; cp_supplier_assets; cp_supplier_routes; cp_supplier_waste; cp_asset_therapy; cp_asset; cp_asset_routes; cp_asset_waste; actual records |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_scope | Verify actual qualified non-doctor physiotherapy/ergotherapy/OT function and section 1 boundaries with doctor care, nursing, other therapy, social/vocational assistance and pure fitness/education; broad WHO rehabilitation does not establish CPC coverage. | un-cpc-2025 |
| validate_reference | Require all qualifiers, one unique therapy_case output of 1 Item(s), N >0 and matching goal/need/function/task/quality/mode. Exercises/minutes/attendance/bookings are not equivalent cases; incomplete courses cannot count as complete. | ghg-product-2011 |
| validate_conservation | No shared fraction on direct/already assigned totals, no full group/leg/meeting per person and allocations plus residuals conserve totals. Match positive R/unit/function/capacity/quality/stages; complete/split and native-service/expanded-lifetime representations are exclusive. Divide by N once with preserved lifetime revisions/closure. | ghg-product-2011 |
| validate_routes | Complete purchased transport excludes own same-leg resources; AC/DC need support, canonical network boundaries/processing clocks/retention units are not guessed from therapy duration. New aid supply is not inflated by repeated sessions; pre-existing/loan use is not zero burden. | actual route and supplier records |
| validate_gaps | Verify actual conditions, identity/property/unit, supplier stages and cleaning/waste destinations per atomic row. Unverified identity/applicable unmeasured resources remain gaps, preventing scientific-approval, actual-inventory-completeness or publication claims. | who-healthcare-waste-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground physiotherapy/OT case inventory for fixed qualified-practitioner/user-function/need/task/quality scope |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Defined service/component only where function/need/task/quality/mode/route scope matches, with covered burdens removed from parent |
| excluded_use | Universal rehabilitation proxy, exercise/minute/attendance equivalence, incomplete-course completion, unsupported remote savings/clinical equivalence or duplicate supply stages |
| required_metadata | All qualifiers, actual qualification/goals/evaluation, user/group linkage, stages/durations, travel/digital native measurement, supplier R/stages and device ownership/lifetime |
| required_quality_disclosure | Measured/unobserved scope, strata, UUID/property/unit status, route/digital quality, shared allocation, lifetime remaining/revisions, support coverage, actual waste/uncertainty |
| update_trigger | Material changes in functional need/task/quality/mode/route, stages, device supply, travel/digital service or treatment responsibility |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 505–512 and 532;93193, 93119, 93199, 93411/93412, 92912, 97230. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full physiotherapy/OT/provider scope and adjacent boundaries; reference strata/equations are authored methods |
| who-rehabilitation | official_guidance | WHO Rehabilitation (22 April 2024), Overview and settings/workforce. https://www.who.int/news-room/fact-sheets/detail/rehabilitation (retrieved 2026-12-09) | Individual functional goals, task/environment/aids/settings context; not all WHO rehabilitation mapped to 93193 |
| nhs-physiotherapy | official_guidance | NHS Physiotherapy (reviewed 3 April 2025), How to get physiotherapy; What happens during physiotherapy. https://www.nhs.uk/tests-and-treatments/physiotherapy/ (retrieved 2026-12-09) | Home/group/phone/video and assessment context, no UK payment/eligibility transfer, clinical parameters or universal route equivalence |
| worldphysio-digital | official_guidance | World Physiotherapy/INPTRA Digital Physical Therapy Practice Task Force Report (cover 15 May 2019; official served file 2021), printed pp. 4–7, 13, 19. https://world.physio/sites/default/files/2021-06/digital-practice-report-2021-FINAL.pdf | Digital task suitability/user support/professional scope/quality context; not current global regulation, automatic OT equivalence or network-energy factors |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), printed pp. 28, 31, 36, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service/shared-attribution principles, GHG only; device/digital/travel equations and capital closure are authored methods, not all-impact/intensity factors |
| cdc-reprocessing | official_guidance | CDC Recommendations for Disinfection and Sterilization in Healthcare Facilities (7 December 2023), cleaning and noncritical device/surface context. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html | Actual device-compatible cleaning/disinfection records, no default formulation/concentration/per-session amount |
| who-healthcare-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste and Environmental and climate impact. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Actual contamination/recipient/treatment context, no institutional average waste fraction |
