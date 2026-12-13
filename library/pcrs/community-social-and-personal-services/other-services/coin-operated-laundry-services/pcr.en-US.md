---
pcr_id: pcr.community-social-and-personal-services.other-services.coin-operated-laundry-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Coin-operated self-service laundry for household textiles

## 1. Scope and Applicability

This PCR covers a commercial walk-in laundromat where the customer pays with coins or coin-like tokens, loads ordinary water-washable household textiles, starts and unloads a batch washer, and may operate an onsite vented tumble dryer. Staff may maintain the premises, assist with payment or explain the controls. The customer operates the textile-cleaning route. The Orange Laundry Company describes this actual coin-activated wash and dry service, including customer dosing and selection of washer size. Its advertised capacity and cycle times are site examples. Sources: `unsd-cpc3-laundry`; `orange-laundry-self-service`; `epa-watersense-laundry`.

Model wash-only and wash plus onsite tumble drying as separate routes. Wash-only ends with customer retrieval after rinse and spin extraction. Wash plus drying ends at retrieval after the documented dry endpoint, including any added drying intervals. Limit the scope to dry-as-received household clothing and compatible household linen, supplied potable water, and laundry wastewater routed through a verified sanitary sewer to municipal treatment. Declare wash-water heating (unheated, electric, or piped natural gas) and vented drying technology (electric or piped natural gas). Exclude prepaid-card-only or app-only activations, service washes where staff receive and clean textiles for the customer (other textile cleaning, 97130), solvent dry cleaning (97120), separate pressing (97140), hospital, industrial or hazardous-contamination loads, customer-home washing, dryer-only service, specialist finishing, and installations with untreated discharge, septic disposal, heat-pump drying or other heat sources. Separate eligible and excluded operations at shared sites. Sources: `unsd-cpc3-laundry`; `pwd-laundry-pretreatment`; `pwd-treatment-train`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.coin-operated-laundry-services |
| classification_refs | CPC 3.0 97110, narrower. The explanatory note covers textile cleaning by coin-operated self-service machines. |
| covered_products | Customer-operated aqueous batch cleaning of dry-as-received household textiles in a coin- or token-activated commercial machine, as wash-only or with linked onsite vented drying. |
| excluded_products | Staff-performed textile washing, dry cleaning, separate pressing, dryer-only service, commercial textile contracts, direct or onsite ground discharge, and routes with excluded textile loads, equipment or heat sources. |
| representative_product | A completed coin-activated self-service wash of everyday household clothing, with a separately declared option for linked onsite tumble drying. |
| production_route | Eligible load intake → customer selection and detergent dosing → aqueous wash, rinse and spin extraction → damp retrieval or linked vented tumble drying and retrieval. Collect wastewater and residuals across both routes. |
| market_state | Completed on-site service at a named laundromat with the actual handover state. The customer retains ownership of the textiles. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Clean the customer's household textiles through the declared self-service route. |
| How much | Laundry service for 1 kg of accepted household textiles on the measured net dry-as-received intake basis. |
| How well | Follow the documented textile-appropriate program, complete the wash, rinse and spin, and record successful retrieval and the declared end state. For onsite drying, meet the recorded dry criterion validated for the textile class. There is no inferred disinfection claim. |
| How long or cycle | One linked load history from weighing and loading to successful retrieval, including repeats, aborted cycles and added dryer time attributable to that route. Use the actual elapsed time and exposure conditions. |
| reference_flow_link | `completed_laundry_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed coin-operated household laundry service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Site and reporting interval; physical coin or token activation; customer-operated process; textile class, soil class and dry-as-received condition; measured net intake and collection coverage; machine model and usable capacity; actual load and program, temperature and spin; detergent formulation and dose; wash-only or linked ventilated drying, heat source and measured end state; accepted and rejected load counts, rewash and extra drying rate; supplied water source, reuse configuration, sanitary sewer and receiving treatment plant; operational and capital attribution coverage. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_basis` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use a calibrated scale at intake. Subtract the weighed basket or bag tare and weigh the otherwise dry-as-received textiles before dosing or wetting. Document the site's dry-condition screening and ambient/conditioning convention, exclude visibly wet or pre-soaked loads, and declare any accepted soil or non-free moisture. Count the intake mass once per successfully completed load. |
| `wet_state` | wash to dryer split and retrieval | Net textile load mass | kg | Weigh after spin and, for drying, before and after each linked dryer interval with the same tare convention. Record transfer delays, split/merge and any lint or missing textile items. Damp or post-dryer weight characterizes the exit state and moisture, while the intake dry-as-received mass is the reference. Compare routes only at equivalent service endpoints or explicitly append a separately modelled drying stage. |
| `water_meter_basis` | potable supply, internal reuse and sewer | Volume | L | Preserve each meter's quantity and units. For a water mass balance, convert measured volume using density consistent with temperature and stream composition with documented uncertainty, and retain metered values. Account for holding-tank stock change and moisture carried with textiles. |
| `energy_fuel_basis` | energy rows and combustion | Energy | MJ | Electricity in kWh converts at exactly 3.6 MJ per kWh. Convert measured gas volume using metered reference conditions and the supplier's period-specific lower heating value on the same basis, or convert a billed higher-heating-value quantity using a documented supplier factor. Record actual fuel activity separately for water heating and dryers. |
| `dose_basis` | washing products and treatment auxiliaries | Mass | kg | Measure each product's mass used. Convert measured volume with relevant density for that formulation. Keep formulation mass and documented constituent mass separate and reconcile the same dose once. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned washable textiles in the declared dry-as-received condition, observed onsite before pre-treatment, weighing, loading or dosing. |
| starting_condition_role | Establishes the net textile mass served and identifies the customer property that will be returned. Attribute no textile manufacture to the laundry service itself. |
| product_classification_scope | Coin-activated self-service household wet washing and, when linked, onsite vented tumble drying. |
| recursive_input_rule | Track repeated wash or dry attempts and recirculating rinse water as physical activities or transfers inside the traced service system. Import an upstream laundry service only for a separately commissioned, traceable step, which takes the load outside this self-service scope. |
| upstream_dataset_requirement | Link geographically, technologically and temporally compatible electricity, fuel, water, detergent, auxiliaries, equipment manufacture, installation and replacement, sanitary sewer treatment and actual residual handling. |
| disclosure | Textile intake and exit state, scope and meter boundaries, pollutant fate and treatment coverage, repeat and failure handling, equipment life attribution, supporting utilities, data gaps and exclusions. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_operating_route` | washing, drying and premises | Include actual onsite sorting or pre-treatment, detergent dispensing, wash and rinse fills, spin extraction, customer retrieval, linked optional drying, machine standby, attributable lights, ventilation and temperature control, payment equipment, cleaning and maintenance. Include consumed resources for unsuccessful and repeated attempts within each route cohort. Exclude customer travel, prior textile manufacture and later home drying, ironing or wear from the service boundary. | `orange-laundry-self-service`; `epa-watersense-laundry`; `dexter-vended-dryer` |
| `boundary_sewer` | actual laundry drain to municipal treatment | Follow washer discharge to the actual drain and receiving sewer. Include onsite traps or screens and pumped transfers where present, including screen solids. Record measured sewer-bound volume after onsite reuse or treatment, with bypasses and purges; link the actual plant technology and treatment/effluent/residue scope. Primary separation, biological treatment, disinfection, electricity and sludge handling vary. Treat the sewer-bound stream as waste for treatment, and represent actual releases to water only at the environmental outlet of the treatment chain. Include transport and fate of trap screenings and treatment sludge without duplicating what the plant dataset already contains. | `pwd-laundry-pretreatment`; `pwd-treatment-train` |
| `boundary_reuse` | documented same-site rinse recovery | If the installed system recovers rinse water, meter recovered return, fresh make-up, overflow, purge, bypass and stock change, and include actual pumping, filter replacements and any treatment chemicals and generated waste. Declare the receiving wash or rinse stage and observed operating/maintenance condition. Recovered water remains an internal transfer. Require evidence of the actual filtration or chemical treatment train and sanitary sewer connection before applying this scope. | `epa-watersense-laundry`; `rwqcb-laundromat-recovery` |
| `boundary_environment` | detergents, sewer pollutants and dryer exhaust | Record detergent inputs by actual formulation; for an ingredient-based upstream model split each documented substance, including carrier water where included in that recipe, and reconcile to the same dose. Track measured or justified estimates of COD, BOD, suspended solids, relevant surfactant species and other material substances as sewer-load descriptors with sampling point, analytical basis and destination. COD and BOD describe oxygen demand. Do not model them as named chemical emissions or derive direct discharge from the dose. For a vented dryer separate captured lint, air emissions below/above detection, and moisture. For gas equipment distinguish fuel supply from onsite exhaust; use device-appropriate measurements or compatible factor and keep one row per actual species. | `epa-safer-choice-ingredients`; `pwd-treatment-train`; `lant-dryer-microfibres`; `epa-ap42-gas` |
| `boundary_asset_and_extensions` | site, capital and unlisted exchanges | Include the attributable manufacture, installation, repairs, replacements and retirement of the washer, dryer where present, water heater, treatment equipment and enabling shop systems. Add individual rows for actual substances, consumables, separately discarded packaging components, replacement parts, wastes, and environmental releases missing from the illustrated inventory. Distinguish imported product, internal transfer, treatment-bound waste and release to an identified environmental compartment. Disclose omissions and route-specific coverage. | `ilcd-allocation` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `wash` | Dose, wash, rinse and spin | required | All eligible loads, including attributed repeated and interrupted cycles; heat only if used. | foreground unit process | per reference flow |
| `dry` | Linked vented tumble drying | conditional | Onsite tumble drying with measured links to the same washed textiles and verified electric or piped natural gas heat. | foreground unit process | per reference flow |
| `drain` | Laundry drain, pretreatment and water reuse | required | Follow all wash effluent. Screen, recover or pump only when the verified installed route does so. | foreground unit process | per reference flow |
| `site` | Premises, equipment and service completion | required | Actual active site and reporting period, completed route cohorts, enabling operations and lifetime attribution. | foreground support and reference output | per reference flow |

Each card represents one flow. Row quantities use the same route-level reference basis. Internal transfers retain matching counterpart quantities and disappear from the aggregate service inventory. Conditional cards apply where the indicated route or substance is evidenced.

### Process: Dose, wash, rinse and spin (`wash`)

#### Inputs

##### Product flows

###### Dry-as-received customer laundry (`wash_textiles_in`)

Net intake mass of the identifiable customer textiles; a physical boundary record with no upstream textile manufacture charged.

- Selected flow: Dry-as-received customer laundry
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_load.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_load`
- Sources: `unsd-cpc3-laundry`; `orange-laundry-self-service`

