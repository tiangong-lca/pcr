---
pcr_id: pcr.community-social-and-personal-services.education-services.pre-primary-education-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# In-person group pre-primary education attendance

## 1. Scope and Applicability

This PCR covers in-person, group-based pre-primary education delivered in a dedicated preschool or kindergarten classroom or a pre-primary classroom attached to a school. The eligible programme provides intentional, age-appropriate learning before primary education through play, guided exploration and instruction focused on social-emotional development and school readiness. Include classroom and outdoor learning, transitions, and meals, rest and hygiene integrated into the delivered programme. Classify the service from the delivered curriculum, age cohort and programme timetable. An institution's name, a child's age alone and a shared room do not classify the session.

Establish ISCED 2011 level 0 eligibility for the reported programme. Retain its traceable official classification or use curriculum, timetable and calendar evidence to verify that enrolled children are expected to take part in intentional educational activities for the equivalent of at least two hours a day on at least 100 days per year (§110). Document educational time separately from other activities in the site schedule. Identify pre-primary education (ISCED-P 020) for the programme or stage actually attended, using the official classification or equivalent evidence of its educational content. For integrated programmes spanning both level 0 categories, use the educational properties of each year, stage or cycle to classify the sessions attended (§109). When programme records show no such subdivision, classify participants younger than three as 010 and those aged three or older as 020. After establishing the category, count only eligible delivered attendance for children aged three through five at attendance. Measure actual child-minutes separately from the planned programme threshold.

Children aged three through five at attendance are within this route. Exclude under-three early childhood development education, custodial child day care including care organized separately before or after the educational session, and formal primary-level instruction. Exclude day camps, home-based and remote delivery, and separately delivered specialist programmes. Include support integrated into the eligible group session and declare its scope. The frozen CPC subclass also covers special education programmes at this level and is broader than this PCR. SFUSD transitional kindergarten and Galt's State Preschool illustrate the institutional classroom route and possible schedule differences. Collect actual delivery and attendance intervals for the study cohort from contemporaneous session and attendance records. For the study, verify that the reported programme or attended stage meets ISCED-P 020 or equivalent. The examples provide no default duration, staffing ratio or resource intensity.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.pre-primary-education-services` |
| classification_refs | CPC 3.0 92120, narrower group-classroom route |
| covered_products | Delivered curriculum-led pre-primary classroom education for children aged three through five |
| excluded_products | Under-three developmental programmes, custodial or separately scheduled care, camps, formal primary instruction, remote and home-based routes, standalone specialist programmes |
| representative_product | Delivered in-person pre-primary classroom education attendance unit |
| production_route | Programme and room preparation, supervised classroom and outdoor curriculum, integrated routines, and site support |
| market_state | Completed service during a recorded reporting period, including publicly provided service |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Delivery of in-person group pre-primary education in an eligible classroom programme |
| How much | One eligible child-hour of actual attendance, represented by one delivery unit |
| How well | The relevant pre-primary curriculum and delivered learning activities are documented, with group size and staffing disclosed. Use comparable programme scope and eligible attendance rules for comparison. |
| How long or cycle | 60 eligible child-minutes. Collect delivery and attributable resources over a common reporting period covering the full school-year operating cycle, including the facility's idle intervals assigned to eligible delivery. |
| reference_flow_link | `classroom_attendance` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered pre-primary classroom education attendance unit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Facility and room cohort; curriculum, evidence of programme eligibility and evidence linking delivered sessions to ISCED-P 020 or equivalent; age bands at attendance; session schedule and actual attendance coverage; group size and educator ratio; integrated meals and routines; reporting period and location; shared rooms and programme splits; asset and transport boundary. |

