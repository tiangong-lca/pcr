---
pcr_id: pcr.community-social-and-personal-services.education-services.primary-education-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# In-person primary grade instruction and attendance

## 1. Scope and Applicability

This PCR models a school's delivery of a regular, in-person primary grade programme to its pupils. The programme systematically teaches the foundations of reading, writing and mathematics and provides elementary teaching in other subjects. Identifying an eligible grade requires the curriculum, timetable, and its position in the local system at ISCED level 1. Grade labels, ages, and physical school sites alone are insufficient. Subject teaching, scheduled assessment, library and supervised practical or physical education activities forming part of the grade are included. An accommodation provided within the same grade programme is included within that programme's exchanges.

Develop the inventory by campus, grade, and school year. Leonard R. Flynn Elementary in San Francisco is a real example with grade-level mathematics, a formal literacy curriculum, digital literacy, physical education and enrichment. Flynn's separate extended-day programme illustrates why shared staff, spaces and on-site activity do not establish that time was grade instruction. Longfellow Elementary documents separate assessments in reading, writing and mathematics. The PCR excludes pre-primary, secondary, second-chance or adult literacy programmes, independently offered specialist programmes, tutoring or after-school care, home schooling and remote programmes. Curriculum, calendar and attainment characteristics in those examples are local. They are not inventory defaults or a claim of equivalent educational outcomes.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.primary-education-services` |
| classification_refs | CPC 3.0 92200, narrower formal school-day route |
| covered_products | Regular, institution-based, in-person ISCED level 1 grade education for pupils |
| excluded_products | Other education levels, separable before- or after-school services, individual tutoring, home or remote schooling, standalone specialist provision, adult and re-entry programmes |
| representative_product | Attendance-adjusted delivered primary pupil-grade-year |
| production_route | Annual grade programming and teaching, curriculum assessment, and campus, district and supplier operations needed to deliver the programme |
| market_state | Delivered grade instruction during the academic service cycle, including publicly provided education |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Regular, in-person instruction and assessment for one declared primary grade in one curriculum system |
| How much | The equivalent verified in-person instructional delivery received by one pupil across a complete planned grade year |
| How well | Document taught reading, writing and mathematics with the grade's planned teaching and assessment framework. Disclose the assessed progression and programme characteristics. Normalization measures delivery and does not use pass rates or attainment as scaling factors. |
| How long or cycle | One locally approved full instructional calendar for the declared grade and year as the reference duration. Collect the inventory from the start of that annual campus cycle through the day before its next start, including seasonal closures and breaks assigned to the service. |
| reference_flow_link | `delivered_grade_year` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered primary pupil-grade-year equivalent |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Campus and local primary grade; adopted curriculum for literacy and mathematics and other subject scope; official instructional calendar and grade minutes; verified actual attendance and coverage; scheduled and delivered assessment approach; grade enrolment and class organization; climate with year and facility zones; included support from the campus and district including meal and transport scope; shared grades and excluded programmes; asset service-life assumptions. |

