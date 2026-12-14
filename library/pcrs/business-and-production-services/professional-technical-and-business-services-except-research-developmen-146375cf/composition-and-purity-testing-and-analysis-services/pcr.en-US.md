---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.composition-and-purity-testing-and-analysis-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Composition and purity testing and analysis services

## 1. Scope and Applicability

This category covers chemical AND biological property testing and analysis of air, water, municipal and industrial waste, fuels, metals, soil, minerals, food and chemicals; related microbiology, biochemistry, bacteriology and other related scientific fields remain included. Provider, laboratory brand, public/private status and any one matrix or instrument do not narrow the category. Medical and dental testing (93195) is excluded. Separate physical-property testing (83442), integrated mechanical/electrical-system testing (83443), vehicle inspection (83444) and residual technical testing (83449) by actual function; do not remove chemical or biological analysis merely because it uses a physical instrument. `unsd-cpc3-2025` establishes identity only.

Declare each matrix/analyte-or-organism/method stratum, specimen number and aliquots, destructive versus non-destructive preparation, detection/quantitation performance, quality controls, reporting and retention period. Acid extraction/ICP-MS and food aerobic-plate-count cards below are conditional examples, not the category boundary, universal recipes, purity limits, clinical advice or proof of method compliance. Other actual solvents, standards, acids, gases, cultures, enzymes, molecular assays, protective consumables, transport, emissions, water grades and waste treatments require their own atomic cards and process-owned protocols before use. The cited narrow originals do not establish these other routes; disclose unresolved scope.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.composition-and-purity-testing-and-analysis-services |
| classification_refs | CPC 3.0 83441 |
| covered_products | Full chemical and biological service scope in section1, across all named and compatible material matrices |
| excluded_products | Medical/dental93195 and separately qualified other technical functions |
| representative_product | One documented matrix/analyte/method-qualified testing engagement and report |
| production_route | Contract → specimen custody → actual preparation/chemical or biological analysis and QA → report → finite correction and waste settlement |
| market_state | Delivered contract-defined service; results may be negative or inconclusive without erasing actual burdens |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contracted composition/purity testing and analysis with declared method strata |
| How much | 1 completed qualified engagement; specimen and analyte extent explicit |
| How well | Contracted method performance, detection/quantitation, blanks controls calibration repeats, uncertainty and report acceptance; no purity guarantee |
| How long or cycle | Actual contract, custody/storage and finite correction deadlines |
| reference_flow_link | `reference_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified composition/purity testing engagement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | contract and testing function; specimen matrix and analyte or organism; sample count and aliquot extent; preparation and analytical method stratum; detection quantitation quality and uncertainty; blanks controls calibration repeats and failed work; report acceptance and original Q; contract storage and finite correction period; supplier inclusions allocation and asset histories; sample stock chemistry custody and waste completion |

Declare all ten qualifiers in dataset metadata or equivalent referenced fields. Count support does not establish the service identity or make dissimilar methods comparable.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | reference service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount1; original Q finite positive compatible completed engagements; staff-hours, specimens, plates, colonies and analyte count are qualifiers/drivers, not interchangeable output counts. |
| `electricity_conversion` | electricity inputs | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | kWh=sum(W*h)/1000; MJ=kWh*3.6; preserve meter boundaries and supplier region/voltage. |
| `mass_basis` | reagents samples and wastes | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Separate gross mixtures/components and wet/dry bases. Volume conversion needs actual calibrated volume, density and temperature; no constituent-mass substitution for gross waste treatment. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual contract and method plan with opening instrument/manufacture stocks, specimen custody and existing waste |
| starting_condition_role | Observed foreground starting state; neither free inherited inputs nor repeated manufacture |
| product_classification_scope | Full section1 chemical and biological function; medical/dental excluded |
| recursive_input_rule | One compatible purchased analytical-service input with known included stages; avoid duplicating supplier-included resources and unbounded recursion |
| upstream_dataset_requirement | Verify chemistry/grade/configuration and each finite positive S with property/unit, stage boundary, geography and period |
| disclosure | Disclose full method strata, conditional missing cards, stocks, capital, shared drivers, failure/idle, custody, actual/pending treatments and finite duties |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `b_scope` | function strata | Include all actual contracted chemical/biological preparation, controls, repeats, interpretation, reporting, custody and finite correction duties within the declared stratum. Separately classify excluded medical/dental and other technical functions. | `unsd-cpc3-2025`; `ghg-product-2011` |
| `b_inventory` | attributable resources | Collect actual upstream inputs, instrument/capital shares, overhead, failed and idle responsibility, direct species, stock loss, waste and finite closeout. The tested product entire life cycle and effects of acting on the report are separate goal/scope studies; no avoided contamination or health credit. The detailed operational policy is an authored candidate informed only generally by GHG principles. | `ghg-product-2011` |
| `b_routes` | route completeness | Include a purchased complete method package or its supplier-included internal resources once. Every newly actual chemistry, consumable, gas, biological material, direct emission or specific treatment must have an atomic row, compatible property/unit and owned protocol; unknown is not zero. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `support` | Intake, custody, reporting and corrections | required | required | foreground service stage | original cohort Q qualified engagements |
| `chem` | Chemical-property preparation and analysis | conditional | conditional: actual chemical route | foreground service stage | original cohort Q qualified engagements |
| `bio` | Biological-property preparation and analysis | conditional | conditional: actual biological route | foreground service stage | original cohort Q qualified engagements |
| `settle` | Waste treatment and finite settlement | conditional | conditional: actual waste or finite duty | foreground service stage | original cohort Q qualified engagements |

### Process: Intake, custody, reporting and corrections (`support`)

#### Inputs

##### Product flows

###### Alternating current (`support_power`)

Meter actual intake, storage refrigeration, ventilation, reporting and finite internal corrections; allocate the cohort share before expansion; kWh × 3.6. Exclude included purchased-laboratory loads.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Meter actual intake, storage refrigeration, ventilation, reporting and finite internal corrections; allocate the cohort share before expansion; kWh × 3.6. Exclude included purchased-laboratory loads.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_support_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_power)
  - Upper: max(H_support_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Portable laptop computer (`laptop_draw`)

Only eligible unexpanded native manufacturing draw D for the actual processor, memory, storage, display, battery and included peripherals; posted manufacture and carried physical use make zero new manufacturing calls.

- Selected flow: Portable laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only eligible unexpanded native manufacturing draw D for the actual processor, memory, storage, display, battery and included peripherals; posted manufacture and carried physical use make zero new manufacturing calls.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_laptop_draw`
- Sources: `ghg-product-2011`

