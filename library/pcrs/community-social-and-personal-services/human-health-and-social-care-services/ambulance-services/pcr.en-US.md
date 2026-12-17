---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.ambulance-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Ambulance services

## 1. Scope and Applicability

This PCR covers the whole category of transport of patients by ambulance, with or without resuscitation equipment or medical personnel. It is not restricted to emergency calls, a national telephone number, a branded fleet or a particular road vehicle. Actual scheduled/non-emergency and emergency ambulance patient transfers remain distinct strata. Land, water and air ambulance operations are considered when the actual supplied function is ambulance patient transport; an ordinary passenger journey does not become an ambulance service merely because a passenger is ill (`un-cpc-2025`; mode context: `who-ambulance-2025`).

Separate ordinary taxi/hire-car and other passenger transport, pure search/rescue/public-safety functions, and independent hospital/doctor care from the ambulance output. The UN taxi notes explicitly exclude ambulance services, while air/sea rescue is separately referenced in supporting-air-transport notes. For a shared aircraft/vessel or mixed rescue/medical mission, identify actual patient-transfer stages and responsibilities rather than assigning the whole rescue or ordinary passenger service by vehicle name. Uncertain functional classification requires review.

WHO's 2025 source addresses a prehospital emergency-care system and uses narrower staffing/equipment operating standards. It supports actual modes, dispatch, handover, resource and hygiene context here; it does not override CPC 93194's explicit with/without medical-personnel/equipment scope or impose emergency-only eligibility. This PCR does not establish clinical permission or local operating compliance.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.ambulance-services |
| classification_refs | CPC 3.0 five levels: 9 Community, social and personal services → 93 Human health and social care services → 931 Human health services → 9319 Other human health services → 93194 Ambulance services. Semantic exact scope; accepted mapping is separate governance. |
| covered_products | Whole ambulance patient transport across providers/brands and actual land/water/air modes, emergency and non-emergency, actual clinical-support and capacity levels. |
| excluded_products | Ordinary passenger transport, pure search/rescue and independent clinical/hospital output; a dispatch, refusal or on-scene care without patient movement is not automatically a delivered patient-transfer unit. |
| representative_product | One actual ambulance transfer for one identified patient from declared origin to actual terminal destination/handover, with mode, capacity, support, distance/time and delivered-scope/outcome recorded. |
| production_route | Request/dispatch → actual positioning/empty approach → patient pickup and supplied support → actual loaded transport/linked mode legs → terminal handover/closure → attributable return/repositioning, cleaning/restock and readiness. |
| market_state | Delivered patient-transfer service, not a vehicle purchase, phone call, a generic kilometre, clinical cure or receiving-hospital admission. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Transport one patient by actual ambulance between the declared actual endpoints with the specified transport function/capacity and supplied clinical-support scope. |
| How much | 1 patient-transfer Item(s). Q is the finite positive count of unique delivered patient transfers in one homogeneous mode/function/support/capacity/need stratum; a multi-patient mission may contain several distinct patient transfers. |
| How well | Declare urgency/purpose, actual ambulance mode/configuration, patient need, stretcher/seated/other capacity, actual medical staff/resuscitation equipment presence or absence, supplied care, accompanying load and actual outcome; no cross-mode or clinical equivalence from item counts. |
| How long or cycle | One actual origin-to-terminal patient trajectory with timestamps and measured loaded distances/times; retain mission dispatch, empty legs, waiting, return/repositioning, cleaning and readiness as separately attributed support phases. A linked multi-leg transfer is not counted again per leg. |
| reference_flow_link | transfer_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Ambulance patient-transfer service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | pseudonymous patient/task/mission and linked-leg IDs; intended and actual origin/terminal destination; pickup/handover/closure times; mode/vehicle/configuration and route/distance; actual loaded/empty/return/wait/standby phases; urgency/need/outcome including partial/aborted status; staff/equipment actual presence/absence and clinical scope; patient/staff/escort counts and capacity; multi-patient allocation; supplier scope/native R; fuel/charging and asset histories; readiness boundary; geography/year |

Declare all qualifiers. Count distinct patient trajectories, not vehicle missions, legs, calls, staff or escorts. A return/substitute destination or interrupted route retains its actual delivered scope/outcome stratum and cannot be advertised as the intended full route. A task with no patient movement creates no delivered transfer output, but its response/aborted/idle burden is not deleted: retain it in the responsible transport/readiness pool, or separately characterize a genuinely delivered non-transport clinical function without double counting. A period with Q=0 cannot produce a per-transfer inventory by division; retain the unnormalized capacity/burden ledger for review. Count-property support is not a service-flow identity or a kilometre conversion.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| patient_transfer | transfer_output | Number of items | Item(s) | Use cp_mission. One unique delivered patient trajectory under declared responsibility is one transfer; linked legs do not multiply Q. Require finite Q > 0 within one qualified stratum. |
| native_dimensions | all inventory rows | Native quantity/function and attribution state | native unit | Keep patient-km, vehicle-km, engine/flight/readiness hours, cycles and transfer Item(s) distinct. Preserve actual native R/function/capacity and raw cohort, attributed cohort or per-reference state. No assumed conversion or unlike-driver sum. |
| stock_and_supply | all inventory rows | Consumed external supply and lifecycle fraction | native unit | Fuel/charged energy purchases differ from current consumption. AC supply differs from DC battery energy. Capital manufacturing equivalents differ from purchases/retirement; native complete modules and expanded components are exclusive. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual transport request, patient needs, intended/actual endpoints and assigned resources; vehicle/asset readiness, opening fuel/energy/material/charge stock and prior allocation history. |
| starting_condition_role | Entry to a supplied ambulance patient-transfer function, not creation of a patient or a hospital-care episode. |
| product_classification_scope | Whole CPC 93194 ambulance function, with/without medical personnel/resuscitation equipment; actual emergency/non-emergency and mode/capacity/support strata. |
| recursive_input_rule | Subcontracted ambulance leg/transfer uses one disjoint delivered stage and actual native supplier R; no complete purchased module plus repeated own fuel/assets/support or duplicate final patient count. |
| upstream_dataset_requirement | Actual fuel/electricity and clinical supplies, full vehicle/vessel/aircraft/clinical/ICT/building manufacture-maintenance-end-of-life, dispatch/base readiness, cleaning and actual waste treatment; operator and supplier stages mapped. |
| disclosure | Actual endpoints and delivered/aborted status; clinical support and capacity; empty/return/repositioning/standby ownership; loaded patient and all-user leg ledgers; mode-specific gaps, supplier boundaries, future stock and lifetime uncertainty. |

