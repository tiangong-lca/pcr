---
pcr_id: pcr.community-social-and-personal-services.education-services.early-childhood-development-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Center-based infant and toddler development education

## 1. Scope and Applicability

Apply this PCR to in-person, center-based infant and toddler classroom education for children younger than 36 months at attendance. The operator must document an age-appropriate curriculum, trained educators, planned and delivered learning experiences, and a routine for observing development and adapting instruction. Intentional activities that support social-emotional development, communication, play, and exploration may be embedded in feeding, hygiene, and rest routines. Count those routines only during an eligible, integrated classroom session.

Establish ISCED 2011 level 0 eligibility for the reported programme. Retain its traceable official classification or use curriculum, timetable and calendar evidence to verify that enrolled children are expected to take part in intentional educational activities for the equivalent of at least two hours a day on at least 100 days per year (§110). Document educational time separately from other activities in the site schedule. Identify early childhood educational development (ISCED-P 010) for the programme or stage actually attended, using the official classification or equivalent evidence of its educational content. For integrated programmes spanning both level 0 categories, use the educational properties of each year, stage or cycle to classify the sessions attended (§109). When programme records show no such subdivision, classify participants younger than three as 010 and those aged three or older as 020. After establishing the category, count only eligible delivered attendance for children younger than 36 months at attendance. Measure actual child-minutes separately from the planned programme threshold.

The infant and toddler classrooms in the Options for Learning Early Head Start program illustrate the route. The provider describes small-group play-based learning and developmental objectives, and a California inspection records actual infant and toddler classrooms, on-site feeding, diapering facilities, bedding laundry, and play space. These records establish operation of the classroom route. Verify eligibility of the reported programme and attended stage as ISCED-P 010 or equivalent separately. Determine actual staffing, attendance, assets and material inputs at each studied center.

Excluded outputs are pre-primary instruction for ages 3–5, custodial day-care or supervision with only incidental play, stand-alone extended-hours care, home visiting, family child-care homes, day camps, stand-alone family support or health services, and separately delivered specialist programmes. A provider name, licence, subsidy, or toy inventory alone cannot substantiate educational scope. If the same site provides multiple services, identify the attended time and resource drivers for each service. Reject records that cannot distinguish the target classroom sessions.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.education-services.early-childhood-development-services |
| classification_refs | CPC 3.0 92110, bounded to this center-based classroom route. Adjacent pre-primary education 92120 and care-only child day-care 93510 are separate services. |
| covered_products | Scheduled, curriculum-led, center-based developmental classroom education for infants and toddlers under 36 months at attendance. |
| excluded_products | Pre-primary education for ages 3–5, care-only provision, day camps, home-based provision and separately delivered support or specialist services. |
| representative_product | In-person Early Head Start infant and toddler classroom education with an organized learning environment and integrated daily routines. |
| production_route | Classroom and curriculum preparation, in-person provision with routine support and hygiene, facility and equipment service, and waste treatment. |
| market_state | Delivered and recorded classroom education at the center. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivered center-based infant and toddler development education at one eligible classroom. |
| How much | One child-hour of eligible attendance. One counted delivery unit represents 60 eligible child-minutes. |
| How well | Educator-led provision under an identified curriculum with age-appropriate developmental activities, documented staffing and group configuration, and evidence of delivery. |
| How long or cycle | One hour of actual attendance within eligible delivered classroom intervals. Fractions are counted from recorded minutes. Use a complete representative operating year, including preparation and closure intervals, as the site observation period. |
| reference_flow_link | `delivered_child_hour` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered center-based infant and toddler development education attendance unit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Center and classroom cohort; age at attendance and age bands; curriculum, evidence of programme eligibility and evidence linking delivered sessions to ISCED-P 010 or equivalent; schedule and actual attendance method; group size and educator ratio; delivery and support inclusions; operating year and location; meter and asset boundaries; shared programme splits; transport boundary. |