Declare the qualifiers in the dataset metadata, process notes, exchange comment or equivalent foreground documentation.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `eligible_attendance` | reference product | Number of items | item | One delivery unit equals 60 eligible child-minutes. Intersect each child's documented presence with the actual delivered classroom session attributed to ISCED-P 020 or equivalent under the programme and stage rules in Section 1 and the interval from the third birthday up to the sixth birthday. Deduplicate and merge overlaps across rooms and activity records before summing. Keep fractional delivered units until final reporting. |
| `numerator_quantity` | attributable physical exchanges | Flow-specific property | Exchange unit | Preserve actual meter commodity and units. Use the correct meter multiplier and gas reference conditions. Scale purchased classroom and cleaning supplies by physical use and document any count-to-mass conversion against batch-specific net contents. |
| `same_period` | foreground quantity and attendance | Exchange-specific property | Quantity per reference flow | Divide each eligible programme quantity by eligible units for that site and period. Collect full occupied and idle intervals, or disclose an incomplete period and withhold use as a representative full-cycle dataset. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified institution prepares an eligible classroom programme in a documented room and playground configuration, supported by records for acquired materials, utilities and assets. |
| starting_condition_role | Foreground collection begins with programme and facility preparation and ends with completed eligible attendance and attribution of service residues. Include upstream supplies and asset life cycles and downstream treatment of residues. |
| product_classification_scope | Institution-based, curriculum-led pre-primary group education, including integrated routines within the delivered educational schedule. Verify that the programme or attended stage meets ISCED-P 020 or equivalent under the programme and stage rules in Section 1. |
| recursive_input_rule | Consolidate a subcontracted eligible session using verified supplier quantities or the underlying activities once. Count its attendance only in the consolidated delivery model and reconcile it against operator and supplier records. |
| upstream_dataset_requirement | Match commodity, equipment, delivery and treatment datasets to actual route, geography, period and physical unit. Separate any utility, freight or treatment already included by a supplier. |
| disclosure | Disclose curriculum and observed session eligibility, time and room allocation, included routines and transport, inventory sources, asset life and exclusions, and unverified quantities. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `include_classroom` | educational delivery | Include programme planning, classroom preparation, learning materials, classroom and outdoor learning, room turnover, and integrated meals, rest, hygiene and accommodations when delivered. Identify pre-primary sessions independently from services that share their rooms, timetables or staff. | `un-cpc3-2025`, `sfusd-tk`, `fairsite-preschool`, `djusd-spark` |
| `include_site` | facility and playground | Include attributable heating, cooling, ventilation, lighting, water, cleaning and maintenance during both occupied and vacant periods. Include the attributable manufacture, delivery, installation, maintenance, replacement and retirement of relevant building, playground, HVAC and classroom assets, whether owned or leased. Record any asset omission with relevance screening and sensitivity. | `kousovista-kindergarten-2025`, `ec-pef-2021` |
| `include_supply` | supplies and food | Include upstream provision and freight for actually consumed materials, food and other operator-provided inputs. Where parents provide food, include site storage, service and treatment and disclose the excluded upstream household-supplied food. Treat kitchen activities and leftovers as programme inputs and wastes where evidenced. | `sfusd-tk`, `ec-pef-2021` |
| `include_transport` | logistics and transport | Include operator-provided or contracted pupil transport serving the eligible programme, including attributable empty legs. Household travel and ordinary staff commuting are outside this product boundary. Disclose transport modes, excluded travel and shared route attribution. | `ec-pef-2021` |
| `include_treatment` | emissions and residues | Record on-site combustion and refrigerant release as direct elementary flows when present. Transfer collected waste and sewered wastewater to their verified routes. Include attributable collection and actual treatment once, at the modelled discharge point for each elementary release. | `kousovista-kindergarten-2025`, `ec-pef-2021` |
| `inventory_applicability` | inventory exchanges across all processes | The flow cards identify specific possible exchanges. A product example is applicable only when the site's measured carrier, material, formulation or disposal route matches it. Record each additional material, refrigerant, emission, packaging component or treatment route that occurs as its own physical exchange. Document the reason for every material exclusion. A blank record is an evidence gap, distinct from a demonstrated absence. Use site records for quantities. | `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `classroom` | Curriculum preparation and class delivery | required | | Provide and document eligible classroom and outdoor sessions. | 1 item |
| `facility` | Room climate, lighting and water supply | required | | Condition and operate classrooms and shared site areas. | Per reference flow |
| `hygiene` | Classroom hygiene and waste handoff | required | | Supply hygiene and turnover, and route facility and classroom residues. | Per reference flow |
| `meal` | Meals in the programme day | conditional | Meals or snacks are prepared or served in an eligible programme. | Account for physical food supply, service and discards. | Per reference flow |
| `capital` | Building, playground and learning equipment | required | | Attribute relevant site and equipment life-cycle quantities. | Per reference flow |
| `pupil_transport` | Operator-provided pupil transport | conditional | The provider operates or contracts transport attributed to eligible delivery. | Include the attributable share of the vehicle route and upstream support. | Per reference flow |

### Process: Curriculum preparation and class delivery (`classroom`)

#### Inputs

##### Product flows

###### Uncoated drawing paper (`drawing_paper`)

Actual mass issued for classroom art and work samples, allowing for stock returns.

- Selected flow: Uncoated drawing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_class_materials`
- Sources: `sfusd-tk`

###### Wax crayon (`wax_crayon`)

Mass of crayons consumed in guided activities, from net issue records and observed stock changes.

- Selected flow: Wax crayon
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_class_materials`
- Sources: `sfusd-tk`

###### Polyvinyl acetate adhesive emulsion (`pva_glue`)

Net mass of formulated adhesive issued and used where the product label identifies this formulation.

- Selected flow: Polyvinyl acetate adhesive emulsion
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_class_materials`
- Sources: `sfusd-tk`

#### Outputs

##### Product flows

###### Delivered pre-primary classroom education attendance unit (`classroom_attendance`)

Actual, non-overlapping eligible child attendance within the delivered group curriculum. A delivery unit represents 60 eligible child-minutes.

- Selected flow: Delivered pre-primary classroom education attendance unit
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_attendance`
- Sources: `un-cpc3-2025`, `sfusd-tk`, `fairsite-preschool`

### Process: Room climate, lighting and water supply (`facility`)