Include actual task dispatch, positioning, patient contact/support incidental to the transfer, transport, terminal handover, assigned empty return/repositioning, cleaning/restock and readiness. Receiving-hospital diagnosis/treatment after handover is a separate service unless an explicitly expanded pathway includes its actual disjoint supplier contribution. Standalone doctor/non-transport care and pure rescue are not silently relabelled as patient transfer. Actual crew/escort resources may be attributable without becoming extra patient outputs.

A complete purchased ambulance stage includes its declared vehicle/energy/crew/clinical/support stages; expand own components only outside that module. An own clinical device already contained in a vehicle or service dataset is not manufactured again. On-site oxygen production replaces purchased gas for those kg and requires its actual production resources. Own road, vessel, helicopter and fixed-wing operations retain their actual fuel/charging, maintenance and physical flight/engine/cycle records. A generic car or ordinary passenger transport factor is not a mode-equivalent ambulance inventory.

Actual station/dispatch systems, cleaning, clinical equipment and cooling must be assessed whether moving or waiting. Do not set empty legs, idle engine, readiness, aborted calls, backup equipment or unused capacity to zero by absence of a completed task. Keep applicable unknown data explicit. Add every actual unlisted fuel, material, medicine, gas, energy supply, landing/port/other service, maintenance component, communication/storage/hosting input, waste and elementary pollutant separately before claiming completeness; no universal clinical/transport quantity or emission factor is provided.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | ambulance transport function | Use UN whole category and actual functional evidence; WHO emergency-system operating recommendations do not narrow the statistical class. | un-cpc-2025; who-ambulance-2025 |
| b_phases | missions and receiving interface | Preserve actual dispatch/contact/transport/handover and readiness responsibilities; receiving clinical output is distinct. | who-ambulance-2025; ghg-product-2011 |
| b_lifecycle | all components | Actual consumed supplies and disjoint native modules/lifetime histories; no duplicate full transport versus own stages. | ghg-product-2011; who-waste-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_transport | Actual patient transport and fleet operation | required | Each actual ambulance transfer; individual mode/fuel/asset rows only when present | Disjoint contribution to patient transfer | 1 Item(s) |
| p_care | Actual transport-related clinical support | conditional | Actual medical/support supplies/equipment and readiness; no requirement from this PCR that all transfers include them | Disjoint contribution to patient transfer | 1 Item(s) |
| p_support | Dispatch, station, hygiene and cooling support | conditional | Actual assigned support stages and complete system periods | Disjoint contribution to patient transfer | 1 Item(s) |
| p_waste | Segregated downstream waste handling | conditional | Actual generated waste/wastewater under responsibility | Disjoint contribution to patient transfer | 1 Item(s) |

These minimal conditional examples are not a universal fleet/equipment prescription or a complete bill of materials. Confirm actual occurrence or evidenced absence by mode and task; add each actual omitted atomic exchange. An unresolved identity is not permission to replace a specific exchange with a collection label.

### Process: Actual patient transport and fleet operation (`p_transport`)

#### Inputs

##### Product flows

###### Diesel fuel (`diesel`)

Actual road or water ambulance use of this fuel; retain grade, density/calorific basis and consumed tank/storage stocks, not all purchases.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual road or water ambulance use of this fuel; retain grade, density/calorific basis and consumed tank/storage stocks, not all purchases.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`

###### Motor gasoline (`gasoline`)

Only actual matching road/water propulsion fuel; aviation gasoline is a distinct product; no generic litres per transfer.

- Selected flow: Motor gasoline
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only actual matching road/water propulsion fuel; aviation gasoline is a distinct product; no generic litres per transfer.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`

###### Aviation turbine kerosene (`jet_kerosene`)

Only actual turbine-aircraft fuel of matching specification; measured stock consumption and actual flight/ground phases.

- Selected flow: Aviation turbine kerosene
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only actual turbine-aircraft fuel of matching specification; measured stock consumption and actual flight/ground phases.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`

###### Aviation gasoline (`avgas`)

Only actual piston-aircraft use of this product; separate from motor gasoline and turbine kerosene.

- Selected flow: Aviation gasoline
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only actual piston-aircraft use of this product; separate from motor gasoline and turbine kerosene.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`propulsion_electricity`)

Only verified matching AC charging supply attributed to actual fleet consumption; unused stored charge, charging losses and exported energy tracked; not DC traction energy.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Actual attributable native cohort quantity / Q; Only verified matching AC charging supply attributed to actual fleet consumption; unused stored charge, charging losses and exported energy tracked; not DC traction energy.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`

###### Road ambulance vehicle (`road_vehicle`)

Actual own road asset; manufacturer/configuration/native reference and complete lifetime allocation history, not a new vehicle per patient.

- Selected flow: Road ambulance vehicle
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual own road asset; manufacturer/configuration/native reference and complete lifetime allocation history, not a new vehicle per patient.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Ambulance motorboat (`water_vehicle`)

Actual matching water asset only; other actual vessel types need their own atomic card and matched supplier.

- Selected flow: Ambulance motorboat
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual matching water asset only; other actual vessel types need their own atomic card and matched supplier.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Air-ambulance helicopter (`helicopter`)

Actual own rotary-wing asset with matched capacity/equipment and lifecycle reference; not a generic road-vehicle proxy.

- Selected flow: Air-ambulance helicopter
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual own rotary-wing asset with matched capacity/equipment and lifecycle reference; not a generic road-vehicle proxy.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Fixed-wing air-ambulance aircraft (`fixed_wing`)

Actual own fixed-wing asset; retain configuration, payload/capacity, lifetime driver and covered stages.

- Selected flow: Fixed-wing air-ambulance aircraft
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual own fixed-wing asset; retain configuration, payload/capacity, lifetime driver and covered stages.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Subcontracted ambulance patient-transfer service (`subcontract`)