Declare the qualifiers in the dataset metadata, process notes, exchange comment, or an equivalent field of the foreground data package.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `attendance_hours` | reference product | Number of items | item | For each child and date, intersect the check-in to check-out intervals with the actual delivered classroom session attributed to ISCED-P 010 or equivalent under the programme and stage rules in Section 1 and the period before the child's 36-month birthday. Remove overlaps, merge duplicate attendance, sum eligible child-minutes and divide by 60 child-minutes per delivery unit. Preserve the fractional result without rounding per child or session. One delivery unit corresponds to one child-hour of actual eligible attendance, regardless of how the 60 eligible minutes are distributed across records. Room operating hours, child places, staff hours and enrolment are separate records. |
| `utility_units` | utility records | Recorded physical property | kWh, m3, kg | Keep metered commodities separate. Preserve the meter multiplier and interval. State the natural-gas standard conditions where applicable and the measured conversion basis if using heating values. Keep water as volume unless a documented density conversion is required. |
| `inventory_ratio` | inventory exchanges | Exchange-specific property | Quantity per reference flow | Divide the attributable quantity for the same site and observation period by the total eligible delivery unit count for the same period. Sum quantities and attendance before division when combining compatible cohorts. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Classroom-based developmental programme preparing to deliver eligible sessions from an identified center, with metered utilities, acquired classroom inputs and a traceable room and equipment stock. |
| starting_condition_role | Foreground activity collection starts with programme and site preparation. Include upstream production and delivery of attributable goods and utilities, the life cycle of used assets, and downstream treatment of attributable residues. |
| product_classification_scope | Intentional, age-appropriate group learning at a center for children younger than 36 months, including integrated daily routines within delivered learning sessions. Verify that the programme or attended stage meets ISCED-P 010 or equivalent under the programme and stage rules in Section 1. |
| recursive_input_rule | For a subcontracted eligible classroom interval, account for the supplier's verified service inventory once, or directly model its underlying exchanges once. Exclude the interval from the operator's own delivered-hours denominator unless the operator is reporting the consolidated service. |
| upstream_dataset_requirement | Match commodities, asset composition or full asset profiles, food and purchased services to actual geography, date, technology and unit. Check whether supplier boundaries include delivery, utility generation, refrigeration, maintenance or treatment. |
| disclosure | Disclose site and reporting period, eligible room and session boundaries, actual ages and curriculum, colocated services, treatment routes, optional activities, asset coverage, excluded household activity and foreground evidence gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_curriculum` | provision | Include preparation, educator planning and documentation, classroom learning, integrated rest, feeding and toileting, room turnover and supporting utilities. Include the operation attributable to keeping the room ready during closures. Record process groups as contributions to the single service output. | `un-cpc3-2025`, `hhs-head-start-2025`, `options-infant-toddler`, `cdss-options-inspection` |
| `boundary_carriers` | material supply and facilities | Include upstream materials, electricity and fuels, water supply, on-site fuel combustion and direct refrigerant losses when present. Include the attributable life cycle of rooms, durable equipment, replacement and final treatment, including leased assets. | `hhs-head-start-2025`, `cdss-options-inspection`, `ec-pef-2021` |
| `boundary_routines` | meal and hygiene | Account for operator-supplied food actually consumed or discarded within the programme, plus its preparation and cleaning. Include diapers, wipes and laundry attributable to the centre, including brought-in articles consumed or treated by the service when evidenced. Identify home-prepared food brought by participants and document the supplied ingredient data or assess coverage for missing data. | `hhs-head-start-2025`, `cdss-options-inspection`, `cdc-ece-hygiene-2024` |
| `boundary_transport` | logistics | Include attributable delivery of materials and operator-managed journeys serving eligible sessions, including empty return legs attributable to the service. Independent household travel, personal staff commuting and household use outside the center are outside this declared product boundary. Disclose these exclusions for comparisons. | `ec-pef-2021` |
| `boundary_residues` | residues and asset retirement | Track separately the wastewater discharge, putrescible food, used diapers, recycling and residual disposal streams, and asset recovery routes. Use actual collection and treatment contracts, including the relevant journey. Record an elementary emission only at its actual direct release or inside the linked treatment inventory. | `cdss-options-inspection`, `cdc-ece-hygiene-2024`, `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `classroom-provision` | Curriculum preparation and learning delivery | required | | Plan and deliver eligible classroom learning and record attendance. | 1 item |
| `facility-operation` | Classroom environment and utilities | required | | Maintain learning rooms and common support areas, including heating, cooling, ventilation and lighting. | Per reference flow |
| `hygiene-laundry` | Diapering, sanitation and bedding laundry | required | | Account for classroom hygiene, handwashing, cleaning and on-site or contracted laundry where used. | Per reference flow |
| `feeding` | Integrated meal and bottle service | conditional | Food or drink is provided, prepared or served during eligible attendance. | Account for ingredients, serving, refrigeration, washing and food waste. | Per reference flow |
| `capital-service` | Room, playground and durable equipment provision | required | | Allocate each asset's component manufacture, installation, major replacements and retirement across its complete service life. | Per reference flow |
| `service-logistics` | Supply and programme-related journeys | conditional | The provider causes a delivery, collection or dedicated staff or child trip within this boundary. | Inventory transport separately when outside upstream or treatment profiles. | Per reference flow |
| `residue-management` | Operational residue collection and treatment | required | | Reconcile generated waste to actual treatment and wastewater discharge. | Per reference flow |

Rows give distinct exchanges to assess. When the site uses additional fuels, foods, materials, refrigerants or treatment routes, record each actual exchange separately with a reconciled quantity and supplier or treatment boundary. Document absent flows; a missing record is an evidence gap. A bundled purchased activity may use one evidenced service profile for the entire operation if its covered components are removed from separately modelled foreground exchanges.

### Process: Curriculum preparation and learning delivery (`classroom-provision`)

#### Inputs

##### Product flows

###### Classroom printing paper (`classroom_paper`)

Print planning records or classroom materials only where physically used. Use this mass flow for uncoated printing or copy paper supplied at the mill gate. Add delivery to the actual site if the chosen dataset ends at the mill and delivery is otherwise unaccounted for.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_classroom_goods`
- Sources: `hhs-head-start-2025`

###### Paperboard picture book (`paper_board_book`)

For short-lived programme copies, use net consumption. Record a long-lived copy as an asset instead under the asset ledger.

- Selected flow: Paperboard picture book
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_classroom_goods`
- Sources: `hhs-head-start-2025`

#### Outputs

##### Product flows

###### Delivered center-based infant and toddler development education attendance unit (`delivered_child_hour`)

One delivered attendance unit represents 60 eligible child-minutes. Preserve fractional units from actual records and aggregate before normalization.

- Selected flow: Delivered center-based infant and toddler development education attendance unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_attendance`
- Sources: `options-infant-toddler`, `un-cpc3-2025`

### Process: Classroom environment and utilities (`facility-operation`)

#### Inputs

##### Product flows

###### Grid electricity (`site_electricity`)

Record electricity at the supply boundary, disaggregating classroom, kitchen, laundry and common circuits where measured. Reconcile submeter totals to mains.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `ec-pef-2021`

###### Pipeline natural gas (`site_natural_gas`)

Include only where a gas-fired appliance serves the eligible operation. Use the invoice and combustion equipment log. Use the pipeline handover volume at the conditions declared by the supplying process. Document matching temperature, pressure, composition, heating value and density before any volume, mass or energy conversion.

- Selected flow: Natural gas, gaseous `4f19ca0e-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Volume / m3
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_combustion`
- Sources: `ec-pef-2021`

###### Purchased district heat (`site_district_heat`)

Include only where a network supplies thermal energy. Reconcile the supply boundary with any separately recorded equipment energy.

- Selected flow: Purchased district heat
- Flow property / unit: Energy / MJ
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_combustion`
- Sources: `ec-pef-2021`

###### Municipal tap water (`site_mains_water`)

Capture supply to handwashing, toilets, drinking, kitchen, laundry and cleaning where attributable, reconciling end uses to one supply total.

- Selected flow: Municipal tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `cdss-options-inspection`, `cdc-ece-hygiene-2024`

###### R-134a refrigerant (`r134a_service_fill`)