###### Supplied potable tap water (`wash_water`)

Meter cold and hot-feed volume by washer program, including failed and repeated fills. Allocate any shared supply by measured delivery.

- Selected flow: Supplied potable tap water
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity per 1 kg reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `epa-watersense-laundry`

###### Recovered laundry rinse water (`wash_reuse_in`)

Only with a verified operating reuse loop. Meter the amount entering the washing or rinsing stage and match drain_reuse_out.

- Selected flow: Recovered laundry rinse water
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity per 1 kg reference flow from cp_drain.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_drain`
- Sources: `epa-watersense-laundry`; `rwqcb-laundromat-recovery`

###### Grid electricity (`wash_electricity`)

Measure washer motors, controls, installed on-washer dosing and spin, and integrated electric water heating when present. Segregate central heater consumption.

- Selected flow: Grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_power`
- Sources: `epa-watersense-laundry`

###### Grid electricity (`wash_heater_electricity`)

For a distinct electric water heater, meter recovery and standby electricity attributable to washing, independently of wash_electricity.

- Selected flow: Grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_power`
- Sources: `epa-watersense-laundry`

###### Piped natural gas (`wash_heater_gas`)

Include metered combustion fuel only for a gas-fired wash-water heater, including attributable recovery and standby.

- Selected flow: Piped natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_power`
- Sources: `epa-watersense-laundry`; `epa-ap42-gas`

