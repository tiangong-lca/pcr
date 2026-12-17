---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.psychiatric-services-for-inpatients
status: candidate
language: en-US
sync_with: pcr.zh-CN.md
---

# Psychiatric services for inpatients

## 1. Scope and Applicability

This category covers hospital psychiatric services delivered under medical-doctor direction to admitted in-house patients, to cure, restore or maintain health, across institutions, ownership models, diagnoses, ages and brands. It includes psychiatric hospitals and psychiatric wards of general hospitals; acute, longer-stay and secure settings remain declared strata, not exclusions. Exclude outpatient psychiatry (93122), day-patient ECT without inpatient admission, stand-alone psychological counselling, residential social care (93301/93303), residential nursing (93210), and separately delivered surgical, obstetric or other inpatient services. Facility name, duration of stay or diagnosis alone cannot decide hospital versus residential care: document admission status, responsible medical service and actual care function. Integrated support services remain attributable inputs rather than separate additional psychiatric outputs. [unsd-cpc3-2025]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.psychiatric-services-for-inpatients |
| classification_refs | CPC 3.0: 9 Community, social and personal services > 93 Human health and social care services > 931 Human health services > 9311 Inpatient services > 93113 Psychiatric services for inpatients |
| covered_products | Doctor-directed psychiatric inpatient services, all clinically declared pathways |
| excluded_products | Outpatient and day care without admission; 93301/93303 residential social care; other non-psychiatric services |
| representative_product | One stratified psychiatric inpatient patientday |
| production_route | Admission/receipt > assessment and care > discharge or transfer, with accommodation and conditional treatment |
| market_state | Delivered hospital inpatient care, not a guarantee of recovery |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Doctor-directed inpatient psychiatric care within a declared stratum |
| How much | 1 Item(s): one qualified patient-day service unit containing 24 occupied patient-hours; retain full episodes as a separate companion result |
| How well | Declare diagnosis mix, severity, age, observation/security intensity, comorbidity and delivered care; no assumed therapeutic equivalence |
| How long or cycle | Actual elapsed inpatient occupancy intersected with W=[t0,t1); full admission-to-discharge episode tracked separately |
| reference_flow_link | psychiatric_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Psychiatric inpatient patientday service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | admission status; physician direction; cohort/diagnosis/severity/age; ward and security level; W; occupied hours and leave rule; transfers; discharged versus still-admitted episodes; medication/ECT path; food/laundry boundary; infrastructure lifetime; supplier overlap; transport scope; outcomes and follow-up boundary |

Only the service product UUID remains unresolved. The verified count property/group quantify one declared patient-day service unit; they are not a product service identity. One Item(s) is exactly 24 occupied patient-hours, not one admission, person, bed or ECT session. Fractional service units are allowed for actual partial days. A data producer must verify a compatible service flow before UUID-bound dataset delivery. These qualifiers must accompany each foreground package.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_basis | psychiatric_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use actual occupied hours/24; D>0. Same-day admissions contribute elapsed hours, not an automatic full day. Reserved empty beds and authorized leave are reported separately; retained-room overhead remains allocated and disclosed. |
| episode_basis | Full episodes | Episode count | episode | An episode ends at psychiatric discharge, death or transfer out of the declared service; internal ward transfers do not create a new episode. Record received transfers and open episodes; episode burden requires all episode resources, including periods outside W. |
| energy_unit | ward_power, ect_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Convert recorded kWh to MJ by multiplying by 3.6 exactly once; actual grid mix, voltage and geography remain qualifiers. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Admitted hospital patient under medical direction; record prior care and transfer-in responsibility |
| starting_condition_role | Care-delivery entry; purchased inputs retain upstream production |
| product_classification_scope | CPC 3.0 93113 |
| recursive_input_rule | Treat purchased psychiatric care as a bounded service module with matching cohort, unit and lifecycle stages; stop recursion at that module and remove overlaps, never assume upstream burden zero |
| upstream_dataset_requirement | Match each actual input to manufacture/supply, transport and disposal datasets; verify service bundle coverage |
| disclosure | Care stages, observation window, open episodes, infrastructure, travel, outsourcing and residual exclusions |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_care | ward | Include admission assessment, psychiatric/nursing care, psychological therapies, monitoring, medicines and diagnostics actually delivered, accommodation, infection prevention and discharge planning. Add atomic exchanges for every actual drug, test material and therapy resource not exemplified below. [unsd-cpc3-2025] | `unsd-cpc3-2025` |
| sb_routes | ect, plant | ECT is conditional on an actual inpatient pathway; include preparation, anaesthesia, oxygen, monitoring, recovery and equipment. Clinical guidance establishes possible resources, not mandatory drug identities or doses. On-site fuel and refrigerant leakage are separate from purchased electricity and heat. | `rcpsych-ect`; `ghg-product-2011` |
| sb_lifecycle | all inventory rows | Include upstream procurement, food, laundry, building/equipment lifecycle, actual attributable transport and segregated waste treatment. Record staff/visitor travel and downstream follow-up as explicit scope decisions and sensitivity when excluded. Do not drop long-lived assets or outsourced burdens by default. | `ghg-product-2011`; `who-waste-2024` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| ward | Inpatient psychiatric care and ward support | required | All admitted care | foreground | 1 patientday |
| ect | ECT preparation treatment and recovery | conditional | Actually delivered to an inpatient | foreground | 1 patientday |
| plant | On-site utility plant | conditional | Fuel combustion or refrigerant leakage exists | foreground | 1 patientday |