Example for an appliance charged with this refrigerant. Record the purchased service refill, keeping initial charge in the asset profile when covered there. Use the plant-gate product only for kilograms of separately supplied R-134a, as verified against the equipment and service record. Account for unbundled delivery and keep actual atmospheric losses in the separate elementary exchange.

- Selected flow: refrigerant, R134a (tetrafluoroethane) `210b4222-adda-4097-9e79-f2c9a6c172e4`
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerants`

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide to air (`direct_fossil_co2`)

For actual on-site fossil fuel use, use measurement or a documented equipment and fuel-specific emission factor. Keep combustion outside fuel-supply profiles where represented here. Use this flow for a release to air when the receiving-air compartment is unspecified. If a more specific receiving-air compartment is documented, use the corresponding flow for the study.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_combustion`
- Sources: `ec-pef-2021`
- Range: IPCC stationary natural gas factor screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 54300
  - Upper: 58300
  - Unit: kg/TJ
  - Basis: kg CO2 per TJ of attributable fossil natural gas actually combusted in the commercial or institutional stationary equipment on a net calorific basis. Convert matching billed volume with supplier-specific net calorific value at matching reference conditions. Apply only to this equipment and fuel route and use verified local factors or measurements where available.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-combustion-2006`

###### Fossil methane to air (`direct_fossil_methane`)

Quantify the direct release for the actual on-site equipment and fuel when applicable. Use the selected UUID only for a direct release to non-long-term air with no finer known receiving-air class (1.3.4). Use the matching flow for a verified more specific compartment.

- Selected flow: methane (fossil) `08a91e70-3ddc-11dd-9610-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_combustion`
- Sources: `ec-pef-2021`
- Range: IPCC stationary natural gas factor screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1.5
  - Upper: 15
  - Unit: kg/TJ
  - Basis: kg CH4 per TJ of attributable fossil natural gas actually combusted in the commercial or institutional stationary equipment on a net calorific basis. Convert matching billed volume with supplier-specific net calorific value at matching reference conditions. Apply only to this equipment and fuel route and use verified local factors or measurements where available.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-combustion-2006`

###### Nitrous oxide to air (`direct_n2o`)

Quantify the direct release for the actual on-site equipment and fuel when applicable. Use the selected UUID only for a direct release to non-long-term air with no finer known receiving-air class (1.3.4). Use the matching flow for a verified more specific compartment.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_combustion`
- Sources: `ec-pef-2021`
- Range: IPCC stationary natural gas factor screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0.03
  - Upper: 0.3
  - Unit: kg/TJ
  - Basis: kg N2O per TJ of attributable fossil natural gas actually combusted in the commercial or institutional stationary equipment on a net calorific basis. Convert matching billed volume with supplier-specific net calorific value at matching reference conditions. Apply only to this equipment and fuel route and use verified local factors or measurements where available.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-combustion-2006`

###### R-134a to air (`direct_r134a`)

Use the equipment service ledger and reconciled charge balance to quantify escaped mass. Track refrigerant sent for reclamation or treatment in its own exchange. If the asset or contractor profile already includes the same release, attribute it there once. Use the selected UUID only for a direct release to non-long-term air with no finer known receiving-air class (1.3.4). Use the matching flow for a verified more specific compartment.

- Selected flow: HFC-134a `fe0acd60-3ddc-11dd-a6d2-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerants`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For active R-134a equipment, divide kg released by measured kg of the same species available in the same equipment boundary and period: opening installed charge plus all additions and transfers in. Reconcile closing charge and documented transfers out including recovery. Apply only with a positive denominator and test zero release against the records.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `epa-refrigerant-balance-2023`

### Process: Diapering, sanitation and bedding laundry (`hygiene-laundry`)

#### Inputs

##### Product flows

###### Disposable infant diaper (`disposable_diaper`)

Use clean net article mass and reconciled issues to eligible classrooms. Keep added moisture and excreta in the distinct waste measurement. Use this factory-gate flow for clean disposable diapers of the confirmed fluff-pulp and superabsorbent polymer construction, in kg of diapers. Separate other product constructions and count the attributable packaging and delivery once.

- Selected flow: Disposable baby diapers and training pants (fluff pulp and SAP) `ac1ae920-8f38-5e06-ade8-2a8ee2924961`
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hygiene`
- Sources: `cdss-options-inspection`, `cdc-ece-hygiene-2024`

###### Pre-moistened disposable wipe (`disposable_wipe`)

Count actual wipe consumption and use the article mass in its supplied moisture state.

- Selected flow: Pre-moistened disposable wipe
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hygiene`
- Sources: `cdc-ece-hygiene-2024`

###### Liquid hand soap (`hand_soap`)

Use net issued formulation mass and associated packaging records.

- Selected flow: Liquid hand soap
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hygiene`
- Sources: `cdc-ece-hygiene-2024`

###### Sodium hypochlorite solution (`sodium_hypochlorite`)

Record the actual as-supplied formulation and concentration when this chemical is used. Count newly added dilution water in the water balance.

- Selected flow: Sodium hypochlorite solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hygiene`
- Sources: `cdc-ece-hygiene-2024`

###### Liquid laundry detergent (`laundry_detergent`)

Record formulated detergent mass for on-site laundering of assigned textiles and reconcile dosing and load records.

- Selected flow: Liquid laundry detergent
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hygiene`
- Sources: `cdss-options-inspection`, `cdc-ece-hygiene-2024`

###### Commercial bedding laundry service (`contract_laundry`)

For off-site service, use dry textile mass and a verified service profile. Add only transport outside the supplier's profile.

- Selected flow: Commercial bedding laundry service
- Flow property / unit: Dry textile mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_laundry`
- Sources: `cdss-options-inspection`, `ec-pef-2021`

###### Polyethylene bin liner (`waste_liner`)

Model issued liner mass independently from the moist waste contents.

- Selected flow: Polyethylene bin liner
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hygiene`
- Sources: `cdss-options-inspection`, `ec-pef-2021`

### Process: Integrated meal and bottle service (`feeding`)

#### Inputs

##### Product flows

###### Powdered infant formula (`infant_formula`)

Use the issued dry powder mass if served. Record preparation water separately and resolve the actual product and supplier.

- Selected flow: Powdered infant formula
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food`
- Sources: `hhs-head-start-2025`