In the foreground records, declare the full grade-year duration, actual qualified instructional minutes, and attendance-equivalent delivered units separately. Describe cross-grade datasets as a documented, consistent mix of eligible grade units and report its component quantities.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_calendar` | grade-year reference duration | Time | min | Sum the union of approved scheduled grade instructional intervals in a complete academic year. A time slot covering multiple subjects or co-taught classes contributes minutes only once per pupil. Account for regular and shortened days and official makeup lessons only where they replace displaced planned time in the reference calendar. Include assigned instruction and formal curriculum assessments. Exclude unstructured recess, meal-only intervals, passing and custodial time, other grades, staff workdays and instructional closures as scheduled in the normative annual calendar. Unplanned missed delivery reduces actual pupil time and must not retrospectively shorten the reference duration. |
| `delivered_pupil_minutes` | eligible pupil instruction | Time | pupil-min | Count eligible actual pupil presence within verified delivered lesson or assessment intervals. Adjust for absences, arrival and departure deviations, transfers and cancellations. A full-day attendance flag can represent a full instructional schedule only if reconciled to delivery, partial-day exceptions and actual timetable. Remove overlap across concurrent roster, classroom and support records. |
| `annual_ratio` | inventory and reference exchange | Exchange-specific property | Quantity per reference flow | First assign every physical quantity to the grade, including its share of appropriate annual site, supplier and asset operations. Divide by the verified delivered grade-year equivalents for the same school cycle. Use observed physical units and explicit conversions for all numerator streams. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A designated campus and its supporting district organization prepare a specific regular primary grade with an approved curriculum, staffing and timetable, issued instructional resources and available infrastructure. |
| starting_condition_role | Collect the physical activities needed to prepare, deliver and support that grade's annual classroom programme, together with upstream supplied materials, equipment and services and downstream treatment of its waste. |
| product_classification_scope | The regular campus-based ISCED level 1 instructional and assessment programme, with causally attributable school-day support. |
| recursive_input_rule | A provider delivering an identifiable part of the eligible curriculum is either modelled from its verified service profile or disaggregated to the physical exchanges once. Only the consolidating provider counts attendance in the final grade output. |
| upstream_dataset_requirement | Use material, electricity, fuel, water, food, ICT and treatment profiles matching the actual supply, unit and responsibility boundary. Verify supplier coverage of freight, facilities, operations, supplies and treatment before adding separate data. |
| disclosure | State grade and timetable, teaching programme, onsite and hosted services, rights and limits on attendance records, planned versus delivered instruction, site period, shared assets and public-space use, and meal, transport and household exclusions. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `teaching_cycle` | direct teaching and administration | Track curriculum planning and copying, classrooms, learning materials, workbooks and assessment, grade-specific library, ICT and physical education use, and attributable educator and district support activities. Include an educational trip when it delivers the stated curriculum and the provider arranges it. Record preparation and administrative resource burdens, including teacher work on shortened release days. Such hours do not become pupil delivery time. | `flynn-curriculum`, `flynn-schedule`, `sfusd-assessment` |
| `site_service` | buildings and facilities | Include classroom heat, ventilation, lighting, ICT charging, sanitation, drinking water and attributable shared halls, gym, library and outdoor areas. Collect school-year coverage of background operation, custodial time and empty periods. Include relevant buildings and durable equipment over their life cycle, and account for their repairs, replacement, and exit routes with declared coverage. | `mitchell-lca-2024`, `schwartz-primary-energy-2021`, `epa-school-health`, `ec-pef-2021` |
| `meal_service` | school-supported meals and sanitation | Include preparation, delivery, cold storage, kitchen utility and wash-up shares and waste for school-provided meals serving the eligible grade. Report the treatment of site residues from meals carried in by pupils. Household acquisition and production of those meals are outside the product boundary. Allocate meal service separately from class activity, leaving meal-only time out of the reference duration. | `sfusd-meals`, `flynn-schedule`, `ec-pef-2021` |
| `trip_service` | provider-managed transportation | Include the school's arranged buses and curriculum trip transportation, related loading and empty movements, and actual vehicle technology and support. Split out transport dedicated to after-school or other programmes. Exclude independent household travel and employee commuting. | `sfusd-transport`, `flynn-aftercare`, `ec-pef-2021` |
| `separate_campus_use` | overlapping school uses | Separate pre-primary and secondary grades, after-school care and third-party community use even on the same campus. Assign causally shared baseline operations and custodial support to all beneficiary uses before normalizing the primary grade. Split co-located programmes by curricular offering and verified actual timetable. | `un-cpc3-2025`, `flynn-schedule`, `flynn-aftercare`, `ec-pef-2021` |
| `treatment_boundary` | consumer products and facility discharges | Trace school and supplier freight, sewered wastewater, recyclables, organics, residual disposal and end-of-use electronics to the actual receiving routes. Use operating licenses, tickets and downstream inventory coverage where available. Identify primary on-site emissions separately from downstream treatment loads. | `mitchell-lca-2024`, `epa-school-health`, `sfusd-meals`, `ec-pef-2021` |
| `inventory_applicability` | inventory exchanges across all processes | Each listed material, utility, emission and waste stream is conditional on the documented physical route. Build the site inventory from verified identities, covering each additional ingredient, packaging component, fuel, refrigerant, combustion species and destination separately. For example, an alternative fleet drive or boiler fuel needs a corresponding exchange and emission profile, rather than quantities entered under an example fuel. No illustrative product has a default quantity. | `ec-pef-2021` |
| `loaned_devices` | classroom devices loaned for home use | Include the attributable share of the device life cycle. Identify any documented school charging electricity included in the model and disclose independent household electricity use excluded from the boundary. | `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `grade_delivery` | Grade teaching and assessment | required | | Teach scheduled subjects and determine delivered grade-year equivalents. | 1 item |
| `campus_service` | Campus thermal, electric and water service | required | | Operate classrooms and shared spaces; track measured utility and on-site emission pathways. | Per reference flow |
| `school_meals` | School food service and meal cleanup | conditional | The school provides food, storage or serving during the programme day. | Account for received and prepared meals, associated packaging and wastes. | Per reference flow |
| `custodial` | Custodial operations and separated waste routes | required | | Record cleaning supplies and reconcile material, water and waste pathways. | Per reference flow |
| `asset_service` | School fabric, teaching devices and furniture | required | | Attribute relevant infrastructure and equipment manufacture, refurbishment and end-of-use. | Per reference flow |
| `school_travel` | School-arranged pupil journeys | conditional | The provider arranges pupil routes or curricular field trips. | Account for either complete purchased routes or operated vehicle service and direct releases. | Per reference flow |

### Process: Grade teaching and assessment (`grade_delivery`)

#### Inputs

##### Product flows

###### Printed paper literacy workbook (`literacy_workbook`)

Consumable grade workbook stock issued for the declared curriculum; distinguish unused, returned and reusable stock.

- Selected flow: Printed paper literacy workbook
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_teaching_stock`
- Sources: `flynn-curriculum`

###### Uncoated office copy paper (`assessment_paper`)

Grade-assigned copy stock for worksheets and formal assessments, corrected for net paper stock and unused sheets. Use this mass flow for uncoated printing or copy paper supplied at the mill gate. Add delivery to the actual site if the chosen dataset ends at the mill and delivery is otherwise unaccounted for.

- Selected flow: Copy paper `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_teaching_stock`
- Sources: `sfusd-assessment`

###### Black laser printer toner (`laser_toner`)

Measured net toner consumption from asset-specific supply and cartridge contents where black laser printing occurs.

- Selected flow: Black laser printer toner
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_teaching_stock`
- Sources: `sfusd-assessment`

###### Wood-cased graphite pencil (`graphite_pencil`)

Net consumed solid writing supplies of the stated product in the mapped grade, measured from issue, return and stock.

- Selected flow: Wood-cased graphite pencil
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_teaching_stock`
- Sources: `flynn-curriculum`

#### Outputs

##### Product flows

###### Delivered primary pupil-grade-year equivalent (`delivered_grade_year`)

One normalized delivery unit represents one planned grade duration of eligible verified pupil instruction distributed over the counted cohort.

- Selected flow: Delivered primary pupil-grade-year equivalent
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_grade_calendar`
- Sources: `un-cpc3-2025`, `flynn-schedule`, `sfusd-assessment`

