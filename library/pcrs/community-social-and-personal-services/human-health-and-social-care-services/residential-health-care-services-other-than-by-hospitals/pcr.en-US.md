---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.residential-health-care-services-other-than-by-hospitals
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Residential health-care services other than by hospitals

## 1. Scope and Applicability

This PCR covers the full combined accommodation and medical-service category provided without supervision by a medical doctor located on the premises. It is not restricted to one disease, age group, facility name, provider, brand, device or nationally named institution. Verify the actual accommodation, medical function, resident needs, delivery quality and supervisory arrangements. A residential name or an isolated task does not establish this combined product. [un-cpc-2025]

Distinguish hospital inpatient accommodation/medical services under medical-doctor direction (9311), ordinary round-the-clock residential personal care for elderly/young disabled/adult disabled persons (93221–93223), and the specifically described mental-health/substance-use/other social services with accommodation (93301–93304). Routine medicine-taking assistance does not by itself reclassify personal/social residential care as this combined medical product. Pure accommodation and outpatient/visiting medical consultations, without the combined residential medical function, are separate services. Classify actual mixed functions and interfaces rather than assigning every resident with a diagnosis to 93210. [un-cpc-2025]

Collect where doctors are physically located, actual supervisory/directional responsibilities and periods, non-doctor practitioner scope, prescriptions/referrals, visits/remote contacts and service-provider accountability. The UN wording does not give a visit-frequency, telemedicine or on-call threshold. Do not invent one: a remote/visiting doctor label alone neither establishes nor disproves this category. On-premises medical-doctor supervision, mixed arrangements or unclear responsibility require a documented classification review; do not silently split intervals to manufacture eligibility or convert an entire admission into 93210.

Actual medical functions may include the resident's evidenced nursing/monitoring, condition management, medication or wound/device support and appropriate continuing/recovery needs within the provider's scope. Accommodation support can include personal assistance, meals, cleaning, laundry and aids. The actual combination and quality must be declared; it is neither a mandatory clinical kit nor a guarantee of a health outcome. NHS care-home descriptions support examples of differing personal/nursing needs and daily support, not a global CPC equivalence, minimum staffing level, age restriction or UK entitlement rule. [nhs-carehomes]

Stratify actual resident medical/functional need, assistance/dependency, medical tasks/availability/monitoring, accommodation/support extent, delivered safety/quality, diet/feeding route, isolation/reprocessing where actual, equipment/aid ownership and observation period. A change in medical/support function or quality creates a new stratum; aggregate portfolios only with explicit weights and stratum results. Resident hours, admissions, occupied beds, available/empty/reserved beds, staff hours, clinical task counts, nights and calendar billing days are not equivalent outputs.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.residential-health-care-services-other-than-by-hospitals |
| classification_refs | CPC 3.0 93210; exact |
| covered_products | Full combined accommodation and medical services without supervision by an on-premises medical doctor, across actual residents/providers/routes |
| excluded_products | Doctor-directed hospital inpatient care, ordinary personal/social residential care as such, pure accommodation or outpatient care alone, device sale alone and duplicate parent/component services |
| representative_product | One actual elapsed hour for one resident with fixed medical/support needs, combined function, quality and supervisory scope |
| production_route | Verify combined function/supervision → resident-time and care/support delivery → actual accommodation/medical tasks/food/cleaning/laundry/aid use → documented service interval and destinations |
| market_state | Actually delivered defined combined residential medical care, not a booking, occupied-bed count alone or arbitrary staff/task hour |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide combined accommodation and defined medical/support service without supervision by a medical doctor located on premises |
| How much | One elapsed hour of the defined service for one resident in one matched need/function/quality stratum |
| How well | Actual medical/assistance requirements, practitioner scope, delivered availability/tasks/monitoring, accommodation/diet/support and quality evidence |
| How long or cycle | Actual eligible start/end and changes/transfers/partial intervals, including declared continuous availability and support; no assumed full billing day |
| reference_flow_link | `resident_hour` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Defined residential health-care service for one resident |
| Reference flow property | Time / Duration (h) `8f403f24-ce42-5081-a667-f8af0b830254` |
| Reference unit group | Units of time `6a7100d5-6bfe-5fc4-90ca-ff048fe9cf4e` |
| Reference unit | h |
| Required qualifiers | combined accommodation/medical function; on-premises doctor location/supervision evidence and classification review of ambiguity; actual resident health/functional/assistance need; medical tasks/availability/monitoring and practitioner scope; accommodation/personal support/diet/feeding/quality; actual resident start/end/presence/leave/transfer/partial intervals; staff/task/occupied/reserved/vacant ledgers; aid ownership; geography/period; supplier R/stages; lifetime/allocation/residual responsibility |

