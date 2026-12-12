---
pcr_id: pcr.community-social-and-personal-services.other-services.other-textile-cleaning-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract washing and return of hotel-owned cotton bath towels

## 1. Scope and Applicability

This PCR covers an independent commercial laundry contracted to collect, aqueous-wash, spin-extract, tumble-dry, fold and return a hotel's own reusable white cotton terry bath towels used in guest rooms and carrying ordinary guest-use soil. The plant employs the operators, uses programmable batch washer-extractors supplied by municipal potable water, generates wash hot water onsite using natural gas, and dries towels in vented natural-gas tumble dryers. Discharge goes through the plant's actual pretreatment into the connected sanitary sewer. Evidence of commercial towel-only service confirms the customer-owned business product. Utility and equipment examples support the separate heat and treatment steps. Each facility verifies its actual equipment, fuel, wash formula and quality specification. [Sources: `unsd-cpc3-other-textile-2025`; `long-island-hotel-laundry`; `epa-watersense-laundry-2023`; `doe-loews-laundry-heat`; `unimac-industrial-tumble`; `pwd-commercial-lint-2013`]

Exclude customers operating self-service machines, solvent dry cleaning, standalone pressing, private households acting as employers, hotel-internal laundry, linen rental, pool/spa oil, kitchen and industrial contamination, medical or infection-control textiles, sheet ironing, continuous tunnel washers and direct discharge to the environment. A provider having both self-service and staff-operated routes maintains separate customer and load records. The contractor returns the customer's towels; this service does not newly manufacture a towel or transfer ownership of replacement stock. [Sources: `unsd-cpc3-other-textile-2025`; `long-island-hotel-laundry`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.other-textile-cleaning-services |
| classification_refs | CPC 3.0 97130, Other textile cleaning services; narrower operated contract washing for hotels |
| covered_products | Independent offsite commercial washing and return of hotel-owned guest-room white cotton terry bath towels with ordinary soil |
| excluded_products | Self-service, solvent dry cleaning, pressing-only, domestic employees, hotel self-operation, rental, tunnel washing and special-soil or clinical routes |
| representative_product | Accepted commercially washed, dried and folded hotel-owned cotton bath towels returned to the property |
| production_route | Collect and track soiled stock → separate, weigh and dose → batch wash, rinse and spin → gas tumble dry, inspect and fold → protect, return and accept |
| market_state | Customer-owned textiles delivered back clean and dry under a paid independent processing contract |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver contractor-washed, dried and folded guest-room bath towels back to the hotel under a service contract |
| How much | 1 kg of accepted conditioned dry towel mass measured at the receiving endpoint |
| How well | Meet the agreed visible soil/residue, dryness, integrity, folding and item-count criteria; reconcile the identified stock and declare unresolved rejects |
| How long or cycle | From the contractor taking custody at pickup to both initial return and acceptance, including attributed wash/dry repeats, protection and return logistics |
| reference_flow_link | `accepted_towel_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted commercial hotel bath towel washing and return service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` (accepted dry towel mass) |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | contractor and customer custody; hotel and plant sites and period; towel article and composition; ordinary soil and excluded contamination; load size and washer program; wash temperatures and chemical doses; dryer program and endpoint; hot-water and dryer fuel topology; measured dry-mass and acceptance method; rejected and reprocessed quantities; pickup and return route with shared loads; sewer destination and pretreatment; electricity and provider boundaries and asset shares |

Remove sacks and carts from the dry mass. Use a documented stable conditioning and repeat-weigh protocol and archive the lot weights and receiving record. Billed intake weight, wet extracted mass, dryer capacity and throughput are separate records. Comparisons require matching textile and soil class, cleaning and dryness criteria, delivered logistics, coverage and time basis.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_accepted` | reference product | Mass | kg | Use cp_accept for accepted towel mass under the declared conditioned dry state; verify calibrated tared weight and chain of custody. |
| `measure_chemistry` | detergent, alkali, bleach and sour | Mass | kg | Measure formulated as-dosed chemical mass by product and batch. Convert volume using formulation-specific density, and calculate active substance separately only using the actual formulation. |
| `measure_heat` | wash hot-water plant and dryer | Energy | kWh; MJ | Keep meter gas at stated standard conditions and identify the supplier heating basis. For volume, compute fuel energy using its applicable heating value and disclose gross/net basis. Retain temperatures and measured hot-water heat only to reconcile fuel and shares. Electrical kWh × 3.6 converts to MJ. |
| `measure_water` | water and effluent | Volume; Mass | L; kg | Measure actual fresh inlet and outgoing volume where practicable; keep recycled volume apart. Convert mass and volume with documented density or where treatment requires measured pollutant mass. Retain separate concentrations and their associated sampling volume. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Soiled hotel-owned bath towels segregated for contractor collection at the hotel loading point; custody and textile class are recorded |
| starting_condition_role | foreground_start |
| product_classification_scope | Independent commercial aqueous washing and gas tumble drying of ordinary guest-room towels with collection and return |
| recursive_input_rule | Treat returned pre-existing customer textiles as a custody loop; trace the actual energy, water, chemistry, packaging, durable equipment and transport supplies including their upstream burdens |
| upstream_dataset_requirement | Match electricity, natural gas supply, water source, each formulated chemical, assets and transport to the declared plant/route; link pretreatment residues and sanitary-sewer wastewater to actual downstream providers |
| disclosure | Identify heat plant and dryer fuel lines, reuse/heat recovery, issued and returned stock, reject/rework destinations, treatment and permits/connection, energy and logistics shares plus site and provider coverage |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_custody` | pickup, processing and return | Trace the contractor’s pickup, segregated dirty transport, receiving and sorting, wash chemistry and hot water, washing, rinsing/spinning, drying, fold and inspection, protected clean return and acceptance. Record first return and acceptance independently and retain attributable work until both are complete. Existing textile production remains in the host textile inventory; separately record actual processing losses and waste handling. Subsequent guest use and rental stock are outside this service. | long-island-hotel-laundry; unsd-cpc3-other-textile-2025; eu-pef-annex-i |
| `boundary_thermal` | gas water heating and drying | Separate gas supplying the wash-water plant and gas fired in the vented dryer, and separate each actual combustion release by point and species. Meter washer drive, pumps, dryer fans/drum and finishing electricity and assign standby, recirculation, makeup air and store losses when physical. Internal hot water and verified heat recovery transfer heat within the plant; count fuel and report recovery once. | epa-watersense-laundry-2023; doe-loews-laundry-heat; unimac-industrial-tumble; epa-natural-gas-combustion |
| `boundary_effluent` | washer drain and pretreatment | Trace wash and rinse drain, capture lint and separately record any installed equalization or other documented pretreatment, reused liquor, purge, bypass, residual and outlet. Link sewer discharge and verified treatment as technosphere waste; do not re-enter its untreated constituents as direct freshwater releases. Add actual screening, adjustment reagents or other treatment inputs individually. | pwd-commercial-lint-2013; epa-watersense-laundry-2023 |
| `boundary_drying` | exhaust and drying residues | Track water removed by evaporation separately from combustion-generated water and inlet humidity. Keep measured fuel-related NOx as an explicitly declared NO₂-equivalent mass when the source uses that convention. Create separate elementary NO and NO₂ flows only when speciation is supported; never also enter the same aggregate as a direct emission. Track lint collected from dryer filters separately from measured fibres reaching air and from moisture. Identify direct releases and sampling boundary; do not assume capture efficiency or stack factors. | unimac-industrial-tumble; epa-natural-gas-combustion |
| `boundary_logistics` | packing, logistics and assets | Count actual dirty and protected clean routes, induced empty legs, packaging and reusable cart cleaning, maintenance and retirement, and all attempts and returns. Do not assign hospitality facility use or discarded towels subsequently replaced without distinguishing those separate functions and recording the loss. | long-island-hotel-laundry; eu-pef-annex-i |