Actual purchased whole-transfer or bounded-leg module; verify native task/patient/capacity/clinical scope and R, excluding the same own fuel/asset/support stages.

- Selected flow: Subcontracted ambulance patient-transfer service
- Flow property / unit: Number of native service items / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual purchased whole-transfer or bounded-leg module; verify native task/patient/capacity/clinical scope and R, excluding the same own fuel/asset/support stages.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_mission`
- Sources: `ghg-product-2011`

##### Waste flows

No direct waste input in the declared core route.

##### Elementary flows

Add actual natural-resource abstraction separately if it occurs.

#### Outputs

##### Product flows

###### Ambulance patient-transfer service (`transfer_output`)

One actual patient trajectory in the declared mode/function/capacity/clinical-support stratum; actual endpoints and outcome recorded.

- Selected flow: Ambulance patient-transfer service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_mission`
- Sources: `un-cpc-2025`; `ghg-product-2011`

##### Waste flows

##### Elementary flows

###### Carbon dioxide, fossil, to air (`combustion_co2`)

Actual own fuel combustion by vehicle/mode/phase; match carbon/factor and native fuel basis; do not re-add purchased-module emissions.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual own fuel combustion by vehicle/mode/phase; match carbon/factor and native fuel basis; do not re-add purchased-module emissions.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`

### Process: Actual transport-related clinical support (`p_care`)

#### Inputs

##### Product flows

###### Medical oxygen (`oxygen`)

Actual clinical support only when supplied; record species mass or matched gas volume/pressure/temperature/composition; cylinder/onsite-generation scope disjoint.

- Selected flow: Medical oxygen
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual clinical support only when supplied; record species mass or matched gas volume/pressure/temperature/composition; cylinder/onsite-generation scope disjoint.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-ambulance-2025`

###### Single-use nitrile examination glove (`glove`)

Actual care/hygiene use; count single gloves and use evidenced net mass per glove, not pairs.

- Selected flow: Single-use nitrile examination glove
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual care/hygiene use; count single gloves and use evidenced net mass per glove, not pairs.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Sources: `ghg-product-2011`; `who-ambulance-2025`

###### Reusable patient-transport stretcher (`stretcher`)

Actual clinical/transport asset including attributable readiness; manufacturing and maintenance not duplicated if in the vehicle module.

- Selected flow: Reusable patient-transport stretcher
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual clinical/transport asset including attributable readiness; manufacturing and maintenance not duplicated if in the vehicle module.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets_care`
- Sources: `ghg-product-2011`; `who-ambulance-2025`

###### Portable defibrillator (`defibrillator`)

Actual supplied/reserved equipment only; record actual capability and lifetime use/readiness, not assumed use at every transfer.

- Selected flow: Portable defibrillator
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual supplied/reserved equipment only; record actual capability and lifetime use/readiness, not assumed use at every transfer.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets_care`
- Sources: `ghg-product-2011`; `who-ambulance-2025`

##### Waste flows

No direct waste input in the declared core route.

##### Elementary flows

Add actual natural-resource abstraction separately if it occurs.

#### Outputs

##### Product flows

No separate final patient-transfer output; contribution assigned once to transfer_output.

##### Waste flows

##### Elementary flows

### Process: Dispatch, station, hygiene and cooling support (`p_support`)

#### Inputs

##### Product flows

###### Electricity, alternating current (low voltage, <1 kV end-use supply) (`support_electricity`)

Actual matched station/dispatch/clinical support AC demand and readiness; disjoint from propulsion charging and supplier-contained energy.

- Selected flow: Electricity, alternating current (low voltage, <1 kV end-use supply) `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Actual attributable native cohort quantity / Q; Actual matched station/dispatch/clinical support AC demand and readiness; disjoint from propulsion charging and supplier-contained energy.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-ambulance-2025`

###### Voice telecommunication service (`voice`)

Actual call/coordination service with connected seconds and native supplier scope; radio/data routes are separately recorded if different.

- Selected flow: Voice telecommunication service
- Flow property / unit: Call duration / min
- Amount rule: Actual attributable native cohort quantity / Q; Actual call/coordination service with connected seconds and native supplier scope; radio/data routes are separately recorded if different.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-ambulance-2025`

###### Dispatch computer workstation (`workstation`)

Actual dispatch/documentation asset; full lifetime fraction, backup/readiness and supplier-contained equipment overlap checked.

- Selected flow: Dispatch computer workstation
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual attributable native cohort quantity / Q; Actual dispatch/documentation asset; full lifetime fraction, backup/readiness and supplier-contained equipment overlap checked.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets_support`
- Sources: `ghg-product-2011`; `who-ambulance-2025`

###### Potable mains water (`water`)

Actual cleaning/hygiene/support supply; metered volume and process responsibility.

- Selected flow: Potable mains water
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable native cohort quantity / Q; Actual cleaning/hygiene/support supply; metered volume and process responsibility.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-ambulance-2025`

###### Sodium hypochlorite disinfectant solution (`hypochlorite`)

Only this actual formulation and consumed quantity; record concentration/density and dilution water separately; no clinical cleaning concentration prescribed.

- Selected flow: Sodium hypochlorite disinfectant solution
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only this actual formulation and consumed quantity; record concentration/density and dilution water separately; no clinical cleaning concentration prescribed.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials_support`
- Sources: `ghg-product-2011`; `who-ambulance-2025`

###### Ambulance-station accommodation service (`building`)

Actual station/dispatch/garage responsibility; measured area-time and matched full-life supplier R, not the entire receiving hospital.