###### Contracted soil trace-metal analysis service (`purchased_analysis`)

Conditional purchased complete soil trace-metal analytical package; qualify matrix, analyte list, preparation, detection/quantitation, QA, report, extent and period; omit supplier-included retained resources. It does not represent all chemistry or biology.

- Selected flow: Contracted soil trace-metal analysis service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Conditional purchased complete soil trace-metal analytical package; qualify matrix, analyte list, preparation, detection/quantitation, QA, report, extent and period; omit supplier-included retained resources. It does not represent all chemistry or biology.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_purchased_analysis`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_purchased_analysis)
  - Upper: max(H_purchased_analysis)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for purchased_analysis
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Qualified composition/purity testing engagement (`reference_service`)

1 Item(s)

- Selected flow: Qualified composition/purity testing engagement
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_reference_service`
- Sources: `ghg-product-2011`

### Process: Chemical-property preparation and analysis (`chem`)

#### Inputs

##### Product flows

###### Alternating current (`chem_power`)

Actual chemical preparation, extraction, separation, instrumental runs, calibration, blanks, repeats and cleaning electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual chemical preparation, extraction, separation, instrumental runs, calibration, blanks, repeats and cleaning electricity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_chem_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_chem_power)
  - Upper: max(H_chem_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for chem_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Inductively coupled plasma mass spectrometer (`icp_draw`)

Conditional actual ICP-MS configuration native manufacture draw; preserve pump, chiller, sampler and computer inclusions, calibration/repeat/idle occupancy and original phase history; no assumed machine mass or life.

- Selected flow: Inductively coupled plasma mass spectrometer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Conditional actual ICP-MS configuration native manufacture draw; preserve pump, chiller, sampler and computer inclusions, calibration/repeat/idle occupancy and original phase history; no assumed machine mass or life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_icp_draw`
- Sources: `ghg-product-2011`

###### Nitric acid solution, 65% mass fraction, analytical grade (`nitric_acid`)

Conditional actual nitric-acid extraction only; measure gross supplied solution consumed plus attributable irreversible unused stock loss; assay is actual lot evidence, not a required recipe.

- Selected flow: Nitric acid solution, 65% mass fraction, analytical grade
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual nitric-acid extraction only; measure gross supplied solution consumed plus attributable irreversible unused stock loss; assay is actual lot evidence, not a required recipe.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_nitric_acid`
- Sources: `epa-3051a-2007`

###### Hydrochloric acid solution, 37% mass fraction, analytical grade (`hydrochloric_acid`)

Only actual conditional HCl-assisted route with matrix/analyte justification; separate gross solution mass and chloride/acid components; no default acid ratio.

- Selected flow: Hydrochloric acid solution, 37% mass fraction, analytical grade
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only actual conditional HCl-assisted route with matrix/analyte justification; separate gross solution mass and chloride/acid components; no default acid ratio.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hydrochloric_acid`
- Sources: `epa-3051a-2007`

###### Deionized reagent water (`di_water`)

Only actual supplied deionized reagent grade verified against laboratory requirements; measured reagent/rinse water, no generic cooling-water identity.

- Selected flow: Deionized reagent water
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only actual supplied deionized reagent grade verified against laboratory requirements; measured reagent/rinse water, no generic cooling-water identity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_di_water`
- Sources: `epa-3051a-2007`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_di_water)
  - Upper: max(H_di_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for di_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Argon gas, 99.999% purity (`argon`)

Conditional actual ICP-MS argon supply only; record cylinder mass/pressure-temperature calibrated conversion and grade, consumption, returned gas and unused loss; no generic gas substitution.

- Selected flow: Argon gas, 99.999% purity
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual ICP-MS argon supply only; record cylinder mass/pressure-temperature calibrated conversion and grade, consumption, returned gas and unused loss; no generic gas substitution.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_argon`
- Sources: `ghg-product-2011`

###### High-density polyethylene sample bottle (`hdpe_bottle`)

Actual whole bottle and closure matched to supplier boundary; weighed polymer quantity, single/reuse history, cleaning and actual discard. Do not infer bottle manufacture from sample mass.

- Selected flow: High-density polyethylene sample bottle
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual whole bottle and closure matched to supplier boundary; weighed polymer quantity, single/reuse history, cleaning and actual discard. Do not infer bottle manufacture from sample mass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hdpe_bottle`
- Sources: `epa-3051a-2007`

###### Client-supplied soil test specimen (`soil_specimen`)

Actual entrusted soil specimen crossing the laboratory boundary; custody mass, preparation/destruction, return and archive only. No automatic new manufacture supplier call or inherited client production burden; disclose separately evidenced starting-condition burden.

- Selected flow: Client-supplied soil test specimen
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual entrusted soil specimen crossing the laboratory boundary; custody mass, preparation/destruction, return and archive only. No automatic new manufacture supplier call or inherited client production burden; disclose separately evidenced starting-condition burden.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_soil_specimen`
- Sources: `epa-3051a-2007`

###### Laboratory microwave acid-extraction instrument (`microwave_draw`)

Conditional actual extraction asset: microwave power unit/control/sensors and included vessels; eligible native manufacturing draw only, mutually exclusive with carried/posting state, no default mass or life.

- Selected flow: Laboratory microwave acid-extraction instrument
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Conditional actual extraction asset: microwave power unit/control/sensors and included vessels; eligible native manufacturing draw only, mutually exclusive with carried/posting state, no default mass or life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_microwave_draw`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_microwave_draw)
  - Upper: max(H_microwave_draw)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for microwave_draw
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Perfluoroalkoxy polymer acid-extraction vessel liner (`pfa_liner_draw`)