## 6. Process Inventory Structure

Each card is one physical exchange. Separate chemical formulations, fuel supplies and exhaust substances, packaging components and waste material types that occur. The stage splits distinguish shared utilities, the gas-water heater, the washer, pretreatment and the direct-fired dryer. Use the lot ledger for internal textiles, circulated water and captured heat. When linked unit-process inventories expose internal transfers, keep their measured transfers balanced and count their supply and disposal once at the service boundary. For auxiliary heat sources, unusual soil or treatment routes, review applicability before modelling.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| pickup | Collect, trace and sort soiled towels | required | Contracted customer-owned lots and accepted soil class | foreground_production | per 1 kg reference flow |
| hotwater | Generate and deliver process hot water | required | Actual metered natural-gas water-heating plant | foreground_support | per 1 kg reference flow |
| wash | Dose, batch wash, rinse and extract | required | Programmable washer-extractor with recorded formula | foreground_production | per 1 kg reference flow |
| pretreat | Pretreat, measure and route used water | required | Actual lint interception and permitted sewer connection | foreground_support | per 1 kg reference flow |
| dry | Gas tumble dry and manage exhaust | required | Metered vented gas dryer and moisture/solids screen | foreground_production | per 1 kg reference flow |
| return | Inspect, fold, protect and return accepted towels | required | Verified return, acceptance and custody reconciliation | foreground_production | per 1 kg reference flow |
| assets | Account for durable equipment and shared support | required | Actual manufacture, maintenance and end-of-life share | foreground_support | per 1 kg reference flow |

### Process: Collect, trace and sort soiled towels (`pickup`)

#### Inputs

##### Product flows

###### Hotel-owned used cotton terry bath towels (`soiled_towels`)

Track the actual incoming customer-owned lot and moisture state at the hotel dock. This is a custody input. Exclude packaging tare and separate unsuitable articles before eligible processing.

- Selected flow: Hotel-owned used cotton terry bath towels
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody_pickup`
- Sources: `long-island-hotel-laundry`

###### Transport by diesel rigid delivery truck (`route_truck`)

Use when a diesel rigid truck is the actual pickup and return mode. Include assigned clean, soiled and empty legs once with the justified full-route allocation. Model other vehicles in distinct rows; no extra fuel or exhaust from an already complete transport provider inventory.

- Selected flow: Transport by diesel rigid delivery truck
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_route_pickup`
- Sources: `long-island-hotel-laundry`

### Process: Generate and deliver process hot water (`hotwater`)

#### Inputs

##### Product flows

###### Natural gas delivered to the process-water heater (`heater_gas`)

Record delivered natural gas on its actual heating basis; separate boiler or heater standby and distribution losses. Internally delivered hot water is a supporting transfer that does not add purchased energy.

- Selected flow: Natural gas delivered to the process-water heater
- Flow property / unit: Fuel energy / MJ
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_hotwater`
- Sources: `doe-loews-laundry-heat`

###### Plant grid electricity for water-heater pumps and controls (`heater_aux_electricity`)

Record the branch or measured portion of circulation pumps and controls, including assigned idle energy. Reconcile with the meter for the plant.

- Selected flow: Plant grid electricity for water-heater pumps and controls
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_hotwater`
- Sources: `doe-loews-laundry-heat`

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide to air (`heater_fossil_co2`)

Quantify fossil CO₂ via direct stack evidence or matching site fuel carbon balance. Identify applicable combustion boundary and do not duplicate upstream supply emissions.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_hotwater`
- Sources: `epa-natural-gas-combustion`

###### Methane to air (`heater_methane`)

Quantify actual methane slip with equipment-appropriate observations or a supported source-specific factor. Missing evidence remains unresolved.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_hotwater`
- Sources: `epa-natural-gas-combustion`

###### Nitrous oxide to air (`heater_nitrous_oxide`)

Use measured or supported combustion-specific N₂O for the matched equipment and load. Do not combine with nitrogen oxides reported as an aggregate.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_hotwater`
- Sources: `epa-natural-gas-combustion`

###### Carbon monoxide to air (`heater_co`)

Record CO within the equipment exhaust boundary on a method matched to its operation. Boiler guidance may support a matching boiler only.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_hotwater`
- Sources: `epa-natural-gas-combustion`

### Process: Dose, batch wash, rinse and extract (`wash`)