- Selected flow: Ambulance-station accommodation service
- Flow property / unit: Area-time / m2 year
- Amount rule: Actual attributable native cohort quantity / Q; Actual station/dispatch/garage responsibility; measured area-time and matched full-life supplier R, not the entire receiving hospital.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`; `who-ambulance-2025`

###### Refrigerant R134a (`r134a_input`)

Only actual matching cooling systems; externally supplied consumed batches, not all procurement; other refrigerants require distinct rows.

- Selected flow: Refrigerant R134a
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Only actual matching cooling systems; externally supplied consumed batches, not all procurement; other refrigerants require distinct rows.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `ghg-product-2011`; `epa-fugitive-2020`

##### Waste flows

No direct waste input in the declared core route.

##### Elementary flows

Add actual natural-resource abstraction separately if it occurs.

#### Outputs

##### Product flows

No separate final patient-transfer output; contribution assigned once to transfer_output.

##### Waste flows

##### Elementary flows

###### R134a to air (`r134a_air`)

Actual verified atmospheric release from separate stored-plus-installed charge balance; recovery is not destruction and top-up is not an emission factor.

- Selected flow: R134a to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual verified atmospheric release from separate stored-plus-installed charge balance; recovery is not destruction and top-up is not an emission factor.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cooling`
- Sources: `ghg-product-2011`; `epa-fugitive-2020`

### Process: Segregated downstream waste handling (`p_waste`)

#### Inputs

##### Product flows

##### Waste flows

No direct waste input in the declared core route.

##### Elementary flows

Add actual natural-resource abstraction separately if it occurs.

#### Outputs

##### Product flows

No separate final patient-transfer output; contribution assigned once to transfer_output.

##### Waste flows

###### Used blood-contaminated nitrile glove waste (`infectious_gloves`)

Actual segregated infectious waste with net mass and treatment route; other physical waste streams need separate cards.

- Selected flow: Used blood-contaminated nitrile glove waste
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable native cohort quantity / Q; Actual segregated infectious waste with net mass and treatment route; other physical waste streams need separate cards.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

###### Ambulance-cleaning wastewater to treatment (`wastewater`)

Actual wastewater to treatment with volume/quality and destination; direct pollutants require individual elementary rows.

- Selected flow: Ambulance-cleaning wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Actual attributable native cohort quantity / Q; Actual wastewater to treatment with volume/quality and destination; direct pollutants require individual elementary rows.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `who-waste-2024`

##### Elementary flows

## 7. Allocation and Co-product Handling

First directly assign observed patient-specific supplies and exclusive mission phases; subdivide meters/assets/tasks where possible. An already attributed quantity is not shared again. For an unallocated pool B in one native unit, A_j = B × w_j/W with finite nonnegative weights and finite positive W = sum(w_j). All patients, other services, empty/repositioning work, dispatch, readiness, aborted tasks and losses must reconcile to the complete pool. Validate the physical relationship separately for fuel/charging, common vehicle phases, clinical-support load, dispatch and capacity readiness. Do not assume equal patients/stops or use revenue by default (`ghg-product-2011`).