Conditional actual extraction asset: whole PFA liner with actual net mass and reuse boundary; exclude if instrument supplier includes it; eligible native manufacturing draw only, mutually exclusive with carried/posting state, no default mass or life.

- Selected flow: Perfluoroalkoxy polymer acid-extraction vessel liner
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Conditional actual extraction asset: whole PFA liner with actual net mass and reuse boundary; exclude if instrument supplier includes it; eligible native manufacturing draw only, mutually exclusive with carried/posting state, no default mass or life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pfa_liner_draw`
- Sources: `ghg-product-2011`

#### Outputs

##### Waste flows

###### Spent aqueous nitric-acid soil-extraction liquor (`acid_liquor`)

Newly designated spent gross liquor only, actual HNO3/HCl/metal content and pH recorded; distinguish stored opening waste, new generation, dispatch, receipt and completion.

- Selected flow: Spent aqueous nitric-acid soil-extraction liquor
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Newly designated spent gross liquor only, actual HNO3/HCl/metal content and pH recorded; distinguish stored opening waste, new generation, dispatch, receipt and completion.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acid_liquor`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_acid_liquor)
  - Upper: max(H_acid_liquor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for acid_liquor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded untreated soil specimen residue (`soil_residue`)

Only actual newly discarded untreated soil; archived or returned nonwaste is custody, not waste generation. Characterize contaminants before selecting treatment; no default landfill.

- Selected flow: Discarded untreated soil specimen residue
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only actual newly discarded untreated soil; archived or returned nonwaste is custody, not waste generation. Characterize contaminants before selecting treatment; no default landfill.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_soil_residue`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_soil_residue)
  - Upper: max(H_soil_residue)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for soil_residue
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Argon, to air (`argon_air`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Only measured/modelled actual argon release to air with species/compartment basis, calibrated flow/venting records and recovery/transfers; not all cylinder loss by conservation. Direct output makes zero supplier calls.

- Selected flow: argon `fe0acd60-3ddc-11dd-a350-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only measured/modelled actual argon release to air with species/compartment basis, calibrated flow/venting records and recovery/transfers; not all cylinder loss by conservation. Direct output makes zero supplier calls.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_argon_air`
- Sources: `ghg-product-2011`

###### Nitric acid, to air (`nitric_vapor`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Only actual species-specific measured/modelled post-capture release on the declared air compartment. Preserve generation/capture/transfers/residuals and uncertainty. NOx totals require speciation; no carbon-based CO2 formula, default factor or inference that all acid/stock loss is air.

- Selected flow: nitric acid `1df287ba-2f10-461e-95ce-7714a3e76ac6`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only actual species-specific measured/modelled post-capture release on the declared air compartment. Preserve generation/capture/transfers/residuals and uncertainty. NOx totals require speciation; no carbon-based CO2 formula, default factor or inference that all acid/stock loss is air.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_nitric_vapor`
- Sources: `epa-3051a-2007`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_nitric_vapor)
  - Upper: max(H_nitric_vapor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for nitric_vapor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen dioxide, to air (`nitrogen_dioxide`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Only actual species-specific measured/modelled post-capture release on the declared air compartment. Preserve generation/capture/transfers/residuals and uncertainty. NOx totals require speciation; no carbon-based CO2 formula, default factor or inference that all acid/stock loss is air.

- Selected flow: nitrogen dioxide `08a91e70-3ddc-11dd-96e5-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only actual species-specific measured/modelled post-capture release on the declared air compartment. Preserve generation/capture/transfers/residuals and uncertainty. NOx totals require speciation; no carbon-based CO2 formula, default factor or inference that all acid/stock loss is air.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_nitrogen_dioxide`
- Sources: `epa-3051a-2007`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_nitrogen_dioxide)
  - Upper: max(H_nitrogen_dioxide)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for nitrogen_dioxide
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Chlorine, to air (`chlorine`)

Only actual species-specific measured/modelled post-capture release on the declared air compartment. Preserve generation/capture/transfers/residuals and uncertainty. NOx totals require speciation; no carbon-based CO2 formula, default factor or inference that all acid/stock loss is air.

- Selected flow: Chlorine, to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only actual species-specific measured/modelled post-capture release on the declared air compartment. Preserve generation/capture/transfers/residuals and uncertainty. NOx totals require speciation; no carbon-based CO2 formula, default factor or inference that all acid/stock loss is air.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_chlorine`
- Sources: `epa-3051a-2007`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_chlorine)
  - Upper: max(H_chlorine)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for chlorine
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Biological-property preparation and analysis (`bio`)

#### Inputs

##### Product flows

###### Alternating current (`bio_power`)

Actual biological sample storage, incubation, culture preparation, internal steam sterilization of clean apparatus, counting, blanks, repeats and correction energy; track load/hold/cool phases.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual biological sample storage, incubation, culture preparation, internal steam sterilization of clean apparatus, counting, blanks, repeats and correction energy; track load/hold/cool phases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bio_power`
- Sources: `fda-bam3-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_bio_power)
  - Upper: max(H_bio_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for bio_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electric laboratory steam autoclave (`autoclave_draw`)

Actual clean-apparatus sterilization asset manufacture draw with chamber, steam generator, controls and included components; external waste sterilization is a separate purchased route; no double inclusion.

- Selected flow: Electric laboratory steam autoclave
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual clean-apparatus sterilization asset manufacture draw with chamber, steam generator, controls and included components; external waste sterilization is a separate purchased route; no double inclusion.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_autoclave_draw`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_autoclave_draw)
  - Upper: max(H_autoclave_draw)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for autoclave_draw
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dehydrated plate count agar medium, commercial M124 formulation (`plate_agar`)

Conditional actual purchased dehydrated M124 formulation; record manufacturer composition/lot and weighed powder. Ready-prepared media require a different supplier boundary; no universal medium recipe.