#### Inputs

##### Product flows

###### Plant grid electricity for the washer-extractor (`wash_electricity`)

Submeter controls, dosing and wash/centrifuge drive; track real programme and separately record rework. Keep gas-water-plant heat separate.

- Selected flow: Plant grid electricity for the washer-extractor
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_wash`
- Sources: `epa-watersense-laundry-2023`

###### Municipal potable process water (`wash_water`)

Record total new water, including the water fed to the heater and cold inlet, with reconciled transfers. Wash, rinses, cart/plant care and gas-water-system makeup attributable to the service are covered. Record reuse as an internal transfer.

- Selected flow: Municipal potable process water
- Flow property / unit: Volume / L
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water_wash`
- Sources: `epa-watersense-laundry-2023`

###### Formulated liquid commercial laundry detergent (`detergent`)

Track actual formulated detergent mass by dosing stage, including all accepted-load repeats. Record separate formulations as separate rows.

- Selected flow: Formulated liquid commercial laundry detergent
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_chem`
- Sources: `epa-watersense-laundry-2023`

###### Aqueous sodium hydroxide laundry alkali (`wash_alkali`)

Conditional only when the data sheet and calibrated dose show this named alkalinity builder was used. Do not assume it is present in every wash; a different builder is a separate flow.

- Selected flow: Aqueous sodium hydroxide laundry alkali
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_chem`
- Sources: `epa-watersense-laundry-2023`

###### Aqueous hydrogen peroxide laundry bleach (`wash_bleach`)

Conditional only for the verified oxygen bleach formulation, without assuming a concentration or disinfection outcome. Record actual nonmatching bleach separately.

- Selected flow: Aqueous hydrogen peroxide laundry bleach
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_chem`
- Sources: `epa-watersense-laundry-2023`

###### Formulated citric acid laundry neutralizer (`wash_sour`)

Conditional only for the verified separately dosed citric acid formulation. Record measured quantity and resulting process stage; do not count it again when already incorporated in another formula.

- Selected flow: Formulated citric acid laundry neutralizer
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_chem`
- Sources: `epa-watersense-laundry-2023`

### Process: Pretreat, measure and route used water (`pretreat`)

#### Inputs

##### Product flows

###### Plant grid electricity for the wastewater pretreatment pump (`pretreat_electricity`)

Use when an actual pretreatment or recirculation pump draws electricity. Allocate to the proven treated stream and record passive systems separately.

- Selected flow: Plant grid electricity for the wastewater pretreatment pump
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_pretreat`
- Sources: `pwd-commercial-lint-2013`

#### Outputs

##### Waste flows

###### Pretreated commercial towel laundry wastewater to sanitary sewer (`sewer_effluent`)

Record effluent volume and representative pollutant load at the plant-to-sewer handoff after actual onsite screening and treatment. Link verified sewer conveyance and treatment, and retain any residual material load with the same wastewater.

- Selected flow: Pretreated commercial towel laundry wastewater to sanitary sewer
- Flow property / unit: Volume / L
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water_pretreat`
- Sources: `pwd-commercial-lint-2013`

###### Wet towel lint from wastewater screening (`wet_lint`)

Weigh screened lint with its moisture condition and document the receiving waste route. Separate sludge/solids from other processes with distinct composition or disposal; wet lint does not equal airborne particles.

- Selected flow: Wet towel lint from wastewater screening
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water_pretreat`
- Sources: `pwd-commercial-lint-2013`

### Process: Gas tumble dry and manage exhaust (`dry`)

#### Inputs

##### Product flows

###### Natural gas delivered to the direct-fired tumble dryer (`dryer_gas`)

Submeter the dryer gas input including actual redrying. Keep its combustion and textile moisture linked to the actual vent; do not use nominal input power as fuel quantity.

- Selected flow: Natural gas delivered to the direct-fired tumble dryer
- Flow property / unit: Fuel energy / MJ
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_dry`
- Sources: `unimac-industrial-tumble`

###### Plant grid electricity for the tumble dryer drum and fans (`dryer_electricity`)

Meter dryer fans, drum and controls, including any associated makeup air electrically supplied and identified by the assigned boundary. Exclude gas from the electrical figure.

- Selected flow: Plant grid electricity for the tumble dryer drum and fans
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_dry`
- Sources: `unimac-industrial-tumble`

#### Outputs

##### Waste flows

###### Dry cotton lint collected at dryer filter (`dryer_lint`)

Track actual collected lint mass and declared condition and destination. A product claim for a different dryer or filter does not establish airborne fraction or zero particulate.

- Selected flow: Dry cotton lint collected at dryer filter
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water_dry`
- Sources: `unimac-industrial-tumble`

##### Elementary flows

###### Fossil carbon dioxide to air (`dryer_fossil_co2`)

Quantify fossil CO₂ via direct stack evidence or matching site fuel carbon balance. Identify applicable combustion boundary and do not duplicate upstream supply emissions. Direct dryer pollutant quantities need actual source-specific evidence.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_dry`
- Sources: `epa-natural-gas-combustion`

###### Methane to air (`dryer_methane`)

Quantify actual methane slip with equipment-appropriate observations or a supported source-specific factor. Missing evidence remains unresolved. Direct dryer pollutant quantities need actual source-specific evidence.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_dry`
- Sources: `epa-natural-gas-combustion`

###### Nitrous oxide to air (`dryer_nitrous_oxide`)

Use measured or supported combustion-specific N₂O for the matched equipment and load. Do not combine with nitrogen oxides reported as an aggregate. Direct dryer pollutant quantities need actual source-specific evidence.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_dry`
- Sources: `epa-natural-gas-combustion`

###### Carbon monoxide to air (`dryer_co`)

Record CO within the equipment exhaust boundary on a method matched to its operation. Boiler guidance may support a matching boiler only. Direct dryer pollutant quantities need actual source-specific evidence.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_dry`
- Sources: `epa-natural-gas-combustion`

###### Water vapour removed from textiles to air (`dryer_water_vapour`)

Derive only textile moisture released from matched post-spin and dry-return measures plus tracked condensate and drips. Report gas-combustion water and inlet humidity separately, with one consistent stack boundary.