###### Pasteurized cow milk (`food_milk`)

Use measured or supplier-certified milk mass where served. Retain the conversion basis if receipts record volume.

- Selected flow: Pasteurized cow milk
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food`
- Sources: `hhs-head-start-2025`, `cdss-options-inspection`

###### Dry milled rice (`food_rice`)

Example ingredient. Link raw quantities to recipes and portions actually served, including preparation losses.

- Selected flow: Dry milled rice
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food`
- Sources: `hhs-head-start-2025`, `cdss-options-inspection`

###### Fresh banana (`food_banana`)

Example ingredient. Record received mass and account for peel and uneaten food in the correct waste route.

- Selected flow: Fresh banana
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food`
- Sources: `hhs-head-start-2025`, `cdss-options-inspection`

###### Liquid dishwashing detergent (`meal_dish_detergent`)

Use dosing and stock reconciliation for actual center cleaning of cups, feeding items or dishes.

- Selected flow: Liquid dishwashing detergent
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food`
- Sources: `hhs-head-start-2025`, `cdc-ece-hygiene-2024`

###### Aseptic liquid-food carton (`food_pack_carton`)

Include only where an actual carton is separately attributable and upstream food inventory does not include it.

- Selected flow: Aseptic liquid-food carton
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food`
- Sources: `ec-pef-2021`

### Process: Room, playground and durable equipment provision (`capital-service`)

#### Inputs

##### Product flows

###### Ready-mixed structural concrete (`building_concrete`)

Example building component when present and modelled from quantities. Use the installed mix and lifetime share, including attributable installation loss without duplication.

- Selected flow: Ready-mixed structural concrete
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `hhs-head-start-2025`, `ec-pef-2021`

###### Structural sawn timber (`building_timber`)

For timber construction, reconcile the actual installed material and any separately recorded replacement to lifetime share.

- Selected flow: Structural sawn timber
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `hhs-head-start-2025`, `ec-pef-2021`

###### Flat window glass (`building_glass`)

Where glazing is inventoried separately, document the actual glazing and replacement schedule.

- Selected flow: Flat window glass
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `hhs-head-start-2025`, `ec-pef-2021`

###### Gypsum wallboard (`building_gypsum_board`)

Include actual fit-out and major refits when separated from the full facility dataset.

- Selected flow: Gypsum wallboard
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `hhs-head-start-2025`, `ec-pef-2021`

###### Portable infant crib (`classroom_crib`)

Use actual configured crib profile and the eligible lifetime share. Specify separately included mattress or bedding.

- Selected flow: Portable infant crib
- Flow property / unit: Item count / item
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `cdss-options-inspection`, `ec-pef-2021`

###### Cotton fitted crib sheet (`classroom_sheet`)

Use actual material and recorded textile replacement. Keep routine washing in the hygiene process.

- Selected flow: Cotton fitted crib sheet
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `cdss-options-inspection`, `ec-pef-2021`

###### Fixed timber playground climbing frame (`outdoor_play_frame`)

Example durable play item if used. Use installed configuration and verified access-time allocation.

- Selected flow: Fixed timber playground climbing frame
- Flow property / unit: Item count / item
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `cdss-options-inspection`, `ec-pef-2021`

###### Moulded polyethylene stacking toy (`classroom_toy`)

Example durable learning item. Document the actual polymer or use a supplier whole-product profile and retain the actual service life.

- Selected flow: Moulded polyethylene stacking toy
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `hhs-head-start-2025`, `ec-pef-2021`

###### Electric air-source heat pump (`building_heatpump`)

Where used, identify size and initial refrigerant coverage in the asset profile and account for operation and leaked mass through the facility ledger once.

- Selected flow: Electric air-source heat pump
- Flow property / unit: Item count / item
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ec-pef-2021`

###### Tablet computer (`site_tablet`)

Allocate attendance or teaching tablets using attributable device use, including replacements.

- Selected flow: Tablet computer
- Flow property / unit: Item count / item
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `cdss-options-inspection`, `ec-pef-2021`

#### Outputs

##### Waste flows

###### Discarded tablet computer (`retired_tablet`)

Reconcile discarded devices in the tablet cohort to retirement, continued use, repair, reuse and transfers. Use this count exchange only when the verified receiving treatment is specified per matching device. For a receiving treatment specified by mass, use a matching waste exchange in kg in place of the count exchange for those units. Obtain net received kg by matching the cohort to receiver scale tickets, excluding tare and components or accessories treated separately. For a documented prospective route, use evidence for the same device specification and received configuration. Apply the centre-period eligible lifetime use share to the matched quantity and include treatment once, only where the acquisition or asset profile excludes it. Keep the exchange unresolved when the quantity or receiving route lacks support.

- Selected flow: Discarded tablet computer
- Flow property / unit: Item count / item
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset_end`
- Sources: `ec-pef-2021`

###### Clean demolition concrete (`retired_concrete`)

For concrete removal, reconcile recovered and disposed fractions to the actual demolished mass and the attributable lifetime share.

- Selected flow: Clean demolition concrete
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset_end`
- Sources: `ec-pef-2021`

###### Recovered R-134a refrigerant for reclamation (`recovered_r134a`)

If applicable, maintain a manifest of recovered refrigerant and its destination. Record destruction separately from reclamation when used.