### Process: Campus thermal, electric and water service (`campus_service`)

#### Inputs

##### Product flows

###### Grid electricity (`campus_grid_power`)

Import electricity serving attributable teaching, general operations and building systems, separating charging, tenant, and common area meters where available.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_campus_meters`
- Sources: `schwartz-primary-energy-2021`, `mitchell-lca-2024`

###### Pipeline natural gas (`heating_gas`)

Metered gas at stated standard conditions for school boilers or other applicable stationary equipment; separate any kitchen feeds. Use the pipeline handover volume at the conditions declared by the supplying process. Document matching temperature, pressure, composition, heating value and density before any volume, mass or energy conversion.

- Selected flow: Natural gas, gaseous `4f19ca0e-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Volume / m3
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_campus_meters`
- Sources: `schwartz-primary-energy-2021`

###### District heating, delivered heat (`network_hotwater`)

Metered delivered network heat where used, matched to the supplying district energy profile.

- Selected flow: District heating, delivered heat
- Flow property / unit: Energy / kWh
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_campus_meters`
- Sources: `schwartz-primary-energy-2021`

###### Municipal drinking water (`municipal_water`)

Meter intake attributed to teaching and shared services, tracking each school meter only once. Separate irrigation, food preparation and other water uses using measured splits.

- Selected flow: Municipal drinking water
- Flow property / unit: Volume / m3
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_campus_meters`
- Sources: `epa-school-health`

###### R-134a refrigerant (`hfc134a_supply`)

Charged R-134a during servicing where confirmed by equipment register and tickets. Identify initial charge and recoveries separately. Use the plant-gate product only for kilograms of separately supplied R-134a, as verified against the equipment and service record. Account for unbundled delivery and keep actual atmospheric losses in the separate elementary exchange.

- Selected flow: refrigerant, R134a (tetrafluoroethane) `210b4222-adda-4097-9e79-f2c9a6c172e4`
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hvac`
- Sources: `mitchell-lca-2024`, `epa-school-health`

#### Outputs

##### Product flows

###### Electricity delivered to the grid (`export_power`)

Report separately metered renewable generation delivered to the grid. Preserve gross import and self-use as distinct amounts.

- Selected flow: Electricity delivered to the grid
- Flow property / unit: Energy / kWh
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_campus_meters`
- Sources: `mitchell-lca-2024`, `ec-pef-2021`

##### Elementary flows

###### Fossil carbon dioxide to air (`stationary_co2`)

Quantify direct stationary fuel combustion carbon dioxide from checked use or verified measurement. Use this flow for a release to air when the receiving-air compartment is unspecified. If a more specific receiving-air compartment is documented, use the corresponding flow for the study.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stationary_release`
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

###### Fossil methane to air (`stationary_ch4`)

Calculate or measure the elementary methane exchange for the actual stationary fuel and equipment. Use the selected UUID only for a direct release to non-long-term air with no finer known receiving-air class (1.3.4). Use the matching flow for a verified more specific compartment.

- Selected flow: methane (fossil) `08a91e70-3ddc-11dd-9610-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stationary_release`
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

###### Nitrous oxide to air (`stationary_n2o`)

Quantify nitrous oxide based on the installed equipment and operation-specific fuel or emissions evidence. Use the selected UUID only for a direct release to non-long-term air with no finer known receiving-air class (1.3.4). Use the matching flow for a verified more specific compartment.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stationary_release`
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

###### 1,1,1,2-Tetrafluoroethane to air (`hfc134a_air`)

Direct loss of identified R-134a unrecovered from installed systems, calculated separately from background production. Use the selected UUID only for a direct release to non-long-term air with no finer known receiving-air class (1.3.4). Use the matching flow for a verified more specific compartment.

- Selected flow: HFC-134a `fe0acd60-3ddc-11dd-a6d2-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hvac`
- Sources: `epa-school-health`, `ec-pef-2021`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For active R-134a equipment, divide kg released by measured kg of the same species available in the same equipment boundary and period: opening installed charge plus all additions and transfers in. Reconcile closing charge and documented transfers out including recovery. Apply only with a positive denominator and test zero release against the records.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `epa-refrigerant-balance-2023`

### Process: School food service and meal cleanup (`school_meals`)

#### Inputs

##### Product flows

###### Prepared school lunch portion (`school_meal_plate`)

Track a defined purchased prepared lunch, with meal specification, dispatch, deliveries and leftovers, for the contracted-meal route.

- Selected flow: Prepared school lunch portion
- Flow property / unit: Number of items / item
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food_service`
- Sources: `sfusd-meals`

###### Dry wheat pasta (`dried_wheat_pasta`)

When cooked on site, record the batch-issued uncooked mass of this single ingredient. Exclude inputs already covered in a purchased lunch profile.

- Selected flow: Dry wheat pasta
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food_service`
- Sources: `sfusd-meals`

###### Pasteurized cow milk (`school_milk`)

Track net milk distributed and unused opened units for the eligible school food service where this milk type is served separately.

- Selected flow: Pasteurized cow milk
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food_service`
- Sources: `sfusd-meals`

###### Automatic dishwasher detergent powder (`dishwasher_powder`)

One specified dishwasher powder used in onsite serving and kitchen cleanup, independently of its packaging.

- Selected flow: Automatic dishwasher detergent powder
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food_service`
- Sources: `epa-school-health`

###### Molded paper-pulp meal tray (`molded_pulp_tray`)

Mass of disposable trays of the named material where used. Verify if any supplier meal includes its tray.

- Selected flow: Molded paper-pulp meal tray
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food_service`
- Sources: `sfusd-meals`