- Selected flow: Water vapour removed from textiles to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_water_dry`
- Sources: `unimac-industrial-tumble`

### Process: Inspect, fold, protect and return accepted towels (`return`)

#### Inputs

##### Product flows

###### Plant grid electricity for towel folding or packing equipment (`finish_electricity`)

Measure actual automatic folding or packing and its standby. Record manual folding as manual and only assign metered support attributed to this service.

- Selected flow: Plant grid electricity for towel folding or packing equipment
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_plant_return`
- Sources: `eu-pef-annex-i`

###### LDPE protective wrapping film (`return_wrap`)

If used, identify actual low-density polyethylene wrap separately from reusable carts and other packaging. Weigh the attributable applied film and track what accompanies the returned goods.

- Selected flow: LDPE protective wrapping film
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_route_return`
- Sources: `eu-pef-annex-i`

#### Outputs

##### Product flows

###### Accepted commercial hotel bath towel washing and return service (`accepted_towel_service`)

One kilogram of the laundering and return service represented by accepted conditioned dry towel mass. The customer retains the textiles. Failed/repeated output never adds to accepted mass.

- Selected flow: Accepted commercial hotel bath towel washing and return service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_accept`
- Sources: `long-island-hotel-laundry`

##### Waste flows

###### Discarded irreversibly damaged cotton bath towel (`damaged_towels`)

Include actual documented service-caused discard, weight and waste route; keep recoverable/rewashed or rejected customer returns separate and remove discarded mass from accepted output.