- Selected flow: Dehydrated plate count agar medium, commercial M124 formulation
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual purchased dehydrated M124 formulation; record manufacturer composition/lot and weighed powder. Ready-prepared media require a different supplier boundary; no universal medium recipe.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_plate_agar`
- Sources: `fda-bam3-2026`

###### Ready-to-use sterile Butterfield phosphate-buffered dilution water (`buffer_water`)

Conditional actual purchased ready-to-use sterile dilution mixture; measured supplied gross mass, actual composition and sterility documentation. If prepared internally split every salt and water input with own protocol.

- Selected flow: Ready-to-use sterile Butterfield phosphate-buffered dilution water
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual purchased ready-to-use sterile dilution mixture; measured supplied gross mass, actual composition and sterility documentation. If prepared internally split every salt and water input with own protocol.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_buffer_water`
- Sources: `fda-bam3-2026`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_buffer_water)
  - Upper: max(H_buffer_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for buffer_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sterile polystyrene Petri dish (`petri_dish`)

Actual whole sterile polystyrene dish including lid and supplier sterilization boundary; count/weigh consumed plus attributable unused loss, not colony count as product quantity.

- Selected flow: Sterile polystyrene Petri dish
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual whole sterile polystyrene dish including lid and supplier sterilization boundary; count/weigh consumed plus attributable unused loss, not colony count as product quantity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_petri_dish`
- Sources: `fda-bam3-2026`

###### Deionized reagent water (`bio_di_water`)

Actual deionized reagent water for internally prepared agar and clean-apparatus autoclave filling; separate evaporation/condensate and wastewater; no automatic discharge assumption.

- Selected flow: Deionized reagent water
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual deionized reagent water for internally prepared agar and clean-apparatus autoclave filling; separate evaporation/condensate and wastewater; no automatic discharge assumption.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bio_di_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_bio_di_water)
  - Upper: max(H_bio_di_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for bio_di_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium hypochlorite solution, 5% mass fraction (`hypochlorite`)

Only actual conditional spiral-plater cleaning route, with actual lot assay and stock loss; not a general biological decontamination recipe. Record rinsate separately; never mix chemical treatment scope into steam sterilization.

- Selected flow: Sodium hypochlorite solution, 5% mass fraction
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only actual conditional spiral-plater cleaning route, with actual lot assay and stock loss; not a general biological decontamination recipe. Record rinsate separately; never mix chemical treatment scope into steam sterilization.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hypochlorite`
- Sources: `fda-bam3-2026`

#### Outputs

##### Waste flows

###### Inoculated plate-count agar on polystyrene Petri dish waste (`bio_plate_waste`)

One characterized composite waste stream, gross wet mass with agar/dish/specimen composition and biological hazard; actual sterilization condition and downstream residue route remain separate.

- Selected flow: Inoculated plate-count agar on polystyrene Petri dish waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: One characterized composite waste stream, gross wet mass with agar/dish/specimen composition and biological hazard; actual sterilization condition and downstream residue route remain separate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_bio_plate_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_bio_plate_waste)
  - Upper: max(H_bio_plate_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for bio_plate_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent aqueous sodium-hypochlorite plater rinsate (`hypo_rinsate`)

Actual newly waste-designated gross rinsate with residual oxidant and biological composition; route unresolved until specific operator/chemistry evidence, not generic steam sterilization.

- Selected flow: Spent aqueous sodium-hypochlorite plater rinsate
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual newly waste-designated gross rinsate with residual oxidant and biological composition; route unresolved until specific operator/chemistry evidence, not generic steam sterilization.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hypo_rinsate`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hypo_rinsate)
  - Upper: max(H_hypo_rinsate)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hypo_rinsate
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Waste treatment and finite settlement (`settle`)

#### Inputs

##### Product flows

###### Offsite batch neutralization and metal precipitation of spent nitric-acid soil-extraction liquor (`acid_neutralization`)

Conditional actual operator route: received characterized acid liquor → batch neutralization/metal precipitation → separated sludge and clarified liquid. Amount is completed gross input kg only, matched S on completed-input basis; operator chemicals/energy included once. Residual treatment/discharge is unresolved until evidenced, no default yield or credit.

- Selected flow: Offsite batch neutralization and metal precipitation of spent nitric-acid soil-extraction liquor
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual operator route: received characterized acid liquor → batch neutralization/metal precipitation → separated sludge and clarified liquid. Amount is completed gross input kg only, matched S on completed-input basis; operator chemicals/energy included once. Residual treatment/discharge is unresolved until evidenced, no default yield or credit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acid_neutralization`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_acid_neutralization)
  - Upper: max(H_acid_neutralization)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for acid_neutralization
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Offsite saturated-steam sterilization of inoculated agar polystyrene dish waste (`plate_sterilization`)

Conditional operator saturated-steam cycle, receipt/load → evidenced completed sterilization → retained sterilized agar/plastic residue and condensate. Completed gross loaded input only, compatible S and actual cycle efficacy evidence; no chemical-waste inclusion, disappearance claim or default disposal of residue.