#### Outputs

##### Waste flows

###### Source-separated food waste (`kitchen_organic_waste`)

As-collected wet mass from preparation, serving and plate residues when separately collected for confirmed treatment. Use this UUID for separately collected discarded food intended for human consumption at the handoff before treatment. Keep packaging, nonfood components and the receiving treatment distinct.

- Selected flow: Food Debris `55feef47-26fa-48d1-bcf5-1eb581143bd7`
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_food_service`
- Sources: `sfusd-meals`

### Process: Custodial operations and separated waste routes (`custodial`)

#### Inputs

##### Product flows

###### Neutral liquid floor cleaner (`floor_cleaner`)

Formulated product actually dispensed for scheduled floor care and incident cleaning, excluding dilution water.

- Selected flow: Neutral liquid floor cleaner
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_custodial`
- Sources: `epa-school-health`

###### Liquid hand soap (`hand_soap`)

Stock-adjusted mass refilled in sanitary facilities attributable to the primary programme.

- Selected flow: Liquid hand soap
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_custodial`
- Sources: `epa-school-health`

#### Outputs

##### Waste flows

###### Sanitary wastewater to sewer (`campus_sewage`)

Sanitary and common-area wastewater reaching the public sewer, after documented subtraction of non-sewer water use.

- Selected flow: Sanitary wastewater to sewer
- Flow property / unit: Volume / m3
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `epa-school-health`

###### Sorted school waste paper (`office_wastepaper`)

Paper collected separately from classrooms, library and administration, with documented receipt by its recovery route.

- Selected flow: Sorted school waste paper
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `sfusd-meals`

###### Residual municipal solid waste (`school_residual_waste`)

The transferred residual waste stream after separate collection, weighed as delivered to its reported destination.

- Selected flow: Residual municipal solid waste
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `sfusd-meals`

### Process: School fabric, teaching devices and furniture (`asset_service`)

#### Inputs

##### Product flows

###### Ready-mixed structural concrete (`concrete_slab`)

A component-route building quantity, where structural concrete is confirmed. Use installed volume with the actual strength class and the verified replacement history.

- Selected flow: Ready-mixed structural concrete
- Flow property / unit: Volume / m3
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `mitchell-lca-2024`

###### Hot-rolled structural steel section (`rolled_structural_steel`)

Installed quantity of identified steel sections for construction or refurbishment when not already included in a whole-building profile.

- Selected flow: Hot-rolled structural steel section
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `mitchell-lca-2024`

###### Double-glazed insulating glass unit (`school_glazing`)

Documented assembly area by installed specification for a building model that accounts for glazing separately.

- Selected flow: Double-glazed insulating glass unit
- Flow property / unit: Area / m2
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `mitchell-lca-2024`

###### Portable laptop computer (`student_laptop`)

Attributed life-cycle fraction of school-operated laptops used for teaching or assessment, tracked by device asset and scheduled use.

- Selected flow: Portable laptop computer
- Flow property / unit: Number of items / item
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `flynn-curriculum`

###### Plywood-top school desk (`school_desk`)

Furniture register count and actual construction for the specified desk design where used. Trace changes of grade ownership.

- Selected flow: Plywood-top school desk
- Flow property / unit: Number of items / item
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `mitchell-lca-2024`, `ec-pef-2021`

#### Outputs

##### Waste flows

###### Discarded laptop computer (`retired_laptop`)

Reconcile discarded devices in the serial-tagged laptop cohort to retirement, continued use, repair, reuse and transfers. Use this count exchange only when the verified receiving treatment is specified per matching device. For a receiving treatment specified by mass, use a matching waste exchange in kg in place of the count exchange for those units. Obtain net received kg by matching the cohort to receiver scale tickets, excluding tare and components or accessories treated separately. For a documented prospective route, use evidence for the same device specification and received configuration. Apply the existing grade and reporting-period lifetime use share to the matched quantity and include treatment once, only where the acquisition or asset profile excludes it. Keep the exchange unresolved when the quantity or receiving route lacks support.

- Selected flow: Discarded laptop computer
- Flow property / unit: Number of items / item
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `flynn-curriculum`, `ec-pef-2021`

### Process: School-arranged pupil journeys (`school_travel`)

#### Inputs

##### Product flows

###### Contracted pupil school bus service (`contract_school_bus`)

Verified service volume for purchased routes, with actual mode and powertrain and declared inclusion of empty legs, charging or fuel, maintenance and upstream burdens.

- Selected flow: Contracted pupil school bus service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_school_routes`
- Sources: `sfusd-transport`

###### Grid electricity at bus charging point (`bus_charging_power`)

Metered input for an operated electric fleet where the bus activity physically uses grid energy. Include charging losses once and exclude from the campus meter total if already allocated here.

- Selected flow: Grid electricity at bus charging point
- Flow property / unit: Energy / kWh
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_school_routes`
- Sources: `sfusd-transport`, `ec-pef-2021`

###### Automotive diesel fuel (`bus_diesel`)

Verified diesel physically consumed by a school-operated combustion bus for the route. Exclude fuel already included in purchased bus service.

- Selected flow: Automotive diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_school_routes`
- Sources: `sfusd-transport`, `ec-pef-2021`

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide to air (`bus_tailpipe_co2`)