#### Inputs

##### Product flows

###### Grid electricity (`grid_electricity`)

Gross metered grid electricity imported for attributable classroom and support loads, including the assigned standby share.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility`
- Sources: `kousovista-kindergarten-2025`

###### Pipeline natural gas (`pipeline_gas`)

Metered gas fed to site heating equipment, if installed, at reported reference conditions. Use the pipeline handover volume at the conditions declared by the supplying process. Document matching temperature, pressure, composition, heating value and density before any volume, mass or energy conversion.

- Selected flow: Natural gas, gaseous `4f19ca0e-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility`
- Sources: `kousovista-kindergarten-2025`

###### Purchased district heat (`district_heat`)

Thermal energy metered at the point of purchase where district heating serves the relevant zones.

- Selected flow: Purchased district heat
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility`
- Sources: `ec-pef-2021`

###### Municipal potable tap water (`tap_water`)

Metered intake attributable to the programme. Tag toilet, handwash, cleaning, kitchen and irrigation end uses without repeating the site inlet quantity.

- Selected flow: Municipal potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility`
- Sources: `ec-pef-2021`

###### R-32 refrigerant (`r32_added`)

Service fill from maintenance records if the equipment nameplate confirms the use of R-32. Use the plant-gate product only for kilograms of separately supplied R-32, as verified against the equipment and service record. Account for unbundled delivery and keep actual atmospheric losses in the separate elementary exchange.

- Selected flow: Difluoromethane refrigerant, R32 `7a62f5d4-1037-46ec-b1af-52418a986c4b`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hvac`

#### Outputs

##### Product flows

###### Electricity delivered to the grid (`exported_electricity`)

Metered gross export where present, maintained separately as the generator co-output for partition and reconciliation. Do not subtract export from purchased electricity or add a credit to eligible classroom delivery.

- Selected flow: Electricity delivered to the grid
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utility`
- Sources: `kousovista-kindergarten-2025`

##### Elementary flows

###### Difluoromethane to air (`r32_release`)

Direct R-32 loss determined by refrigerant charge and recovery balance where this refrigerant is installed. Distinguish recovered mass from released mass. Use the selected UUID only for a direct release to non-long-term air with no finer known receiving-air class (1.3.4). Use the matching flow for a verified more specific compartment.

- Selected flow: HFC-32 `4d9a8790-3ddd-11dd-9ca4-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hvac`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: For active R-32 equipment, divide kg released by measured kg of the same species available in the same equipment boundary and period: opening installed charge plus all additions and transfers in. Reconcile closing charge and documented transfers out including recovery. Apply only with a positive denominator and test zero release against the records.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `epa-refrigerant-balance-2023`

###### Fossil carbon dioxide to air (`fossil_co2`)

Direct carbon dioxide from attributed on-site gas combustion with a fuel- and equipment-matched factor or verified measurement when burning gas. Use this flow for a release to air when the receiving-air compartment is unspecified. If a more specific receiving-air compartment is documented, use the corresponding flow for the study.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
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

###### Fossil methane to air (`fossil_methane`)

Direct methane from attributed on-site combustion, supported by fuel and equipment-specific evidence where applicable. Use the selected UUID only for a direct release to non-long-term air with no finer known receiving-air class (1.3.4). Use the matching flow for a verified more specific compartment.

- Selected flow: methane (fossil) `08a91e70-3ddc-11dd-9610-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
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

###### Nitrous oxide to air (`combustion_n2o`)

Direct nitrous oxide from attributed on-site combustion, supported by fuel and equipment-specific evidence where applicable. Use the selected UUID only for a direct release to non-long-term air with no finer known receiving-air class (1.3.4). Use the matching flow for a verified more specific compartment.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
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

### Process: Classroom hygiene and waste handoff (`hygiene`)

#### Inputs

##### Product flows

###### Liquid hand soap (`liquid_hand_soap`)

Net soap consumed at attributable sinks, derived from recorded dispenser refill and stock quantities.

- Selected flow: Liquid hand soap
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hygiene`
- Sources: `sfusd-tk`

###### Sodium hypochlorite solution (`sodium_hypochlorite`)

Mass of the purchased solution used if confirmed by label and cleaning inventory. Record formulation strength and count dilution water through the water inventory.

- Selected flow: Sodium hypochlorite solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hygiene`
- Sources: `ec-pef-2021`

###### Polyethylene bin liner (`pe_bin_liner`)

Net mass of verified polyethylene liners used in eligible rooms and attributable shared points.

- Selected flow: Polyethylene bin liner
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hygiene`
- Sources: `ec-pef-2021`

#### Outputs

##### Waste flows

###### Sanitary wastewater to municipal sewer (`sanitary_sewage`)

Volume discharged to sewer. Use direct measurement or a documented water balance excluding irrigation, evaporation, and water in products or removed wastes.

- Selected flow: Sanitary wastewater to municipal sewer
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residue`
- Sources: `ec-pef-2021`

###### Source-separated waste paper (`paper_recycling`)