###### Liquid household laundry detergent (`wash_detergent_liquid`)

For each liquid SKU, record dispensed product mass and include customer-supplied doses. Use its matched upstream dataset or split documented ingredients, accounting for the dose once.

- Selected flow: Liquid household laundry detergent
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_dose.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_dose`
- Sources: `orange-laundry-self-service`; `epa-safer-choice-ingredients`

###### Powdered household laundry detergent (`wash_detergent_powder`)

For each powder SKU actually dosed, measure dry formulated mass; include actual fill, dose losses and repeats.

- Selected flow: Powdered household laundry detergent
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_dose.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_dose`
- Sources: `epa-watersense-laundry`; `epa-safer-choice-ingredients`

###### Sodium hypochlorite laundry bleach solution (`wash_bleach`)

When used, record supplied solution mass and supplier-documented active fraction separately. Add other bleach compounds as their own flows.

- Selected flow: Sodium hypochlorite laundry bleach solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_dose.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_dose`
- Sources: `rwqcb-laundromat-recovery`; `epa-safer-choice-ingredients`

###### Liquid laundry fabric conditioner (`wash_conditioner`)

When used, record mass of each conditioner formulation added in rinse; split doses by linked load.

- Selected flow: Liquid laundry fabric conditioner
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_dose.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_dose`
- Sources: `epa-safer-choice-ingredients`; `lant-dryer-microfibres`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

###### Spin-extracted household laundry (`wash_damp_textiles`)

Weigh after extraction. Trace either to damp retrieval or to dry_textiles_in; split by actual transfer masses when a load is divided.

- Selected flow: Spin-extracted household laundry
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_load.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_load`
- Sources: `epa-watersense-laundry`

##### Waste flows

###### Raw household-laundry wastewater (`wash_effluent`)

Measure washer drain prior to splitting, capture all rinse and spin discharges and link to drain_effluent_in. Do not classify as a direct release.

- Selected flow: Raw household-laundry wastewater
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity per 1 kg reference flow from cp_drain.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_drain`
- Sources: `pwd-laundry-pretreatment`; `rwqcb-laundromat-recovery`

##### Elementary flows

###### Fossil carbon dioxide to outdoor air (`wash_gas_co2`)

For the gas-fired water heater, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Fossil carbon dioxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Methane to outdoor air (`wash_gas_ch4`)

For the gas-fired water heater, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Methane to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Nitrous oxide to outdoor air (`wash_gas_n2o`)

For the gas-fired water heater, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Nitrous oxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Nitrogen oxides as nitrogen dioxide equivalents to outdoor air (`wash_gas_nox`)

For the gas-fired water heater, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Nitrogen oxides as nitrogen dioxide equivalents to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Carbon monoxide to outdoor air (`wash_gas_co`)

For the gas-fired water heater, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Carbon monoxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Sulfur dioxide to outdoor air (`wash_gas_so2`)

For the gas-fired water heater, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Sulfur dioxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Fine combustion particulate matter below 2.5 micrometres to outdoor air (`wash_gas_pm25`)

For the gas-fired water heater, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Fine combustion particulate matter below 2.5 micrometres to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

### Process: Linked vented tumble drying (`dry`)

#### Inputs

##### Product flows

###### Spin-extracted household laundry (`dry_textiles_in`)

Include only the served textile mass transferred into the onsite dryer. Reconcile with wash_damp_textiles and document moisture change or split or merge.

- Selected flow: Spin-extracted household laundry
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_load.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_load`
- Sources: `dexter-vended-dryer`

###### Grid electricity (`dry_electricity`)

Measure fans, drum, controls, actual heating electricity on electric units, and attributable idle power. Include extra drying intervals.

- Selected flow: Grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_power`
- Sources: `dexter-vended-dryer`; `alliance-vended-electric`

###### Piped natural gas (`dry_gas`)

For gas dryers, measure actual fuel used separately from electricity and central wash-water heating; allocate measured additional drying activity.