Declare every qualifier in metadata. The technical duration property measures service time only after one resident and its function/quality are fixed; it is not a residential-service product identity. The reference-product UUID remains unresolved. One physical day equals 24 h as a unit conversion, not a prescribed care day or conversion from a billed day, staff shift or available bed into equivalent resident care. Use actual elapsed timestamps, including clock/timezone changes. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| resident_time | reference product | Time / Duration (h) `8f403f24-ce42-5081-a667-f8af0b830254` | h | cp_resident verifies total actually delivered matched resident-service duration H >0; raw output H h normalizes to 1 h without dividing literal 1 again. |
| native_separation | resident_hour | Actual resident duration | h | Eligible resident-time is distinct from admission/bed/staff/task/calendar counts; sleeping intervals can deliver declared continuous care availability without one clinical task each hour. Temporary absence/reserved capacity is not automatically occupied resident output. |
| native_units | all inventory rows | Actual dimension | declared row unit | Match actual positive item mass/density/concentration, dry versus wet linen/food/waste and heat quality; kWh-toMJ uses 3.6 once at matching AC boundary. No generic diet, staff-time or laundry kg per resident-hour. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual resident interval starts with combined accommodation/medical needs and verified supervisory interface; resident/pre-existing aid is not newly manufactured each interval |
| starting_condition_role | foreground_start |
| product_classification_scope | Full 93210 combined product, no on-premises medical-doctor supervision; classification follows actual function and facts |
| recursive_input_rule | Exactly scoped outsourced medical/support modules replace covered native resources once; no second complete residential/hospital output |
| upstream_dataset_requirement | Actual clinical/support materials, food, utilities, reusable linen/aids/device/premises lifecycle, actual laundering/cooling and waste treatment |
| disclosure | Resident need/function/quality/supervision, actual elapsed occupancy/leave/reservation, support/task/staff scope, source stocks, supplier stages, whole-life and unassigned/residual responsibility |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_function | Include the actual combined residential medical/support function and declared availability, not only one nursing task or a hotel room. Separate hospital/ordinary personal/social care/outpatient interfaces using actual accountability; unclear supervision remains reviewable. | un-cpc-2025; nhs-carehomes |
| boundary_support | Include actual meals/feeding, bathing/toileting/personal assistance, cleaning, laundry, care coordination/medical supplies and relevant aids/building/utilities. Actual clinical formulations, oxygen or other gases, enteral feeds, PPE, sharps, fuel/transport/digital services and emissions not represented below require their own specific additions; no universal recipe or default staffing/dose. | nhs-carehomes; cdc-reprocessing; cdc-environment |
| boundary_interval | Include admission/discharge preparation, turnover/cleaning, shared/standby/reserved and consumed-failed support by documented responsibility, while eligible output follows actual resident function/time. Transfer to hospital/leave does not automatically create concurrent whole output here; retain reservation/empty-capacity resource responsibility separately. | ghg-product-2011 |
| boundary_supply | Complete purchased laundry/meal/heat/medical modules and own-operation expanded resources are exclusive for the same scope. Food/linen, reusable equipment, unused stocks, internal returns/reuse and actual retirement are distinguished; no automatic free pre-existing asset or new manufacture each wash/resident. | ghg-product-2011; cdc-environment |
| boundary_destinations | Actual formulation/body retention/excreta, food residues, contaminated materials and waste recipients are traced. A waste/sewer transfer is not onsite environmental release; no default infectious classification, recovery credit or hospital waste fraction. | who-healthcare-waste-2024 |

## 6. Process Inventory Structure

These conditional specific atomic candidates are the smallest useful inventory examples, not a complete formulary/menu or prescribed residential kit. Each actual product/function/composition/configuration and supplier identity must be confirmed; UN/NHS/CDC/WHO context does not verify these candidate dataset identities or universal quantities. Add all other actual specific clinical medicines/gases/feeding products/devices, food ingredients/packaging, owned laundry/cleaning resources, fuels/refrigerants/transport/digital stages, species releases and wastes. A physically absent evidenced route is not applicable; applicable unmeasured resources remain gaps. Do not substitute the example rice menu, wheelchair or refrigerant for unlike actual functions.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| care | Defined combined residential health care | required | Actual function and individual row conditions | foreground_production | per reference flow |
| food | Actual resident food preparation | conditional | Actual ingredient route, not a universal diet | foreground_production | per reference flow |
| laundry | Actual purchased linen laundering | conditional | Complete supplied cotton-linen route only | foreground_production | per reference flow |
| assets | Actual reusable care/support assets | conditional | Actual ownership/configuration and lifetime representation | foreground_production | per reference flow |
| cooling | Actual substance-specific cooling circuit | conditional | Actual HFC-134a equipment only | foreground_production | per reference flow |
| waste | Actual specific waste handoff | conditional | Actual material/contamination and recipient | foreground_production | per reference flow |

### Process: Defined combined residential health care (`care`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`electricity`)

Actual point-use AC for resident medical/support equipment, rooms, cooking, cleaning and attributable shared/standby operation; convert measured kWh once and remove supplier-covered stages. No voltage, supplier or mix inferred.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility`

###### District heat supply (`heat`)

Only actual externally delivered heat measured at its supply interface; actual temperature/quality and R must match. Onsite boiler/heater operation instead uses separate actual fuel/utility/assets and species releases, not another complete purchased heat module.

- Selected flow: District heat supply
- Flow property / unit: Energy / MJ
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility`

###### Tap water for residential health care (`water`)

Actual supplied personal care, cleaning, food preparation and owned utility water; recirculation is not fresh supply. Other medical/drinking/purified water qualities require their own actual identities.

- Selected flow: Tap water for residential health care
- Flow property / unit: Volume / m3
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Sterile cotton gauze dressing (`gauze`)

Only actual cotton dressing for the specified medical task; formulation/packaging/sterility scope confirmed by actual records. No wound-care or per-resident requirement.

- Selected flow: Sterile cotton gauze dressing
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Sodium chloride irrigation solution (`saline`)

Conditional actual irrigation formulation/concentration and task, not an assumed IV drug or universal concentration. Full solution, active salt, container and unused residue stay separate.

- Selected flow: Sodium chloride irrigation solution
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

###### Cellulose-polyacrylate continence pad (`pad`)

One actual specified composite pad product; record size, dry composition/item mass and use/return/waste. Not a category for all continence products or a mandatory care kit.

- Selected flow: Cellulose-polyacrylate continence pad
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_material`

#### Outputs

##### Product flows

###### Defined residential health-care service for one resident (`resident_hour`)

One elapsed hour of actually delivered combined accommodation and medical service for one matched resident-need/quality/function stratum, without supervision by a medical doctor located on premises. Raw cohort output H h, normalized output 1 h. Staff/task/bed hours are not this output.

- Selected flow: Defined residential health-care service for one resident
- Flow property / unit: Time / Duration (h) / h
- Amount rule: 1 h
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_resident`