A multi-patient leg has one vehicle movement and several patient trajectories; staff/escorts are not additional patients. Attribute common capacity and support using documented actual use/load/time or another demonstrated physical driver, preserving all-recipient totals. An empty return shared with the next mission is assigned once, not fully charged to both. Readiness is assigned by actual capability/capacity coverage and responsibility, not deleted for low workload or converted into fictitious completed patients. Keep road/water/air and support/need strata separate. Economic allocation is a disclosed sensitivity only when a defensible physical relation cannot be established.

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_pool | all shared phases | Only unallocated native pools receive shares; all-user responsibility and actual physical drivers preserve empty/readiness/aborted resources. | ghg-product-2011; who-ambulance-2025 |
| a_semantics | patients, missions and modules | Patient count, mission count and native distance/time modules are semantically distinct even if item dimensions match; require actual bridges and exclude duplicated stages. | un-cpc-2025; ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_mission | p_transport | actual patient-transfer function | dispatch/trajectory/handover ledger | pseudonymous patient/task/mission/leg IDs; intended/actual endpoints; request/dispatch/pickup/loaded departure/handover/closure times; emergency/non-emergency purpose; actual mode/vehicle/clinical-support/capacity; patient/staff/escort occupancy by leg; actual loaded/empty/return/reposition distance/time; waiting/engine-on/readiness/abort and outcome; provider/supplier phase responsibility and native R | Reconcile actual dispatch, GPS/odometer/flight/vessel logs and handover; deduplicate patients and linked legs, distinguish completed/partial/no-transport scope and whole-mission support | Item(s) | each mission/leg/patient | complete actual transfer chain plus assigned support period | all modes/providers and all mission recipients | per reference flow | unique trajectory; actual endpoints/time/load; no patient-km/task shortcut; non-transport burden retained |
| cp_operation | p_transport | fuel, charging and direct combustion | tank/energy/leg measurements | fuel product/grade/vehicle/phase; storage plus onboard tank opening/closing kg, external receipts/disjoint unused returns/transfers, volume/density/temperature, NCV/moisture/fossil carbon/oxidation or applicable factor/capture; actual AC meter/charging batches/losses, calibrated usable battery state and AC-equivalent unused opening/closing energy, exports; DC vs AC measurement point and evidenced conversion; quantity state and recipient/standby allocation  molar mass values/units/source or applicable factor native unit; Record measured combustion and disjoint non-combustion losses (leaks, spills, venting and other losses) by grade, destination, meter location, period and evidence. | Reconcile complete storage/onboard consumption with actual routes and stationary use; internal refuelling is not new purchase; match charging losses and battery stock changes; unknown bridge/residual requires review | kg; MJ; native unit | each supply/charge and matched operational period | full mission/standby period and traceable consumed batches | all actual fleet phases and recipients | per reference flow | consumption not receipts; no litres/km default; AC/DC/stock/loss distinction; all-phase closure |
| cp_materials | p_care | oxygen; glove | batch and care/cleaning record | task/recipient/phase; actual product/formulation/concentration; unused batch opening/receipts/closing/disjoint unused returns/transfers; count/net unit mass/gross-tare; liquid volume and same-product density; oxygen cylinder/system mass or volume/absolute pressure/temperature/phase/moisture/composition/density; actual delivered/used/discarded quantities; supplier R and container/onsite-production scope; raw/attributed/per-reference state | Derive actual consumed native product quantities from stock and actual use; separate supplies, active ingredient, packaging and waste; no standard clinical quantity inferred from capability. Use only applicable fields for p_care. Link shared records by source ID and count each quantity once across processes. | native unit | each issue/use and stock period | same actual tasks/support period | actual clinical/hygiene responsibilities | per reference flow | batch closure; density/gas conditions; no dose/permission claim |
| cp_materials_support | p_support | hypochlorite | batch and care/cleaning record | task/recipient/phase; actual product/formulation/concentration; unused batch opening/receipts/closing/disjoint unused returns/transfers; count/net unit mass/gross-tare; liquid volume and same-product density; oxygen cylinder/system mass or volume/absolute pressure/temperature/phase/moisture/composition/density; actual delivered/used/discarded quantities; supplier R and container/onsite-production scope; raw/attributed/per-reference state | Derive actual consumed native product quantities from stock and actual use; separate supplies, active ingredient, packaging and waste; no standard clinical quantity inferred from capability. Use only applicable fields for p_support. Link shared records by source ID and count each quantity once across processes. | native unit | each issue/use and stock period | same actual tasks/support period | actual clinical/hygiene responsibilities | per reference flow | batch closure; density/gas conditions; no dose/permission claim |
| cp_assets | p_transport | road_vehicle; water_vehicle; helicopter; fixed_wing | physical and allocation history | asset ID/configuration/capacity; actual supplier R/unit/function/stages; purchases/in-use opening/current retirements separate; manufacture/maintenance/replacement/end-of-life scope; same-unit cohort/lifetime driver by component: km, engine/flight hours, cycles or service/readiness hours as evidenced; all-user/period cumulative and remaining fractions; idle/backup/early retirement responsibility; native service vs expanded lifecycle path | Match actual mode/configuration; derive manufacturing equivalents by evidenced lifetime history and disjoint beneficiaries; unlike driver units never added; complete modules and component stages not duplicated. Use only applicable fields for p_transport. Link shared records by source ID and count each quantity once across processes. | Item(s); native driver unit | each asset event and allocation period | actual/full-life or disclosed scenario with reconciliation | all users, modes and provider/supplier stages | per reference flow | positive finite lifetime/R; cumulative conservation; no new vehicle/device per transfer |
| cp_assets_care | p_care | stretcher; defibrillator | physical and allocation history | asset ID/configuration/capacity; actual supplier R/unit/function/stages; purchases/in-use opening/current retirements separate; manufacture/maintenance/replacement/end-of-life scope; same-unit cohort/lifetime driver by component: km, engine/flight hours, cycles or service/readiness hours as evidenced; all-user/period cumulative and remaining fractions; idle/backup/early retirement responsibility; native service vs expanded lifecycle path | Match actual mode/configuration; derive manufacturing equivalents by evidenced lifetime history and disjoint beneficiaries; unlike driver units never added; complete modules and component stages not duplicated. Use only applicable fields for p_care. Link shared records by source ID and count each quantity once across processes. | Item(s); native driver unit | each asset event and allocation period | actual/full-life or disclosed scenario with reconciliation | all users, modes and provider/supplier stages | per reference flow | positive finite lifetime/R; cumulative conservation; no new vehicle/device per transfer |
| cp_assets_support | p_support | workstation | physical and allocation history | asset ID/configuration/capacity; actual supplier R/unit/function/stages; purchases/in-use opening/current retirements separate; manufacture/maintenance/replacement/end-of-life scope; same-unit cohort/lifetime driver by component: km, engine/flight hours, cycles or service/readiness hours as evidenced; all-user/period cumulative and remaining fractions; idle/backup/early retirement responsibility; native service vs expanded lifecycle path | Match actual mode/configuration; derive manufacturing equivalents by evidenced lifetime history and disjoint beneficiaries; unlike driver units never added; complete modules and component stages not duplicated. Use only applicable fields for p_support. Link shared records by source ID and count each quantity once across processes. | Item(s); native driver unit | each asset event and allocation period | actual/full-life or disclosed scenario with reconciliation | all users, modes and provider/supplier stages | per reference flow | positive finite lifetime/R; cumulative conservation; no new vehicle/device per transfer |
| cp_support | p_support | station/dispatch utilities and voice | meter, scope and supplier records | actual AC kWh/point/period; allocated readiness and charging overlap; water m3; connected voice seconds/native supplier scope; zone m2/start-end seconds/supplier-year convention/whole-life area-time; actual R/unit/function/capacity/stages; raw/attributed/per-reference state and all-user physical drivers | Submeter/subdivide stations, dispatch and maintenance zones; trace native R/whole-life boundary and prevent duplicate own/device/propulsion utilities | native unit | meter interval and actual service period | full actual readiness/support and lifetime tail | all actual support beneficiaries including low/no demand | per reference flow | empty/readiness not zero; finite positive native references; all-user closure |
| cp_cooling | p_support | actual refrigerant consumption and release | external batch/storage/installed-charge ledger | species/system/period; actual stored S_open/S_close including recovered gas; actual installed C_open/C_close plus nominal capacity separately; P_new purchases/T_in equipment or other charge; disjoint external O_return/O_export/O_other and verified inside D_inside; internal recovery/recharge; unused external-origin B_ext_open/B_ext_close/U_return/U_transfer_out; actual withdrawal/loss/beneficiaries; initial-fill manufacturer overlap | Close complete actual storage-plus-charge balance and separate external-batch consumption; nominal capacity is not actual charge without a supported bridge; missing/negative/unexplained residual needs review | kg | each refill/recovery/installation and period | same system and matched patient/support beneficiaries | actual R134a only; other gases separate | per reference flow | future stock retained; internal recovery not new purchase; no top-up factor or default GWP |
| cp_waste | p_waste | each segregated waste/wastewater | weighing and actual treatment receipt | mission/zone; material/hazard; gross/tare/net kg or m3; actual holder/date/destination and treatment R/native scope; receiving-facility overlap; wastewater quality and direct discharge distinction; quantity state | Weigh streams and reconcile transport/treatment receipts; receiver-contained treatment not re-added; direct elementary pollutants separate | kg; m3 | each collection/discharge | actual cohort including assigned downstream tail | all actual responsibility-owned routes | per reference flow | actual routes/hazards; no generic waste fractions; no zero for unknown |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_state | all inventory rows | For a raw common native pool B only, A_j = B × w_j/W, finite w_j >= 0, finite W = sum(w_j) > 0 and sum(A_j)=B. Direct/already attributed A is not shared again. Cohort totals normalize as I=A/Q once, finite Q>0; already per-reference I is not divided again. Keep unlike units separate and literal transfer_output=1 Item(s). | B; w_j; W; A; Q; cp_mission | native amount per reference flow | ghg-product-2011 |
| calc_formulation | glove; hypochlorite | For a liquid, m_form_kg = V_L × rho_kg_per_L, or V_L = n × v_container_L. For a dry counted product, m_form_kg = n × m_unit_kg; alternatively weigh gross minus tare. Use actual formulation/lot density, fill volume or unit mass with explicit unit conversion and supplier evidence; n and V_L are finite nonnegative and density/unit mass are finite positive. If converting active ingredient, m_active_kg = c × m_form_kg with documented mass fraction 0 <= c <= 1; the inverse m_form_kg = m_active_kg / c requires c > 0 and the same formulation. Volume concentration requires its stated dimensional bridge, not an assumed mass fraction. Exclude container/packaging mass. At the same provider stock boundary, m_consumed = stock_open + receipts_including_transfers_in - stock_close - returns_and_transfers_out; external receipt/dispatch categories are disjoint. It includes administered and discarded formulation: reconcile these components and do not add waste again. Reconstruct from administered plus discarded records only as an alternative complete route, not an added input. All stock/transfer terms use the same formulation kg. Divide the resulting attributable kg by Q once. | cp_materials; cp_materials_support; n; V_L; rho_kg_per_L; v_container_L; m_unit_kg; c | formulation/product kg per reference flow | ghg-product-2011 |
| calc_gas_volume | oxygen | m_species_kg = V_m3 × rho_kg_per_m3(T_K, P_abs, composition), with gas density established for the same actual or declared reference temperature, absolute pressure, phase, moisture and composition. If density is for a mixture, multiply mixture mass by its evidenced species mass fraction. Record volume-unit conversion, density source and meter reference conditions; T_K, P_abs and density are finite positive, volume and fractions finite nonnegative, and fractions reconcile to the whole mixture. Do not apply a standard-volume density to uncorrected actual volume or liquid-formulation density to a gas volume. Assign and divide kg by Q once. | cp_materials; volume; temperature; absolute pressure; composition; density | species kg per reference flow | ghg-product-2011 |
| calc_building | building | A_service_m2year = sum(area_m2 × elapsed_seconds / seconds_per_supplier_year) for disjoint declared clinical/support zones and periods including attributable readiness. Area and elapsed duration are finite nonnegative; seconds_per_supplier_year is a finite positive supplier-declared time convention. Supplier reference R_m2year must be finite positive in the same area-time dimension and cover declared building manufacture, maintenance and end-of-life amortized over an evidenced whole-life service denominator. Scaling = A_service_m2year / R_m2year; then normalize the service quantity by Q once. Do not charge the full building manufacture in every year. A supplier referenced to one building, one year or another dimension requires a separately evidenced area/lifetime bridge before use. Record and remove supplier-contained utilities already metered elsewhere. | cp_support; zone area; timestamps; seconds_per_supplier_year; R_m2year; whole-life area-time denominator | m2 year per reference flow; dimensionless supplier scaling | ghg-product-2011 |
| calc_combustion | combustion_co2 | Use only combustion reconciled under calc_fuel. Set m_fuel_kg = burned_kg and restrict E_fuel_MJ to the corresponding energy burned. Never apply combustion factors directly to inventory depletion. Use one evidenced route per fuel. Carbon route: for a fuel measured as energy, m_fuel_kg = E_fuel_MJ / NCV_MJ_per_kg on the matching net-calorific and moisture basis; for measured fuel mass use it directly. m_CO2_kg = m_fuel_kg × c_fossil_C_kg_per_kg × oxidation_fraction × (molar_mass_CO2 / molar_mass_C). Alternatively use a verified applicable EF_kgCO2_per_MJ × E_fuel_MJ or EF_kgCO2_per_kg × m_fuel_kg with matching native basis. Do not add alternative routes. Fuel amounts/factors are finite nonnegative; NCV and molar masses finite positive, with both molar masses in the same mass-per-mole unit; fossil-carbon and oxidation fractions lie between zero and one. Retain composition/factor provenance, technology, geography/year, capture boundary and uncertainty; no default carbon fraction or factor is supplied. For the carbon route, formed CO2 minus verified captured/exported or retained CO2 gives atmospheric release; a net-release factor already including capture must not be reduced again. Capture destinations and any negative or unexplained balance require reconciliation. Keep biogenic CO2 separate and avoid upstream supplier combustion duplication. Allocate the actual own-combustion kg pool and divide by Q once. | cp_operation; burned fuel mass or corresponding energy; NCV; fossil carbon; oxidation; molar masses or applicable factor | fossil CO2 kg per reference flow | ghg-product-2011 |
| calc_r134a | r134a_input; r134a_air | Use a single closed boundary and period for storage S and installed charge C, all in kg. E_R134a = S_open + C_open + P_new + T_in - S_close - C_close - O_return - O_export - O_other - D_inside. P_new is externally procured free refrigerant; T_in is other external inflow including charge arriving in equipment. External outputs O_return, O_export and O_other are mutually exclusive dispatch categories; recovery/export is counted once. D_inside is verified destruction/transformation inside this boundary only; externally destroyed exported gas remains one external output, not a second D_inside deduction. Top-up from storage into equipment and recovery from equipment to retained storage are internal transfers: neither is P_new nor an external output. New installation charge remains in C_close; recovered gas retained on site remains in S_close. Record installation, replacement and decommissioning with the same terms. All masses are finite nonnegative; missing terms, a negative residual or any unexplained residual require review, never clamp to zero or infer leakage from top-ups alone. Only a reconciled, corroborated atmospheric release is assigned once to declared beneficiaries and divided by Q. For the separate r134a_input upstream quantity, use an external-origin batch consumption bridge: B_ext_used_kg = B_ext_open_kg + P_new_kg - B_ext_close_kg - U_return_kg - U_transfer_out_kg. B_ext_open/B_ext_close are unused externally supplied batch stock available for future withdrawal, separately identified from internally recovered refrigerant. U_return and U_transfer_out are disjoint unused returns/external transfers, not amounts already subtracted in B_ext_close. Internal recovery and recharging create no new purchase and never enter P_new. Reconcile batch IDs and stock movements with the physical S+C ledger, but do not substitute this consumption bridge for that release balance. Assign only the resulting current-period externally supplied consumption, including its attributable losses, to beneficiaries of the same system and period, then divide by Q once; purchased stock still on hand belongs to future consumption, not the current patient-transfer cohort. Missing, negative or unexplained batch residuals require review. If an initial-charge manufacture burden is already in an equipment/building supplier inventory, exclude that overlapping upstream burden from this input while retaining the complete physical batch and S+C quantity ledger; any separately modelled initial-charge manufacture follows the evidenced capital-life allocation once. | cp_cooling; S_open; C_open; P_new; T_in; S_close; C_close; disjoint external outputs; D_inside; asset and maintenance ledger  B_ext_open_kg; P_new_kg; B_ext_close_kg; U_return_kg; U_transfer_out_kg; | separate externally supplied consumed kg and verified atmospheric-release kg per reference flow | ghg-product-2011; epa-fugitive-2020 |
| calc_distance | transfer_output | Q counts unique patient-transfer IDs, not legs or missions. For leg l with actual distance d_l km and actual patient occupancy n_l, vehicle_km = sum(all d_l), loaded_vehicle_km = sum(d_l where n_l>0), empty_vehicle_km = sum(d_l where n_l=0), and patient_km = sum(n_l × d_l) over each actual patient trajectory. Staff/escorts are not n_l. Record each patient's boarded/alighted legs and actual endpoints; road/water/air route measures and hours/cycles remain separate. Patient-km, vehicle-km and Q are descriptors/native supplier bases with actual bridges, never universal conversions. | cp_mission; actual d_l; n_l; patient/leg joins | separate patient-km, vehicle-km and transfer counts | ghg-product-2011 |
| calc_fuel | diesel; gasoline; jet_kerosene; avgas | For each matching fuel grade, consumed_kg = total external-origin unused storage/onboard opening kg + external receipts kg - total unused storage/onboard closing kg - disjoint unused returns/transfers-out kg. Internal tank filling is not new receipt. Liquid volume converts as kg = volume_L × evidenced same-fuel density_kg_per_L at stated temperature; density finite positive. Keep mode/phase/grade, all onboard/station stocks and stationary/idling use; do not infer consumption from distance. Missing/negative/unexplained residual is review, not zero. Attribute actual consumed quantities once, then apply the quantity-state rule. For the same grade, period and boundary, consumed_kg = burned_kg + noncombustion_loss_kg. Retain supply burdens on total consumption. Measure burned_kg directly or subtract evidenced, disjoint non-combustion losses from verified consumption. Never deduct losses again from burner-side measurements. Account once for leaks, spills and venting by actual recovery, treatment or release destination. Require finite nonnegative quantities and suspend inference for review if evidence is missing or the balance fails. | cp_operation; stock; volume; density; external flows; measured combustion; non-combustion losses and destinations | fuel kg per reference flow | ghg-product-2011 |
| calc_energy | propulsion_electricity; support_electricity | Measured matched AC kWh ×3.6 = MJ. Support electricity is actual direct/pool AC consumption with its own attribution. For propulsion, retain a traceable AC-equivalent upstream-energy inventory for unspent stored charge: consumed_AC_equivalent = opening_AC_equivalent_stock + actual_AC_charging_receipts - closing_unused_AC_equivalent_stock - disjoint_external_energy_transfers. These are attributed upstream AC-equivalent accounting stocks, not physical battery MJ; they carry evidenced actual charging losses with the associated charge batches. A DC-only reading requires matched usable battery opening/closing state and evidenced charging-loss/conversion bridge before selecting the AC flow; no assumed unit efficiency or kWh/km. Unknown conversion or negative/unexplained residual is review. Future unused charge is not all current-transfer consumption. Remove charging/support overlap and normalize only cohort quantities once. | cp_operation; cp_support; AC meters; matched charge/loss/stock records | separate consumed MJ per reference flow | ghg-product-2011 |
| calc_assets | road_vehicle; water_vehicle; helicopter; fixed_wing; stretcher; defibrillator; workstation | For each actual asset a/component, f_a = u_a_cohort / u_a_lifetime, same validated driver definition/unit, finite positive lifetime and finite nonnegative cohort driver. Manufacturing-equivalent item quantity = f_a × 1 physical asset item; this does not assume supplier R=1. Match mode/configuration and actual native supplier R before vector scaling. Driver may be km, engine/flight hours, cycles or service/readiness time when evidenced, but unlike units or definitions are not added. Keep physical purchases, opening in-use assets and retirement separate from manufacturing equivalents. Allocate complete manufacture/maintenance/end-of-life or disjoint stages once, and keep all-user/period cumulative/remaining shares, readiness, replacement and early-retirement responsibility. The fractional item result is an attributed cohort quantity. Divide it by Q for a per-transfer item amount, or scale the cohort supplier inventory by its matched R and divide that inventory by Q once. A per-transfer input follows the per-reference route without another division. | cp_assets; cp_assets_care; cp_assets_support; asset ID; actual u_a_cohort/u_a_lifetime; native R | fractional manufacturing-equivalent items per reference flow | ghg-product-2011 |
| calc_supplier | subcontract; all actual supplier components | Require actual finite positive R_native with matching native quantity unit AND function, patient/mission/capacity/clinical scope and lifecycle stages. Same item dimension does not equate one vehicle mission to one patient transfer. Cohort path: supplier vector × A_native/R_native, then /Q once. Already per-reference path: vector × I_native/R_native without another /Q. Paths are alternatives. Derive a supplier vehicle-km/patient-km/time quantity only from actual compatible mission/leg records; do not convert by a generic occupancy ratio. Full purchased modules and repeated own fuel/assets/crew/clinical/support phases are exclusive. | cp_mission; cp_assets; cp_assets_care; cp_assets_support; cp_support; actual native R and scope | dimensionless semantic/native supplier multiplier | ghg-product-2011 |
| calc_voice | voice | Actual connected minutes = seconds/60, finite nonnegative time, actual matching supplier minute R and responsibility; call count is not Q and no universal radio/data/device energy follows from duration. | cp_support; actual seconds; native R | min per reference flow | ghg-product-2011 |