- Selected flow: Piped natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_power`
- Sources: `dexter-vended-dryer`; `epa-ap42-gas`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

###### Tumble-dried household laundry (`dry_finished_textiles`)

Weigh before retrieval with the declared end-state check; tie to the dry route and carry the original intake basis to completion.

- Selected flow: Tumble-dried household laundry
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_load.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_load`
- Sources: `dexter-vended-dryer`

##### Waste flows

###### Dryer-filter textile lint (`dry_lint`)

Weigh captured lint separately from screen solids and identify filter cleanout period and actual residual destination.

- Selected flow: Dryer-filter textile lint
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: `dexter-vended-dryer`; `lant-dryer-microfibres`

##### Elementary flows

###### Water vapour to air (`dry_water_air`)

For vented drying determine measured net textile moisture removed, with correction for lint, removed textiles and other mass change. Keep combustion water separate if quantified.

- Selected flow: Water vapour to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_load.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_load`
- Sources: `lant-dryer-microfibres`

###### Polyester microfibres to outdoor air (`dry_polyester_air`)

Use matched exhaust measurements or a justified method for this polymer and actual equipment; record uncaptured exhaust, not collected lint or total fibre counts. Other quantified polymers require individual exchanges.

- Selected flow: Polyester microfibres to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `lant-dryer-microfibres`

###### Fossil carbon dioxide to outdoor air (`dry_gas_co2`)

For the gas-fired dryer, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Fossil carbon dioxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Methane to outdoor air (`dry_gas_ch4`)

For the gas-fired dryer, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Methane to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Nitrous oxide to outdoor air (`dry_gas_n2o`)

For the gas-fired dryer, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Nitrous oxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Nitrogen oxides as nitrogen dioxide equivalents to outdoor air (`dry_gas_nox`)

For the gas-fired dryer, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Nitrogen oxides as nitrogen dioxide equivalents to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Carbon monoxide to outdoor air (`dry_gas_co`)

For the gas-fired dryer, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Carbon monoxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Sulfur dioxide to outdoor air (`dry_gas_so2`)

For the gas-fired dryer, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Sulfur dioxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

###### Fine combustion particulate matter below 2.5 micrometres to outdoor air (`dry_gas_pm25`)

For the gas-fired dryer, measure this named species or calculate with a device- and fuel-matched factor. Retain factor and detection coverage. Add further actual material species separately.

- Selected flow: Fine combustion particulate matter below 2.5 micrometres to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_air.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `epa-ap42-gas`

### Process: Laundry drain, pretreatment and water reuse (`drain`)

#### Inputs

##### Product flows

###### Grid electricity (`drain_electricity`)

Meter electricity to any collection pump, rinse reuse pump or on-site treatment installed for this route.

- Selected flow: Grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_power`
- Sources: `epa-watersense-laundry`; `rwqcb-laundromat-recovery`

##### Waste flows

###### Raw household-laundry wastewater (`drain_effluent_in`)

Match wash_effluent, including individual feeds and any directly tracked bypass before treatment.

- Selected flow: Raw household-laundry wastewater
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity per 1 kg reference flow from cp_drain.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_drain`
- Sources: `pwd-laundry-pretreatment`

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

###### Recovered laundry rinse water (`drain_reuse_out`)

Measure actually returned water after screening or treatment; match wash_reuse_in, net of buffer stock change and separately identified rejects.

- Selected flow: Recovered laundry rinse water
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity per 1 kg reference flow from cp_drain.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_drain`
- Sources: `epa-watersense-laundry`; `rwqcb-laundromat-recovery`

##### Waste flows

###### Household-laundry wastewater to sanitary sewer (`drain_sewer`)

Meter sewer-bound stream at handoff after onsite reuse and treatment; include sewer-bound purge and bypass once. Link treatment dataset and concentration records.

- Selected flow: Household-laundry wastewater to sanitary sewer
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity per 1 kg reference flow from cp_drain.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_drain`
- Sources: `pwd-laundry-pretreatment`; `pwd-treatment-train`

###### Laundry wastewater screen solids (`drain_screenings`)

Weigh material removed by the drain screen or lint interceptor; record wet or dry solids basis and actual collection or treatment destination.

- Selected flow: Laundry wastewater screen solids
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: `pwd-laundry-pretreatment`; `rwqcb-laundromat-recovery`

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

### Process: Premises, equipment and service completion (`site`)

#### Inputs

##### Product flows

###### Grid electricity (`site_electricity`)

Use measured service-attributable shop lighting, ventilation, payment equipment and similar dedicated or shared loads after subtracting separately metered process electricity.

- Selected flow: Grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Attributable quantity per 1 kg reference flow from cp_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_power`
- Sources: `ilcd-allocation`

###### Supplied potable tap water (`site_clean_water`)

Measure attributable machine and premises cleaning water separately from washing fills. Trace its discharge destination.