The following concrete cards are a minimum route-checking structure, not a fixed clinical recipe. Physically absent conditional exchanges with evidence are documented as not applicable; every additional actual substance, food product, energy carrier, material, waste and elementary emission is a separate atomic exchange with its own protocol and unit. Never aggregate medications, meal ingredients or emissions under a family flow.

Only an evidenced physically absent conditional route is `not_applicable`. An applicable but unmeasured or unavailable route is missing data, never zero or `not_applicable`; retain its exchange, uncertainty and blocking gap.

### Process: Inpatient care (`ward`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`ward_power`)

Metered ward lighting, HVAC and information-system energy; separate ECT meter and supplier-bundled utilities.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ward_power`
- Sources: `ghg-product-2011`

###### Purchased hot water heat (`heat`)

When heat is purchased; record thermal meter and delivery boundary.

- Selected flow: Purchased hot water heat
- Flow property / unit: Energy / MJ
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_heat`
- Sources: `ghg-product-2011`

###### Potable tap water (`water`)

Meter water supplied, distinguish sewer volume and actual consumption.

- Selected flow: Potable tap water
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water`
- Sources: `ghg-product-2011`

###### Olanzapine tablet (`medicine`)

Conditional example only, not a standard treatment: reconcile active ingredient strength, tablet count and finished-product mass. Every other administered drug requires its own card and formulation.

- Selected flow: Olanzapine tablet
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_medicine`
- Sources: `ghg-product-2011`

###### Sodium hypochlorite aqueous disinfectant (`cleaner`)

When used, record purchased solution concentration and mass; do not substitute active chlorine mass for solution mass. Other cleaners require separate cards.

- Selected flow: Sodium hypochlorite aqueous disinfectant
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_cleaner`
- Sources: `who-waste-2024`

###### Nitrile examination glove (`glove`)

When used, reconcile issue records with unused returns and measured unit mass.

- Selected flow: Nitrile examination glove
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_glove`
- Sources: `ghg-product-2011`

###### Prepared inpatient lunch meal (`meal`)

For supplied lunch, define menu, portion and supplier boundary. Breakfast, dinner, snacks and drinks each require separate cards; ingredient-level modelling splits every food ingredient and cooking utility.

- Selected flow: Prepared inpatient lunch meal
- Flow property / unit: Meal count / meal
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_meal`
- Sources: `ghg-product-2011`

###### Cotton bed-sheet laundering service (`laundry`)

When linen is laundered, use dry textile mass and supplier stages. Towels, garments and blankets require separate cards; do not add supplier-covered water or detergent twice.

- Selected flow: Cotton bed-sheet laundering service
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_laundry`
- Sources: `ghg-product-2011`

###### Psychiatric ward building service (`building`)

Allocate construction, fit-out, maintenance and end of life over evidenced service life and occupied service area-time. Safety fixtures are included in the bill of materials, not assumed burden free.

- Selected flow: Psychiatric ward building service
- Flow property / unit: Area-time / m2*year
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_building`
- Sources: `ghg-product-2011`

###### Patient ambulance transport service (`transport`)

When attributable admission or transfer transport is included, record actual trip, shared occupancy and return/deadhead rule. Do not merge staff or visitor travel.

- Selected flow: Patient ambulance transport service
- Flow property / unit: Vehicle-distance / vehicle*km
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_transport`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Psychiatric inpatient patientday service (`psychiatric_service`)

1 patientday. This is delivered service activity, never a claim of recovery or therapeutic success.

- Selected flow: Psychiatric inpatient patientday service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_psychiatric_service`
- Sources: `unsd-cpc3-2025`

##### Waste flows

###### Ward sanitary wastewater (`wastewater`)

This row measures total mixed sanitary wastewater kg and treatment destination, not water-component kg alone; require measured mixture mass, matched-state volume/density or a complete composition bridge. Supported pharmaceutical-residue fate models still record substances and receiving compartments separately.

- Selected flow: Ward sanitary wastewater
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_wastewater`
- Sources: `who-waste-2024`

###### Used hypodermic steel needle (`sharps`)

Conditional sharps stream: weigh and track authorized treatment; syringe body and container are separate materials.

- Selected flow: Used hypodermic steel needle
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_sharps`
- Sources: `who-waste-2024`

###### Discarded olanzapine tablet (`drug_waste`)

When expired or unused, reconcile pharmacy stocks, returns and disposal; distinguish unused product from patient excretion. Other drugs are separate streams.

- Selected flow: Discarded olanzapine tablet
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_drug_waste`
- Sources: `who-waste-2024`

###### Infectious waste nitrile glove (`infectious_glove`)

Only if locally classified infectious; segregate from non-infectious glove waste and retain treatment route.

- Selected flow: Infectious waste nitrile glove
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_infectious_glove`
- Sources: `who-waste-2024`

###### Uneaten prepared lunch food (`food_waste`)

Weigh kitchen and plate waste separately; packaging is excluded from food mass and recorded by material.

- Selected flow: Uneaten prepared lunch food
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_food_waste`
- Sources: `who-waste-2024`

###### Waste corrugated cardboard (`paper_waste`)

When present, record dry mass and actual recycling or disposal; no automatic avoided-production credit.

- Selected flow: Waste corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper_waste`
- Sources: `ghg-product-2011`

### Process: ECT (`ect`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`ect_power`)

Only for inpatient ECT: measure machine, preparation, monitoring and recovery electricity, including standby assigned to actual service.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_ect_power`
- Sources: `rcpsych-ect`

###### Medical oxygen gas (`oxygen`)

For oxygen used during actual ECT, record cylinder or pipeline use and measured volume-to-mass conditions; do not use default per-treatment dose.