Operational equations are authored foreground controls, not clinical prescriptions, fleet lifetimes or industry factors. Native references R, applicable densities, time/lifetime/driver denominators and Q must be finite positive. Assets preserve separate physical and allocation ledgers: cumulative beneficiary/period fractions cannot exceed 1 and complete actual life closes all-user/readiness/loss/early-retirement shares to 1. Predicted life is a disclosed scenario with remaining shares and reconciliation; unknown life is not forced to 1 or zero. No repeated share or normalization of an already attributed/per-reference quantity.

EPA material-balance guidance distinguishes stored refrigerant, acquisitions/disbursements and operating-equipment capacity changes. Its nominal full-charge capacity is not assumed to equal measured installed charge in this PCR: use actual stock/charge records or an evidenced bridge with uncertainty. The more explicit actual-charge/batch/inside-destruction controls here are authored operational choices. Do not use the source's purchased-gas shortcut, default leakage factors or GWP tables as an inventory default.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | whole service category | Actual ambulance patient-transport function and mode, not emergency label, vehicle appearance, ordinary passenger or pure rescue; staffing/equipment presence or absence explicit. | un-cpc-2025; cp_mission |
| dq_patient | patient and mission ledgers | Unique trajectory, actual endpoints/time/load, partial/aborted/no-transport status and distinct patient/crew/escort counts; no kilometre/task equivalence. | cp_mission; who-ambulance-2025 |
| dq_phases | all contributions | All empty, return, repositioning, dispatch, idle/readiness/failed resources retained by responsibility; no duplicate all-pool allocation to each patient. | cp_mission; cp_operation; ghg-product-2011 |
| dq_native | all inventories and suppliers | Actual native quantities and matched R/function/capacity/stages, consumption stocks, AC/DC point and lifetime/history; unknown applicable mode-specific inputs/emissions are gaps, not zero or generic proxies. | cp_operation; cp_assets; cp_assets_care; cp_assets_support; cp_support; cp_cooling |
| dq_public | published dataset | Disclose geography/year, mode/need/support composition, supplier/proxy gaps, unresolved identities and uncertainty; public records aggregate sensitive patient/endpoints while retaining restricted actual evidence. | cp_mission; ghg-product-2011 |