- Selected flow: Supplied potable tap water
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity per 1 kg reference flow from cp_water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water`
- Sources: `ilcd-allocation`

###### Commercial batch clothes washer (`washer_asset`)

Use equipment mass for the actual configured washer and the evidenced lifetime service share; include installation, maintenance and retirement once with their actual inventories.

- Selected flow: Commercial batch clothes washer
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `epa-watersense-laundry`; `ilcd-allocation`

###### Vented commercial tumble dryer (`dryer_asset`)

Use matching equipment mass and evidenced dryer lifetime share for linked drying. Separate each machine and include maintenance and retirement once.

- Selected flow: Vented commercial tumble dryer
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `dexter-vended-dryer`; `alliance-vended-electric`; `ilcd-allocation`

###### Laundry water heater (`heater_asset`)

Include distinct heater manufacture and lifetime share using delivered hot-water heat; integrated heater is part of the washer unless separately replaced.

- Selected flow: Laundry water heater
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `epa-watersense-laundry`; `ilcd-allocation`

###### Laundry rinse-water recovery pump (`reuse_pump_asset`)

When installed, allocate the pump from its actual configuration and metered lifetime water throughput; record any separate tanks or treatment modules individually.

- Selected flow: Laundry rinse-water recovery pump
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `rwqcb-laundromat-recovery`; `ilcd-allocation`

##### Waste flows

Record actual exchanges within this process group as separate atomic rows when present.

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

#### Outputs

##### Product flows

###### Completed coin-operated household laundry service (`completed_laundry_service`)

Reference amount 1 kg of successfully served net dry-as-received textile mass at intake for the declared route, verified at retrieval.

- Selected flow: Completed coin-operated household laundry service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_load`
- Sources: `unsd-cpc3-laundry`; `orange-laundry-self-service`

##### Waste flows

###### Equipment cleaning wastewater to sanitary sewer (`site_clean_effluent`)

Record actual cleaning wastewater attributable to operations if separately discharged and not already counted in drain_sewer. Identify receiving treatment.

- Selected flow: Equipment cleaning wastewater to sanitary sewer
- Flow property / unit: Volume / L
- Amount rule: Attributable quantity per 1 kg reference flow from cp_drain.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_drain`
- Sources: `pwd-treatment-train`

###### Discarded high-density polyethylene detergent bottle (`detergent_hdpe_pack`)

If this packaging occurs, weigh or document declared tare and allocated consumption; use actual disposition. Add closures, other polymers and cartons separately as present.

- Selected flow: Discarded high-density polyethylene detergent bottle
- Flow property / unit: Mass / kg
- Amount rule: Attributable quantity per 1 kg reference flow from cp_waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste`
- Sources: `epa-safer-choice-ingredients`

##### Elementary flows