- Selected flow: Discarded irreversibly damaged cotton bath towel
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_custody_return`
- Sources: `eu-pef-annex-i`

### Process: Account for durable equipment and shared support (`assets`)

#### Inputs

##### Product flows

###### Programmable batch washer-extractor (`washer_asset`)

Use the actual installed item with actual comparable wash cycles, with drum load and wear checked as a defensible starting driver. Link compatible manufacture, maintenance and retirement inventories, and model replacement parts separately.

- Selected flow: Programmable batch washer-extractor
- Flow property / unit: Count / item
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `eu-pef-annex-i`

###### Gas-fired process-water heater assembly (`heater_asset`)

Use the actual installed item with measured thermal load or supported firing hours for comparable use as a defensible starting driver. Link compatible manufacture, maintenance and retirement inventories, and model replacement parts separately.

- Selected flow: Gas-fired process-water heater assembly
- Flow property / unit: Count / item
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `eu-pef-annex-i`

###### Vented natural-gas tumble dryer (`dryer_asset`)

Use the actual installed item with measured comparable firing/drying hours or cycles, with wear and rework as a defensible starting driver. Link compatible manufacture, maintenance and retirement inventories, and model replacement parts separately.

- Selected flow: Vented natural-gas tumble dryer
- Flow property / unit: Count / item
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `eu-pef-annex-i`

###### Laundry wastewater lint interceptor (`screen_asset`)

Use the actual installed item with actual representative wastewater throughput and maintenance duty as a defensible starting driver. Link compatible manufacture, maintenance and retirement inventories, and model replacement parts separately.

- Selected flow: Laundry wastewater lint interceptor
- Flow property / unit: Count / item
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `eu-pef-annex-i`

###### Reusable wheeled laundry transport cart (`cart_asset`)

Use the actual installed item with actual allocated cart trips and supported all-user lifetime trips as a defensible starting driver. Link compatible manufacture, maintenance and retirement inventories, and model replacement parts separately.

- Selected flow: Reusable wheeled laundry transport cart
- Flow property / unit: Count / item
- Amount rule: Actual attributable exchange quantity per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `eu-pef-annex-i`

#### Outputs

##### Waste flows

###### Retired commercial washer-extractor (`retired_washer`)

Use actual documented or appropriately evidenced future treatment of this item and attributable share. If equipment LCI includes retirement, the distinct waste line must not count that treatment again.

- Selected flow: Retired commercial washer-extractor
- Flow property / unit: Mass / kg
- Amount rule: Net kg from the traceable retirement record, multiplied by the attributable lifetime share and divided by accepted conditioned dry towel mass in kg for the same cohort, per 1 kg reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_washer_retirement`
- Sources: `eu-pef-annex-i`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_plant` | shared washes, drying, fuel and support | Subdivide meters by equipment and programme where possible. Attribute fresh water, wash chemistry and combined drain by recorded formula and batch. For inseparable loads with compatible treatment and soil class, assign wash using dry loads and documented formula-stage demand, and drying using attributable moisture removed with comparable cycles. Use measured hot-water flow and temperature rise for shared process heat, assign actual distribution/idle losses and reconcile against gas total. Carrier loss and support shares must be physically traceable. Keep other routes and their shares explicit. | epa-watersense-laundry-2023; doe-loews-laundry-heat; eu-pef-annex-i |
| `allocate_accepted` | accepted return | Assign all retries, rejected first passes, recovery, and attributable lost/discarded stock to the correct service cohort. Count accepted dry mass once at verified delivery; keep first-pass and open quantities for evidence. Apply together only comparable batches that match the route. Discard and lint treatment receive their actual burdens, with no automatic avoided-textile or recovered-heat credit. | long-island-hotel-laundry; eu-pef-annex-i |
| `allocate_assets` | machinery, pretreatment, carts and reusable protection | Track persistent asset identity and separately allocate linked manufacture, installation, service, repair and retirement without overlap. Use evidenced full-life drivers such as comparable cycles, thermal hours, treated water throughput and cart or bag trips, and include other customers, product lines, historical and remaining use. Maintain past and current assigned plus unassigned lifetime fractions summing to 1. At retirement reconcile final allocation across all periods and users to 1; record corrections and expected-life sensitivity without resetting as a new study begins. | eu-pef-annex-i |
| `allocate_routes` | pickup and return transport | Attribute dedicated roads and empty returns to the lot where caused by the service; for a shared run use actual loaded legs and physical payload-mass/distance or documented volume constraint and assign empty-leg burden causally. Reconcile all shares to the complete vehicle trip and avoid double counting combined dirty/clean trips. Distinguish kg moved, including separately measured soil or moisture, from normalized accepted clean mass. | long-island-hotel-laundry; eu-pef-annex-i |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody_pickup | pickup | soiled_towels | Soiled towel receipt and quarantine log | Customer and lot/cart IDs, scope and soil class, composition, count, gross incoming mass and tare, visible contamination, initial quarantine or refusal | Identify and weigh actual incoming lots; inspect contamination and isolate out-of-route material. Link original lots to wash and return while keeping incoming count/wet mass separate from accepted conditioned dry output. | item; kg | At every pickup and receiving check for each soiled lot or cart, and whenever a lot is quarantined or refused | From identification at the hotel through plant receipt and sorting, retaining opening lots and corrections until the handoff is reconciled | Actual hotel loading dock and laundry receiving area, including the gross and tare weighing point and quarantine area | per 1 kg reference flow | Signed pickup and receipt by lot or cart ID, calibrated scale and tare records, composition and soil checks, and opening, received and quarantined or refused inventory reconciliation |
| cp_custody_return | return | damaged_towels | Damaged and missing textile disposition register | Lot and item IDs, damage or loss state, separated counts and net kg, actual repair/rework, rejection and destination, customer confirmation | Match damaged and missing items to the incoming lot and actual return/disposition without treating them as accepted. Reconcile issued, rejected, lost, accepted and still-open items and use cp_accept for conditioned dry mass. | item; kg | At each finding of damage or loss, each repair, replacement or disposition, and at each open-lot follow-up | From the first discrepancy on the incoming lot through attempted correction and final return or disposition, carrying forward still-open items | Laundry inspection, segregation and dispatch stations, the hotel's actual receipt point, and any verified disposition receiver | per 1 kg reference flow | Item and originating-lot records, tared weights, rework or replacement records and actual receiver or customer confirmations, with accepted, rejected, lost and open items reconciled to custody |
| cp_accept | return | accepted_towel_service | Dry return and acceptance | lot IDs; load and delivery linkage; tare; repeat weight interval and readings; ambient conditions; dry endpoint tolerance; damage, cleanliness, residue and fold inspection; return and acceptance times | Verify stable conditioned mass under declared approach, inspected quality, completion and customer acceptance. Record failures, repeated work and any constrained acceptance with its agreed scope | kg | each completed delivery and retry | until both accepted and returned | plant verified output and hotel receipt | per 1 kg reference flow | calibrated scales, inspection and return receipts; independent acceptance evidence |
| cp_plant_hotwater | hotwater | heater_gas; heater_aux_electricity; heater_fossil_co2; heater_methane; heater_nitrous_oxide; heater_co | Water-heater gas, auxiliary power and flue log | Water-heater burner, gas and electricity meter IDs, branch/time readings, heating value and basis, water flow and inlet/outlet temperatures, auxiliary demand, stack and tested or matched emission basis, distribution or recovery | Measure actual gas and auxiliary electricity separately. Match fossil CO₂, methane, N₂O and CO to the heater combustion basis and technology. Reconcile fuel/heat and upstream gas supply by meter and time; internally delivered heat is attributed by metered service without adding fuel again in wash. | MJ; kWh; kg; L; °C | For each heating programme or source-meter interval, and at every stack sampling event | From heater start-up through the cohort's hot-water draws and shutdown, including attributable standby, heat recovery and hot water used for rewash | Actual water-heater burner and stack or sampling port, inlet and outlet temperature and flow points, gas and auxiliary-electricity meters, and linked site utility connections | per 1 kg reference flow | Gas and electricity meter calibration, timed run and temperature/flow records, utility invoices and confirmed heating-value basis, and representative stack sampling QA or matched combustion evidence with the heater and control configuration. Close each shared meter to its source reading. |
| cp_plant_wash | wash | wash_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for washer drives, controls and separately metered wash-cycle electricity, standby and supplier boundary | Record actual electricity for washer drives, controls and separately metered wash-cycle electricity using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | For every metered wash-cycle and associated standby interval, with rewash cycles logged separately | Across all washer service for the cohort, from cycle preparation through spin, including pauses, standby and rework and the same intervals of other use on shared circuits | Actual washer-extractors and drive/control electricity meters or measured power points, and their parent circuits at the laundry connection | per 1 kg reference flow | Meter calibration or verified power observations, matched machine, programme, batch and timestamp records, and reconciliation of assigned and unrelated electricity with the source meter and utility records. Distinguish internal water-heater service from wash electricity. |
| cp_plant_dry | dry | dryer_gas; dryer_electricity; dryer_fossil_co2; dryer_methane; dryer_nitrous_oxide; dryer_co | Dryer gas, electrical and flue log | Dryer burner, gas and electricity meters and interval IDs, gas quantity and heating basis, actual cycle/idle, chamber and flue logs, measured or supported combustion data | Measure drying fuel and electricity at the actual source, link fossil CO₂, methane, N₂O and CO to that dryer basis, and close with shared utility totals. Deduct unrelated loads and separate combustion water from load moisture in cp_water_dry. | MJ; kWh; kg | At each dryer cycle and standby interval, with repeat cycles separate, and at every representative stack observation | From dryer start-up through batch drying and shutdown over the cohort, including idle intervals, any redrying and the matching combustion observations | Actual dryer burner, gas and electricity metering points and stack sampling port at the laundry, linked to the shared utility connection | per 1 kg reference flow | Calibrated meters, matched load and cycle logs, utility records and verified gas heating-value basis, and representative stack QA or combustion evidence matched to the dryer and its controls. Close shared load to the source reading and distinguish combustion water from towel moisture. |
| cp_plant_pretreat | pretreat | pretreat_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for effluent-pretreatment equipment and its actually observed duty and standby, standby and supplier boundary | Record actual electricity for effluent-pretreatment equipment and its actually observed duty and standby using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | For each metered pretreatment operating and standby interval, including additional duty caused by repeat loads | From the cohort's first effluent reaching the system through completed handling of its final discharge, including idle or recirculation intervals and any rewash effluent | Actual effluent-pretreatment equipment at the laundry and its electricity submeter or power measurement point, linked to the parent utility meter | per 1 kg reference flow | Meter calibration or verified power observations, interval-matched discharge and equipment-duty records and parent-meter reconciliation of attributable, shared and unrelated electricity with the site utility records |
| cp_plant_return | return | finish_electricity | Stage equipment meter and activity log | Site, job, source and parent/child meter IDs, measured kWh or measured W and interval duration for inspection, folding, packing and delivery-preparation electrical equipment, standby and supplier boundary | Record actual electricity for inspection, folding, packing and delivery-preparation electrical equipment using meter differences or measured power integrated over compatible operating intervals. Match parent and interval IDs to other activities for closure; record this attributable branch once and exclude embedded provider loads. | kWh; W; h | For each measured finishing-equipment run and separately identified support interval, recording repeat work by lot | From inspection of the cohort after drying through final folding, packing and dispatch preparation, including idle support and redo attributable to corrected deliveries | Actual plant inspection, folding, packing and dispatch-preparation power points and the relevant branch and parent meters | per 1 kg reference flow | Meter calibration or verified power trace, time-linked finishing and rework logs, and reconciliation of equipment, shared support and unrelated consumption against the source meter and site utility records |
| cp_water_wash | wash | wash_water | Fresh intake and internal reuse meter ledger | Wash batch/programme, inlet and reuse meter IDs, initial/final meter readings, fresh and reclaimed volumes, rinse and rewash, retained textile moisture sent onward | Trace measured inlet liquid to wash formulas and programme. Keep fresh water and internal reuse separate, link transferred moisture and discharge by batch and close water balance once using actual receiver/dryer records. | L; kg | For every batch, record each wash, rinse and rewash separately and link the post-spin transfer to that batch | Follow the same towel batch from the start of washing through all rinses and repeat work to its post-spin handoff to drying | Actual washer-extractor, fresh-water inlet meter and internal reclaimed-water metering point serving that washer | per 1 kg reference flow | Calibration records for the fresh and reclaimed water meters and dated opening and closing readings tied to the batch and programme, with utility connection records. Reconcile water to matched sewer and dryer records, including carried textile moisture, and cancel internal reuse in the site balance. |
| cp_water_pretreat | pretreat | sewer_effluent; wet_lint | Sewer transfer and wet lint ledger | Pretreatment and lot IDs, inlet and sewer outlet readings, sampling/time/volume, pH and relevant concentrations, tared wet lint and capture route, receiver and treatment scope | Volume-match representative outlet chemistry at the actual sewer connection, weigh captured wet lint on its declared wet basis and trace sorted destination. Reconcile to wash and internal recirculation without recording fresh water again. | L; kg; mg/L | For every pretreatment shift, sewer transfer and wet-lint removal, and at each scheduled representative effluent sampling event | From receipt of the matched wash discharges through pretreatment, reuse or purge and final sewer transfer, including rinse and rewash, over volume-matched sampling windows | Actual pretreatment inlet and outlet, recirculation and purge points, sewer handoff and sampling point, and wet-lint collection and verified receiver | per 1 kg reference flow | Calibrated volume meters and tared lint weights, link between samples and discharge volume/time, representative sampling and laboratory QA for material pollutants, utility/connection proof and treatment or lint receiver records. Reconcile discharge, recirculation and captured residues once in the cohort water balance. |
| cp_water_dry | dry | dryer_lint; dryer_water_vapour | Drying moisture and lint record | Dryer and load IDs, measured postspin and dry mass, actual moisture/airflow and observation duration, tared dry lint and receptor, fuel/combustion water evidence | Determine attributable textile moisture released from matched loads, separate combustion water, weigh captured dry lint and record actual treatment. Link to the washer transfer and reuse records without duplicating sewer or wet-lint outputs. | kg | For each matched dryer load and redrying pass, and whenever exhaust is sampled or lint is removed | From the load's post-spin weighing through drying and any repeat drying to the measured dry endpoint, with exhaust observations matched to operating conditions | Actual post-spin and final weighing stations, the dryer exhaust measurement or sampling point, lint capture, and the verified lint receiver | per 1 kg reference flow | Calibrated scales and verified exhaust instruments, paired tared mass and matched airflow/moisture records with representative sampling QA where used, basis for separating combustion water, and lint weights and treatment receipts. Close retained, released and discharged water with wash and pretreatment records. |
| cp_chem | wash | detergent; wash_alkali; wash_bleach; wash_sour | Formula dosing and stock logs | formulation and SDS; measured dose by stage, product concentration/density, pump calibration, storage lot, losses; pretreatment reagent if used | Weigh doses or convert calibrated dosing volume with verified density. Reconcile purchased, issued, returned and unused stock and accidental loss; track each actual formulation separately Keep wash formula doses with the washers by programme and lot. Trace any actual pretreatment chemical under a separate measured exchange and protocol; when sharing stock, reconcile all issues and remaining stock once. | kg | each lot/program and stock reconciliation | all loads and reruns in the cohort | laundry store, dosing and pretreatment points | per 1 kg reference flow | dosing meter verification, formulation data, reconciled stock and process records |
| cp_route_pickup | pickup | route_truck | Actual transport legs and provider ledger | Trip, stop and lot IDs; vehicle/fuel, actual loaded and empty distances, payload, shared occupancy and provider scope | Record physical transport leg once under the route ledger for combined or separate pickup and return; allocate actual shares and close to the full trip. Use return record for package issues, not duplicate mileage. | vehicle-km; tonne-km | Record each physical trip leg and loading or delivery stop, including empty legs and changed routes | From first attributable pickup through final delivery and any actual corrective return, including empty travel attributable to the cohort | Actual hotel loading and receipt docks, laundry receiving and dispatch points and the verified route of the contractor or carrier | per 1 kg reference flow | Carrier route or dispatch proof, stop and custody records, documented distances and payloads, and empty-mileage and shared-load calculations that close to the physical trip without a second entry at return |
| cp_route_return | return | return_wrap | Protective wrap issue and delivery custody register | Return order/lot and trip IDs, wrap grade, actually issued tared net kg, reuse or return, provider packaging and receipt | Weigh actual separate wrap used for protected delivery; match custody and packaging count or mass without repeating transport quantities. Link to the same physical trip and exclude any provider packaging already counted. | kg; item | At every issue, reuse or return of protective wrap and every protected delivery receipt | From issue for the outbound lot through delivery and acceptance corrections, following reusable or discarded material to actual return or disposition | Actual laundry packaging and dispatch points, hotel receipt point and recorded packaging return or waste handoff location | per 1 kg reference flow | Tared packaging weights and issue, reuse or disposition records, matched lot and physical trip identifiers and customer receipts, and checks against carrier packaging coverage |
| cp_assets | assets | allocated plant machinery and reusable carts | Persistent asset ledger | inventories, ID, ownership, repair, actual workload/time/cycles, lifetime support, prior/current/remaining fractions, disposal route | Log equipment contributions by lot and all-site use. Link manufacture and process-specific installation; allocate support, maintenance and real retirement once with supported full-life denominators | item; cycle; h; m³; trip | each use period, repair, transfer and retirement | entire supported actual or estimated life | plant, shipping aids and suppliers | per 1 kg reference flow | asset registers, verified all-user activity, allocations and revisions, matched provider links |
| cp_washer_retirement | assets | retired_washer | Washer-extractor retirement and weighed waste consignment | asset serial ID; make, model and retired configuration; unit count; net kg, tare, calibrated scale/receiver weighing record or verified model-specific mass source; separated component masses; supplier inventory boundary and destination; attributable and total lifetime driver; accepted conditioned dry kg | Match each unit to the persistent asset and receiver ledgers. Weigh the drained washer-extractor excluding pallets, packaging, retained liquids and separately modelled parts, or multiply its verified exact-configuration net mass by documented count. Reconcile the assembly and separately treated parts by non-overlapping net mass against the consignment. Cite the weighing record or matching configuration mass record and separately identify prospective treatment evidence. Include only treatment not already represented by the machine, part or supplier inventories. | kg; item | each disposal or supported retirement scenario | whole service life and documented retirement | plant and verified treatment receiver | per 1 kg reference flow | asset and count reconciliation; tared weighing or exact configuration mass source; acceptance and destination receipts; supplier boundary and lifetime-driver closure |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_delivered` | all inventory rows | Sum attributable quantities for the same comparable cohort and divide by all verified accepted conditioned dry kg. Include its reprocessing and protective return. Use ratio of totals when aggregating; do not average load ratios, normalize by throughput or count failed lots in the denominator. | cp_accept; cp_custody_pickup; cp_custody_return; attributed exchange totals | exchange amounts per 1 kg reference flow | eu-pef-annex-i |
| `reconcile_heat` | hot-water plant and dryer | Split gas by metered burner or reconciled measured branch. Confirm supplier heat value and basis. On a shared water heater use measured hot-water mass times specific heat over measured inlet-to-use temperature change, document heat recovery and loss assignment, and reconcile without treating useful heat as a second fuel. For dryer exhaust separate load moisture from combustion water along with measured concentration and flow when needed. | cp_plant_hotwater; cp_plant_dry; cp_water_dry | attributed utility quantities and allocated releases per 1 kg reference flow | epa-watersense-laundry-2023; doe-loews-laundry-heat; unimac-industrial-tumble |
| `reconcile_liquor` | fresh supply, wastewater and captured residues | Check fresh water plus moisture and externally supplied liquid against sewer discharge, evaporation, residual and stored amounts; internal recycled volumes cancel. Pollutant quantity uses matched volume and representative concentration with conversion into mass. Route screened residues and other retained solids separately. | cp_water_wash; cp_water_pretreat; cp_water_dry; cp_custody_pickup; cp_custody_return; cp_chem | flows by destination per 1 kg reference flow | pwd-commercial-lint-2013; epa-watersense-laundry-2023 |
| `reconcile_assets_routes` | durable assets and transport | Multiply asset inventories by verified shares of lifetime drivers, reconcile cumulative fractions including outstanding portion, and include treatment once. Assign shared logistics only from traced legs and physically justified usage shares; multiply distances by evidenced payload where using tonne-km. | cp_assets; cp_route_pickup; cp_route_return | asset and route amounts per 1 kg reference flow | eu-pef-annex-i |
| `retirement_mass` | retired_washer | Multiply each evidenced net retirement mass in kg by attributable compatible washer use divided by supported all-user lifetime use on the same driver. Close assigned and remaining shares to 1 and reconcile actual cumulative shares to 1 at retirement. Sum disjoint kg only, remove treatment already included by the asset, parts or waste provider, then divide by the positive verified accepted conditioned dry towel mass in kg of the same cohort. | cp_washer_retirement; cp_assets; cp_accept | allocated washer waste kg per 1 kg reference flow | eu-pef-annex-i |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_delivered` | acceptance and turnaround | Match customer custody, load and verified dry clean return. Keep separate first pass, reprocess, rejects, missing items and positive accepted total. Record contractual acceptance tolerance separately from hygiene or legal claims. | cp_custody_pickup; cp_custody_return; cp_accept |
| `quality_thermal` | water, power and fuel | State calibration, duty/standby, fuel pressure and heating basis, source-class suitability and heat balance; reject equipment rating or average published benchmark as site measurement. | cp_plant_hotwater; cp_plant_wash; cp_plant_dry; cp_plant_pretreat; cp_plant_return; cp_water_wash; cp_water_pretreat; cp_water_dry |
| `quality_destination` | chemicals, treatment and logistics | State actual dose and site-specific pretreatment/utility coverage, screened solids and route, date, geography and providers, sampling representativeness and allocation sensitivity. Do not assume Philadelphia requirements, performance or treatment where only the example is applicable. | cp_chem; cp_water_wash; cp_water_pretreat; cp_water_dry; cp_route_pickup; cp_route_return; cp_assets; pwd-commercial-lint-2013; eu-pef-annex-i |
| `quality_retirement_mass` | retired_washer | Verify exact asset and component IDs, actual counts, tared net kg and named primary mass source or exact-configuration record, matching receiver and scope, disjoint waste and supplier treatment inventories, lifetime closure and the positive accepted reference denominator. | cp_washer_retirement; cp_assets; cp_accept |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | service eligibility | Require an independent operated contractor, paid customer-owned towel job and the declared fuel, textile, cleaning and sewer routes. Reject self-service, solvent, pressing-only, household employment and out-of-scope textiles or soil. Split combined books and reject unknown mixed process or custody. | unsd-cpc3-other-textile-2025; long-island-hotel-laundry |
| `validate_output` | accepted_towel_service | Require verified delivered dry accepted mass strictly above zero, required qualifiers and actual end times. Reject gross intake, basket, wet mass, machine rating, billing weight, retry output and unsupported acceptance as denominators. | long-island-hotel-laundry; eu-pef-annex-i |
| `validate_treatment` | wash and drying streams | Require actual water, pretreatment, receiving sewer and treatment link. Reject unaccounted bypass or missing material treatment/balance. Keep screened solids and lint separate from wastewater, constituent mass and actual direct releases. Reject treating whole raw effluent as elementary emissions or copy-pasting disposal jurisdictions. | pwd-commercial-lint-2013; epa-watersense-laundry-2023 |
| `validate_fuel` | heat, utility and stack accounting | Reject duplicate gas/useful heat, whole-plant allocations without physical accounting, blanket absence of direct combustion emissions and dryer emission factors selected from unrelated boilers. Require actual fuel performance and confirmed upstream versus foreground emission scope. | epa-natural-gas-combustion; unimac-industrial-tumble; eu-pef-annex-i |
| `validate_shares` | assets, loops and coverage | Verify actual logs for routes, rewash, returns, asset life fractions and supplier scope. Reject resetting asset shares, duplicate truck and provider transport, or an unsupported full-lifecycle claim where material flow, supplier, emission or treatment linkage is missing. | eu-pef-annex-i |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | commercial_hotel_cotton_towel_washing_and_return |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Match a hotel-owned bath-towel use/rewash scenario to the declared service route, textile and soil class, utility sources, quality, delivery coverage, geography and time |
| excluded_use | Laundry-wide default, towel manufacturing, rent/stock management, dry cleaning, dedicated ironing, medical claim, in-house or self-service laundry |
| required_metadata | Reference qualifiers, documented paid contractor and ownership, acceptance and throughput, utilities and actual metering, supplier and treatment link, return routes and assets |
| required_quality_disclosure | Rewash and reject counts, unassigned or unresolved flows, water and energy closure, emission and treatment evidence, lifetime estimates, allocation and sampling uncertainty |
| update_trigger | Change of contractor, article/soil class, process formula, rinse and drying regime, heat source, water reuse or treatment, delivery coverage, utility or plant asset inventory |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-other-textile-2025 | official_guidance | UNSD CPC 3.0 Explanatory Notes, 30 June 2025, PDF pp. 530–531 and 534, subclasses 97110, 97120, 97130, 97140 and 98000. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Boundary among independently operated textile cleaning, charging-machine self-service, dry cleaning, pressing and household employment; no technical factors |
| long-island-hotel-laundry | literature | Long Island Laundry Company, Hotel Laundry Service, towel-only service, ownership model and service FAQ. https://longislandlaundry.com/service/hotel-laundry-service/ | First-party independent customer-owned processing, towel-only and pickup/return option; not evidence of its fuel, chemistry or acceptance factors |
| epa-watersense-laundry-2023 | official_guidance | US EPA WaterSense at Work, §3.5 Laundry Equipment, May 2023, EPA 832-F-23-003, “Washer Extractors” and “Water Reuse/Recycling Systems”, PDF pp. 7 and 10–11 (printed pp. 5 and 8–9). https://www.epa.gov/system/files/documents/2023-06/ws-commercial-watersense-at-work_Section_3.5_Laundry_Equipment.pdf | Programmable batch washing, high-speed extraction, subcycle differences and internal reuse; used for process structure with no adopted rate |
| doe-loews-laundry-heat | official_guidance | US DOE Better Buildings, Loews Santa Monica Beach Hotel, “Solutions” and “Other Benefits”. https://betterbuildingssolutioncenter.energy.gov/showcase-projects/loews-santa-monica-beach-hotel | Documented laundry hot-water heating linked to natural gas consumption and retained-heat reuse; an on-premises case for utilities only, not an example of 97130 contracting or a borrowed saving |
| unimac-industrial-tumble | handbook | UniMac industrial tumble dryer, 55 lb capacity equipment page, “Heat Input Power” and “Lint Capture”. https://unimac.com/product/tumble-dryers/industrial-tumble-dryers/55lb-capacity/ ; UniMac OPL Laundry Example utility schedule, p. 1, UT075N “Gas Requirements” and “Exhaust/Vent Requirements”. https://unimac.com/wp-content/uploads/2019/08/unimac-utility-schedule.pdf | Industrial dryer lint control and independently documented natural-gas/exhaust configuration for another industrial model; ratings, dimensions and test results are not adopted |
| pwd-commercial-lint-2013 | official_guidance | Philadelphia Water Department Industrial Waste Pretreatment Guidelines, 21 October 2013, PDF pp. 4–6, “Required Treatment of Lint” and “Commercial Laundry”. https://water.phila.gov/wp-content/uploads/files/industrial-wastes-pretreatment-guidelines.pdf | Utility example for sewer connection and screening/interception of lint; dimensional and legal requirements are specific to that jurisdiction |
| epa-natural-gas-combustion | official_guidance | US EPA AP-42 Compilation of Air Emissions Factors, Volume I, §1.4 “Natural Gas Combustion”, §§1.4.1–1.4.3. https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf | Direct combustion species and source dependence. The section addresses boilers and furnaces; it does not establish an applicable dryer factor or values used in this PCR |
| eu-pef-annex-i | official_guidance | European Commission Recommendation (EU) 2021/2279 corrected Annex I, §§4.2, 4.5, 4.6.5, PDF pp. 39–40, 87–88 and 100. https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | Physical allocation after subdivision, life-cycle boundary and data quality; specific drivers require actual site evidence |