- Selected flow: Medical oxygen gas
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_oxygen`
- Sources: `rcpsych-ect`

###### Propofol injectable emulsion (`anaesthetic`)

Only when this anaesthetic formulation is actually used; record opened container mass and discarded remainder. Alternative anaesthetics require separate cards.

- Selected flow: Propofol injectable emulsion
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_anaesthetic`
- Sources: `rcpsych-ect`

###### Suxamethonium chloride injection (`relaxant`)

Only when this muscle relaxant is actually used; record formulation and unused remainder. No clinical recommendation is implied.

- Selected flow: Suxamethonium chloride injection
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_relaxant`
- Sources: `rcpsych-ect`

###### Polypropylene syringe barrel (`syringe`)

When used, record mass; needle, elastomer seal and packaging require separate cards.

- Selected flow: Polypropylene syringe barrel
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_syringe`
- Sources: `rcpsych-ect`

###### ECT device service (`equipment`)

Attribute manufacture, maintenance and end of life by evidenced lifetime service and actual device use; disclose idle capacity and allocation.

- Selected flow: ECT device service
- Flow property / unit: Device-time / device*h
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_equipment`
- Sources: `ghg-product-2011`

#### Outputs

### Process: Utility plant (`plant`)

#### Inputs

##### Product flows

###### Natural gas (`gas`)

Only for on-site combustion: meter fuel and actual calorific basis; supplier heat already inclusive of fuel must not duplicate this row.

- Selected flow: Natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_gas`
- Sources: `ghg-product-2011`

###### HFC-134a refrigerant (`refrigerant_input`)

Conditional on actual HFC-134a installation: retain physical external initial-fill, replenishment and stock discard/loss records and virgin/reclaimed route; allocate initial manufacture separately across the same capital whole-life beneficiaries, removing manufacture already in equipment/building packages. Internal recovered reuse is not new external supply. Manufacture equivalents are not installation-W physical flows; actual replenishment and S+C emissions retain actual W.

- Selected flow: HFC-134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Stage-matched supplied-refrigerant manufacturing equivalent per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_refrigerant_input`
- Sources: `ghg-product-2011`

#### Outputs

##### Elementary flows

###### Carbon dioxide, fossil, to air (`co2`)

Only actual on-site fossil combustion emissions, from supported fuel composition and oxidation model; upstream background emissions remain in their dataset.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_co2`
- Sources: `ghg-product-2011`

###### HFC-134a, to air (`refrigerant`)

Only if this refrigerant is installed and leaks: reconcile service additions, recovery and charge changes. Other refrigerants require separate cards.