- Selected flow: Offsite saturated-steam sterilization of inoculated agar polystyrene dish waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional operator saturated-steam cycle, receipt/load → evidenced completed sterilization → retained sterilized agar/plastic residue and condensate. Completed gross loaded input only, compatible S and actual cycle efficacy evidence; no chemical-waste inclusion, disappearance claim or default disposal of residue.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_plate_sterilization`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_plate_sterilization)
  - Upper: max(H_plate_sterilization)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for plate_sterilization
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `a_cohort` | cohort and shared resources | Subdivide measured functions before allocation. Unavoidable positive pools require finite nonnegative causal drivers and a finite positive sum over ALL beneficiaries; include blanks, controls, failed/rework and idle responsibility, tracing them to actual responsible output cohorts. Known zero bypasses division; unknown cannot be zero and a zero-output intermediate account is not a final sink. Explain fallback allocation and sensitivity. | `ghg-product-2011` |
| `a_native` | stock manufacture states | Each original manufacturing portion is exclusively finalized/posted, eligible unexpanded native R, or expanded carried signed vector V. Payment status is unrelated. Physical movements of posted/carried stock make zero new manufacturing calls. Allocate eligible issue/consumption AND irreversible unused loss with actual historical responsibility; preserve opening physical stock separately from manufacture history. Post a carried loss vector directly once. Do not infer air or waste fate from loss alone. | `ghg-product-2011` |
| `a_capacity` | durable resource phase | Before EVERY native/carried/zero branch validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, original histories reconciled and finite signed V. Native and carried states are exclusive; fully expanded manufacture has no eligible native R. Valid d=0 preserves every state without division, including C=0 with remaining burden. Positive d requires C>0: native D=R*d/C, R_next=R-D; or carried D_V=V*d/C, V_next=V-D_V; C_next=C-d. Known-zero burden bypasses division only after validation and still decrements C for valid use. Prospective capacity revision changes C only, preserving N0, finalized histories and remaining R/V; positive use at zero capacity requires evidenced revision, otherwise retirement settlement. Retirement assigns every conserved residual once to responsible actual output cohorts, including failures/idle; no arbitrary lifespan. | `ghg-product-2011` |
| `a_expand` | expansion and normalization | First allocate cohort-native quantities. ONLY eligible upstream product/service INPUT q_native calls a compatible finite positive supplier reference S: q_native/S times its vector. S is not V. Add direct and already-expanded carried cohort vectors separately, then divide original finite positive compatible completed-service Q once. Waste generation and elementary outputs make zero supplier calls. Actual treatment is a distinct upstream service input on its evidenced completed-input basis. Reference output is fixed 1; per-reference display is equivalent reporting, not a second normalization. | `ghg-product-2011` |
| `a_events` | custody and finite duties | For each generating cohort and original Q, onsite_close=onsite_open+new_generation-dispatch; transit_close=transit_open+dispatch-receipt; operator_pending_close=operator_open+receipt-completion, with other actual returns/transfers/losses separately recorded. Opening waste is not generated again; nonwaste archived/returned samples are custody only. Receipt proves custody, not completion. Actual old-waste treatment retains historical Q. Version pending scenarios separately; replace only matched completed scope once or post one versioned delta. Finite INTERNAL corrections are nonexchange event registers linked to original Q, actual performing resource rows/protocols and remaining duty; no purchased-session substitution and no durable lifetime treatment share. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_support_power` | `support` | `support_power` | foreground_record | opening/closing kWh; timestamps; refrigerator loading; reporting CPU time; correction event/version; all cohort drivers; original Q; supplier region/voltage/inclusions | Calibrated submeter reconciliation and actual duty logs, including failed, standby and follow-up responsibility. | MJ | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_laptop_draw` | `support` | `laptop_draw` | foreground_record | serial/configuration; original N0; finalized native/vector history; mutually exclusive native R or signed V; C; d; phase unit; prospective revision; retirement beneficiaries; original Q | Asset register plus actual active/failed/idle resource logs; preserve original manufacture and all beneficiary histories. | Item(s) | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_purchased_analysis` | `support` | `purchased_analysis` | foreground_record | contract/package count; matrix/analytes; method/QA; sample count; reporting period; supplier S; included stages; internal overlap; original Q | Contract, supplier inventory boundary and delivered report matched one-to-one before using supplier reference. | Item(s) | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_chem_power` | `chem` | `chem_power` | foreground_record | meter kWh; instrument/run identifiers; preparation time; calibration/blank/repeat logs; batch drivers; original Q | Calibrated power meter; integrate measured W × h/1000 when no direct kWh meter; allocate all actual runs. | MJ | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_icp_draw` | `chem` | `icp_draw` | foreground_record | serial; analyzer/pump/chiller/sampler configuration; N0; finalized history; R or V; C; d; capacity evidence/revision; all beneficiaries; original Q | Instrument asset register and logged occupied hours with complete included-component boundary. | Item(s) | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_nitric_acid` | `chem` | `nitric_acid` | foreground_record | lot/assay; opening stock; receipts; issue; returns; unused loss; closing; posted/native/carried manufacture; loss fate; original Q | Weigh each lot/issue with calibrated balance and reconcile row-specific stock, conversion and fate documents. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_hydrochloric_acid` | `chem` | `hydrochloric_acid` | foreground_record | lot/assay; measured issue; dilution; blank use; unused loss; stock/manufacture history; retained component; residue fate; original Q | Weigh each lot/issue with calibrated balance and reconcile row-specific stock, conversion and fate documents. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_di_water` | `chem` | `di_water` | foreground_record | grade/conductivity record; calibrated water-meter readings or weighed mass; density/temperature for volume conversion; reagent/rinse split; original Q | Weigh each lot/issue with calibrated balance and reconcile row-specific stock, conversion and fate documents. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_argon` | `chem` | `argon` | foreground_record | cylinder tare/full/return mass; purity; pressure-temperature/compressibility basis; flow calibration; run hours; transfer/loss compartments; original Q | Weigh each lot/issue with calibrated balance and reconcile row-specific stock, conversion and fate documents. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_hdpe_bottle` | `chem` | `hdpe_bottle` | foreground_record | bottle/closure material and net mass; opening historical consumption/physical stock; issues/returns; unused loss; reuse; manufacture posting; original Q | Weigh each lot/issue with calibrated balance and reconcile row-specific stock, conversion and fate documents. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_soil_specimen` | `chem` | `soil_specimen` | foreground_record | sample ID; original cohort/Q; gross/dry mass; moisture; aliquots; transfers to liquor; return; nonwaste archive; new discard; chain of custody | Tared calibrated balance and signed custody/aliquot records; newly waste-designated mass differs from retained sample mass. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_bio_power` | `bio` | `bio_power` | foreground_record | meter kWh; incubator/autoclave ID; temperature/time/load; blank/repeat events; batch beneficiaries; standby allocation; original Q | Calibrated electricity meter and cycle records; no inferred sterilization efficacy from energy alone. | MJ | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_autoclave_draw` | `bio` | `autoclave_draw` | foreground_record | asset/configuration; N0; finalized histories; R or V; remaining C cycle-hours; actual d including validation/idle duty; future revision; retirement responsibility; original Q | Asset ledger and actual cycle occupancy with all beneficiary cohorts, not an arbitrary default service life. | Item(s) | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_plate_agar` | `bio` | `plate_agar` | foreground_record | manufacturer/formulation; lot; powder issue; prepared-medium yield; sterility controls/repeats; unused expiry loss; stock/manufacture history; original Q | Calibrated row-specific weighing/volume conversion and supplier lot/stock/cycle records; preserve actual sterility and method evidence separately. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_buffer_water` | `bio` | `buffer_water` | foreground_record | product/lot; composition; gross mass/volume; density/temperature; dilution blanks; controls; expiry loss; opening/closing stock; original Q | Calibrated row-specific weighing/volume conversion and supplier lot/stock/cycle records; preserve actual sterility and method evidence separately. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_petri_dish` | `bio` | `petri_dish` | foreground_record | dish/lid grade; whole net mass; sterile packaging inclusion; count; controls/repeats; unused broken stock; manufacture history; original Q | Calibrated row-specific weighing/volume conversion and supplier lot/stock/cycle records; preserve actual sterility and method evidence separately. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_bio_di_water` | `bio` | `bio_di_water` | foreground_record | grade; calibrated water meter or tared mass; agar/autoclave split; condensate return; measured losses/fates; original Q | Calibrated row-specific weighing/volume conversion and supplier lot/stock/cycle records; preserve actual sterility and method evidence separately. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_hypochlorite` | `bio` | `hypochlorite` | foreground_record | lot/assay; opening/receipts/issue/unused loss/closing; plater rinse volume; gross solution mass; residual oxidant; rinsate fate; original Q | Calibrated row-specific weighing/volume conversion and supplier lot/stock/cycle records; preserve actual sterility and method evidence separately. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_acid_liquor` | `chem` | `acid_liquor` | foreground_record | gross kg; acid/metal assay; pH; generating cohort/Q; openings onsite/transit/operator; new G; D; H; K; returns/transfers; closing compartments | Weighed waste containers, signed manifest/receipt and distinct completed-input certificate; maintain each intermediate custody balance with actual returns/losses separated. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_soil_residue` | `chem` | `soil_residue` | foreground_record | sample ID; moisture/gross kg; contaminant characterization; return/archive/discard decision; original Q; compartment openings/G/D/H/K/closings; route gap | Weighed waste containers, signed manifest/receipt and distinct completed-input certificate; maintain each intermediate custody balance with actual returns/losses separated. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_bio_plate_waste` | `bio` | `bio_plate_waste` | foreground_record | plate IDs; agar/dish/specimen masses; wet kg; hazard; sterilization status; generating Q; openings/G/D/H/K/closing; residue fate | Weighed waste containers, signed manifest/receipt and distinct completed-input certificate; maintain each intermediate custody balance with actual returns/losses separated. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_hypo_rinsate` | `bio` | `hypo_rinsate` | foreground_record | gross kg; residual chlorine/oxidant; pH; organisms/solids; originating Q; openings/G/D/H/K/closings; actual operator/route evidence | Weighed waste containers, signed manifest/receipt and distinct completed-input certificate; maintain each intermediate custody balance with actual returns/losses separated. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_argon_air` | `chem` | `argon_air` | foreground_record | argon inlet/outlet; flow/time; pressure/temperature; exhaust fraction; recovery/return; unused loss fate; uncertainty; original Q | Species-specific gas balance with measured exhaust path; unknown fate retained as explicit gap. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_acid_neutralization` | `settle` | `acid_neutralization` | foreground_record | operator/technology; accepted chemistry; generating cohort/Q; receipt kg; completed input K; treatment date/certificate; S; included transport/reagents/energy; sludge/liquid quantities/destinations; scenario/version | Match actual completion certificate to original waste lot and supplier completed-input inventory; custody receipt alone is insufficient. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_plate_sterilization` | `settle` | `plate_sterilization` | foreground_record | operator; gross loaded kg; biological hazard; cycle/load temperature pressure time; actual validation/completion; generating Q; supplier S/inclusions; residue/condensate fate; pending version | Operator lot certificate and actual cycle/validation evidence matched to completed-input supplier boundary, not shipment mass. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_microwave_draw` | `chem` | `microwave_draw` | foreground_record | serial/configuration; included parts; original N0; finalized history; R or signed V; remaining C; actual d including QA/repeats/idle; prospective revision; retirement beneficiaries; original Q | Actual asset/vessel log and calibrated use counter; a_capacity branches preserve original manufacture and residual responsibility. | Item(s) | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_pfa_liner_draw` | `chem` | `pfa_liner_draw` | foreground_record | serial/configuration; included parts; original N0; finalized history; R or signed V; remaining C; actual d including QA/repeats/idle; prospective revision; retirement beneficiaries; original Q | Actual asset/vessel log and calibrated use counter; a_capacity branches preserve original manufacture and residual responsibility. | Item(s) | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_nitric_vapor` | `chem` | `nitric_vapor` | foreground_record | species identity; exhaust concentration/volume/time; analytical detection; gas temperature/pressure; capture efficiency evidence; captured residue mass/chemistry; operating batch; original Q; uncertainty | Calibrated species sampling and exhaust/capture balance, or validated species-specific operational model; actual capture residue needs its own characterized atomic waste/treatment cards. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_nitrogen_dioxide` | `chem` | `nitrogen_dioxide` | foreground_record | species identity; exhaust concentration/volume/time; analytical detection; gas temperature/pressure; capture efficiency evidence; captured residue mass/chemistry; operating batch; original Q; uncertainty | Calibrated species sampling and exhaust/capture balance, or validated species-specific operational model; actual capture residue needs its own characterized atomic waste/treatment cards. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_chlorine` | `chem` | `chlorine` | foreground_record | species identity; exhaust concentration/volume/time; analytical detection; gas temperature/pressure; capture efficiency evidence; captured residue mass/chemistry; operating batch; original Q; uncertainty | Calibrated species sampling and exhaust/capture balance, or validated species-specific operational model; actual capture residue needs its own characterized atomic waste/treatment cards. | kg | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_reference_service` | `support` | `reference_service` | foreground_record | contract; testing function; matrix/analyte/organism; method; samples/aliquots; quality/detection/uncertainty; QA/blanks/repeats; report acceptance; original Q; period; storage; finite correction deadline; pending scope | Signed scope and completed-report acceptance establish original compatible cohort Q; inventory is normalized once, while fixed reference output is one. | Item(s) | each actual batch/event and stock closure | original contract cohort and finite completion horizon | actual performing laboratory and declared supplier interfaces | per declared reference flow | Calibrations; signed lot/custody/completion evidence; uncertainty; missing fields explicit |
| `cp_correction_event` | `support` | nonexchange finite internal correction event | event register (nonexchange) | event ID; event version; original cohort; original Q; contractual trigger; finite deadline; actual/pending status; actual staff hours; cp_support_power actual MJ; cp_laptop_draw actual d in h; prior matched forecast/version; unmatched pending scope; completion evidence; unique replacement/delta settlement key | Match the contract and actual performing resource logs at cp_support_power and cp_laptop_draw; record actual resource quantities separately from pending scope and preserve their original cohort/Q. This event register is not a supplier exchange or a reference output. | event; h; MJ; Item(s) | each actual/pending event version and completion/settlement | original contract through its finite correction deadline and matched completion | actual performing laboratory (support process) | Allocate actual performing resources to the original cohort; replace only matched forecast once or post one versioned delta using the unique settlement key; retain unmatched pending scope; divide original Q once. The nonexchange event makes no supplier call. | Contract/trigger/deadline; actual staff and cp_support_power/cp_laptop_draw records; event/version history; matched forecast; completion evidence; unique settlement receipt |