Mass of classroom paper transferred to the identified recycling stream, excluding incompatible items.

- Selected flow: Source-separated waste paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residue`
- Sources: `ec-pef-2021`

###### Residual municipal solid waste (`residual_msw`)

Mass received by the contracted residual collection route, excluding the separately weighed paper and food waste streams.

- Selected flow: Residual municipal solid waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_residue`
- Sources: `ec-pef-2021`

### Process: Meals in the programme day (`meal`)

#### Inputs

##### Product flows

###### Pasteurized cow milk (`milk`)

Net amount of milk used during eligible meals where served. Measure milk on its as-served mass basis, including attributable leftovers in the input.

- Selected flow: Pasteurized cow milk
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_meal`
- Sources: `sfusd-tk`

###### Dry milled rice (`dry_rice`)

Uncooked mass issued to identified eligible meals where the kitchen prepares milled rice. Keep cooked weight in the recipe balance.

- Selected flow: Dry milled rice
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_meal`
- Sources: `sfusd-tk`

###### Liquid dishwashing detergent (`dish_detergent`)

Formulated detergent consumed for eligible meal service where dishwashing takes place at the site.

- Selected flow: Liquid dishwashing detergent
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_meal`
- Sources: `sfusd-tk`

###### Aseptic multilayer beverage carton (`paperboard_carton`)

Purchased packaging mass attributable to beverages actually served, where the identified carton is used. Add it only if the linked beverage inventory excludes this carton.

- Selected flow: Aseptic multilayer beverage carton
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_meal`
- Sources: `sfusd-tk`, `ec-pef-2021`

#### Outputs

##### Waste flows

###### Separately collected food waste (`separate_food_waste`)

Weighed kitchen and plate food waste in its collected wet condition where a distinct stream is collected. Use this UUID for separately collected discarded food intended for human consumption at the handoff before treatment. Keep packaging, nonfood components and the receiving treatment distinct.

- Selected flow: Food Debris `55feef47-26fa-48d1-bcf5-1eb581143bd7`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_meal`
- Sources: `sfusd-tk`

###### Source-separated beverage carton waste (`carton_recycling`)

Mass of emptied beverage cartons transferred to a verified separate route where segregated. If disposed with residual waste, retain the share there and make no separate output entry.

- Selected flow: Source-separated beverage carton waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_meal`
- Sources: `ec-pef-2021`
- Range: Measured pool reconciliation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg
  - Basis: Divide the separated outgoing mass by the independently recorded kg of empty beverage cartons issued to the matched meal batches on the same physical basis. Check a positive denominator, other destinations and relevant stock changes. Exclude any foreign matter and compare like moisture states where applicable.
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ec-pef-2021`

### Process: Building, playground and learning equipment (`capital`)

#### Inputs

##### Product flows

###### Ready-mix structural concrete (`structural_concrete`)

Attributed quantity of installed ready-mix structural concrete for component-based building inventories, where present.

- Selected flow: Ready-mix structural concrete
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `kousovista-kindergarten-2025`

###### Fired clay masonry brick (`clay_brick`)

Attributed mass of installed fired clay brick where the asset inventory confirms brick masonry.

- Selected flow: Fired clay masonry brick
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `kousovista-kindergarten-2025`

###### Stainless-steel playground slide (`play_slide`)

Attributed count from the register of installed stainless-steel slides, with manufacturing and retirement inventory tied to the actual design.

- Selected flow: Stainless-steel playground slide
- Flow property / unit: Number of items / item
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `sfusd-tk`, `ec-pef-2021`

###### Plywood classroom shelf (`plywood_shelf`)

Attributed count from the furniture register where the item uses the named material and has a compatible life-cycle profile.

- Selected flow: Plywood classroom shelf
- Flow property / unit: Number of items / item
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ec-pef-2021`

###### Air-to-water heat pump (`air_water_heat_pump`)

Attributed number of units of this heat pump type, where installed. Keep operational electricity and service fills separate from asset manufacture.

- Selected flow: Air-to-water heat pump
- Flow property / unit: Number of items / item
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `kousovista-kindergarten-2025`

#### Outputs

##### Waste flows

###### Brick demolition waste (`demolition_brick`)

Attributed nonreused brick discard with a verified handling route, where separately modelled and not already covered by the linked asset profile.

- Selected flow: Brick demolition waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `kousovista-kindergarten-2025`, `ec-pef-2021`

### Process: Operator-provided pupil transport (`pupil_transport`)

#### Inputs

##### Product flows

###### Contracted school bus transport service (`contracted_bus`)

Eligible share of contracted bus route vehicle-km, including attributable deadhead. Use an inventory for the actual mode and vehicle.

- Selected flow: Contracted school bus transport service
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `ec-pef-2021`

###### Diesel fuel (`bus_diesel`)

Recorded diesel physically consumed by an operator-run diesel bus, if used, net of unrelated or supplier-modelled fuel.

- Selected flow: Diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
- Sources: `ec-pef-2021`