### Process: Actual resident food preparation (`food`)

#### Inputs

##### Product flows

###### Milled rice (`rice`)

Only actual dry milled-rice ingredient for an evidenced resident menu; raw/cooked masses and cooking water differ. Other diets/ingredients/enteral feeds need their own actual rows.

- Selected flow: Milled rice
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food`

### Process: Actual purchased linen laundering (`laundry`)

#### Inputs

##### Product flows

###### Cotton bed-linen laundering service (`laundry_service`)

Only a complete purchased laundering service for the declared cotton-bed-linen function, hygiene quality and dry-soiled inlet reference. Match actual R/stages/transport; do not add covered wash/dry utilities, chemicals or machines again. Actual onsite operation replaces this service with its specific resources.

- Selected flow: Cotton bed-linen laundering service
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_laundry`

### Process: Actual reusable care/support assets (`assets`)

#### Inputs

##### Product flows

###### Reusable cotton bedsheet (`sheet`)

Actual cotton sheet configuration/use cycles, dry mass, repairs/loss/retirement and whole-life driver; laundry return is reuse, not new manufacture. Actual supplier R and exclusive native-service versus expanded-lifetime stages required.

- Selected flow: Reusable cotton bedsheet
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Electric adjustable care bed (`bed`)

Only actual care-bed configuration including its covered components; no whole new bed per resident interval, and actual operational energy is separate unless supplier-covered. Actual supplier R and exclusive native-service versus expanded-lifetime stages required.

- Selected flow: Electric adjustable care bed
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Manual wheelchair (`wheelchair`)

Only actual manual wheelchair use/provision and ownership: institutional reusable/loan assets differ from newly transferred user products and pre-existing resident aids. Actual supplier R and exclusive native-service versus expanded-lifetime stages required.

- Selected flow: Manual wheelchair
- Flow property / unit: Number of items / Item(s)
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`

###### Residential health-care premises (`premises`)

Actual room/shared-support area, adaptation and whole-life area-time ledger; occupied, reserved and vacant capacity responsibilities retained. Actual supplier R and exclusive native-service versus expanded-lifetime stages required.

- Selected flow: Residential health-care premises
- Flow property / unit: Area / m2
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_circuit`

### Process: Actual specific waste handoff (`waste`)

#### Outputs

##### Waste flows

###### Discarded cooked rice (`rice_waste`)

Actual discarded rice with water state and recipient; not all food waste or a fraction of purchased dry rice.

- Selected flow: Discarded cooked rice
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Used cotton gauze dressing (`used_gauze`)

Actual cotton dressing and body-fluid/chemical contamination; infectious classification/destination evidenced, not every residence waste automatically infectious.

- Selected flow: Used cotton gauze dressing
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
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
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Used cellulose-polyacrylate continence pad (`used_pad`)

Actual one specified pad stream including evidenced retained excreta/liquid mass and recipient; dry product versus wet waste mass kept distinct. No excreta duplicated into wastewater for the same portion.

- Selected flow: Used cellulose-polyacrylate continence pad
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Unused sodium chloride irrigation solution for treatment (`saline_waste`)

Actual segregated unused solution, concentration/container and recipient; used resident-body/cleaning destinations retained separately, not the same liquid again in mixed wastewater.

- Selected flow: Unused sodium chloride irrigation solution for treatment
- Flow property / unit: Mass / kg
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

###### Residential health-care wastewater for treatment (`wastewater`)

Actual attributable sanitary/cleaning/owned-kitchen or laundry wastewater with composition/contamination and destination; segregated liquids and supplier-covered washing not duplicated. Treatment transfer is not onsite environmental release.