Finite internal correction register `cp_correction_event` (nonexchange; process `support`) records event ID/version, original cohort/Q, contractual trigger/deadline, actual staff hours, actual cp_support_power MJ and cp_laptop_draw d, prior matched forecast, pending scope, completion evidence and unique replacement/delta ID at each event. Reconcile through the finite contract horizon at the actual performing laboratory. The event is not a supplier call; retain unmatched duties and normalize actual performing resources once.

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_power` | all electricity rows | kWh=sum(W*h)/1000; MJ=kWh*3.6; allocate causal cohort share before expansion. | meter readings; measured W; hours; all drivers; original Q | allocated native MJ then supplier expansion | ghg-product-2011 |
| `calc_asset` | laptop_draw icp_draw autoclave_draw | Apply a_capacity finite-domain/zero/native/carried branches and prospective C-only revision; preserve original phase history and settle retirement once. | N0; finalized history; R; V; C; d; revision; beneficiaries; original Q | native D or carried D_V and conserved remaining state | ghg-product-2011 |
| `calc_stock` | specific consumables and specimen custody | Opening physical stock+receipts=issue+irreversible unused loss+returns/transfers+closing on one compatible gross/component basis; track manufacture posting separately. Sample receipt=transferred aliquot+return+nonwaste archive+new discard+explicit unresolved fate; do not equate total retained samples with waste. | lot/grade; issue/loss; component fractions; opening histories; custody; original Q | reconciled physical and manufacture ledgers with explicit fate gaps | ghg-product-2011 |
| `calc_custody` | waste and treatment | Apply a_events three opening/new/transfer/completion balances independently. Expand only completed compatible treatment input K/S; replace matched forecast once; retain pending scope and original generating Q. | onsite opening; transit opening; operator opening; G; D; H; K; other movements; S; event version; original Q | actual completed and pending custody states | ghg-product-2011 |
| `calc_result` | one qualified service | Allocate first, expand eligible native inputs q_native/S only, add direct/carried vectors and normalize by original Q once under a_expand; finite internal events link actual resources, not exchanges. | cohort quantities; S; native eligibility; direct/carried vectors; original Q; event versions | one service inventory with disclosed incomplete scope | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_identity` | every actual exchange | Actual chemical/physical grade, supplier boundary, UUID/property/unit support and own process protocol; blank unresolved IDs never imply a match. | original objects and measured supplier records |
| `dq_method` | method strata and quality | Retain actual preparation, quality/detection, controls/blanks/calibration, repeats, failed work, sample storage, report acceptance and uncertainty; no method compliance inference from these inventory cards. | actual method plan/QA records, matrix evidence and reports |
| `dq_complete` | all resources and duties | Reconcile native/carried/posted stocks, physical losses, asset phases, all beneficiaries, direct species and each custody interval. Missing routes, pending duties and uncertain fates remain explicit gaps. | ledgers, event versions and sensitivity with original Q |