## 9. Validation Rules

Require one transfer_output and finite positive Q in the declared function/mode/support/capacity/need stratum. Check actual patient trajectories/terminal scope rather than counted calls, vehicles, legs, crew or referrals. Do not normalize Q=0 readiness periods or delete aborted/empty/waiting burdens. Keep patient-km, vehicle-km, duration, capacity and transfer units separate; verify actual bridges to any supplier basis.

Check every card is atomic, actual external consumption rather than receipts, AC supply versus DC/unused charge, correct raw/attributed/per-reference state and only one allocation/normalization. Preserve complete vehicle/clinical/ICT/station lifetime history and actual cooling storage/charge balance. Match supplier R and covered stages; no complete module plus duplicated own operation, no receiving-hospital output inside core ambulance by assumption. Add actual unlisted flows and retain missing applicable data and unverified identities. A target check pass is not clinical, operating-compliance, scientific or methodology approval. Sources: `un-cpc-2025`; `who-ambulance-2025`; `ghg-product-2011`; `epa-fugitive-2020`; `who-waste-2024`.

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Ambulance-service LCA within compatible patient-transfer function, mode, actual route/time, clinical support and capacity. |
| allowed_use | Actual native quantities with complete mission/all-user support boundaries and semantically matched supplier references; explicit mode-stratified comparisons. |
| excluded_use | Clinical/operating authorization; ranking modes from unmatched trip/patient-km averages; assuming zero empty/readiness or universal occupancy/clinical need. |
| required_metadata | All qualifiers, Q, actual patient/leg/phase quantities, support/readiness allocation, native supplier R/scopes, fuel/charge/asset history and geography/year. |
| required_quality_disclosure | Partial/aborted/no-transport scope, unmatched mode inputs, missing quantities/identities, future stock, supplier/lifetime/clinical-support and allocation uncertainty. |
| update_trigger | Mission/mode/capacity/clinical-support mix, routes/readiness, fleet energy or charging, suppliers/assets/lifetimes/cooling/waste or verified-source changes. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF 359–363, 376, 506–508; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole ambulance category and ordinary-passenger/rescue/clinical boundaries; mode-specific service applicability is assessed from actual function. No transport intensity factors. |
| who-ambulance-2025 | official_guidance | WHO, Prehospital emergency care – operational guidance for ambulance systems (2025), ISBN 9789240114067, PDF 42–44, 51–52, 67–68, 72, 100–101, 117, 121–122, 125–126 (printed 28–30, 37–38, 53–54, 58, 86–87, 103, 107–108, 111–112); https://www.who.int/publications/i/item/9789240114067 | Actual land/air/water ambulance, dispatch/clinical/handover/hygiene/resource context only. Emergency-system staff/equipment standards do not override broader CPC scope; no clinical doses/minimum staffing or measured inventory rates adopted. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, printed 28–29, 36, 42, 62–63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General function/lifecycle/data/allocation; operational patient/vehicle/phase, stock/charging and lifetime equations are authored controls, not empirical ambulance factors. |
| epa-fugitive-2020 | official_guidance | US EPA, Greenhouse Gas Inventory Guidance: Direct Fugitive Emissions from Refrigeration, Air Conditioning, Fire Suppression, and Industrial Gases(December 2020), PDF 11–12, 15 (printed 8–9, 12); https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | Stored refrigerant, acquisitions/disbursements and equipment-capacity material-balance structure. Actual-charge/batch controls authored separately; default purchased-gas/leakage/GWP values not adopted. |
| who-waste-2024 | official_guidance | WHO,Health-care waste, 24 October 2024, Types of waste and Environmental and climate impact; https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Hazard segregation and actual treatment context; no global fractions or hospital bed-day rates. |