Record fossil carbon dioxide from school-operated diesel buses using matched vehicle fuel consumption and either direct evidence or a documented factor. Use this flow for a release to air when the receiving-air compartment is unspecified. If a more specific receiving-air compartment is documented, use the corresponding flow for the study.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_school_routes`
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

###### Nitrous oxide to air (`bus_tailpipe_n2o`)

Record direct nitrous oxide from the operated diesel bus when measured or derived from a verified emission factor matched to the vehicle and fuel. Use the selected UUID only for a direct release to non-long-term air with no finer known receiving-air class (1.3.4). Use the matching flow for a verified more specific compartment.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Annual grade-attributed quantity per delivered pupil-grade-year equivalent.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_school_routes`
- Sources: `ec-pef-2021`
- Range: IPCC road diesel factor screen
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1.3
  - Upper: 12
  - Unit: kg/TJ
  - Basis: kg N2O per TJ of verified road-diesel fuel use on a net calorific basis. Reconcile actual matched fuel with run records and the appropriate supplier energy basis. Table 3.2.2 derives this reference from a European heavy-duty diesel truck. Use the interval as a fallback screen only when evidence supports comparability of the actual bus technology and duty; prefer the vehicle-specific factor or measurement and use it whenever this comparison fails.
  - Basis kind: Fuel inventory (`fuel_inventory`)
  - Evidence kind: External source (`external_source`)
  - Sources: `ipcc-energy-combustion-2006`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `direct_grade_assign` | classrooms, teaching materials, district support | Use dedicated metering, room responsibility, grade-labelled material issues and verified use by grade to split services before allocation. For genuinely shared curriculum development or assessment printing, trace copied sheets, device minutes or documented grade-specific support time with equivalent physical workload. Do not allocate common inputs using test results, fees or grade promotion rates. | `flynn-curriculum`, `sfusd-assessment`, `ec-pef-2021` |