### Synthetic arithmetic audit — not default data

All numbers below are synthetic arithmetic, not laboratory settings, recipes, material intensities or default capacities. Original compatible Q=2 completed engagements includes all actual blanks/repeats and failed-work responsibility. A 120 MJ shared electricity pool has causal drivers3 and1, assigning90 MJ here and30 MJ to another actual output cohort, including idle/rework responsibility. With compatible supplier S=10 MJ,90/10=9 supplier references;45 MJ per engagement is reporting only.

For the laptop native manufacture phase N0=1 Item(s), finalized0.4, R=0.6 and C=60 h, prospective revision C=120 h preserves all manufacture history. Actual d=30 h gives D=0.15, R_next=0.45, C_next=90 h. Supplier S=2 Item(s) gives0.075 references;0.4+0.15+0.45=1. In a separate ICP-MS phase N0=1 Item(s), whose entire original manufacture was already expanded, native R=0; original carried vector(100,-10), finalized history(40,-4), remaining V=(60,-6), C=60 h revised to120 h and d=30 h give D_V=(15,-1.5), remaining(45,-4.5), C_next=90 h. The first component is kg fossil CO2 to air and the second is a declared abstract signed indicator Z in unit z; both conserve independently. No manufacturing supplier is called for this carried use. Valid d=0 preserves states even at C=0; positive d at C=0 is blocked until evidenced C-only revision or retirement settlement. As an alternative hypothetical branch, immediate retirement at this checkpoint would allocate R=0.45 and V=(45,-4.5) once to responsible actual outputs, preserving prior history.