- Selected flow: Residential health-care wastewater for treatment
- Flow property / unit: Volume / m3
- Amount rule: Produce native raw cohort totals from matched resident-interval originals; attribute only unassigned pools. Scale supplier inventory by actual q/R, then normalize once by positive H.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_direct | Assign resident/task-direct resources first. Only unassigned room/common-area/personnel-support/kitchen/laundry/utility pools use actual causal load, occupied area-time or appropriate support drivers. Conserve all residents, staff/visitors, other strata, idle/reserved/turnover/failed responsibility and residuals. Direct assigned quantities do not receive a resident-hour share again. | ghg-product-2011 |
| allocation_capacity | Vacant/reserved beds are not occupied resident output. Attribute base loads and reserved capacity by evidenced responsibility to beneficiaries/explicit residual accounts and disclose sensitivity; never divide by zero occupancy or manufacture output from available beds/billed admissions. Equal hours do not force equal shares across unlike quality/medical scopes. | ghg-product-2011 |
| allocation_lifetime | Manufacturing equivalents differ from purchases, opening in-use stock or current retirement. Conserve whole-life all-user/period/idle/reserved/early-retirement responsibility, historic revisions and remaining shares, closing to 1. Already-lifetime-allocated native service versus physical lifetime expansion, and complete lifecycle versus split stages, are exclusive for the same scope. | ghg-product-2011 |
| allocation_scope | Purchased laundry, meals, heat and exact medical modules replace owned resources by actual coverage; loan/pre-existing aids differ from new user products. Internal laundering return/recovered recharge creates neither new supply nor automatic substitution credit. | ghg-product-2011; cdc-environment |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_resident | care | resident_hour | Resident function/supervision/time ledger | anonymous resident; combined medical/accommodation function/need/assistance/quality/monitoring; doctor location/supervisory role and ambiguous-classification review; all arrival/departure/hospital transfer/reservation/vacancy/partial intervals; actual elapsed timestamps/timezone; availability/task delivery/H; other strata | Verify actual eligible delivered function/quality intervals per resident and elapsed hours from timestamps; sum only after resident and function are fixed. Occupied beds, bookings/billing days, reserved beds and staff/task time do not supply output. | h; Item(s); actual task units | each resident interval/task/batch/transfer/meter period | complete matched resident-time cohort and attributed support period | actual resident/facility/device/supplier responsibility scope | per reference flow | original care/supervision/measurement/composition/quality records, complete denominators and conserved balances |
| cp_personnel | care | shared support drivers | Personnel/task/availability companion ledger | actual qualifications/responsibility; direct tasks/shared support/handover/standby; staff hours/resident-contact time/simultaneous service; all beneficiaries and unassigned resource pools; actual doctor location/supervision | Use actual personnel/task/quality records for delivered function and attributable resources; do not turn staff hours into resident hours or infer tasks/default staff ratios each hour. Remove direct assignments from shared pools. | staff h; contact min; actual task counts | each resident interval/task/batch/transfer/meter period | complete matched resident-time cohort and attributed support period | actual resident/facility/device/supplier responsibility scope | per reference flow | original care/supervision/measurement/composition/quality records, complete denominators and conserved balances |
| cp_utility | care | electricity; heat | Site/device/heat-supply meter ledger | raw AC kWh/heat MJ and temperature-quality; kitchen/cleaning/device/room/standby load; occupied/vacant/reserved capacity; direct/shared drivers; own versus complete supply choice; actual R/stages | Measure actual boundary/load state and distinguish purchased heat from actual onsite fuels/utilities/species emissions; no nameplate/bed-day default or utilities added again to complete modules. | kWh; MJ; actual heat quality | each resident interval/task/batch/transfer/meter period | complete matched resident-time cohort and attributed support period | actual resident/facility/device/supplier responsibility scope | per reference flow | original care/supervision/measurement/composition/quality records, complete denominators and conserved balances |
| cp_material | care | water; handrub; surface_disinfectant; gauze; saline; glove; pad | Specific stock/clinical/cleaning ledger | actual formulation/concentration/design/composition; mass/volume/count/item mass/density; opening/receipts/closing unused stocks/disjoint external returns or issues/returns; resident task/use/residual/body retention/waste; dilution water/container/packaging; actual R/stages | Reconcile consumption rather than purchases and actual specific product/task evidence; do not duplicate formulation/active ingredient or subtract internal returns already in closing stock. Actual compatible cleaning/reprocessing process required. | kg; m3; Item(s) | each resident interval/task/batch/transfer/meter period | complete matched resident-time cohort and attributed support period | actual resident/facility/device/supplier responsibility scope | per reference flow | original care/supervision/measurement/composition/quality records, complete denominators and conserved balances |
| cp_food | food | rice; carrot; oil | Actual diet/ingredient/destination ledger | resident diet/texture/feeding function/quality; actual menu/recipe/ingredient state; unused stocks/procurement/issues/returns; raw/eaten/preparation residue/unused discard; cooking water/evaporation/oil residuals; staff/visitor shares; own/complete meal scope; R | Reconcile raw-dry/cooked-wet states and actual intake/loss by ingredient; servings/kcal/billed meals do not automatically convert to ingredient kg or equivalent medical nutrition. Own preparation/complete meals are exclusive; other actual food/enteral products added individually. | kg; m3; actual servings/recipe | each resident interval/task/batch/transfer/meter period | complete matched resident-time cohort and attributed support period | actual resident/facility/device/supplier responsibility scope | per reference flow | original care/supervision/measurement/composition/quality records, complete denominators and conserved balances |
| cp_laundry | laundry | laundry_service | Cotton-linen batch/supplier ledger | actual linen composition/hygiene quality; attributable dry-soiled input mass/wet-dry/moisture/tare evidence; clean/dirty routes; rewash/failure/internal return; all resident/other beneficiaries; purchased/onsite choice; actual R/stages/transport/leased-linen coverage | Measure actual supplier dry-soiled basis, never dry kg guessed from wet weighing or resident hours. Complete purchased washing replaces covered water/heat/power/chemicals/machines/transport; onsite uses its own specific atomic resources. Internal return is not new manufacture. | dry-soiled kg; Item(s); actual cycles | each resident interval/task/batch/transfer/meter period | complete matched resident-time cohort and attributed support period | actual resident/facility/device/supplier responsibility scope | per reference flow | original care/supervision/measurement/composition/quality records, complete denominators and conserved balances |
| cp_circuit | cooling | hfc134a; hfc134a_air | Single-substance unused-batch and U/H/C ledger | actual substance/device/period; external-origin unused batch lineage/opening/receipts/closing/disjoint external returns; first equipment use/handling loss/unused disposal; unused U/onsite recovered H/installed C; initial fill/recovery/recharge; charged-device in/out; disjoint external bulk in/out/actual inside destruction; reviewed residual; actual R/stages/initial-charge coverage separate initial-fill supply/manufacturing component by asset and stage, including actual commissioning scope and any separately evidenced commissioning loss; asset-package overlap/uncovered supply-stage mass; matched asset whole-life driver L, all users/periods, booked/remaining fractions, dated revisions; operational replenishment/handling/disposal by actual period; | Independently reconcile first-use sourced supply and stored-plus-installed physical release; internal recovery/recharge is not new supply. Equipment charge/external transfer/destruction channels are disjoint; no topup-to-release inference. Other actual cooling substances need independent ledgers. For each substance, book uncovered initial-fill manufacturing demand by the same asset lifetime ledger under circuit_native/lifetime_close, not entirely at first use. Preserve the complete physical first-use and U/H/C ledger without lifetime weighting; operating supply and actual emissions keep period attribution. Only service_normalization divides the resulting raw manufacturing/operating quantities by actual positive resident-service duration H once. | kg | each resident interval/task/batch/transfer/meter period | complete matched resident-time cohort and attributed support period | actual resident/facility/device/supplier responsibility scope | per reference flow | original care/supervision/measurement/composition/quality records, complete denominators and conserved balances |
| cp_waste | waste | rice_waste; carrot_residue; used_gauze; used_glove; used_pad; saline_waste; wastewater | Specific waste/recipient ledger | actual tare-corrected dry/wet mass/volume; material/body-fluid/chemical/excreta contamination; ingredient/product issues/usable returns/body retention/segregation; recipient/transport/treatment; actual R/stages; physical asset retirement | Reconcile each actual stream, preserve liquid-loaded pad versus dry-product mass, and never duplicate the same excreta/residual in wastewater. External treatment is not onsite release; infectious/recovery/treatment claims need evidence, not hospital waste fractions. | kg; m3 | each resident interval/task/batch/transfer/meter period | complete matched resident-time cohort and attributed support period | actual resident/facility/device/supplier responsibility scope | per reference flow | original care/supervision/measurement/composition/quality records, complete denominators and conserved balances |
| cp_supplier | care | supplier-backed exchanges in care | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_food | food | supplier-backed exchanges in food | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for food. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_laundry | laundry | supplier-backed exchanges in laundry | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for laundry. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_assets | assets | supplier-backed exchanges in assets | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for assets. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_cooling | cooling | supplier-backed exchanges in cooling | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for cooling. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_supplier_waste | waste | supplier-backed exchanges in waste | Actual supplier reference and scope companion record | actual finite positive R; unit/property; reference flow/native function/extent; quality/state; technology/configuration; geography/period/version; covered life stages; complete-or-split choice; native_service-or-expanded_lifetime choice; attributed q_native; V_R and explicit replacement coverage | Link this companion to every supplier-inventory import and the specific collection protocol; verify unit/function/quality/stage, record exact q_native / R scaling and removed overlapping scope. Unknown R or mismatch blocks the import. Use only applicable fields for waste. Link shared records by source ID and count each quantity once across processes. | actual native supplier unit | each actual supplier version/scope binding | actual supplier coverage period and life stages | supplier and selected service scope | per reference flow | original supplier reference/stage/quality/configuration evidence, scaling and replacement record |
| cp_asset_care | care | asset use and shared lifetime drivers in care | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for care. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_food | food | asset use and shared lifetime drivers in food | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for food. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_laundry | laundry | asset use and shared lifetime drivers in laundry | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for laundry. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset | assets | sheet; bed; wheelchair; premises | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for assets. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_cooling | cooling | asset use and shared lifetime drivers in cooling | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for cooling. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |
| cp_asset_waste | waste | asset use and shared lifetime drivers in waste | Persistent whole-life asset ledger | actual asset Q_asset distinct from supplier R; configuration; manufacture/repair/retirement stages; whole-life driver L; all matched resident-interval and other beneficiary drivers; idle/reserved/early-retirement responsibility; booked fractions; explicit remaining share; original denominators, dated revisions and linked adjustments; actual supplier R/unit/property/function/quality/configuration, covered stages and exclusive representation initial HFC-134a fill component linked to its exact asset/configuration and supply-stage coverage; actual initial-fill supply mass and same asset whole-life drivers/history/booked and remaining fractions; operational replenishment separate; | Verify and scale actual supplier references through supplier_native without defaulting to 1; choose asset_native or actual native-service representation exclusively. Reconcile users/periods, preserved revisions, remaining responsibility and lifetime closure, without duplicate stages or second lifetime division. Use only applicable fields for waste. Link shared records by source ID and count each quantity once across processes. | Item(s); kg; m2 | each service unit, batch, transfer or meter interval | complete matched service cohort and attributed support period | actual institutions/devices and covered providers | per reference flow | original records, measurement/calibration, scope/complete denominators, conserved balances and audit evidence |