- Selected flow: Recovered R-134a refrigerant for reclamation
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset_end`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For each retirement, divide the kg of R-134a weighed for reclamation by measured kg of R-134a present immediately before removal from that asset. Close the balance with remaining charge, verified other transfers and direct losses from the same event.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `epa-refrigerant-balance-2023`

### Process: Supply and programme-related journeys (`service-logistics`)

#### Inputs

##### Product flows

###### Freight transport by diesel light van (`diesel_van_freight`)

Example purchased inbound supply transport. Match vehicle class, geography, load basis and reserved or empty-service legs to the chosen dataset.

- Selected flow: Freight transport by diesel light van
- Flow property / unit: Freight transport work / t km
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `ec-pef-2021`

###### Passenger transport by diesel minibus (`diesel_minibus_transport`)

Example purchased programme trip. Use actual eligible passengers and vehicle kilometres to assign load and account for empty return burdens once.

- Selected flow: Passenger transport by diesel minibus
- Flow property / unit: Passenger transport work / person km
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `ec-pef-2021`

###### Road diesel fuel (`vehicle_diesel`)

Use where the provider operates an allocated diesel vehicle without a complete purchased transport dataset. Include the separate vehicle lifetime and operating inventory.

- Selected flow: Road diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `ec-pef-2021`

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide to air (`vehicle_fossil_co2`)

Add direct combustion for owned diesel operation if absent from the modelled transport profile. Add each other evidenced combustion release as a separate flow. Use this flow for a release to air when the receiving-air compartment is unspecified. If a more specific receiving-air compartment is documented, use the corresponding flow for the study.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `ec-pef-2021`
- Range: IPCC road diesel factor screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 72600
  - Upper: 74800
  - Unit: kg/TJ
  - Basis: kg CO2 per TJ of verified road-diesel fuel use on a net calorific basis. Reconcile actual matched fuel with run records and the appropriate supplier energy basis. Use only for the pure fossil road diesel component actually combusted in the operated vehicle. Separate renewable components and account for their factors once.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-combustion-2006`

### Process: Operational residue collection and treatment (`residue-management`)

#### Outputs

##### Waste flows

###### Sanitary wastewater to municipal sewer (`wastewater_to_sewer`)

For the sewer route use metered discharge or reconcile supply, verified non-sewer uses and identified storage changes. Apply loading data where material to treatment.

- Selected flow: Sanitary wastewater to municipal sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_discharge`
- Sources: `cdss-options-inspection`, `cdc-ece-hygiene-2024`

###### Used disposable infant diapers (`used_diapers`)

Use the as-discarded wet mass and actual authorized treatment. Follow separate classification where an operator has a distinct waste profile.

- Selected flow: Used disposable infant diapers
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residues`
- Sources: `cdss-options-inspection`, `cdc-ece-hygiene-2024`

###### Discarded disposable wipes (`used_wipes`)

Measure separately or estimate the wipe fraction of a shared stream based on representative weighed audits. Allocate the one treatment route once.

- Selected flow: Discarded disposable wipes
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residues`
- Sources: `cdc-ece-hygiene-2024`

###### Source-separated food waste (`food_waste`)

Use separately weighed preparation and plate residues when routed as food waste. Document anaerobic digestion, composting or actual destination. Use this UUID for separately collected discarded food intended for human consumption at the handoff before treatment. Keep packaging, nonfood components and the receiving treatment distinct.

- Selected flow: Food Debris `55feef47-26fa-48d1-bcf5-1eb581143bd7`
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residues`
- Sources: `cdss-options-inspection`, `ec-pef-2021`

###### Waste corrugated cardboard (`paper_recycling`)

Record measured discarded transport cartons and their actual route, without duplicating packaging included upstream.