Record actual exchanges within this process group as separate atomic rows when present.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_route_attribution` | resources and shared operating pools | First assign metered use or observed events to their actual washer, dryer, recovery system and linked load cohort. Subdivide shared supply. For unavoidable residual pools, use an independently evidenced physical driver for each pool: actual energy or delivered hot-water heat for the heater, metered throughput or pollutant load when the documented treatment model is driven by that load, dryer-on time with verified load-dependent demand for shared drying and air extraction, or measured subsystem demand or serviced area and occupied time for shared general utilities. Show attribution across included routes, excluded services and known losses. Shares sum to the full in-scope pool, with no allocation based on payment receipts or machine capacity alone. | `ilcd-allocation`; `epa-watersense-laundry` |
| `no_coproduct_credit` | textile return, repeats, internal water and wastes | The customer keeps the textile; completion is one service product. Rinse water returned onsite does not earn a displaced-water credit, as actual make-up is measured. No credit for trapped lint, sent wastewater or assumed useful residues. Retain burdens for partial, rejected or repeated operations and attribute them to the observed route and period. Count a rewashed then accepted load once; an abandoned load contributes no denominator. For split/merge, attribute the original dry-as-received portion once to each completed physical portion via traceable intake-component mass or matched weighed subloads. | `ilcd-allocation`; `epa-watersense-laundry` |
| `lifetime_asset_share` | equipment, building and enabling installations | For each physical asset and identically measured lifetime driver, attribute the share equal to the driver for the eligible route and report period divided by the asset's total lifetime driver for all eligible and excluded uses. Use observed washer operating cycles or service hours for washer wear, dryer runtime for dryers, delivered heat for water heaters, measured processed volume for wastewater/reuse equipment, and evidenced time and area use for common infrastructure. Multiply the matching asset manufacturing and end-of-life inventory by that share. Record serial/configuration, installation, repair and replacement boundaries, causes of wear, cumulative driver, elapsed and remaining usage estimate and support. Reconcile observed-to-date, current and forecast remaining allocation without overlapping intervals or replacement double counts. Reconcile all route and time shares to 1 at retirement, updating forecast as data improve. Missing denominator or unconstrained final remainder makes the inventory incomplete. | `ilcd-allocation` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_load` | site | intake, transfers, moisture and successful service | scale and cycle log | anonymous load token, linked washer and dryer IDs, coin/token event, textile/soil and condition, tare, intake gross, post-spin gross, drying start and end gross, completion, repeat/failure status, splits, temperature, program and minutes | Weigh and trace same load or weighed components, validate actual completion and route endpoint with observation and machine logs; use a documented stratified observation expansion if full coverage is impracticable. Sum accepted unique net dry-as-received intake kg by route; divide matching attributable exchanges by those kg per reference flow. | kg and min | every monitored load/stage and event | common operating period across records | each site and route/machine cohort | per 1 kg reference flow | Scale calibration, matched cycle counts, denominator coverage, load variability and uncertainty. |
| `cp_water` | wash | potable supply and cleaning water | meter readings | feeder meter, reading interval, route and program, cold and heated branches, volume, supply location, temperature, leaks and cleaning draw | Use branch submeters or logged fills calibrated against a meter, validate temporal/load coverage, reconcile to the utility meter. Sum attributable fresh water per reference flow with no addition of internal reuse. | L and °C | per metered cycle or representative program and interval | same as cp_load | each source/machine and site clean supply | per 1 kg reference flow | Meter accuracy, branch/bill reconciliation and leak or stock evidence. |
| `cp_power` | site | electricity and fuel by subprocess | submeter, supplier invoice and equipment log | meter ID/unit, equipment/branch and duty, interval, kWh, gas volume and reference conditions, period LHV, standby, other uses | Capture time-resolved submeter or demonstrated duty/heat profile, check against whole-site bill, retain partition and conversions. Divide attributable energy converted to MJ by the accepted mass in the same route per reference flow. | kWh, m³ or MJ and min | per interval and bill, with machine trace | reporting interval and matching loads | washers, heaters, dryers, drain and support circuits at site | per 1 kg reference flow | Meter verification, supplier heat basis, closure of residual costs in physical units and uncertainty. |
| `cp_dose` | wash | formulated detergent and additives | dose, stock and supplier records | load, formulation and batch, mass dose, container tare, measured dose density if needed, active fraction, spills and product change | Weigh each actual dose or calibrate pump; observe or otherwise validly estimate customer-applied amounts through representative stratified measurement; reconcile stocked inputs where applicable. Divide sum of formulation mass attributed to cohort, including repeats, by accepted kg per reference flow; ingredient modelling bounded by formulation balance. | kg, L and mass fraction | per monitored load and supplier change | common loads and reporting interval | actual doser/operator/customers at washer | per 1 kg reference flow | Product label/ingredient sheet, density or supplier data, dose variation and missing customer share. |
| `cp_drain` | drain | effluent, reuse and sewer loads | flow meter, sample and receiving record | schematic/meter IDs, raw discharge, return, purge, bypass, screen, stock, sewer meter, receiving plant, sample timing, flow, temperature, analyte, method, concentration, detection limit and plant dataset boundary | Measure raw drain and all actual branches; sample a representative full cycle or flow-weighted interval at the sewer handoff after relevant pretreatment; verify sewer topology and receiving treatment link. Sum sewer-bound L and masses of individual analytes per reference flow; compare branch balances and cancel internal return. | L, kg and mg/L | per metered cycle/interval and representative load sample; update on reroute | same period, plus representative plant basis | laundry drain, any reuse skid and actual sewer handoff | per 1 kg reference flow | Sampling point, detection limits, fixture routing, recovery operation and treatment capacity/actual downstream fate. |
| `cp_air` | dry | textile-derived fibres and onsite combustion | exhaust observations, tests and documented factors | fuel/technique and appliance IDs, sampled airflow and interval, analyte, polymer or pollutant, filter, outlet, volume, concentration and uncertainty, factor version and denominator | Sample exhaust or use verified representative device evidence. Align factor to actual metered fuel, burner, operating state, control and heating-value basis where direct sampling is unavailable. Sum attributable named environmental releases separately by species and normalize per reference flow. | kg, m³ and mass per fuel activity | per representative operating state and factor or equipment change | match load and utility intervals; represent cycling/idle | each dryer and gas water heater exhaust | per 1 kg reference flow | Analytical recovery, support for detection handling, fuel and factor matching; separate factor uncertainty and avoid duplicate exhaust. |
| `cp_waste` | drain | screened solids, lint and discarded products | weighing and haul record | stream identity, point, gross/tare and moisture basis, service date, collection quantity, treatment and transporter | Weigh each cleanout or stream, reconcile to separately identified offsite acceptance and disposal records, with volume/mass conversion only if measured or documented. Sum each separately attributed residual and normalize per reference flow. | kg | each cleanout, disposal or packaging stock reconciliation | reporting interval and matching plant operations | point and disposal chain for each stream | per 1 kg reference flow | Scale/tare validation, separate captured solids from air or aqueous releases and manifest match. |
| `cp_assets` | site | equipment and premises life | asset and maintenance ledger | ID/configuration, mass/supplier inventory, install/disposal, repairs, replacement, cause-of-wear driver, observed and estimated remaining driver, all route cohorts | Use equipment and plant records, paired machine meters and a supported lifetime forecast, retaining any actual installation and retirement records. Attribute reference-period inventory by complete reconciled lifetime share, then normalize service-attributable amounts per reference flow. | kg and physical driver units | at install, event and reporting-period closure | lifetime, with nonoverlapping intervals | each asset or defensible homogeneous cohort | per 1 kg reference flow | Evidence of denominator, supplier asset model, shares, remaining uncertainty and reconciliation to retirement. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `service_normalization` | all inventory rows | Divide each cohort-attributed exchange total by the sum of accepted unique net dry-as-received textile kg for that cohort. Link repeated, aborted and failed attempts before normalization, including failed-only resources at their class level. For sampled load weights, expand by machine, load class, program and route using verified observed and total cohort counts before balancing; report coverage and uncertainty. | cp_load, exchange measurements for matching site/interval/route | Exchange per 1 kg reference flow in the actual exchange unit | `epa-watersense-laundry` |
| `water_reconciliation` | wash, dry and drain water | At the washer compare incoming fresh and returned water plus net water introduced with textile or supplies against wastewater volume converted to mass, retained or carried water and other evidenced water loss, on the same balance boundary. At the drain compare measured feed and treatment additions against returned volume, sewer discharge including sewer-bound purges and bypasses, water in captured wastes, evaporation and stock change. The dryer compares weighed inflow and outflow after correction for non-water mass transfers. Allocate unidentified imbalance as an unresolved gap and use meter/sample uncertainty to assess closure. | cp_water, cp_load, cp_dose, cp_drain, cp_waste | Separate site water, net sewer and internal reconciliation | `epa-watersense-laundry`; `rwqcb-laundromat-recovery` |
| `sewer_analyte_load` | drain_sewer | For each matched volume interval multiply flow-weighted concentration in mg/L by sewer-bound L and divide by 1,000,000 for kg. Keep measurements at the admission point, detection bounds and uncertainty, and compare compatible treatment inputs. Use actual plant treatment to assign residual output and disposal; dose and removal cannot imply direct untreated emissions. | cp_drain | Per-analyte sewer load by interval and separately sourced treatment boundary | `pwd-treatment-train` |
| `gas_exhaust` | named onsite combustion rows | Sum independently verified emission measurements, or multiply the actual corresponding device's fuel activity by a compatible species factor in the same fuel/heating-value basis. Split heater and dryer activities. The aggregated gas supply dataset supplies upstream emissions only unless explicitly modelled to include this onsite combustion, in which case use one combustion representation. | cp_power, cp_air | Species mass by device and compartment | `epa-ap42-gas` |
| `asset_attribution` | lifetime asset rows | Multiply the equipment mass or its matching supplier inventory by the report cohort's evidenced driver divided by the complete lifetime driver. Keep maintenance and disposal quantities separate where omitted by the asset dataset. | cp_assets | Allocated physical equipment and associated lifetime inventory | `ilcd-allocation` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `matched_load_chain` | route output and resource inputs | Match period, site, route and observed textile mass basis. Record incomplete cycles, repeats, divided loads and different end states explicitly. Avoid conjectural acceptance, missing route identity and denominators inferred from rated capacity or sale count. | cp_load chain with meter period and reconciliation. |
| `distinct_pollutant_paths` | waste and environmental outputs | Map all exit routes and define separately measured/estimated streams. Record uncertainty and detection limit; investigate missing air or liquid pollutants without assigning zero from an unmeasured compartment. | Sample and exhaust conditions, sewer operator dataset, solids destinations, absence evidence where relevant. |
| `matched_site_coverage` | foreground and supplier links | Document water and power submeter completeness, observed detergent and load coverage, actual collection of wet mass, temperature/energy source, equipment mix, and full asset denominator. Bound proxies by route or declare the inventory incomplete. | Calibration and evidence coverage, expected load strata and uncertainty, dataset documentation and asset ledger. |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `verify_applicability` | all datasets | Reject unsupported payment and control mode, scope-excluded loads, route outside the heat and sewer scope, or missing evidence of completion and retrieval state. For mixed sites reject combining attended with customer-operated activity or wash-only with linked-dry outcomes under one reference record. | `unsd-cpc3-laundry`; `orange-laundry-self-service` |
| `verify_quantity` | foreground quantities and calculation | Reject a missing, nonfinite, nonpositive cohort denominator, unknown intake tare, post-wash mass substituted for intake, or unproven counts of accepted or repeated loads. Validate nonnegative exchange totals, explicit mass/volume bases, matched periods and plausible water, stock and end-state differences using measurement uncertainty. Resolve mismatch or flag incompleteness; stock changes may be signed. | `epa-watersense-laundry` |
| `verify_inputs_and_destinations` | chemistry, energy, sewer and treatment | Reject unknown or double-counted material doses, transfer mismatches, unlinked treatment, unjustified zero for applicable exchanges, duplicate utility/fuel or combustion and treating sewer discharge as direct release. Include transparent treatment boundaries and check actual routing. Measurement estimates without representative evidence remain incomplete. | `epa-safer-choice-ingredients`; `pwd-laundry-pretreatment`; `pwd-treatment-train`; `epa-ap42-gas` |
| `verify_assets_and_closure` | shared and lifetime allocations | Reject inconsistent asset configuration or driver scopes, zero or unsupported lifetime denominator, negative or excess shares, overlap, absent excluded uses in the denominator and a duplicate asset/repair/retirement allocation. Demonstrate cumulative closure of operating pools and the lifetime asset ledger within documented measurement uncertainty. | `ilcd-allocation` |
| `verify_comparability` | comparative use | Compare only aligned intake condition, textile/soil grouping, quality and moisture endpoint, drying coverage, allocation, cut-offs and upstream and waste-treatment coverage. Declare any comparable extension and its evidence. | `epa-watersense-laundry`; `lant-dryer-microfibres` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Supply an empirical, route-specific coin-operated laundry service per kg of accepted dry-as-received textiles for a declared region, site and period. |
| allowed_use | Matching household textile loads at the same functional endpoint and comparable data coverage; link disclosed external processes where necessary. |
| excluded_use | Generalization to all commercial laundries, sanitation or legal certification, card/app-only activation, solvent or specialist cleaning, unmatched dryer routes or municipal treatment scenarios, or a cradle-to-gate claim without compatible upstream datasets. |
| required_metadata | Reference qualifiers, site and period, actual washer and dryer equipment/utility mix, load method and accepted mass, rewash and idle treatment, all physical attribution drivers, suppliers and sewer/disposal chain. |
| required_quality_disclosure | Data completeness and missing flows, dose/detection-limit uncertainty, modelled sources and represents-what conditions, sample/stage coverage, balance/asset-share reconciliation, and cutoff/exclusions. |
| update_trigger | Change of operating/payment mode, textiles or representative load/recipe, heat or dryer technology, treatment or water recovery, service endpoint, equipment turnover, or source data that affect the declared inventory. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-laundry | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF and printed pp. 530–531, 97110, 97120, 97130 and 97140. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=530 | Classifies customer-operated coin machine cleaning and distinguishes dry cleaning, other textile cleaning and pressing. |
| orange-laundry-self-service | dataset | Orange Laundry Company, Self-Service Laundry in Orange, CA, “Self-Service Laundry Clean Your Clothes Fast” and “Frequently Asked Questions,” accessed 3 December 2026. https://www.orangelaundryco.com/self-service-laundromat-orange-ca | Actual self-service coin payment and customer handling of washer, detergent and drying. Site-specific observations. |
| epa-watersense-laundry | official_guidance | U.S. EPA, WaterSense at Work §3.5 Laundry Equipment, May 2023, EPA 832-F-23-003, printed pp. 1, 3–5, 7–8, 11–12, 15. https://www.epa.gov/system/files/documents/2023-06/ws-commercial-watersense-at-work_Section_3.5_Laundry_Equipment.pdf | Equipment distinction, washing/rinse/extraction, submetering, dependence on actual loads, separate water-heating activity and eligible monitored reuse features. |
| pwd-laundry-pretreatment | official_guidance | Philadelphia Water Department, Industrial Waste Pretreatment Guidelines, 21 October 2013, “Laundromat” and “Commercial Laundry,” PDF pp. 4–6. https://water.phila.gov/wp-content/uploads/files/industrial-wastes-pretreatment-guidelines.pdf#page=4 | Example of a local sewer route with lint interceptor or trough screens and retained solids. No universal pretreatment requirement or removal rates. |
| pwd-treatment-train | official_guidance | Philadelphia Water Department, Wastewater, “Separate Sewer System” and “Wastewater Treatment Process,” accessed 3 December 2026. https://water.phila.gov/wastewater/ | Actual utility example of sewer collection followed by screening, settling, biological treatment, disinfection and solids handling. Document the receiving plant applicable to the site. |
| rwqcb-laundromat-recovery | official_guidance | California Regional Water Quality Control Board, Colorado River Basin Region, Order R7-2019-0008, Attachment B, site schematic A–F and L–N, PDF p. 6. https://www.waterboards.ca.gov/coloradoriver/board_decisions/adopted_orders/orders/2019/0008laundry.pdf#page=6 | The self-service laundromat's facility schematic shows washer discharge screening, pumping, a bypass and separate disposal routes. It depicts the laundry water recycling system (LWRS) for reference only and does not verify that the system was operating. The schematic's septic disposal and stated quantities fall outside this PCR. |
| epa-safer-choice-ingredients | official_guidance | U.S. EPA, Safer Choice Standard and Criteria, “Criteria for Safer Chemical Ingredients,” accessed 3 December 2026. https://www.epa.gov/saferchoice/standard | Distinguishes formulation ingredients and their functions and environmental fate; informs identification without presuming formulation certification or pollutant factors. |
| dexter-vended-dryer | handbook | Dexter Laundry, C-Series T-30, T-50, T-80 Vended Dryer Operator’s Manual, 8514-234-001 REV F, pp. 3, 16–19 and 31–32. https://www.dexter.com/upl/downloads/coin-products/documents/t-30-express-c-series-vended-single-dryer-operators-manual.pdf | Actual natural gas/LP commercial equipment documents coin operation, ventilation, lint collection and maintenance. Only the piped natural-gas branch falls within this PCR; no electricity, fuel or air release defaults from ratings. |
| lant-dryer-microfibres | literature | Lant et al., PLOS ONE 17(4), e0265912, 2022, Materials and Methods and Results, comparison of washing/drying stages and filter conditions. https://doi.org/10.1371/journal.pone.0265912 | Experimental evidence of fibres in washing effluent, dryer filter and exhaust. Controlled household textile/equipment cases identify pathways; their measurements do not provide commercial emission factors. |
| epa-ap42-gas | method_factor | U.S. EPA AP-42, 5th ed., Vol. 1, §1.4 Natural Gas Combustion, October 2026, §§1.4.1–1.4.3 and Tables 1.4-1–1.4-3. https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf | Illustrates device-class and fuel-basis requirements for combustion species. No boiler factors transferred automatically to tumble dryers. |
| ilcd-allocation | official_guidance | European Commission JRC, ILCD Handbook General Guide for Life Cycle Assessment, detailed guidance, March 2010, §7.9.2 and §7.9.3, printed pp. 255–257 and 263–268. https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf#page=275 | Subdivision before allocation and relevant physical relationships. Site operating and asset-life drivers are PCR choices to verify from actual records. |
| alliance-vended-electric | handbook | Alliance Laundry Systems, Speed Queen Vended Coin/Card-Operated Single Pocket Tumble Dryers, AC10-0627, ST050/ST075 specifications, PDF p. 1. https://docs.alliancelaundry.com/adv_pdf/ac10-0627.pdf#page=1 | Manufacturer example of commercial vended drum dryers with a specified air outlet and distinct electric equipment configuration. Ratings are not measured energy per service; steam configurations fall outside this PCR. |