- Selected flow: HFC-134a, to air
- Flow property / unit: Mass / kg
- Amount rule: Recorded attributable quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_refrigerant`
- Sources: `ghg-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| alloc_physical | all inventory rows | Avoid allocation through patient/ward submetering first. Allocate residual shared HVAC by evidenced conditioned area-time and load, laundry by dry linen mass, kitchen service by actual portions/menu and cooking load, equipment by occupied device-hours and standby responsibility. Numerator/denominator must refer to the same W and facility; allocation shares sum to one. Bed-days alone do not justify all resource splits. | `ghg-product-2011` |
| alloc_overlap | all inventory rows | Assign every activity once: choose disaggregated laundry/meal/ECT/waste processes or a supplier service dataset whose covered stages are documented. Internal transfer is not co-product; no credit for discharge, recovered health, freed beds or shorter stay. Economic allocation requires a documented failure of physical relationships and sensitivity analysis. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_ward_power | ward | ward_power | Measured activity and calculation bridge | meter_start_kWh; meter_end_kWh; import/export register meaning; submeter coverage; overlapping ECT/supplier kWh; physical driver d; total driver H; D | Read calibrated AC meter and reconcile energy bills and subordinate meters; use calc_power and calc_share | MJ | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Meter calibration; no double subtraction; declared supply boundary |
| cp_heat | ward | heat | Measured activity and calculation bridge | thermal meter_start_MJ; meter_end_MJ; meter unit factor u; shared load d; total H; supplier stages; D | Read delivered thermal-energy meter; verify unit factor and loss boundary; use calc_meter/calc_share | MJ | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Calibrated thermal meter; heat includes no duplicate fuel burden |
| cp_water | ward | water | Measured activity and calculation bridge | water meter_start_m3; meter_end_m3; water temperature; density rho_water kg/m3; driver d; total H; D | Read potable-water meter and documented density at recorded conditions; use calc_water; do not equate supply to sewer discharge | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Water meter calibration; density provenance; independent wastewater balance |
| cp_medicine | ward | medicine | Measured activity and calculation bridge | formulation/strength; batch; N_open; N_received; N_close; N_unused_return; N_outside_transfer; N_admin; N_discard; tablet mass m_tab kg; API strength mg/tablet; D | Reconcile pharmacy and administration logs by formulation and batch; weigh finished tablets or obtain supplier mass; calc_tablet counts administered plus attributable discarded product once | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Stock conservation; finished formulation mass not API mass; distinct waste row |
| cp_cleaner | ward | cleaner | Measured activity and calculation bridge | solution identity; concentration; purchased/issued kg; start/end stock; unused returns; solution density if volume-recorded; d/H; D | Reconcile solution stock by formulation; use measured mass or volume*density; active chlorine is a qualifier, not the finished solution mass | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Concentration/density evidence; stock reconciliation |
| cp_glove | ward | glove | Measured activity and calculation bridge | nitrile specification; issued count; unused returns; measured single-glove mass; stock changes; D | Reconcile used count and mass; use calc_material; distinguish infectious and non-infectious fate | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Count reconciliation; representative dry unit-mass weighing |
| cp_meal | ward | meal | Measured activity and calculation bridge | meal/menu ID; portion mass; delivered lunch count; ward receipts; supplier coverage; d/H; D | Count actual prepared lunch services delivered; record food loss as separate waste; do not subtract uneaten portions from produced meal burden | meal | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Menu/portion consistency; dispatch/receipt; ingredients versus bundled meal overlap |
| cp_laundry | ward | laundry | Measured activity and calculation bridge | bed-sheet textile ID; dry input kg; clean returned kg; loss/replacement mass; supplier cycles and stages; D | Weigh dry sheets submitted to each actual wash cycle; sum cycles separately from purchase/replacement textile manufacture | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Dry-moisture basis; cycle log; supplier stage coverage |
| cp_building | ward | building | Measured activity and calculation bridge | building/fit-out asset ID; area A m2; commissioning/retirement; evidenced life L years; W overlap y years; service area-time driver d; all-service H; construction/maintenance/end-of-life stages; D | Inventory assets and stage-complete building service dataset; calc_building uses one lifetime denominator and allocates idle/reserved space responsibility explicitly | m2*year | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Asset register; life evidence; area map; supplier reference A*L; all-user/all-period cumulative-share ledger and lifetime revisions; one representation, no repeated amortization |
| cp_transport | ward | transport | Measured activity and calculation bridge | trip ID; origin/destination; purpose; loaded km; return/deadhead km; vehicle class; patient occupancy by leg; attributable passenger-km d; all-user H; ambulance service stages; D | Reconcile dispatch logs/GPS and leg occupancy; calc_transport allocates each actual vehicle leg once including declared deadhead responsibility | vehicle*km | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Trip deduplication; route distance; shared passenger rule; supplier stages |
| cp_psychiatric_service | ward | psychiatric_service | Derived patient timeline | cp_census; eligible occupied hours; D; W and stratum; receipts/transfers; discharges/deaths; continuing episodes | Use deduplicated cp_census occupancy timeline directly; invoices and discharge counts do not measure output | Item(s) | Each admission/transfer/leave event | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Aggregate raw output D Item(s); normalized output D/D=1 Item(s), D>0; never divide literal 1 by D again |
| cp_wastewater | ward | wastewater | Measured activity and calculation bridge | Mixedwastewater netmass or sewervolumeV_mix; rho_mix matching composition/temperature/state and uncertainty; same-boundary/W complete liquid/nonwater inputs, outflows, storage change, reuse, separatewasteliquids; water component route inputwatercontents, nonsewer water/storage andevidencedw_H2O or complete M_nonwater; solution water/nonwater deduplication; treatment; d/H; D | Use calc_support mixture routes: measured mass orV_mix*rho_mix, or complete mixture balance/evidencedcompositionbridge; supply-minus-nonsewer is not automatically mixedwastewaterkg; attribute once then/D | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Mixturedensity/water fraction/nonwatercompleteness and same-boundary evidence; water/solution/reuse/separate liquid deduplication; residual/uncertainty; missing bridge remainsgap or measure |
| cp_sharps | ward | sharps | Measured activity and calculation bridge | needle-specific gross kg; container tare; non-needle components kg; classification; treatment consignment; D | Weigh needle-only stream net of container and separately recorded syringe parts; calc_waste | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Segregation; tare evidence; authorized treatment |
| cp_drug_waste | ward | drug_waste | Measured activity and calculation bridge | olanzapine formulation; expired/unused tablet count; m_tab kg; return versus disposal; pharmacy waste manifest; D | Reconcile tablet disposal with cp_medicine; waste mass=N_discard*m_tab, without re-adding its upstream manufacture | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Stock-to-disposal chain; exclude patient excretion |
| cp_infectious_glove | ward | infectious_glove | Measured activity and calculation bridge | nitrile glove-specific net kg or count and dry unit mass; contamination class; container tare; treatment route; D | Measure segregated glove stream, or count*unit mass with contamination qualification; calc_waste | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Local infectious classification; no double classification |
| cp_food_waste | ward | food_waste | Measured activity and calculation bridge | lunch kitchen waste kg; lunch plate waste kg; container tare; packaging kg; moisture basis; destination; D | Weigh kitchen and plate waste separately then sum nonoverlapping lunch food masses; exclude packaging; calc_waste | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Source segregation; tare; nonoverlap; actual treatment |
| cp_paper_waste | ward | paper_waste | Measured activity and calculation bridge | corrugated cardboard net kg; moisture; container tare; recycler consignment; contamination; D | Weigh cardboard on declared dry basis and reconcile recycler receipts; calc_waste; credit requires separate reviewed rule | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Dry basis; recycler receipt; no automatic avoided production |
| cp_ect_power | ect | ect_power | Measured activity and calculation bridge | ECT suite meter_start_kWh; meter_end_kWh; session and recovery log; standby kWh; inpatient share d; all suite service driver H; D | Meter actual suite use including preparation, monitoring, recovery and assigned standby; distinguish inpatient and day-patient uses; use calc_power/calc_share | MJ | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Meter/suite boundary and patient timeline; standby attribution |
| cp_oxygen | ect | oxygen | Measured activity and calculation bridge | supply mode; cylinder mass before/after and tare; or pipeline volume V; volume unit factor uV; reference/actual temperature T and pressure p; density rho(p, T, composition); purges/leaks; inpatient share d; total H; D | Use cylinder mass loss or documented volume-density conversion calc_oxygen; normal/reference volume uses density at the same reference state, not ward ambient conditions | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Calibration; gas purity; matched pressure/temperature convention; purge inclusion |
| cp_anaesthetic | ect | anaesthetic | Measured activity and calculation bridge | propofol formulation concentration; batch; V_open_mL; V_admin_mL; V_discard_mL; unopened returns; emulsion density rho kg/L; stock changes; D | Reconcile opened vials and administration record; calc_injection uses actual opened formulation mass, retaining measured vial mass route | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Formulation density and volume unit; opened=administered+discarded; no API substitution |
| cp_relaxant | ect | relaxant | Measured activity and calculation bridge | suxamethonium formulation concentration; batch; V_open_mL; V_admin_mL; V_discard_mL; unopened returns; solution density rho kg/L; stock changes; D | Reconcile formulation-specific vial and dose log independently from anaesthetic; use calc_injection | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Actual formulation, density and opened-volume reconciliation |
| cp_syringe | ect | syringe | Measured activity and calculation bridge | polypropylene barrel specification; used count; unused returns; dry barrel-only mass; D | Count used barrels and weigh representative barrel mass; calc_material excludes needle/seal/packaging | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Disassembly scope and unit-mass sample |
| cp_equipment | ect | equipment | Measured activity and calculation bridge | ECT device ID; evidenced lifetime effective service H_life device*h; W use h_W; attributable idle/standby h_idle; all-user share d/H; manufacture/maintenance/end-of-life inventory B_life; supplier reference unit; D | Collect device register and session-time logs; calc_equipment attributes all life stages and idle capacity once, independently of operational electricity | device*h | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Lifetime driver evidence; shared ECT users; idle responsibility; service dataset unit; all-user/all-period cumulative-share ledger and lifetime revisions; one representation |
| cp_gas | plant | gas | Measured activity and calculation bridge | fuel meter start/end; meter volume or mass unit; temperature/pressure reference; calorific value c and HHV/LHV basis; driver d/H; D; gas grade and period, meter location, stock changes, burner input, pre-combustion losses by species and destination, supporting readings and conversions | Reconcile gas meter and supplier calorific statement; calc_fuel converts once on the same stated heating-value basis | MJ | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Meter state and calorific evidence; no duplicate purchased-heat fuel |
| cp_co2 | plant | co2 | Measured activity and calculation bridge | burned batch mass m_fuel; fossil carbon mass fraction w_C; oxidation fraction f_ox; molar masses M_CO2 and M_C; driver d/H; or calibrated direct fossil-CO2 measurement; D | Apply calc_co2 using matching fuel scope; direct monitored mass is a separately declared measured route, not added to calculated mass | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Fuel analysis; oxidation evidence; fossil/biogenic separation; carbon balance |
| cp_refrigerant | plant | refrigerant | Measured activity and calculation bridge | substance HFC-134a; container stock S0/S1 kg; installed charge C0/C1 kg; external receipts P kg; offsite recovery export R kg; unused return U kg; waste export G kg; other net transfers T_in/T_out kg; recovery/recharge event ledger; D_inside kg and destruction evidence; driver d/H; D | Apply whole-site stock-plus-charge balance calc_refrigerant; internal recovery/recharge is internal and cancels, supplier recovery export is not atmospheric emission | kg | Each event/meter interval; monthly and W reconciliation | W=[t0,t1) | Declared ward/cohort and linked providers | per reference flow | Scale/tare calibration; disjoint exports; no automatic leakage factor or negative clipping |
| cp_census | ward | service_denominator | Patient timeline | Pseudonymous episode key; admission/discharge/transfer/death times; leave; W; stratum; ECT sessions; outcomes | Deduplicate admission register against ward attendance and transfer records | patient-hour | Each event | W=[t0,t1) | Declared psychiatric service | D=sum actual eligible occupied hours in W/24; retain continuing episodes; never duplicate simultaneous ward transfers | Reconciled census; timestamps; open-episode list |
| cp_refrigerant_input | plant | refrigerant_input | Measured activity and calculation bridge | HFC-134a lot/virgin-reclaimed route; external stock M0/M1,P_new/U_new/T_new; physicalinitialQ_init_W, replenishmentQ_rep_W, stock discard/evidencedlossQ_dis_W and disjoint evidence; systemID/W; operationald/H andD; historicalinitialQ_init_life/provenance; same-capital whole-lifeH_life and alreadyattributedu_WF, all-user/all-period shares/remaining-life history; openingalreadycharged assets; manufacture coverage/actualnativeR kg/stages; nonmanufacturing eventledger/uncertainty | Reconcile physicalQ_sup separately from manufacture using calc_refrigerant_supply; uncovered initial manufacture gets one whole-life share, not all installationW; actual replenishment/stock discard uses one same-system W calc_share; match positive supplier R by stage then normalize once/D, never changeS+C | kg | Each receipt/fill/recovery lot | W=[t0,t1) | Declared HFC-134a installation and its stocks | per reference flow | Separate physical/manufacture ledgers; initial history/positive lifedriver/cumulative<=1 and closure at 1; package overlap; actual W replenishment/emissions; missinglife/stages remainsgap |