- Selected flow: Waste corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residues`
- Sources: `ec-pef-2021`

###### Mixed residual municipal solid waste (`site_residual_waste`)

Use this distinct collected stream for the residual mass after removing separately inventoried fractions. Reconcile component estimates to actual contractor lift weights.

- Selected flow: Mixed residual municipal solid waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable period quantity divided by the total eligible delivery unit count.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residues`
- Sources: `cdss-options-inspection`, `ec-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct` | exclusive quantities and overlapping services | Subdivide by attributable room, activity, time, actual issues or submeter. A clock minute for one child counts once in the service delivering it. Separately classify pre-primary attendance, care-only sessions and unrelated uses of shared space. Treat feeding and hygiene inside an eligible integrated session as support rather than separate outputs; allocate separately delivered services to their own outputs. | `un-cpc3-2025`, `hhs-head-start-2025`, `ec-pef-2021` |
| `allocate_shared` | common operations | Partition each shared pool by a verified physical cause. Prefer measured electricity, heat, or water demand by zone or task. For otherwise comparable rooms, use conditioned zone area times actual conditioning time for building baseload, supported by zone schedules and load checks. For shared laundry and kitchen use actual dry loads, equipment cycles or recipe issues, depending on the measured flow. Allocate preparation, turnover and closed-hour standing loads to beneficiary programmes using their attributable room reservation or zone service. Keep building bound or utilities allocated away from the cohort visible in the balance. | `cdss-options-inspection`, `ec-pef-2021` |
| `allocate_assets` | each durable asset or independently replaced component | Assemble the full quantities for acquisition or construction, delivery, installation, maintenance and replacement, and retirement for each asset or component. Use causally relevant lifetime drivers in nonoverlapping intervals across every user, e.g. reserved conditioned area-hours for the building, assigned child-place-hours for cribs, verified reservation time for shared play fixtures or device use-hours for tablets. Assign dedicated standby and idle reservation to the beneficiary programme. Track truly unassigned periods as a separate residual and report their impact and cause. For each component and burden pool the sum of lifetime driver shares over all programmes, activities, sites or onward use and unassigned residual equals one. Use an evidenced lifetime scenario for future periods and test sensitivity to remaining life and utilization. | `cdss-options-inspection`, `hhs-head-start-2025`, `ec-pef-2021` |
| `allocate_asset_replacement` | asset retirement, reuse and replacement | Model separately identifiable replacements over their own years and beneficiaries, or include them in a complete component profile once. Retain historical and projected uses when an asset changes programme, is leased, or gets a second user. Report which programme or residual bears early retirement and reconcile treatment or onward stock transfer to one complete original. Use mass fractions for material treatment routes and document the chosen recycling convention without a duplicate avoided-production credit. | `ec-pef-2021` |
| `allocate_denominators` | reporting cohort and burden pools | Reject zero or missing eligible attendance and impossible, missing or unclosed allocation drivers. Do not replace the denominator with enrolled places or paid hours. If some classes are vacant, canceled or only partly attended, retain their consumed readiness resources in the appropriate shares. A separate child development outcome, fee, grant or staff headcount cannot allocate a physical burden without measured causal support. | `ec-pef-2021`, `cdss-options-inspection` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_attendance` | `classroom-provision` | Eligible delivered attendance | Attendance and teaching record | Pseudonymous attendance key, age eligibility at visit, date, time zone, classroom, programme or stage, evidence of stage or undivided programme classification, check-in and check-out, delivery segment, curriculum activity, staffing and supervision, closure reason | Match classroom delivery and corrected sign-in/out; deduplicate transfers by child and minute. Aggregate after linking each interval to the eligible programme or stage and applying the age and service filters. | h | Daily | Full operating year | Check classroom and operator | per reference flow | Attendance export and correction log, session record, age and overlap checks, privacy-preserving totals |
| `cp_classroom_goods` | `classroom-provision` | Learning consumables | Stock issue and procurement | SKU, material, receipt and issue, net mass or unit count and checked net mass, stock, damaged or returned quantity, beneficiary classroom | Verify item master and weigh representative units where necessary; reconcile stocks, returns and issues to classroom. | kg | Per issue and monthly close | Full operating year | Classroom and relevant storeroom | per reference flow | Purchase receipts, weights, stock difference explanations |
| `cp_electricity` | `facility-operation` | Electrical supply | Meter | Supply and zone meter IDs, readings, dates, multiplier, tariffs, equipment schedule, meter coverage | Reconcile mains and submeter readings, including closures and standing loads. If unmetered at end use, derive and check a physical load estimate from appliance or circuit data. | kWh | Interval reading or bill | Full operating year | Center, affiliated circuits and supported zones | per reference flow | Bills, interval exports, meter map and balance |
| `cp_combustion` | `facility-operation` | Heat, fuel and direct combustion | Bill, equipment and emission record | Fuel quantity and standard conditions, heat meter, auxiliary equipment, run logs, fuel analysis or factor reference, releasing equipment and pollutant | Reconcile bills to site equipment and operating scopes; calculate distinct direct species from confirmed fuel use where measured releases are unavailable. | m3, MJ, kg | Per bill, delivery or test | Full operating year | Center heat network and appliances | per reference flow | Gas or heat bills, volume and calorific basis, factor applicability and conversion check |
| `cp_water` | `facility-operation` | Water supply and end uses | Meter and end-use log | Main and submeter values, fixture flow and usage, kitchen and laundry cycles, losses or leaks, source and units | Meter or estimate end uses and reconcile to the supply total. Use records during closures where available. | m3 | Monthly plus representative activity measurements | Full operating year | Study building, dedicated rooms and common services | per reference flow | Water bills, meter map, end-use reconciliation |
| `cp_refrigerants` | `facility-operation` | Service refill and direct leak | Refrigerant service record | Equipment ID and refrigerant, opening and closing installed charge, charge added including transfers in, recovered mass, other transfers out, measured releases and measurement basis | Close the ledger by appliance, refrigerant and date using service and recovery records. Classify each outgoing mass once. For blends use documented mass composition where emission identity requires individual species. | kg | Per maintenance event, annual review | Full operating year | Refrigerators and HVAC assigned to the centre | per reference flow | Certified service logs and charge/recovery balance |
| `cp_hygiene` | `hygiene-laundry` | Hygiene and cleaning product provisions | Issues, usage and dilution | Product SKU, formulation concentration, container weight, quantity received, stock change, issue and use location, cleaning operation and on-site wash load | Reconcile purchase and issue data. Weigh articles and record the supplied formulation mass. Reconcile doses with activity counts where direct issue data are absent. | kg | Per issue, daily log or monthly close | Full operating year | Eligible classrooms, toilets, laundry and common areas | per reference flow | Receipts, issues, supplier composition, weight, stock and dose check |
| `cp_laundry` | `hygiene-laundry` | Contract bedding laundering | Contractor batch | Batch, textile type, dry weight, centre issue and return, route, scope of utilities and wastewater | Weigh dry loads by beneficiary. Reconcile issued and returned bedding and disaggregate off-site supplier coverage from central utility records. | kg dry textile | Per load or pickup | Full operating year | Center and documented off-site provider | per reference flow | Weigh slips, invoices, textile count, contractor profile |
| `cp_food` | `feeding` | Ingredients, feeding and dishwashing | Stock, recipe and allocation | Food identity, unit and mass, recipe, served portions, infant bottle and kitchen logs, stock change, serving losses, cleaning issues and package use | Reconcile purchases, stocks, recipes and production with actual group portions. Record supplying boundaries, package and waste destinations. Keep kitchen meter quantities in the utilities balance. | kg | Daily by batch and monthly stock close | Full operating year | Eligible rooms and serving kitchen, including documented caterer boundary | per reference flow | Menu, receipt, portion and waste weights, documented data for outside provision |
| `cp_assets` | `capital-service` | Infrastructure and equipment shares | Asset ledger and room schedule | Asset and component ID, measured amount, build and commissioning dates, ownership, expected and observed lifetime, reporting and prior or future beneficiary use, materials, maintenance and replacement | Reconcile plans, takeoffs and acquisition records with room, fixture or device service schedules. Maintain disjoint whole-life component intervals and test support for future use and retirement. | kg, item, asset-specific physical driver | At installation, replacement or transfer; review annually | Full asset or component life and reporting-year intersection | Used asset and all other users, including leased or shared assets | per reference flow | Bill of quantities, fit-out scope, equipment register, sources and whole-life reconciliation |
| `cp_asset_end` | `capital-service` | Retirement and final routes | Work order and treatment manifest | Asset or component ID, removal date, removed amount, shipped fraction and receiver, actual or evidenced prospective fate, associated transport. Record for the tablet cohort: device or lot identity, discarded versus reused or transferred state, receiving process, native treatment unit, net received kg, tare, separately handled components and any documented prospective configuration. | Reconcile disposed, reclaimed and transferred quantities to one removed component and its lifetime attribution. Check treatment coverage in the upstream profile. Reconcile retirements and destinations. Use count for verified per-device treatment and match net kg to receiver scale tickets or a supported prospective specification for mass-based treatment. Use the centre-period eligible lifetime use share and check acquisition or asset profile overlaps. Leave unsupported quantity or route unresolved. | kg or item. Retirement uses matching item count or net received kg according to the actual receiver. | Per removal, annual scenario check | Full component life and attributable reporting period | Asset and receiving route | per reference flow | Removal record, waste and recovery documents or traceable pathway scenario. Retain scale and tare records or a compatible prospective device specification and treatment record. |
| `cp_transport` | `service-logistics` | Purchased and operated journeys | Dispatch, trip and fuel records | Origin and destination, vehicle class and fuel, route distance, legs, actual cargo or passengers, allocation class, empty and return distance, fuel volume and profile coverage | Reconcile dispatch records to invoices and fuel where relevant. Use actual tonne-kilometres or passenger-kilometres and the profile's loading convention. Add empty movements outside that profile using an applicable vehicle activity record. | t km, person km, L, kg | Per trip and monthly close | Full operating year | Center, delivery partners and programme trips | per reference flow | Dispatch and load records, vehicle scope, transport factor sources |
| `cp_discharge` | `residue-management` | Wastewater volume and load | Discharge and water balance | Meter or billed volume, total supply, consumption, retained water, non-sewer losses, storage change, discharge route, measured load where relevant | Compare meters or derive discharge from the water balance. Record actual receiving treatment and sample load where treatment requires it. | m3 | Monthly or discharge event | Full operating year | Center connection and treatment catchment | per reference flow | Utility bills, balance worksheet and destination evidence |
| `cp_residues` | `residue-management` | Operational solid waste | Waste weighing and carrier record | Stream ID, container tare, date, wet or dry state, weight, separation or audit fraction, destination and hauler | Weigh by stream where feasible; reconcile any representative audits with actual collected loads. Record product packaging, wet waste and recoverable outputs distinctly. | kg | Per collection plus composition audits | Full operating year | Center and actual treatment route | per reference flow | Weigh tickets, weights reconciled across fractions, hauler and facility record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `eligible_attendance` | `delivered_child_hour` | Link actual session intervals to the qualifying programme or stage and apply the age and service filters. Sum unique eligible child-minutes, then divide by 60 child-minutes per attendance unit without rounding. Reject negative or reversed intervals and exclude absence, cancelled sessions and care-only or pre-primary hours. | `cp_attendance` | H, total equivalent eligible child-hours expressed as attendance units for the site-period | `un-cpc3-2025`, `hhs-head-start-2025`, `cdss-options-inspection`, `oecd-eu-uis-isced-2011-operational-manual-2015` |
| `physical_pool_share` | shared operational quantities | Deduct reconciled direct uses from the metered or purchased pool exactly once. Multiply the remaining shared total by the cohort's measured driver divided by the sum of the same driver over all beneficiaries. Include tracked residual use in the pool balance; retain readiness loads. Require nonnegative shares and verify allocated quantities plus explicitly unassigned remainder equal the original pool within documented measurement uncertainty. | Measured pool and direct uses, programme physical drivers | Attributable operational quantity per atomic exchange for the reporting period | `ec-pef-2021` |
| `whole_life_share` | capital quantities and retirement | For each independently tracked asset or component burden pool B, compute period-cohort quantity B × X / L, with X the cohort's physical driver for this period and L the sum of the same driver over all nonoverlapping lifetime intervals, all beneficiaries and any unassigned residual. Require L positive, X between zero and L, total shares across all cells equal to one, and duplicate-stage check against upstream profiles. | `cp_assets`, `cp_asset_end`, full lifetime driver schedule | Attributable period amount per durable asset or component exchange | `ec-pef-2021` |
| `refrigerant_balance` | refrigerant flows | Calculate direct release as opening installed charge plus additions, including transfers in, minus closing installed charge, recovered mass and other verified transfers out. Count each removal once. Reconcile measured release against the balance and investigate any negative or unexplained residual before reporting. Use actual blend composition if individual releases are required. | `cp_refrigerants` | Emitted mass by refrigerant identity | |
| `normalise_attendance` | all attributable quantities | Divide each attributable period quantity by H after completing attribution and physical balances. Use the same site, period and cohort on both sides of the division. For compatible aggregation, divide the sum of attributable period quantities by the sum of H. | Eligible attendance H and attributable period quantities | Inventory quantities per 1 item, equal to 1 eligible child-hour | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `qualify_service` | output | Retain curriculum version, actual delivery evidence, privacy-preserving age status and actual attendance with nonoverlapping sessions. Retain staffing and operational group size. Retain the programme classification record or the documented curriculum, timetable and calendar used to qualify it. | Eligibility evidence for the reported programme period, curriculum and delivery record, validated attendance extracts, programme cohort definition |
| `close_site_pools` | operation and treatment | Ensure opening stock and receipts reconcile to issues, returns, waste and closing stock. Meter intervals must reconcile to site boundaries; separate utility uses and distinct waste quantities, resolve unexplained negative or missing values, record treatment match. | Ledger, bill, log and route cross-check |
| `close_asset_life` | assets | Document component lifetime, all user periods, conditional gaps and recovery route. Test sensitivity to evidence-based changes in lifetime and use, flag material unknowns and state why assets matter. | Full asset inventory and lifetime allocation table with supporting records |
| `data_coverage` | all | Report the data coverage of route activities, substitutions and measured uncertainty. Document absence separately from missing values. Do not report a quantitative benchmark when missing attendance, boundary, inventory, treatment or allocation evidence could materially bias the result. | Primary records, supplier profiles, sensitivity and coverage register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_subclass` | scope | Require the documented under-36-month cohort, planned educational content and actual center-based delivery. Reject undifferentiated childcare, mixed ages or mixed programmes when eligible intervals and their resource attribution cannot be recovered. | `un-cpc3-2025`, `hhs-head-start-2025` |
| `validate_isced_0_programme` | programme and attended stage eligibility | Require traceable level 0 classification or curriculum, timetable and calendar evidence that enrolled children are expected to participate in at least the equivalent of two hours a day of intentional education on at least 100 days per year. Verify ISCED-P 010 or equivalent educational evidence for the programme or stage actually attended. In an integrated programme with years, stages or cycles, link each counted session to the relevant subdivision and verify its category by educational properties. Apply the age classification of under three as 010 and age three or older as 020 only where the records establish there is no subdivision. Reject unverified eligibility, attendance without a documented stage link where applicable, and eligibility claims based solely on opening hours. Apply this PCR’s younger than 36 months age requirement to actual eligible child-minutes and keep fractional delivery units. | `oecd-eu-uis-isced-2011-operational-manual-2015` |
| `validate_attendance` | reference output | Require positive, finite and supported H from unique eligible child-minutes, reconciliation to room schedules and duration, and exactly one declared output of 1 item, defined as 60 eligible child-minutes. Reject unsupported, missing, negative, duplicate or overlapping attendance, or conflicting cohort age. Investigate any attendance outside verified delivery or above recorded room capacity. | `hhs-head-start-2025`, `cdss-options-inspection` |
| `validate_boundaries` | inventory completeness | Verify each actual branch, support operation and treatment route. Reject missing material quantities, missing controlled input identities at dataset use, duplicate purchased-service components or ignored shared meter and treatment balances. Trace wet waste and supplied clean product on their own bases. | `cdc-ece-hygiene-2024`, `cdss-options-inspection`, `ec-pef-2021` |
| `validate_capital` | asset ledger | Require a positive supported lifetime denominator, finite fractions within zero and one, total lifetime shares of one for every component burden pool, and treatment or onward stock reconciliation. Reject missing lifetime intervals, unexplained residuals, duplicated capital profiles or replacement burdens, and treatment counted twice. | `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Attribute environmental inventory to center-based infant and toddler developmental classroom education supplied by a documented compatible center. |
| allowed_use | Model eligible attended service hours with equivalent ages, educational route, service inclusions, service conditions and boundary. Use cohort-stratified comparison where age, staffing or meal and transport options change. |
| excluded_use | Do not apply to care-only sessions, older preschool, home visits or household transport, or treat the dataset as a developmental effectiveness or educational quality score. |
| required_metadata | Reference flow and time basis; geography and reporting year; qualifying age, curriculum and scope; staffing, occupancy, attendance and operating hours; included routes; asset and site boundaries; lifetime and operational allocation drivers. |
| required_quality_disclosure | Primary and supplier data coverage; route decisions; direct emission factors; unresolved gaps; non-sewer discharges; capital lifetime uncertainty and projected treatment; documented exclusions and comparison limitations. |
| update_trigger | Changes to classroom or age scope, schedule, occupancy, conditioning, lease or inventory stock, support provision, transport, waste handling or key data quality and estimation assumptions. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | [UNSD, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 498–499 and 511 | Educational content and age scope; adjacent pre-primary and child day-care definitions. |
| `oecd-eu-uis-isced-2011-operational-manual-2015` | official_guidance | [OECD, European Union and UNESCO Institute for Statistics, ISCED 2011 Operational Manual (2015)](https://www.uis.unesco.org/sites/default/files/medias/fichiers/2025/04/isced-2011-operational-manual-guidelines-for-classifying-national-education-programmes-and-related-qualifications-2015-en_1.pdf), printed pp. 21–23, §§105–110, including §109 for integrated programmes and §110 for intensity and duration | ISCED level 0 category and stage classification, age fallback for undivided integrated programmes, minimum intensity and duration of intentional education, and distinction between expected participation and site opening hours. |
| `hhs-head-start-2025` | standard | [United States, 45 CFR Part 1302, 2025 edition](https://www.govinfo.gov/content/pkg/CFR-2025-title45-vol5/pdf/CFR-2025-title45-vol5-part1302.pdf), §§ 1302.21, 1302.31–32 and 1302.44 | Example center-based route, infant/toddler learning environment, space, materials and nutritional support. |
| `options-infant-toddler` | handbook | [Options for Learning, Infant and Toddler Care](https://www.optionsforlearning.org/programs/infant-toddler-care), Infant and Toddler Care and Learning Through Play sections | Provider evidence of center-based infant and toddler programme design and developmental learning. |
| `cdss-options-inspection` | dataset | [California Department of Social Services, Options Early Head Start facility 198015784 annual inspection, 8 November 2024](https://www.ccld.dss.ca.gov/TransparencyAPI/api/FacilityReports?facNum=198015784&inx=1), report pp. 1–2 | Observed classrooms and room use, integrated meals, sleep and bedding, hygiene, digital attendance system, equipment and play facilities. |
| `cdc-ece-hygiene-2024` | official_guidance | [CDC, How To Clean and Disinfect Early Care and Education Settings, 19 April 2024](https://www.cdc.gov/hygiene/about/how-to-clean-and-disinfect-early-care-and-education-settings.html), Overview and Reducing the spread of germs | Operational hygiene decomposition and cleaning, sanitization and disinfection distinctions. |
| `ec-pef-2021` | method_factor | [Commission Recommendation (EU) 2021/2279, Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), §§ 3.2, 4.4.3–4.4.4 and 4.5 | Functional unit, relevant transport and capital disclosure, and subdivision followed by physically causal allocation. The PCR specifies the foreground attendance and lifetime rules for this service. |
| `epa-refrigerant-balance-2023` | official_guidance | [US EPA, Direct Fugitive Emissions from Refrigeration, Air Conditioning, Fire Suppression, and Industrial Gases, December 2023](https://www.epa.gov/sites/default/files/2020-12/documents/fugitiveemissions.pdf), §2.3, equations 4–5 | Species-specific mass conservation across the refrigerant charge boundary. Use actual charge records for the equipment-level balance where available. |
| `ipcc-energy-combustion-2006` | method_factor | [IPCC, 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2: Energy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf), Table 2.4, printed pp. 2.20–2.21 and road diesel tables 3.2.1–3.2.2, printed pp. 3.16 and 3.21 | Published lower and upper factors on the net calorific basis for the explicitly specified fuel and combustion category. |