| `conditioned_space` | time-varying campus uses | For variable loads, use grade and other use schedules combined with zone submetering or a model reconciled to the meter. For residual heating or cooling consider zone served area, operating hours and temperature conditions; for ventilation consider outdoor-air rates and time; for lighting use verified fixture demand and on-time. Treat closure, summer storage, server operation and seasonal retention as separate base-load pools. Assign base-load shares to reserved zones and capacity or to programmes that cause the load, including unrelated campus services in the reconciliation. | `flynn-schedule`, `flynn-aftercare`, `schwartz-primary-energy-2021`, `epa-school-health`, `ec-pef-2021` |
| `actual_service_drivers` | cafeteria, water, cleaning and pupil travel | Use weighted batch quantities or comparable meals actually served across all programmes for the shared kitchen; use verified fixture events, cleaned floor area and frequency for shared sanitation and custodial inputs. Segment shared trips by stops and assign attributable empty travel to the linked service; use measured segment-level fuel or charge where available and attributable passenger-distance among the beneficiaries for a shared loaded segment. Treat all service-mode shifts as new measured portions. | `sfusd-meals`, `epa-school-health`, `sfusd-transport`, `ec-pef-2021` |
| `asset_lifetime_matrix` | building, furniture and equipment cohorts | Assign each cohort once using grade and other beneficiary shares across every interval of its usable life. Assign building provision by reserved room capacity expressed with consistent area-time and assign mobile assets by verified or projected capacity-use measures, such as grade-specific device-days including registered loan periods. Capture idle reservation for continuity as an assigned asset driver, even when pupils are absent. Retain transfers and re-use in the lifetime matrix with the receiving beneficiaries. Split each separately inventoried replacement or refurbishment into its own cohort with distinct lifecycle coverage. | `mitchell-lca-2024`, `schwartz-primary-energy-2021`, `ec-pef-2021` |
| `exports_and_recovery` | export generation and recovery | Retain physical export quantities and do not offset gross school imports. Subdivide onsite generation by self-used and exported supply or apportion shared generation infrastructure by verified lifetime delivered-electricity shares. Count transfers and residues by actual route, including durability effects where reuse extends asset lifetime. Do not count a disposal process or grant a recovery credit a second time. | `mitchell-lca-2024`, `sfusd-meals`, `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_grade_calendar` | `grade_delivery` | full-grade calendar and eligible delivery | instructional calendar and attendance record | approved days and instructional minutes by grade, breaks, delivered blocks, pupil pseudonym, grade, enrolment interval, present/not-present and partial-day exception, programme, transfers and cancellations, assessment schedule | Reconstruct taught time from approved instructional schedule, actual school events, signed attendance data and short-day or cancellation records. Resolve uncertain cells at school; supply only anonymized grade aggregates to the data package. | scheduled grade min, delivered pupil-min, item | daily and on calendar change; validate by term | one complete declared grade year | relevant teaching rooms, approved curricular activities and consolidating providers | per reference flow | approved timetable, delivered-day log, attendance exception and duplicate checks |
| `cp_teaching_stock` | `grade_delivery` | grade consumables, tests and distributed support | procurement and issue ledger | material identity, delivered quantities, beginning/ending stock, transfers, grade allocations, reusable status, print information and actual mass, ICT service coverage where applicable | Trace directed stock issue and reconcile shared stock and copy records. Measure physical contents of representative packs or use verified specifications. Record district facility and hosted service claims with their physical usage and scope. | kg by material, sheets or use-minutes as driver | each issue, reconcile at terms and year-end | same academic cycle, including teacher planning periods | grade rooms, library or assessment stores and relevant district operations | per reference flow | records of issue and return, metered printing, material labels and coverage of purchased services |
| `cp_campus_meters` | `campus_service` | measured utility and space use | meter, bill and usage diary | meter ID and unit, period reads, multiplier, thermal zones, detailed loads, reserve and actual room bookings, climate and control settings, school and nonschool days, water end uses | Reconcile billing and building-meter intervals to a single ledger, then work downward to submeters, end-use checks and room attribution. Mark bills spanning school terms and breaks. Identify separately metered occupiers, exported generation and kitchen loads. | kWh, m3, zone-area hours, fixture events | interval measurements where available and one billing reconciliation per month | continuous annual cycle with term and break periods separated | grade zones and all common areas and services supplied through each main meter | per reference flow | meter topology and calibration, bills, sampled zone load, weather and control assumptions |
| `cp_hvac` | `campus_service` | refrigerant charge and losses | HVAC service record | tag, refrigerant composition, opening and closing in-unit mass, additions, recovery, transfer, disposal and served zones | Pair maintenance tickets with asset registry and service dates, then construct a separate charge balance for each confirmed refrigerant and connected equipment group. | kg by chemical or registered formulation | installation, recharge, repair, retirement and year-end | annual cycle and equipment changes applied to the correct period | school equipment with served zones and central plant | per reference flow | nameplate, fill and recovery weights, contractor declaration and recharge balance |
| `cp_stationary_release` | `campus_service` | on-site stationary emissions | fuel and discharge evidence | equipment, operating interval, fuel specification, consumed quantity, heating value and conversion basis when needed, species, method/factor or measurements | Cross-check fuel from school or kitchen supply, identify the actual appliance, and apply traceable technology-specific assessment or measurements. Track direct and supplier-emitted flows at different points. | kg by species; source fuel unit | fuel billing cycle or equipment change | annual cycle | stationary plant, distinct from mobile sources and purchased energy producers | per reference flow | meter records and factor geographic, temporal and technology match |
| `cp_food_service` | `school_meals` | ingredients, packed meals, service and discards | kitchen procurement, point-of-service count and waste ticket | supply route, recipe or contracted meal type, ingredient and packaging masses, prepared, served and unused portions, meal programme and grade, cleanup products, measured discards | Reconcile prepared, received, served, donated, unserved and discarded quantities. Trace lunch-period grades and distinguish before-school, after-school or community operations. Subdivide a supplier meal from separately added materials and site utilities. | kg by ingredient or waste, number of comparable portions | each service day and supply route change | whole reporting cycle | campus kitchen and canteen, linked commissary and supplied route | per reference flow | tariff or contract scope, food specifications, items served reconciled to inventories and waste tickets |
| `cp_custodial` | `custodial` | cleaning supply and associated workload | issue record and janitorial schedule | agent, formulation, consumed mass, zone, area, event and timing, staffing for the event, package inventory | Match purchase and refill records to actual cleaning rounds and serviced area. Trace contracted cleanup only once, including whether it provides supplies or uses the campus stock. | kg by material, m2-events | scheduled operation, exceptional cleaning and annual reconciliation | term and non-term periods billed to the campus | assigned grade and shared operations | per reference flow | walkthroughs, work orders, product formulation and stock records |
| `cp_waste` | `custodial` | discharge and waste management | hauler and water balance | stream, measured discharge or weighed material, stage, grade or shared origin, destination and treatment, transport, water inflows and non-sewer losses | Reconcile hauling tickets, receiving contracts and bins. For sewer, compare measured discharge or a water balance to intake with separately identified irrigation, evaporation and water leaving as product or waste. | m3 by wastewater route, kg by waste stream | each pick-up or billing interval | annual cycle | attributable rooms, cafeteria and discharge network | per reference flow | collection and receiving manifests, balances, segregation quality and underlying route coverage |
| `cp_assets` | `asset_service` | durable capacity and end-of-use | campus and device lifetime ledger | asset ID and material bill, commissioning, real or modeled end date, interval boundaries, grade and other uses, reserved area or device capacity, refurbishment, transfers and final treatment. Record for the serial-tagged laptop cohort: device or lot identity, discarded versus reused or transferred state, receiving process, native treatment unit, net received kg, tare, separately handled components and any documented prospective configuration. | Reconcile drawings or procurement, device bookings and loan records, service evidence and compatible manufacturer or engineering datasets. Attach the prospective remainder of each operating asset life and update it against measured history. Record each contributor and period once. Reconcile retirements and destinations. Use count for verified per-device treatment and match net kg to receiver scale tickets or a supported prospective specification for mass-based treatment. Use the existing grade and reporting-period lifetime use share and check acquisition or asset profile overlaps. Leave unsupported quantity or route unresolved. | asset units, m2 of assemblies, kg or m3 of components, area-hours or device-days. Retirement uses matching item count or net received kg according to the actual receiver. | acquisition, room reassignment, transfer, update and retirement | complete life forecast and observed history including reporting year | service campus, owned/leased devices and verified joint district assets | per reference flow | original bill of materials, evidence of durability and retirement route, full asset attribution matrix. Retain scale and tare records or a compatible prospective device specification and treatment record. |
| `cp_school_routes` | `school_travel` | operator-arranged transport route and propulsion | run manifest, carrier invoice and vehicle meter log | route segment, distance, grade and beneficiary counts, stops and empty segments, vehicle powertrain, charge or fuel, shifts between contracted and school fleet, direct emission basis | Use operator route logs and boarding records or comparable ride reports. Allocate mixed segments to riders and retain return or positioning mileage in the causal service pool. Reconcile purchased scope and exclude double-counted on-site charging. | vehicle-km, passenger-km, L, kWh and kg by emission | each trip, monthly reconciliation and change of provider | school cycle and actual trips | regular and curricular school transportation including carrier or depot where assigned | per reference flow | carrier specification, route and rider reconciliation, measured depot power or fuel and direct emissions basis |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `grade_output` | one native grade in a complete year | R is the approved full-year instructional minute total for the grade, after removing overlapping subject periods. For each pupil, P is the sum of actual eligible presence intersected with taught blocks while registered in the grade after removing duplication. D = sum(P) / R. Clip P to verified delivered instructional blocks; split transfers and mixed-grade times without counting the same pupil during overlapping intervals. Preserve fractional D. | approved instructional calendar, actual block data, anonymized attendance and cohort modifications | equivalent delivered pupil-grade-years D | `flynn-schedule`, `sfusd-assessment`, `ec-pef-2021` |
| `activity_partition` | a shared annual operating pool | Remove identifiable dedicated quantities from the measured pool. Multiply each remaining homogeneous variable or baseline pool by verified beneficiary driver divided by the sum of the same driver for all actual or reserving beneficiaries. Grade shares plus other services and any documented correction must reconcile to the original total with no double-counted subtraction. | measured total, dedicated assignments, grades, external use, distinct driver records | physical annual grade quantity by exchange | `schwartz-primary-energy-2021`, `ec-pef-2021` |
| `asset_allocation_fraction` | a cohort's full-life exchange vector | Let W be one consistent physical driver matrix by interval and beneficiary for one asset or cohort, and V its full-life inventory vector covering its chosen materials and explicitly included phases. Grade-year share = sum of W attributable to the grade during the inventory year / sum of W over the entire asset life. Multiply V by the share. Reconcile all cells, including observed and future periods, other beneficiaries, reserved idle usage, reassignment and re-use, so that shares from zero to one sum to one and the allocated vectors sum back to V. Reject an unverified, non-finite or nonpositive total driver. Attribute routine maintenance to annual operations or to V exactly once. Forecast use or lifetime changes require arithmetic reconciliation of the whole matrix. | asset cohort inventory, life and interval schedule, reserved physical capacity and use, replacements and documented transfer | yearly attributable asset manufacture, maintenance, replacement and treatment quantities with cited phase boundaries | `mitchell-lca-2024`, `ec-pef-2021` |
| `sanitary_water_balance` | wastewater to sewer | Prefer discharge measurement. When estimating, subtract documented non-sewer water uses and losses from attributable supply and add measured other inflow if it reaches the modeled sewer. Verify the destination of supplied water and non-sewer flows. Investigate negative values or unsupported assumptions before using the estimate. | incoming water, irrigated and evaporated water, non-sewer outflows, other verified inflows | attributable wastewater volume by actual destination | `epa-school-health`, `ec-pef-2021` |
| `release_balance` | refrigerant and combustion species | Refrigerant loss is initial system charge plus added mass minus closing system charge and documented recovery or other non-emitting transfers. Treat each substance separately and resolve negative or incomplete balance. For combustion use attributable measured releases or fuel quantities multiplied by measurement-compatible factors by species, including the fuel property conversion where required. | equipment charges, recovery, matched releases, fuel physical units, measured or sourced species factors | direct elementary mass by species | `epa-school-health`, `sfusd-transport`, `ec-pef-2021` |
| `normalise_grade_exchange` | attributed physical inventory | Divide the grade's total compatible annual quantity for each physical exchange by the same grade's verified D. A whole-school mix is declared only for compatible academic cycles and named grade-year variants by adding attributed physical quantities once and dividing by the sum of the corresponding D values. Report the grade contributions, their planned durations and uncertainty. | grade-attributed quantity, approved variants and verified D | exchange per reference flow with numerators still in their physical units | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `calendar_completeness` | education denominator | Resolve missing instructional calendars, shortened days, substitutions, the scope of counted assessments and missing partial attendance before using an annual aggregate. Preserve grade definition and report planned and delivered minutes including closure impact. | calendar version, interval validation and school approval |
| `resource_reconciliation` | source years and observed operation | Separate measured and modeled portions and disclose substitutes. Report a complete site cycle, metered end uses, observed grades, climate and idle or other-use assumptions. | site, meter and schedule records, closing reconciliation with uncertainty by exchange |
| `infrastructure_coverage` | asset profiles and supplier chains | Check embodied scope for structure, fit-out, mechanical equipment, devices and downstream treatment individually. Report replacement conditions and sensitivity to meaningful lifetime, capacity or occupancy scenarios without importing the example values. | whole-asset lifetime checks, site quantities and verified supplier boundaries |
| `destination_integrity` | externally handled exchange pathways | Require geographic treatment and route identity for streams, including electronics and catering waste. Preserve measured versus estimated quantity and ensure that process boundaries count transported or transferred exchanges once. | recorded actual destinations, transfer/reception receipts and reconciled supply chain |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `verify_grade_route` | declared product and included programmes | Require an actual institution-based ISCED 1 grade offering with systematic initial reading, writing and mathematics teaching, an instructional calendar, and appropriate grade assessment evidence. A blended scope with pre-primary, secondary, after-school or other programmes is incomplete when assignment and time separation cannot be supported. | `un-cpc3-2025`, `flynn-curriculum`, `flynn-aftercare`, `sfusd-assessment` |
| `reject_invalid_delivery` | instructional duration and denominator | Require finite positive R and D and plausible, deduplicated actual attendance aligned to delivered blocks. Reject a denominator derived only from enrollment headcounts, ordinary school-day length, school capacity, staffing, expenditure or examinations passed. Reject negative durations, unresolved overlaps and totals with insufficient evidence of actual coverage. Track recovered or excluded records and verify that transfers and simultaneous subject periods do not produce extra pupil minutes. | `flynn-schedule`, `sfusd-assessment`, `ec-pef-2021` |
| `verify_allocator` | grade partition and asset shares | Reject mixed unit or overlapping or negative driver components, nonpositive or non-finite totals, allocated shares outside zero to one, unresolved omitted users, double-counted contributions and area-based estimates that cannot explain the observed loads. Reject undocumented or unreconciled lifespan and replacement coverage. Treat a documented operational zero separately from missing data. | `ec-pef-2021`, `mitchell-lca-2024`, `schwartz-primary-energy-2021` |
| `verify_physical_route` | inventory and disclosures | Require physical flow identity, a consistent unit and boundary, supplier coverage and a verified treating route or explicit coverage gap. Prevent duplicate counting between main meter and charging, contracted and operated school rides, purchased lunches and their ingredients, or outgoing recovered items and facility treatment. | `sfusd-meals`, `sfusd-transport`, `epa-school-health`, `ec-pef-2021` |
| `verify_comparable_mix` | aggregation and interpretation | Disclose the grade and curriculum mix, academic calendar, climate, building mix and included supports. Treat radically different full-year durations, service levels or transportation and meal scope as separately declared variants. Environmental results per delivered grade-year alone do not measure learning or educational quality. | `flynn-schedule`, `sfusd-assessment`, `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | School-year delivery inventory for one specified primary grade or explicitly stratified grade mix |
| allowed_use | Model a compatible full-year school education service including disclosed site, administration, facilities, meal and transport shares |
| excluded_use | Generic pupil places; preschool, secondary and after-school services; district comparison without scope harmonization; school performance or attainment ratings |
| required_metadata | Jurisdiction and local ISCED grade interpretation, planned instruction and actual delivery, school-year dates, delivered equivalents and coverage, curricular and assessment design, scope and service mix, allocation basis and asset life |
| required_quality_disclosure | Missing delivery or meter records, modeled resource and asset assumptions, transport and supplier extent, grade-level mix and exclusions, uncertainty and sensitivity |
| update_trigger | Changed system classification, programme, approved school year, instructional schedule, grade or boundary mix, asset stock, attendance recording, energy supply, meal provider or transport arrangements |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 499–500 and 511 | ISCED 1 subclass, adjacent education levels and distinct day-care services |
| `flynn-curriculum` | official_guidance | [Leonard R. Flynn Elementary School, Curriculum and Enrichment](https://www.sfusd.edu/school/leonard-r-flynn-elementary-school/about-our-school/curriculum-and-enrichment), literacy and math, digital literacy and physical education | Actual school and grade curriculum delivery |
| `flynn-schedule` | official_guidance | [Leonard R. Flynn Elementary School, Flynn Schedules](https://www.sfusd.edu/school/leonard-r-flynn-elementary-school/about-our-school/flynn-schedules), daily schedule, early release and recess and lunch | Operations and timetable boundaries, with calendar qualifications |
| `flynn-aftercare` | official_guidance | [Leonard R. Flynn Elementary School, After School Programs](https://www.sfusd.edu/school/leonard-r-flynn-elementary-school/about-our-school/after-school-programs), on-site Mission Graduates Extended Day Program | Separate grade teaching and co-located after-school programme |
| `sfusd-assessment` | official_guidance | [Longfellow Elementary School, Assessments](https://www.sfusd.edu/school/longfellow-elementary-school/learning/assessments), District Assessments | Grade-linked assessment in reading, writing and mathematics |
| `mitchell-lca-2024` | literature | [IMEG, Operational and Embodied Carbon Report for Mitchell Elementary School](https://a2schoolsbond.org/wp-content/uploads/2021/07/20240726_AAPS-Mitchell_Operational-and-Embodied-Carbon-Report_100CD.pdf), printed pp. 1–2 and 14–15 | Primary school site, material and facility lifecycle relevance; modeled project scope and coverage limits |
| `schwartz-primary-energy-2021` | literature | [Schwartz et al., Energy and Buildings 249, 111249](https://doi.org/10.1016/j.enbuild.2021.111249), abstract and measured comparison | Important operational heating, occupancy and building types, without using energy benchmarks as site quantities |
| `sfusd-meals` | official_guidance | [SFUSD Student Nutrition Services FAQ](https://www.sfusd.edu/services/health-wellness/nutrition-school-meals/frequently-asked-questions-sns), menus and meal-waste sorting | Actual food service, daily menu variation and site waste pathways |
| `sfusd-transport` | official_guidance | [SFUSD General Education Transportation Services](https://www.sfusd.edu/transportation/general-education-transportation-services), school bus enrolment and ridership | Actual operated route support and vehicle/ridership record structure |
| `epa-school-health` | official_guidance | [U.S. EPA Model Program for the State School Environmental Health Guidelines](https://www.epa.gov/schools/appendix-model-program-state-school-environmental-health-guidelines), Appendix A, cleaning, facilities and energy/water efficiency | School operation, water and utility collection and cleaning pathways |
| `ec-pef-2021` | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), PEF Method sections 3.2.1, 4.4.4 and 4.5 | Function/reference formulation, relevance of capital and causal subdivision/allocation. The grade-year normalization and asset capacity matrix are this PCR's choices. |
| `epa-refrigerant-balance-2023` | official_guidance | [US EPA, Direct Fugitive Emissions from Refrigeration, Air Conditioning, Fire Suppression, and Industrial Gases, December 2023](https://www.epa.gov/sites/default/files/2020-12/documents/fugitiveemissions.pdf), §2.3, equations 4–5 | Species-specific mass conservation across the refrigerant charge boundary. Use actual charge records for the equipment-level balance where available. |
| `ipcc-energy-combustion-2006` | method_factor | [IPCC, 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2: Energy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf), Table 2.4, printed pp. 2.20–2.21 and road diesel tables 3.2.1–3.2.2, printed pp. 3.16 and 3.21 | Published lower and upper factors on the net calorific basis for the explicitly specified fuel and combustion category. |