### Calculation Rules

These are authored operational methods, not clinical recipes/staffing levels or literature intensity defaults. Every non-resident_hour row first produces native raw totals for the matched resident-time cohort. For cooling supply, circuit_native separates capital-life initial-fill manufacturing equivalents from actual-route operating demand; physical first-use and U/H/C remain independent unweighted ledgers. native_pool attributes only unassigned pools, supplier_native scales attributed A by actual positive R, and service_normalization alone divides A and each raw supplier vector by actual positive H once. Previously per-hour external values either restore matching raw cohort totals or remain separate with H=1, never another division by cohort H. Retain linked supply or expand its covered inventory, not both.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| resident_native | resident_hour | H = sum of actual elapsed hours of all eligible resident intervals in one matched function/need/medical-support/quality/supervision stratum. Record each resident start/end/stratum change/leave/hospital transfer and delivery evidence, preventing overlapping intervals/concurrent duplicate complete services. Sleep intervals can deliver evidenced continuous care availability; do not infer output from task count. Reserved/vacant capacity and responsibility retained after departure are separate from delivered service and not automatically H. Require H >0 to normalize. An actual 24-hour matched interval can convert to d dimensionally; billed/calendar or partial days are not complete care days. | cp_resident; actual timestamps/delivery/strata | raw service H h |  |
| service_normalization | all inventory rows | Every non-reference normalized exchange = A/H, with finite nonnegative A and actual same-stratum service duration H >0. Raw reference output H h normalizes to 1 h; never divide literal 1 again. This is the sole H normalization, with no second division by residents/beds/staff hours/days. | cp_resident; A; H | exchange per reference flow | ghg-product-2011 |
| native_pool | all inventory rows except resident_hour | A = raw direct cohort total + unassigned shared pool P × cohort driver D / all-beneficiary driver T; terms finite nonnegative, T >0 and 0 <=D <=T. Remove direct assignments from P first. D is the actual appropriate driver for the matched resident-time cohort; T includes all users/other strata and assigned idle/reserved/turnover/failed/cancelled responsibility; shares plus residuals conserve totals. Without an overlapping pool use P=0,A=direct total without evaluating D/T. Equal elapsed hours do not assume equal medical load; no normalization here. | cp_resident; cp_personnel; applicable native protocols; P; D; T | attributed raw cohort A | ghg-product-2011 |
| supplier_native | all inventory rows | Whenever importing a supplier inventory vector V_R, record its actual finite positive reference amount R, unit/property, reference flow/function, native extent, quality/state, technology/configuration, geography/period/version and covered life stages. Match these to raw cohort native demand q_native, finite and nonnegative; q_native is the attributed raw native amount A from native_pool; after a documented compatible unit conversion, raw cohort inventory = (q_native / R) × V_R. No assumption R=1 and no fee/function substitution is allowed. This is upstream vector scaling, not division by resident-service duration H; service_normalization alone divides the resulting raw cohort inventory by H. Choose either a complete-lifecycle supplier inventory for its declared scope or disjoint stage inventories whose combined coverage is documented; omit duplicate explicit stages/flows. Choose either native_service representation with its true supplier service flow/quantity and already allocated lifetime coverage, or expanded_lifetime physical-asset representation from asset_native. These are exclusive for the same scope: do not divide a per-use service inventory by lifetime again, or apply a service reference to a physical asset card. A native service replacement needs its own exact service exchange and removes covered asset/resources. Unknown R, unit/function/quality or stage coverage is an unresolved supplier input. | cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_waste; applicable native protocols; q_native; R; V_R | raw cohort supplier inventory vector |  |
| asset_native | sheet; bed; wheelchair; premises | Only for expanded_lifetime representation, raw cohort physical asset quantity q_asset = actual asset quantity Q_asset × sum of actual matched cohort lifetime-use drivers / supported whole-life driver L. Q_asset is the actual asset quantity and is distinct from supplier reference R. Require finite nonnegative quantities, L >0, matching configuration/driver units and cross-beneficiary fractions <=1. Use occupied area-time for buildings and supported operating-use/cycle drivers for devices, with idle/reserved responsibility and uncertain future use recorded. Pass q_asset first to native_pool as a direct native quantity without an overlapping asset pool; after attribution, supplier_native scales a matching physical-asset supplier vector by resulting A / R, never by asset quantity alone unless documented R=1. Choose complete lifecycle or non-overlapping stage coverage; never combine with an already lifetime-allocated native service for the same scope. This rule produces only unnormalized physical q_asset, not an already scaled supplier vector. After attribution and supplier-vector scaling, service_normalization divides each respective raw quantity by H once. | cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_waste; Q_asset; all cohort drivers; L; R; V_R | raw cohort physical-asset quantity and matched scaled inventory |  |
| lifetime_close | sheet; bed; wheelchair; premises; hfc134a | For each asset and inventory-scope ledger, reconcile sum of all booked beneficiary fractions plus explicit remaining fraction =1 at each revision. Include all users, periods, idle/reserved-capacity responsibility and early-retirement/unfulfilled-use responsibility; a fraction is not erased because no completed service received it. Preserve original denominators, assumptions, dated revisions, previously booked fractions and linked adjustments; never silently overwrite history or restart the asset. At actual lifetime closure, remaining fraction must be zero only after a documented consistent assignment to actual responsible beneficiaries/residual accounts, with no overlap and a closed total of 1. Until then retain the explicit remaining fraction and do not claim complete lifetime allocation. Revised life estimates must reconcile prior booking and future/residual responsibility rather than rescale history invisibly. For HFC-134a this ledger applies only to the associated capital initial-fill manufacturing component under circuit_native; operating supply and physical releases retain their actual documented route/period responsibility. | cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_waste; original/revised lifetime ledgers; all beneficiaries; residual accounts | auditable lifetime closure or explicit remaining share |  |
| circuit_native | hfc134a | For each actual HFC-134a circuit and external-origin unused batch, physical first-use supply consumed = opening still-unused batch mass + external batch receipts - closing still-unused mass - disjoint unused external returns/exports. Reconcile to actual first equipment use, handling loss and unused disposal; unused purchases and internal stock transfers are not new consumption. Onsite recovered gas/internal recharge is not fresh external manufacture; external reclaimed material uses its actual source/treatment inventory. Keep that complete physical ledger and circuit_physical unchanged by manufacturing allocation. Separately identify actual initial-fill supply/manufacturing mass M_init for each matching asset and declared supply-stage/commissioning scope, including commissioning loss only where actually evidenced as part of that scope; keep operating replenishment/handling/disposal quantities disjoint. For each initial-fill stage already covered by the matching asset/lifecycle supplier package, omit the overlapping separate manufacturing inventory while retaining all physical charge. For an uncovered initial-fill stage, raw cohort manufacturing-equivalent demand q_init = actual M_init × f_asset, where f_asset = sum of actual matched-cohort lifetime drivers / the same asset supported whole-life driver L. Require L >0,matching asset/configuration and driver units, finite nonnegative quantities and all-user/all-period historical fractions plus explicit remaining fraction conserved under lifetime_close. Book initial-fill manufacture once across those beneficiaries/periods, including idle/reserved/early-retirement responsibility; never assign the whole initial fill only to first-period services or apply another shared/lifetime fraction. Operational replenishment and actual handling/disposal supply follow real-period all-beneficiary responsibility. The supply-row upstream equivalent is disjoint life-allocated q_init plus attributed operational demand; keep both components and physical first-use totals separately labelled. Pass already-attributed component totals to native_pool as direct amounts with no overlapping pool, scale each actual supplier/stage inventory once by compatible q_native/R, with actual finite R >0 and matched native unit/function/stages; only service_normalization divides respective raw quantities/vectors by actual positive resident-service duration H once. Missing initial-fill mass/asset life/coverage evidence remains unresolved; no default fill, lifetime or R. Physical stock, installed charge, recovery and actual releases are never multiplied by f_asset. | cp_circuit; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_waste; lifetime_close; M_init; associated capital all-user/all-period and matched resident-interval drivers; L; actual operating supply/handling route; physical first-use lineage | raw resident-time-cohort life-allocated initial-fill manufacture and actual-route operating supply equivalents, separate physical mass ledger |  |
| circuit_physical | hfc134a; hfc134a_air | For each substance and physical boundary, total retained mass T = unused stock U + onsite recovered stock H + installed charge C. All mass terms must be finite nonnegative and match boundary/substance/period. Independently reconcile release = T_open + external bulk inflow + charged-equipment inflow - T_close - disjoint external outflows - actual inside-boundary destruction. Charged-equipment initial fill entering the boundary is counted once, never also as the same bulk inflow. External outflows have mutually exclusive records for unused return/export, bulk recovery/waste transfer and charged-equipment export/removal; destruction after external transfer belongs to the recipient and is not subtracted again as onsite destruction. Retain equipment initial charge, fresh and internally recovered additions, internal recovery/removal, direct external removal and device-in/device-out charge separately. Installed-charge sub-balance is C_close = C_open + device-in charge + fresh additions + recovered recharge - internal recovery - direct external bulk removal - device-out charge - installed release - actual installed destruction, using disjoint channels. Internal recovery/recharge transfers between U/H/C cancel in the total balance and are not external supply or release. HFC-134a uses actual applicable records, no assumed destruction/default loss. A negative or unexplained residual requires investigation/review and remains unresolved; never clamp to zero, call it absence or infer release from replenishment. Attribute reviewed physical releases to matching users/period; their raw cohort totals receive one final normalization. | cp_circuit; U; H; C; disjoint boundary inflow/outflow/destruction records; cohort drivers | reviewed raw cohort physical species release, or unresolved residual |  |
| stock_formulation | water; handrub; surface_disinfectant; gauze; saline; glove; pad; rice; carrot; oil | For each specific product raw cohort consumption = opening attributable stock + external receipts - closing usable stock - usable external returns/transfers out. Internal returns already in closing stock are not subtracted again. Alternatively use reconciled issues - usable returns to the same stock; never add both methods. Reconcile consumption to resident clinical/support or food use, opened-unused loss, waste and other evidenced destinations. Volume × positive matching density gives mass. Active ingredient/solute mass = formulation mass × supported mass fraction, or volume × mass-per-volume concentration with compatible units; fractions within 0–1. Do not duplicate full-formulation packaging with explicit bag/packaging rows. | cp_material; stock/issue/destination records | raw cohort product consumption and separate ingredient quantity |  |
| food_native | rice; carrot; oil; rice_waste; carrot_residue | For each actual ingredient derive raw cohort consumption by stock or issues/returns, separating dry/raw/cooked-wet state, actual recipe, absorbed/evaporated water/oil residues and destinations. Reconcile sourced ingredients, resident/staff/visitor intake, unused/preparation residues, closing stock/returns; cooked rice mass is not dry rice. Attribute only unassigned kitchen/loss pools with actual diet/feeding quality and all beneficiaries. Complete supplied meals need their own exact function/native serving or mass/quality, actual R and scope, replacing covered ingredients/cooking/utilities/packaging/transport; no universal rice-menu proxy. | cp_food; cp_material; cp_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_waste | raw cohort specific food/destination quantities |  |
| laundry_native | laundry_service; sheet | Raw cohort laundering quantity is actual attributed dry-soiled cotton-linen inlet kg, matching supplier R/hygiene quality/stages; wet weighing requires measured tare/moisture/dry-wet bridge. Do not infer it from resident hours or newly purchased sheets. Shared washing allocates only unassigned batches, including all users, rewash/failures and residuals; internal wash returns do not manufacture new linen. Complete purchased washing removes covered energy/water/chemicals/machines/transport; owned operation needs specific atomic resources/waste and machine lifetime. If the laundry module includes leased-linen lifecycle, remove overlapping sheet manufacture. Actual sheet lifetime quantities differ from current physical laundering kg. | cp_laundry; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_waste; cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_waste; actual load/batch/dry mass | raw cohort laundry quantity/exclusive stages | cdc-environment |
| reprocessing_native | water; handrub; surface_disinfectant; electricity; wastewater | Clinical devices/aids/rooms/surface cleaning/disinfection/reprocessing use actual compatible processes/load and specific water/power/formulations/waste. Actual shared batches cover all beneficiaries/failures/residuals and only unassigned pools; never add a full batch per resident or infer formulation/cycles/temperature from resident hours. Higher-risk equipment needs its own actual pathway, without universal residential parameters. | cp_material; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_waste; cp_utility; cp_waste | raw cohort actual cleaning/reprocessing resources | cdc-reprocessing; cdc-environment |
| waste_native | rice_waste; carrot_residue; used_gauze; used_glove; used_pad; saline_waste; wastewater | For each actual material reconcile dry product/wet waste, retained liquid/excreta, unused usable returns, body retention and recipient tickets. Pad-retained liquid excludes the same wastewater portion, segregated saline is not mixed wastewater again, and food preparation residues differ from eaten/stock material. Match actual recipient transport/treatment R/stages without duplicate downstream emissions as onsite release or automatic recovery credits. Current physical device retirement differs from lifetime manufacturing equivalents; do not duplicate stages already covered by complete lifecycle supply. | cp_waste; cp_material; cp_food; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_waste; actual recipients | raw cohort specific waste/destinations | who-healthcare-waste-2024 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_scope | resident_hour | Verify combined function, on-premises doctor facts/responsibility/classification review, resident need/quality/delivered intervals/all H; NHS facility labels or nurse counts do not define global applicability. | cp_resident; cp_personnel; un-cpc-2025 |
| quality_native | all inventory rows | Preserve raw cohort→only-unassigned attribution→actual q/R→sole H normalization, with original stock/dry-wet/formulation bridges, complete food/laundry scopes, lifetime history/remaining/closure and cooling dual ledgers. | cp_supplier; cp_supplier_food; cp_supplier_laundry; cp_supplier_assets; cp_supplier_cooling; cp_supplier_waste; cp_asset_care; cp_asset_food; cp_asset_laundry; cp_asset; cp_asset_cooling; cp_asset_waste; applicable native protocols |
| quality_gaps | all inventory rows | Verify every actual applicability/identity/property/unit/recipient/contamination/supplier coverage; retain gaps/future responsibility without default recipe/staff ratio/intensity/lifetime/emission rates. | actual records |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_scope | Verify full 93210 combined accommodation/medical function and absence of on-premises medical-doctor supervision; distinguish 9311,93221–23,933,pure accommodation/outpatient care without rules invented from diagnosis/facility label/remote or visiting frequency. Mixed ambiguity remains reviewable. | un-cpc-2025 |
| validate_reference | Require every qualifier, unique resident_hour output 1 h and actual positive same-stratum H; staff/task/bed/billed-day counts cannot replace resident time. No duplicate whole output during transfers/leave/vacancy/reservation; verify sleep/availability by actual delivered function. | ghg-product-2011 |
| validate_conservation | Do not share direct amounts again; conserve pools/residuals, match actual positive R/function/quality/stages, keep complete/split and service/physical-lifetime representations exclusive, normalize by H once. Laundered returns are not manufacture; independently reconcile lifetime history/remaining/closure and cooling sourced consumption/physical balances. Verify uncovered HFC-134a initial-fill manufacture uses the same associated capital all-user/all-period driver, booked/remaining shares and lifetime closure once; remove package-covered supply stages and require actual finite positive native R/unit/function/stage match. Keep physical external-batch/U/H/C masses and actual releases unweighted; later replenishment/handling/maintenance supply follows its own evidenced route/period. Apply supplier q_native/R once and normalize solely by actual resident-service duration H, not an item count. Missing fill/lifetime/coverage/R blocks numerical linkage rather than adopting defaults. | ghg-product-2011; cdc-environment |
| validate_gaps | Verify actual clinical/food/laundry/cleaning/waste conditions, composition/dry-wet states and recipients; complete modules do not duplicate own covered resources. Unverified row UUID/property/unit and applicable unmeasured resources remain gaps, precluding scientific-approval/complete-actual-inventory/publication claims. | cdc-reprocessing; cdc-environment; who-healthcare-waste-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground combined residential medical inventory for fixed resident need/medical support/accommodation quality/supervisory scope |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched combined-function/resident-need/quality/time service or exact component, removing parent-covered resources |
| excluded_use | Universal personal/social residence or hospital proxy, bed/staff/task/calendar equivalence, unsupported supervision rules/recipe/staff ratios/intensity or duplicate stages |
| required_metadata | All qualifiers, supervision/combined-function/resident intervals/medical support/quality, stock/food/laundry, supplier R/stages, lifetime/capacity responsibility |
| required_quality_disclosure | Measured/missing/unresolved classification, UUID/property/unit status, allocation/residuals, lifetime history, actual contamination/recipients and uncertainty |
| update_trigger | Material change in combined medical function/supervision, resident need/quality/support, occupancy/configuration, diet/feeding/laundry supply or waste responsibility |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes (30 June 2025), pp. 354–356, 506–510;9311/93210/93221–23/93301–04. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full category/neighbors/on-premises-supervision wording; no doctor-visit threshold/reference duration/intensity |
| nhs-carehomes | official_guidance | NHS Care homes, Understanding different types; How to decide/Signs of a good care home. https://www.nhs.uk/social-care-and-support/care-services-equipment-and-care-homes/care-homes/ (retrieved 2026-12-09) | Personal/nursing needs/daily support/food/quality context; no global import of UK facility type/minimum nurse count/payment/eligibility |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), printed pp. 28, 31, 36, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Service function/quality/duration/shared-attribution context, GHG only; resident-time/nativeR/lifetime/stock/food/laundry/cooling equations authored, not all-impact factors |
| cdc-reprocessing | official_guidance | CDC Recommendations for Disinfection and Sterilization in Healthcare Facilities (7 December 2023), sections 2/3. https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/summary-recommendations.html | Actual compatible device cleaning/risk-class context, no universal formulation/concentration/cycle |
| cdc-environment | official_guidance | CDC Environmental Infection Control, PartII Recommendations, G Laundry and Bedding sectionsII–VII. https://www.cdc.gov/infection-control/hcp/environmental-control/recommendations.html (retrieved 2026-12-09) | Actual laundry/handling/storage/equipment-maintenance context; no US regulation/universal temperature-duration or disposable-versus-reusable preference adopted |
| who-healthcare-waste-2024 | official_guidance | WHO Health-care waste (24 October 2024), Types of waste. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Actual material/contamination/destination context, no hospital fraction/all-residence infectious waste/default releases |