### Calculation Rules

The bridges below are PCR-authored foreground operational methods pending independent scientific review; cited standards support general functional-unit, boundary and allocation principles and do not prescribe these clinical equations. All inputs must be finite; masses, distances, times and activities are nonnegative. Density, unit mass, lifetime and total driver denominators are positive, with matched substance/formulation/site/stratum/W. Unreconciled residuals, unknown applicable routes and unknown conversions remain gaps, never default values or zero. Derive each native exchange quantity first, then normalize within the same stratum and W.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_share | all inventory rows | s=d/H; X_attr=X_direct+s*X_residual; H>0; 0<=d<=H; X_residual excludes separately attributed/direct/supplier-covered activity. Use the physical driver specific to the exchange; total shares across all recipients equal 1. Idle/reserved capacity responsibility is included in d and H, not silently removed. | cp_census; exchange-specific protocol | X_attr in exchange native unit | `ghg-product-2011` |
| calc_power | ward_power, ect_power | E_raw=(meter_end_kWh-meter_start_kWh)*3.6 MJ/kWh; E_residual=E_raw-E_separately_attributed; E_attr follows calc_share. Verify meter rollover/import/export sign; no double subtraction. | cp_ward_power; cp_ect_power | E_attr MJ | `ghg-product-2011` |
| calc_meter | heat | Q_raw=(meter_end-meter_start)*u; Q_attr follows calc_share. u is the documented conversion to MJ and must match meter energy basis; do not infer heat from water mass alone. | cp_heat | Q_attr MJ | `ghg-product-2011` |
| calc_water | water | m_water=(V_end-V_start)*rho_water; rho_water>0 in kg/m3 at the recorded conditions; m_attr follows calc_share. This yields supply/water-component mass only; rho_water cannot substitute for mixed-wastewater density rho_mix, and total sewerkg needs the separate calc_support bridge. | cp_water | m_attr kg | `ghg-product-2011` |
| calc_tablet | medicine, drug_waste | N_open and N_close are opening and closing stock counts within W, not opened-vial counts. N_use=N_open+N_received-N_close-N_unused_return-N_outside_transfer=N_admin+N_discard; m_formulation=N_use*m_tab; m_discard=N_discard*m_tab; m_tab>0. API mass=N_admin*strength with explicit mg-to-kg conversion is a separate check, never the formulation exchange. Input includes discarded product once; waste records treatment only. | cp_medicine; cp_drug_waste | finished product kg; discarded product kg | `ghg-product-2011` |
| calc_injection | anaesthetic, relaxant | V_open=V_admin+V_discard in mL after stock/unused-return reconciliation; m_formulation=V_open/1000*rho with rho in kg/L and rho>0. For a mass-measured route use verified net opened formulation kg instead, not both. Record active dose separately; other formulations and discarded injections require their own atomic rows. | cp_anaesthetic; cp_relaxant | m_formulation kg | `ghg-product-2011` |
| calc_oxygen | oxygen | m_O2=m_cylinder_before-m_cylinder_after with the same tare and cylinder, or m_O2=V*uV*rho(p, T, composition), not both. V*uV is in m3 at the identical pressure/temperature reference as rho in kg/m3. rho>0; include attributable purge/loss at the declared delivery boundary; m_attr follows calc_share. | cp_oxygen | m_attr kg | `ghg-product-2011` |
| calc_building | building | Q_area=A*y*s in m2*year; B_attr=B_life*(Q_area/(A*L)) for a whole-building lifetime inventory B_life, with A>0,L>0 and evidenced life-stage coverage. If supplier dataset is already per m2*year, multiply Q_area by that dataset and do not divide by A*L again. s=d/H includes assigned vacant/reserved space; record maintenance W directly when outside B_life and prevent overlap. Q_area is the native service exchange; B_attr is the alternative expanded whole-life calculation, not an additional exchange. Choose one representation; never book both or amortize either a second time. Maintain a historical asset allocation ledger across all users and all periods with sum(Q_area/(A*L))<=1 over the whole life. An excess or revised lifetime requires reassessment of remaining shares and preservation of the original ledger and revision history, not silent resetting or rewriting prior allocations. | cp_building; cp_census | Q_area m2*year; capital inventory share | `ghg-product-2011` |
| calc_equipment | equipment | Q_device=(h_W+h_idle)*s in device*h; B_attr=B_life*Q_device/H_life, with H_life>0 and same effective-service/idle convention for Q_device and H_life. Lifetime inventory covers manufacture, maintenance and retirement. A dataset already per device*h is multiplied by Q_device without a second life division. Do not use physical use hours with an uptime-only lifetime denominator if idle responsibility is included. Q_device is the native service exchange; B_attr is the alternative expanded whole-life calculation, not an additional exchange. Choose one representation; never book both or apply another lifetime allocation. Maintain a historical asset allocation ledger across all users and all periods with sum(Q_device/H_life)<=1 over the whole life. An excess or revised lifetime requires reassessment of remaining shares while preserving the original ledger and revision history; do not silently reset the denominator or rewrite earlier allocations. | cp_equipment; cp_census | Q_device device*h; device inventory share | `ghg-product-2011` |
| calc_transport | transport | Q_vehicle=sum_leg distance_leg*s_leg in vehicle*km; s_leg=d_leg/H_leg, H_leg>0. Allocate loaded legs by actual eligible passenger-distance or evidenced dedicated trip responsibility; assign return/deadhead once using the same declared responsibility map. Do not substitute passenger-km for vehicle-km. Match supplier service boundary before adding separate fuel or vehicle capital. | cp_transport | Q_vehicle vehicle*km | `ghg-product-2011` |
| calc_fuel | gas | E_meter=(meter_end-meter_start)*u_fuel*c; c>0 is supplier calorific value in MJ per converted mass/volume unit, with matched pressure/temperature and LHV/HHV basis. Fuel mass for carbon calculation requires a documented density/composition bridge if only volume or energy is metered. For on-site gas, reconcile each fuel and period separately before allocation. On a common mass basis, consumed_kg = burned_kg + noncombustion_loss_kg. Keep the full net consumption in fuel supply burdens. Use measured burner input without a second deduction, or derive burned_kg by subtracting verified disjoint pre-combustion losses from net consumption. Reconcile transfers and reusable returns in stock first. Track leaks, spills and venting once by actual species and destination, separating recovery, treatment and release. Require finite nonnegative terms. Flag missing evidence or imbalance for review without assuming zero losses or inferring combustion from an unexplained residual. E_meter describes only the metered stream. Reconcile supply readings with stock changes and returns, or add documented upstream losses within the site boundary to burner readings once. Convert total consumed mass on the same calorific basis to E_fuel for supply allocation under calc_share to obtain E_attr. | cp_gas | E_attr MJ | `ghg-product-2011` |
| calc_co2 | co2 | For the carbon calculation use m_fuel = burned_kg from calc_fuel for each batch. Do not substitute total gas supply. m_CO2=sum_batch m_fuel*w_C*f_ox*(M_CO2/M_C); 0<=w_C<=1 and 0<=f_ox<=1; molar-mass ratio is stoichiometric. Use fossil carbon only and align fuel mass/composition/period. Direct measured fossil CO2 is an alternative route; subtract neither biogenic carbon nor offsets arbitrarily. m_attr follows calc_share; no upstream background CO2 duplication. | cp_gas; cp_co2; burned_kg by batch | m_attr kg fossil CO2 | `ghg-product-2011` |
| calc_refrigerant_supply | refrigerant_input | Retain physicalQ_sup=M0+P_new-M1-U_new-T_new=Q_init_W+Q_rep_W+Q_dis_W, same system and W externally supplied lotkg, with disjoint nonnegative initial filling, actual replenishment and stock discard/evidenced loss. M0/M1 are not installed charge or internal recovery; internal reuse is not newpurchase. Keep a separate manufacture ledger: Q_init_life is evidenced initial-fill mass for this capital, including pre-W already-charged asset history; alpha_WF=u_WF/H_life, H_life>0,withu_WF andH_life in the SAME actual all-user capital service/assigned-availability driver and units. u_WF already includes theF physical share, no further calc_share; Q_init_eq=Q_init_life*alpha_WF, not all initial manufacture in installationW. Across all users/periods cumulativealpha<=1 with full-life closure at 1; changed life/early retirement/overrun requires preserved history and revised remaining shares, not reset; missing initial history/life evidence remainsgap. If equipment/building whole-life package already includes initial manufacture, retain physical quantity but exclude that manufacturing contribution without another allocation. ActualQ_rep_W andQ_dis_W follow one same system and W calc_share to Q_oper_attr; operational discard/treatment responsibility stays in actual W, not initial-manufacture amortization. Only for identical manufacture route/covered stages, uncovered manufacture quantityQ_mfg_attr=Q_init_eq+Q_oper_attr; if initial manufacture covered, this row uses onlyQ_oper_attr. Scale matched manufacture vector by actual positive native supplier R kg and divide byD once, or no further/D for proven already normalized quantity; manufacture equivalents are not physicalQ_sup. Retain actual event records for initial transport/installation and other nonmanufacturing stages under their existing declared capital/operational allocation and package coverage: split/match stages, never apply manufacture equivalents indiscriminately to a complete supply package or omit/duplicate stages. Operational stock-disposal remains in actual W. Actual replenishment and fullS+C atmospheric emissions retain actual W; manufacture allocation never removes/alters physical S0/C0/P or calc_refrigerant. | cp_refrigerant_input; cp_refrigerant | physicalQ_sup kg; stage-specific manufacture-equivalent kg and burdens | `ghg-product-2011` |
| calc_refrigerant | refrigerant | E_HFC=S0+C0+P+T_in-S1-C1-R-U-G-T_out-D_inside, all kg over identical site/W/substance boundary; exports R (recovery), U (unused return), G (waste) and T_out (other transfer) are mutually exclusive. S includes container stocks; C is installed charge. Internal recovery/recharge cancels inside S+C. Require evidenced E_HFC>=0 within a declared measurement-uncertainty reconciliation; negative or unexplained residual is unresolved, never clipped to zero. Allocate E_HFC by calc_share. R and G retain separate recovery/treatment records and any actual treatment waste rows; other refrigerants are separate exchanges. D_inside is the verified kg of this species actually destroyed within the boundary. Do not subtract downstream destruction of an already exported stream. If onsite destruction occurs, inventory its actual treatment inputs and releases separately. | cp_refrigerant; cp_refrigerant_input | kg HFC-134a emitted to air | `ghg-product-2011` |
| calc_material | cleaner, glove, syringe | Net consumed formulation/material=opening stock+receipts-closing stock-unused returns-external transfers; convert counts by measured unit mass or solution volume by matched density. For each card retain only its specified material/formulation; include attributable discarded input once, with its treatment in a distinct waste row. | cp_cleaner; cp_glove; cp_syringe | native kg | `ghg-product-2011` |
| calc_support | meal, laundry, wastewater | Meals=sum actual supplied lunch portions with declared menu; laundry=sum dry sheet kg per actual wash cycle; these rules unchanged and not interchangeable with wastewater. WastewaterM_mix is same-boundary/W total mixture kg: use measurednetmass, orV_mix_m3*rho_mix_kg_per_m3,rho_mix>0 measured/evidenced for actual sewage composition/temperature/state, not clean-water density. Alternative: complete mixture mass balanceM_mix=sum all incoming mixture mass-storageincrease-sum nonsewer outgoingmass, disjoint actual terms covering water AND nonwater. A water balance first yields onlyM_water: cover all actual water-bearing inputs, water storage and nonsewer water, including formulation water once; then evidenced same-mixture water mass fraction 0<w_H2O<=1 givesM_mix=M_water/w_H2O, or complete nonwater evidence givesM_mix=M_water+M_nonwater. Choose one route, never sum alternatives; no duplicate finished solution/its water-nonwater components, internal reuse or separately collected waste liquids. Pollutant/COD/element indicators cannot directly substitute total nonwatermass. Reconcile boundary, composition completeness, uncertainty and residuals; missing density/composition/completeness leaves a gap or requires measurement, not water component masquerading as mixture kg or negative residual clippedzero. OnceM_mix formed, apply calc_share once then/D once and retain actual treatment supplier stages. | cp_meal; cp_laundry; cp_wastewater | meal; kg dry linen; kg wastewater separately | `ghg-product-2011` |
| calc_waste | sharps, drug_waste, infectious_glove, food_waste, paper_waste | Waste_i=weighed gross_i-container tare_i-nonselected components_i, or a separately evidenced count*unit-mass route; reconcile the exact waste stream and moisture/contamination basis with its disposal record. Do not subtract upstream product mass from production burden or infer emissions from waste mass alone. | cp_sharps; cp_drug_waste; cp_infectious_glove; cp_food_waste; cp_paper_waste | kg specific waste | `ghg-product-2011` |
| calc_normalize | all inventory rows | D=sum eligible occupied hours/24; D>0. Non-reference exchange i normalized amount=X_attr_i/D, with X_attr_i from its native-quantity bridge. Reference service raw output=D Item(s) and normalized output=D/D=1 Item(s); never divide literal 1 by D again. Full episode resources/completed episode count applies only to a matched uncensored complete cohort; annual resources/discharges is not complete-episode burden. | cp_census; all exchange-specific protocols | Each exchange per reference flow; full episodes separate | `ghg-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_coverage | all inventory rows | Use a full consecutive year where feasible, otherwise disclose seasonality and representativeness; no assumed occupancy, drug dose, treatment count or healthcare waste range. Record meter gaps, estimates and supplier mismatches separately. | `ghg-product-2011`; `who-waste-2024` |
| dq_strata | ward | Stratify diagnosis/severity, age, secure/observation intensity, comorbidity and ECT; disclose sample sizes, uncertainty and uncensored episode endpoints. Safety and clinical outcomes are reported separately from activity; shorter stays are not automatically environmentally preferable. Protect patient privacy. | `unsd-cpc3-2025`; `ghg-product-2011` |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_basis | all inventory rows | Require positive D, complete admission/transfer/leave timeline, aligned numerator periods and consistent units. Still-admitted patients contribute activity but not a completed episode. Zero denominator yields no intensity, not zero impact. | `ghg-product-2011` |
| validate_identity | all inventory rows | Check product/waste/elementary types, atomic identities, actual routes and all UUID property/unit compatibility. Missing UUIDs remain unresolved and block UUID-bound downstream handoff; property/time/count IDs cannot substitute for a service flow. | `ghg-product-2011` |
| validate_comparison | ward | Comparisons require matched clinical function, cohort and endpoints, both patientday and complete-episode context, matched outsourcing/travel/infrastructure boundaries, allocation and uncertainty. Disclose outcomes, deaths, transfers and readmission/follow-up scope; never infer treatment success or superiority from lower activity. | `ghg-product-2011`; `unsd-cpc3-2025` |
| validate_refrigerant_capital | refrigerant_input, refrigerant | Reconcile separate physical initial/replenishment/stock discard and manufacture ledgers; uncovered initial manufacture needs same-capital positive lifedriver, all-user/all-period cumulative<=1/full closure at 1 andhistory, not all installationW or a secondshare of attributed quantity. Coveredpackages not chargedmanufacturetwice; matchstagevector/positive R and normalize once/D; operational replenishment/discard and fullS+C emissions keepactualW and unchangedphysicalbalance; unknownlife/coverage remainsgap. | `ghg-product-2011` |
| validate_wastewater_mass | water, wastewater | Require total mixedwastewaterkg: verify measured mass/matched-state mixture density or complete mixture/water fraction/nonwaterbridge; supplywaterbalance alone not totalmassproof. No duplicate water/finished solution/reuse/separate liquids, indicators not totalnonwatermass; missing evidence/unexplained residual remainsgap, not cleanwaterdensity orzero; same-boundary one attribution/normalization. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional psychiatric inpatient service inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched qualified service models after identity and study review |
| excluded_use | Clinical decision making; unqualified provider ranking; outpatient or residential-care substitution |
| required_metadata | All reference qualifiers; W; D; complete episode cohort; source coverage; actual pathways; unit and allocation bridges |
| required_quality_disclosure | Unresolved identities; missing stages; privacy aggregation; estimates; uncertainty; outcome comparability |
| update_trigger | Care pathway, building, energy supply, drug/formulation, outsourcing, waste route or cohort change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 506–510. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Hospital psychiatric category and adjacent boundaries |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, PDF pp. 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service functional unit, lifecycle boundary and physical allocation; PCR-specific census and drivers are explicit author operationalization, not clinical rules from this standard |
| who-waste-2024 | official_guidance | WHO, Health-care waste, 24 October 2024, Types of waste and Waste management. https://www.who.int/news-room/fact-sheets/detail/health-care-waste | Segregation and actual treatment routes; global proportions and hospital figures not adopted as psychiatric ranges |
| rcpsych-ect | official_guidance | Royal College of Psychiatrists, Electroconvulsive therapy (ECT), What does ECT involve? https://www.rcpsych.ac.uk/patients-and-carers/treatments-and-wellbeing/ect | Conditional ECT resource pathway only; no default medicine, dose, frequency or clinical efficacy factor adopted |