#### Outputs

##### Elementary flows

###### Fossil carbon dioxide to air (`bus_fossil_co2`)

Direct carbon dioxide from operator-run diesel bus combustion where modelled from actual fuel with a matched factor. Record other direct pollutant identities separately. Use this flow for a release to air when the receiving-air compartment is unspecified. If a more specific receiving-air compartment is documented, use the corresponding flow for the study.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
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

###### Nitrous oxide to air (`bus_n2o`)

Direct nitrous oxide from operator-run diesel bus combustion when a vehicle- and fuel-matched estimate or measurement is available. Use the selected UUID only for a direct release to non-long-term air with no finer known receiving-air class (1.3.4). Use the matching flow for a verified more specific compartment.

- Selected flow: nitrous oxide `08a91e70-3ddc-11dd-94c3-0050c2490048`
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity divided by eligible delivered units.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_transport`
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
| `separate_programmes` | eligible classroom and other uses | Identify each co-located programme, including primary school, before- and after-care and non-school community use. Trace dedicated assets, supplies and submetered resources directly to the programmes served. Retain all measured use in the reconciliation, including use outside the study scope. | `djusd-spark`, `ec-pef-2021` |
| `share_facility` | residual common metered totals | Subtract directly assigned quantities first. For remaining variable thermal or lighting use, prefer verified zone load and operating schedules. Otherwise use serviced area × relevant scheduled system hours where a check against the loads shows this is representative. For shared water, use fixture activity or documented water-user visits where consumption behaves similarly. Separate idle and standby pools and assign their use by reserved serviced area and time, or direct evidence of the programmes causing that load. Reconcile the residual, all programme shares and any measured discrepancy to the original meter. | `ec-pef-2021`, `kousovista-kindergarten-2025` |
| `share_activity` | cleaning, meals, and transport | Trace cleaning to cleaned area and cleaning events for each service, meals to comparable portions or measured ingredient and serving loads, and mixed bus journeys to passenger-distance by route segment. For each dedicated or pooled empty leg, use evidenced route ownership or the associated loaded route shares. Where child attendance is absent but a trip still occurs, retain its quantity by the reserved service route or fleet assignment. Do not drop unused trips from the numerator. | `sfusd-tk`, `djusd-spark`, `ec-pef-2021` |
| `share_assets` | buildings, play equipment, furniture and HVAC | Allocate each identified asset cohort across its full evidenced useful life and all programmes. Use reserved serviced area and time for rooms and building fabric, or task and use records for dedicated and shared equipment. Include idle reservation in the beneficiaries' shares and account separately for evidenced uses outside the eligible service. Reconcile all period and programme shares of each asset to its complete life-cycle quantity. Record each routine maintenance exchange either in the current period's operating inventory or in the linked asset profile, according to the selected boundary and coverage. Treat a replacement as a separate linked cohort only where its embedded burden is outside the original cohort profile. | `ec-pef-2021`, `kousovista-kindergarten-2025` |
| `separate_exports` | exported electricity and routed wastes | If on-site generation exports electricity, record measured import, self-use and export separately, subdivide export-related equipment and generation first, then allocate any unresolved generation infrastructure by verified lifetime delivered electricity shares. Assign attributable self-use to site loads. Never net export against gross import or assign an avoided-electricity credit here. Link actual waste treatment and any verified recovery without a second avoided-product credit. | `ec-pef-2021`, `kousovista-kindergarten-2025` |
| `reject_invalid_share` | all allocated exchanges | Require a finite positive driver total, finite nonnegative components on the same boundary and basis, and shares that close to one within reported measurement precision. Investigate missing beneficiaries, unmeasured residuals, conflicting units and zero denominators before use. Retain the evidence for any alternative physical driver and a sensitivity check when the choice materially affects the result. | `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_attendance` | `classroom` | delivered units | attendance record | pseudonymous child key, age eligibility by date, presence interval, actual session start and end, programme or stage, evidence of stage or undivided programme classification, room, closure or cancellation | Cross-check timestamped sign-ins or equivalent actual attendance records against the lesson timetable and actual delivery. Link each interval to the eligible programme or stage and apply the age window. Use data-minimized evidence outside the public dataset. | child-minute | each session | full reporting period | eligible classrooms and their assigned outdoor learning | per reference flow | coverage reconciliation, exception and duplicate log, verified curriculum and delivery calendar |
| `cp_class_materials` | `classroom` | consumed learning supplies | issue and stock record | material, specification, packaging type, purchased quantity, net mass by SKU, beginning and ending stock, class issue, return | Reconcile physical issues to stock and use representative measured net contents or batch specifications for unit conversion. | kg by article | each issue and period stocktake | same reporting period as attendance | in-scope room plus shared preparation store | per reference flow | issue records, stocktake, product labels and measured sample basis |
| `cp_utility` | `facility` | metered utilities and shared drivers | meter and room log | serial, carrier, read dates, units, multiplier, import, export, zone, floor area, operating and standby schedules, fixture-use counts | Reconcile submeter and main-meter bills or logs. Separate non-overlapping meters and utility commodities. Capture generation import and export boundaries where installed. | kWh, m3, m2·h, fixture visit | monthly or shorter interval | occupied and unoccupied intervals in the whole reporting cycle | eligible rooms, served common spaces and all users of shared meters | per reference flow | meter diagram, bills, BMS or equipment schedules, balance and residual check |
| `cp_hvac` | `facility` | refrigerant charge and loss | equipment service record | unit ID, refrigerant identity, opening and closing installed charge, additions including transfers in, recovery, other transfers out, disposal destination, measured releases and measurement basis | Match the unit nameplate to maintenance and recovery tickets. Account for installed charge in the asset ledger when included there. | kg by refrigerant | each event and closing reconciliation | same reporting period and any relevant installation or retirement event | HVAC zones serving the school boundary | per reference flow | nameplate, tickets, charge balance, transfer and recovery evidence |
| `cp_combustion` | `facility` | direct stationary releases | fuel and emission record | fuel, attributed amount, unit and standard conditions, equipment technology, emission species, measurement or factor and basis | Reconcile actual fuel use to the utility records and select qualified measurement or compatible factors for each elementary emission. | kg by emitted species | billing period and source change | same reporting period | on-site combustion only | per reference flow | fuel records, equipment specification and factor or measurement provenance |
| `cp_hygiene` | `hygiene` | cleaning and hygiene consumables | cleaning log and stock record | site area, frequency, chemical identity and concentration, dispensed mass, product label, liner material and count, inventory change | Log cleaning rounds and dispenser refills, and convert stock draws to net use by labeled composition and package weights. Record separately measured laundry or a verified contracted laundry inventory if provided. | kg by material, m2 by cleaning event | each event or auditable aggregate | same reporting period | eligible rooms and attributable common areas | per reference flow | cleaning checklist, stock reconciliation and formulation or supplier evidence |
| `cp_residue` | `hygiene` | collected waste and wastewater | weight ticket and discharge record | stream code, origin, mass or volume, collected or discharged date, collection and receiving route, separate handling and contamination, water balance inputs | Verify hauler and facility records. Use metered wastewater or reconciled intake and non-sewer uses. Check that measured quantities refer to each actual treatment route. | kg by stream, m3 by discharge route | each collection or billing cycle | same reporting period | classroom, common rooms and sanitary catchment | per reference flow | manifests, weight or meter calibration, utility balance and treatment route confirmation |
| `cp_meal` | `meal` | food, cleaning and meal residues | kitchen stock, service and waste log | menu, ingredient batch and net mass, delivered and served portions by programme, spills and leftovers, packaging, detergent, kitchen meter share, food waste route | Weigh or reconstruct consumed ingredient quantities from issue and recipe records. Reconcile prepared and served portions with discards and stock. Separate operator and household supply and record route-specific treatment. | kg by ingredient or waste stream, portions as allocation evidence | each meal or traced lot | same reporting period | serving and shared preparation areas | per reference flow | menus, weighed yield or recipes, delivery notes, segregated waste tickets |
| `cp_assets` | `capital` | lifetime stock and attributable shares | asset cohort ledger | asset ID, zone, component quantities, installed dates, evidenced service life, use by period and programme, ownership, repair, replacement and disposal | Reconcile plans, purchase and maintenance evidence and treatment records against the register. Use supplier lifecycle coverage or traceable bills of material with explicit phase boundaries. | component physical unit, years, m2·h or equipment use hours | commissioning and each change, review annually | original service life plus replacement cohorts and reporting-period slices | shared building, dedicated classroom, outdoor play site and equipment | per reference flow | quantity takeoff, lifetime evidence, share matrix and non-overlap audit |
| `cp_transport` | `pupil_transport` | attributable bus runs and direct release | route and fuel log | mode, vehicle, origin/destination, segment distance, riders by programme, empty legs, dedicated use, fuel or electricity, supplier boundary and factor evidence | Reconcile dispatch and anonymized rider logs against vehicle data or carrier quantities. Quantify owned and contracted legs separately and keep related empty travel. | vehicle-km, passenger-km, L, kWh, kg by species | each run, reconcile by billing period | same reporting period | eligible and shared operator-arranged routes | per reference flow | route ledger, invoices, vehicle measurement and attribution basis |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `delivered_units` | reference output | D = total eligible child-minutes / 60. Clip presence to actual sessions from the qualifying programme or stage, apply the age window, take the union of each child's overlapping eligible intervals, and then sum. Retain fractions. Exclude signed-up children with no evidence of presence, staff, cancelled sessions and time outside the eligible programme. | timestamped attendance, actual delivered timetable, age eligibility | D delivered units in the observation period | `un-cpc3-2025`, `sfusd-tk`, `fairsite-preschool`, `oecd-eu-uis-isced-2011-operational-manual-2015` |
| `allocate_meter_pool` | shared resource or waste stream | Directly assigned quantities are taken out first. For each residual pool R, assign R × d / T, where d is the eligible programme's causal driver and T is the driver total for all beneficiaries including uses outside the boundary. Direct quantities plus all allocated amounts must reconcile to the meter or stream total. | total reading, direct evidence, physical drivers and beneficiaries | attributable quantity by programme and commodity | `ec-pef-2021`, `kousovista-kindergarten-2025` |
| `annual_asset_quantity` | asset phase inventory | For an asset cohort with full lifetime inventory vector A, installed use period length t and full useful life L on the same time basis, assign A × t / L × s to the eligible programme, where s is its physical-use share in that period. Sum time slices across the complete service life and all mutually exclusive programmes, with one accounting for each idle share. Verify that time weights sum to one, and s across all beneficiaries in each period sums to one. Reconcile every like-for-like inventory component to A. Split replacements or allocate their documented share inside a full asset profile once. Include future slices explicitly when forecast, and re-evaluate the reconciled schedule if retirement or use changes. | phase quantities, installed life, consecutive time slices and use shares | attributable reporting-period assets, maintenance, replacement and retirement quantities by phase | `ec-pef-2021`, `kousovista-kindergarten-2025` |
| `refrigerant_balance` | refrigerant charge and direct release | Calculate direct release as opening installed charge plus additions, including transfers in, minus closing installed charge, recovered mass and other verified transfers out. Apply by equipment and refrigerant identity using the service and recovery records. Count each removal once, reconcile measured releases and resolve any negative or unexplained balance before use. Assign releases to zones using the served load or other physical evidence. | opening and closing charge, additions including transfers in, recovery, other transfers out, measured release and zones | direct emitted mass by compound or confirmed formulation | |
| `transport_segments` | operator-arranged pupil travel | For each mixed loaded segment, attribute vehicle-distance and corresponding fuel to the eligible passenger-distance share on that segment. Allocate empty legs linked to the same route using the documented loaded route share or attributable reserved trip. Link complete supplier inventory or model background fuel supply, assets and direct releases, once per segment. | trip manifest, segment distance, programme roster, vehicle data and carrier boundary | attributable travel quantities and direct emissions | `ec-pef-2021` |
| `normalize_inventory` | all eligible exchanges | Divide the same-period eligible quantity Q by delivered units D. If D is zero, negative, non-finite or unverified, reject the result. For a compatible combined dataset, sum the attributable quantities and verified delivered units before division. Keep original numerator units and report fractional activity. | eligible physical exchange quantities and verified D | exchange quantity per reference flow | `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_attendance` | denominator | Report attendance coverage, data gaps, off-schedule records, closures and the age cut. Use actual records rather than seats, capacity, scheduled hours or enrolled headcount. Retain the programme classification record or the documented curriculum, timetable and calendar used to qualify it. | eligibility evidence for the reported programme period, anonymized attendance coverage audit and programme calendar |
| `quality_driver` | electricity, fuels, water, waste and shared support | Use a common date, meter and programme boundary. Separate occupied service attribution, shared operating pools and idle loads. Separate measured, supplier-provided, calculated and estimated fractions. | meter balance, material reconciliation, shared-driver worksheet and uncertainty |
| `quality_assets` | buildings and durable items | Verify inventory and relevant service life against procurement, drawings and maintained registers. Document asset coverage, actually observed versus projected slices and sensitivity to life and intensity assumptions. | linked asset scope, component quantities and reconciled whole-life table |
| `quality_treatment` | treatment, transport and packaging | Verify where food, paper, residual waste, recovered refrigerant and retired assets are handled. Track applicable fuel, transport and materials by exact identity and source route. | vendor evidence, invoices, manifests, formulated product labels and route match |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_product` | scope and qualifiers | Require the actual group curriculum, delivered schedule and classroom setting in the eligible age band. Reject combined education and childcare or primary-school attendance with no reliable schedule and attribution split. | `un-cpc3-2025`, `sfusd-tk`, `djusd-spark` |
| `validate_isced_0_programme` | programme and attended stage eligibility | Require traceable level 0 classification or curriculum, timetable and calendar evidence that enrolled children are expected to participate in at least the equivalent of two hours a day of intentional education on at least 100 days per year. Verify ISCED-P 020 or equivalent educational evidence for the programme or stage actually attended. In an integrated programme with years, stages or cycles, link each counted session to the relevant subdivision and verify its category by educational properties. Apply the age classification of under three as 010 and age three or older as 020 only where the records establish there is no subdivision. Reject unverified eligibility, attendance without a documented stage link where applicable, and eligibility claims based solely on opening hours. Count actual eligible child-minutes for children aged three through five and keep fractional delivery units. | `oecd-eu-uis-isced-2011-operational-manual-2015` |
| `validate_denominator` | completed attendance units | Require a finite positive verified D. Reject enrolment, classrooms, capacity, gross site hours, contracted slots or costs as the reference denominator. Require documented coverage for the same site, programme and reporting cycle as the numerator. | `sfusd-tk`, `fairsite-preschool`, `ec-pef-2021` |
| `validate_shares` | allocation and overlapping records | Require causal drivers and reconciled totals. Reject duplicate charge from main meters and submeters, overlapping programmes assigned the same measured amount, unsupported zero fills, mixed-unit drivers, and missing or nonpositive driver totals. | `ec-pef-2021`, `kousovista-kindergarten-2025` |
| `validate_asset` | service life and equipment | Reject zero, negative, unverified or inconsistent service life; overlapping cohort coverage; missing other-user or idle shares; and a life-cycle schedule that fails to reconcile to the asset basis. | `ec-pef-2021`, `kousovista-kindergarten-2025` |
| `validate_flows` | physical inventory | Require one specific exchange per flow with consistent property, unit, material or substance and route. Reject double-counted utility supply or emissions, wastewater treatment and disposal; disclose unresolved identities, treatments and relevant input gaps. | `ec-pef-2021` |
| `validate_comparison` | downstream reuse | Restrict comparison to compatible scope, age and curriculum strata, session and staffing structure, occupancy, climate, transport and asset assumptions. Environmental comparisons of eligible attendance cannot substantiate learning equivalence or outcomes. | `un-cpc3-2025`, `ec-pef-2021`, `kousovista-kindergarten-2025` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | A physical inventory contribution for a compatible institution-based pre-primary service measured in eligible delivery units |
| allowed_use | Model comparable delivered eligible child-hours with documented location, education programme, calendar, premises and inclusion profile |
| excluded_use | Extrapolation to day care, early development education for under-three children, formal primary instruction, unverified slot-hours or learning-outcome comparisons |
| required_metadata | Facility, location, measured period, programme description, eligible age bands, indoor and outdoor groups, class and staffing structure, reports of meal and support inclusion, allocations, assets and transport |
| required_quality_disclosure | Attendance coverage, billed and unmetered periods, allocation and idle operations, fuel and technology mix, asset life evidence and uncertainty, wastewater and waste routes, data gaps and exclusions |
| update_trigger | Curriculum classification, age cohort, attendance system, timetable, room sharing, meal or transport scope, utilities, installed equipment or asset-service assumptions change |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), pp. 498–499 and 511 | Education level, subclass boundaries and service exclusions |
| `oecd-eu-uis-isced-2011-operational-manual-2015` | official_guidance | [OECD, European Union and UNESCO Institute for Statistics, ISCED 2011 Operational Manual (2015)](https://www.uis.unesco.org/sites/default/files/medias/fichiers/2025/04/isced-2011-operational-manual-guidelines-for-classifying-national-education-programmes-and-related-qualifications-2015-en_1.pdf), printed pp. 21–23, §§105–110, including §109 for integrated programmes and §110 for intensity and duration | ISCED level 0 category and stage classification, age fallback for undivided integrated programmes, minimum intensity and duration of intentional education, and distinction between expected participation and site opening hours. |
| `sfusd-tk` | official_guidance | [SFUSD Transitional Kindergarten](https://www.sfusd.edu/vi/node/16652), programme, example daily routine and school-term sections | Institutional classroom service, curriculum and integrated routines |
| `fairsite-preschool` | official_guidance | [Fairsite Learning Center Registration and Program Descriptions](https://fairsite.galt.k12.ca.us/Preschool--TK/Registration--Program-Descriptions/), State Preschool Program | Institutional preschool operation and distinct programme schedules |
| `djusd-spark` | official_guidance | [Davis Joint Unified School District S.P.A.R.K. After-School Programs](https://www.djusd.k12.ca.us/instruction/programs/DJUSDSPARK), TK S.P.A.R.K. | Distinct care services surrounding the educational timetable |
| `kousovista-kindergarten-2025` | literature | [Kousovista et al., Applied Sciences 15(5), 2330](https://doi.org/10.3390/app15052330), sections 3.1–3.2 and 4.1.1 and Tables 2–3 | Kindergarten building component and HVAC descriptions and case-specific analysis of energy and idle loads |
| `ec-pef-2021` | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), PEF Method sections 3.2.1, 4.4.4 and 4.5 | Relevance of infrastructure and allocation hierarchy; the classroom denominator, activity drivers and reconciliation are specific to this PCR |
| `epa-refrigerant-balance-2023` | official_guidance | [US EPA, Direct Fugitive Emissions from Refrigeration, Air Conditioning, Fire Suppression, and Industrial Gases, December 2023](https://www.epa.gov/sites/default/files/2020-12/documents/fugitiveemissions.pdf), §2.3, equations 4–5 | Species-specific mass conservation across the refrigerant charge boundary. Use actual charge records for the equipment-level balance where available. |
| `ipcc-energy-combustion-2006` | method_factor | [IPCC, 2006 Guidelines for National Greenhouse Gas Inventories, Volume 2: Energy](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf), Table 2.4, printed pp. 2.20–2.21 and road diesel tables 3.2.1–3.2.2, printed pp. 3.16 and 3.21 | Published lower and upper factors on the net calorific basis for the explicitly specified fuel and combustion category. |