The following F continuation instead assumes that the laptop manufacturing phase has not retired at that checkpoint and does not also post the alternative immediate-retirement residual. Finite internal report-correction event F belongs to original Q=2, two scopes forecast12 and8 MJ. First scope actually uses5 staff h,10 MJ via cp_support_power and laptop d=10 h via cp_laptop_draw. From the above native checkpoint this draws0.45*10/90=0.05 Item(s), leaving R=0.40,C=80 h; at S=2,0.025 references. Native conservation0.4+0.15+0.05+0.40=1. Replace only forecast12 by actual10; partial state is10 actual+8 pending=18 MJ. Second scope completes with6 MJ and asset d=0; replace only forecast8. Final F is16 MJ=1.6 references at S=10 MJ,8 MJ per original engagement after one Q division. F is a nonexchange event, not purchased support. Total example electricity90+16=106 MJ gives10.6 supplier references; laptop manufacture gives0.10 references; carried ICP-MS vector(15,-1.5) is added separately, then divide by2 once: electricity5.3 supplier references, laptop0.05 manufacturing references and carried(7.5,-0.75) per engagement. If retired after F, native residual is0.40, not the earlier0.45. Each distinct supplier vector retains its units; unlike quantities are never physically summed.

Synthetic stock/custody test with original Q=2, separate from a chemical reaction:1 kg nitric-acid solution manufacture stage had0.2 kg physically consumed historically and0.8 kg physical opening. Current issue0.5, irreversible unused loss0.1 and closing0.2 kg reconcile0.8=0.5+0.1+0.2. If remaining manufacture is eligible native, issue+loss=0.6 kg expands at compatible S=2 kg to0.3 references, not consumed-only0.25; final manufacture is0.3/2=0.15 supplier references per engagement. If manufacture was already posted, no new calls; if carried, post its preserved allocated vector once. Loss fate is explicitly unresolved, not air. A separately tracked1 kg soil specimen transfers0.1 kg to liquor, returns0.6, archives0.2 as nonwaste and newly discards0.1 kg:1=0.1+0.6+0.2+0.1. This ledger does not assert extraction chemistry or replace method-specific aliquots.

New acid-liquor custody example (Q=2), measured gross generation G=10 kg, no opening: D=7 kg dispatched,H=6 received,K=4 actually completed. Onsite3, transit1, operator pending2 kg each close;3+1+2+4=10. Supplier completed-input S=5 kg gives4/5=0.8 actual references and6 kg separately pending scenario. Next period opens A=3,T=1,O=2, G=0,D=3,H=4,K=6: all three close0, completing cumulative10 kg=2 references, divided original Q=2 once to1 reference per engagement. Material already at operator is not redispatched. Replace matched forecast6 once; do not add full forecast to actual. New generation was10 only once. Neutralization sludge/clarified-liquid quantities and their downstream routes remain unresolved in this arithmetic test; custody closure proves no environmental fate.

Separate inherited waste belongs to Q_old=4, opening A=4,T=1,O=3 kg, G=0. Period1 D=2,H=2,K=4 gives A_close=2,T_close=1,O_close=1;2+1+1+4=8. At completed-input S=2 kg, actual4/2=2 references replaces matched4 of an8 kg forecast, leaving4 pending. Period2 inherits A=2,T=1,O=1; G=0,D=2,H=3,K=4 gives all closing0. Cumulative K=8 kg expands8/2=4 references, divided original Q_old=4 once to1 reference per original engagement. No opening waste is generated again, no received material is redispatched, no new cohort takes this obligation. Biological plate waste uses its own actual steam route and gross-input ledger, never this acid route. Remaining sterilized plastic/agar, condensate, untreated soil, hypochlorite rinsate, lost unused stock and uncharacterized releases are explicit route/fate gaps until actual evidence supplies their separate cards.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `v_scope` | reference and category | Verify ten qualifiers and complete chemical/biological function; excluded93195 and neighboring functions must be explicit, not a single acid or food method as category definition. | `unsd-cpc3-2025` |
| `v_rows` | actual route and exchanges | Every actual material/gas/culture/emission/waste/treatment must be atomic, process-owned and compatible; audit species/grade, protocol fields, supplier S, measurement basis and translated fields. Unsupported identities and routes block completeness; no invented ranges. | `ghg-product-2011` |
| `v_ledgers` | conservation and settlement | Check finite domains before every branch, original manufacture/remaining histories, positive capacity for positive use, C-only revisions, unused loss, each opening custody compartment, old Q and once-only actual/pending replacement. Eligible inputs alone call suppliers; normalize once and retain unresolved fate. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | One compatible qualified testing engagement with full method and pending-scope disclosure |
| allowed_use | Attributional service inventory and compatible upstream input after study-specific review |
| excluded_use | Universal matrix averages, reagent recipes or purity thresholds; clinical advice; automatic method compliance; avoided-impact credits; entire tested-product footprint |
| required_metadata | Ten qualifiers; original Q; method matrix/analyte/organism; suppliers; all asset/stock/custody/event histories; time/place and sources |
| required_quality_disclosure | UUID/property/unit and route gaps; measured uncertainty; pending scenarios; exclusions and incomplete fate evidence |
| update_trigger | Changed matrix/method, supplier boundary, asset capacity, stock loss, custody/treatment completion or finite correction scope |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025, PDF pp.427–429. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification scope/parent/neighbors only; no LCA intensities or chemistry. |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard(2011), printed pp.28,31,36,42,62–63(PDF30,33,38,44,64–65). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General GHG service unit, boundary disclosure and allocation principles. Detailed algorithms/cards are authored candidate policy requiring foreground evidence, not source-prescribed chemistry, lifetimes, treatment legality or complete multi-impact method. |
| epa-3051a-2007 | official_guidance | US EPA SW-846 Method3051A,Revision1 February2007,pp.1–30 (textual context; figure values not adopted). https://www.epa.gov/sites/default/files/2015-12/documents/3051a.pdf | Narrow acid-extraction example: matrix-specific partial extraction and method-dependent preparation/QA. No total-digestion, universal recipe, legal-limit or laboratory compliance claim; no treatment technology authority. |
| fda-bam3-2026 | official_guidance | US FDA BAM Chapter3 Aerobic Plate Count,January2026,PDF pp.1–14. https://www.fda.gov/media/191248/download?attachment= | Narrow food microbial-count route and controls, media/dilution/incubation/sterility and reporting context only; no full-category method, clinical/purity limit or compliance assertion. |
