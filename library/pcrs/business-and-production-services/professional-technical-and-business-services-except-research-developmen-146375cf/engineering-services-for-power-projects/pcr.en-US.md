---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-power-projects
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Engineering services for power projects

## 1. Scope and Applicability

This candidate covers engineering designs, plans, studies and project-specific advice for electricity generation, transmission and distribution across providers. Complete technology strata include coal and other fossil fuels (oil, gas), nuclear, hydro, solar, wind, geothermal and other energy including cogeneration, plus overhead and underground transmission/distribution lines. Examples never restrict technology or provider. The UN source establishes classification meaning only, not lifecycle boundaries, emission factors or design approval.

Assignments can include feasibility, design/system simulation, site investigation, tests, review and finite commissioning support. Include actual contracted site, laboratory, pilot and prototype resources according to responsibility; never automatically inventory the whole client plant. Distinguish independent engineering advice 83310, manufactured-product design 83322, primarily transportation dams 83323, waste-management engineering 83326 and primarily water-supply dams 83327 by actual principal function. The reference is a qualified engineering package, not electrical energy or the client plant lifecycle.

| stratum | Applicability and evidence |
| --- | --- |
| fossil_nuclear | Fossil and nuclear: declare fuel/facility type, design stage, model version and regulatory responsibility; simulated fuel/nuclear materials are not physical inputs. |
| hydro | Hydro: declare hydraulic function, units, catchment and study stage; modeled water flow is not engineering water use. |
| solar_wind_geothermal_other | Solar, wind, geothermal and other: declare technology, site, resource analysis, tests and interfaces; no one-technology default resource recipe. |
| cogeneration | Cogeneration: declare coupled heat/power systems and design responsibility; modeled heat/power outputs are study results, not client co-products to allocate within this service. |
| overhead_underground | Overhead and underground transmission/distribution: declare voltage, line construction, corridor, terminations, protection and interconnection studies; km and transmitted MWh are qualifiers only. |

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-power-projects |
| classification_refs | CPC 3.0 83324 |
| covered_products | Project-specific engineering designs, plans, studies and related advice across all technology strata above |
| excluded_products | Client plant construction/operation products, independent advice and unsupported avoided-impact credits |
| representative_product | One accepted underground distribution-line engineering design/study package; illustrative only |
| production_route | Brief/investigation → analysis/design/simulation → review/rework → accepted delivery → finite follow-up duties |
| market_state | Professional service qualified by brief, version, duties and acceptance criteria |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the defined engineering deliverable package for an identified power project |
| How much | One complete equivalent accepted assignment package |
| How well | Meet brief and specified technical/review acceptance criteria; disclose jurisdiction and actual verification without inferring compliance from classification |
| How long or cycle | Declared assignment interval and enumerated finite follow-up events until completion; no assumed plant or line lifetime |
| reference_flow_link | engineering_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Power-project engineering deliverable package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | project and assignment ID; technology stratum; plant capacity or line voltage/construction/length; new/retrofit state; stage/discipline; brief/version; deliverable list; acceptance evidence/date; interval/location; original equivalent accepted cohort Q; own/supplier scope; actual testing responsibility; finite-event register and gaps |

Declare every qualifier in the data package. Q must be finite positive and count only packages with compatible duties, quality, stage and duration; separate incompatible technologies or explicitly qualify a genuine bundle. Count support proves counting only, not service-flow identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_basis | all inventory rows | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Collect original-cohort native totals; allocate before expansion and finally divide once by original Q; reference output remains 1. |
| electricity_conversion | design_electricity; survey_electricity; test_electricity; followup_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | E_MJ=3.6×E_kWh; W×h/1000 first yields kWh, then multiply3.6; compatible supplier S uses the same energy basis. |
| physical_bases | paper_input; paper_waste; sf6_new; sf6_recovered; sf6_waste; sf6_air | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Keep net, dry, gross-mixture and component bases distinct with measured moisture/composition conversions; rated power or hours cannot establish equipment mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original brief, existing model information, stock and asset histories |
| starting_condition_role | Starting disclosure, never a zero-burden assumption for inherited resources |
| product_classification_scope | Full generation/transmission/distribution engineering category, qualified by actual assignment strata |
| recursive_input_rule | Purchased same-category engineering uses one scope-compatible supplier with duplicated local resources removed; own work uses actual resources without recursively duplicating the same service |
| upstream_dataset_requirement | Verify product, process, geography, technology, time, unit and finite positive reference S; retain boundary and exclusions |
| disclosure | Native inventory, expanded environmental vector, supplier reference, carried history, actual/pending, capital/overhead, client boundary and gaps |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_service | all processes | Include attributable briefing, investigation, design, simulation, review, rework, failure, delivery, finite internal follow-up and waste settlement; disclose capital/office scope. Cards are a conditional starting inventory, not a universal bill. GHG supports general attribution/disclosure only; the explicit capital conservation policy is authored candidate policy. | ghg-product-2011 |
| b_client | client system | Client construction, commercial operation, fuel, nuclear materials, water flow, power/heat output and modeled line losses do not automatically become engineering-service exchanges. Include actual engineer-responsible test resources from records. Separate client studies define their own goal/scope; avoided impacts require separately justified counterfactual/consequence assessment. | ghg-product-2011 |
| b_simulation | design and test | The DOE transmission case supports modeling/data-management activities and study limitations only, not resource factors or individual-line approval. Simulated MWh/fuel are not server energy; collect actual server and meter records. | doe-ntp-study |
| b_events | delivery | Record each finite review/correction/test-support duty in a nonexchange register linked to original Q, performing process/resource protocols, due window and version; separate scenarios/actuals and replace matched forecasts once. Never use asset-life fractions or substitute purchased support sessions for internal work. | ghg-product-2011 |
| b_routes | conditional additions | Add separate concrete cards and performing-process protocols for actual fuels, specimens, cooling-water grades, chemicals, packaging, emissions and other treatment technologies; absence from cards is not proof of absence. Each non-CO2 species needs a specific measured/model basis; unknown fate remains a gap. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| design | Brief, design and system modeling | required | Actual assignment | foreground | Original cohort Q |
| field | Site investigation and visits | conditional | Actual contracted site duties | foreground | Original cohort Q |
| test | Engineering tests and commissioning support | conditional | Actual testing responsibility; SF6 only for actual gas technology | foreground | Original cohort Q |
| delivery | Review, delivery and finite follow-up | required | Package and defined events | foreground | Original cohort Q |
| treatment | Actual route-specific waste treatment | conditional | Operator completion attributable to original generating cohort | foreground | Original generating Q |

### Process: Brief, design and system modeling (`design`)

#### Inputs

##### Product flows

###### Alternating current (`design_electricity`)

Allocated actual design/office electricity, converted from kWh by ×3.6 and divided once by original Q.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Allocated actual design/office electricity, converted from kWh by ×3.6 and divided once by original Q.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_design_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_design_electricity)
  - Upper: max(H_design_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for design_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop workstation (`desktop_asset`)

Only eligible unexpanded manufacture draw under the asset phase ledger; already-posted physical use makes zero new manufacture calls.

- Selected flow: Desktop workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only eligible unexpanded manufacture draw under the asset phase ledger; already-posted physical use makes zero new manufacture calls.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_desktop_asset`
- Sources: `ghg-product-2011`

###### Uncoated chemical-pulp-based office paper (`paper_input`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. This binding applies only to uncoated woodfree graphic paper confirmed by actual specification, never waste paper, packaging or a printed product. Preserve originally declared grammage (including 80 g/m2 where applicable), measured area, sheet count and mass; the UUID does not establish a particular grammage or finished cut-size specification.

Eligible native manufacture of actual paper draws and irreversible unused losses under the stock/manufacture ledger, divided once by original Q; separate posted/carried portions.

- Selected flow: paper, woodfree, uncoated `58075527-56bb-4c6a-a78a-7d1a3f1db2da`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Eligible native manufacture of actual paper draws and irreversible unused losses under the stock/manufacture ledger, divided once by original Q; separate posted/carried portions.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_input`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_input)
  - Upper: max(H_paper_input)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Remote CPU compute service (`cloud_compute`)

Actual compatible configured remote server-hours allocated to assignment; remove local electricity and hardware already included by supplier, then divide once by Q.

- Selected flow: Remote CPU compute service
- Flow property / unit: Service activity / server-hour
- Amount rule: Actual compatible configured remote server-hours allocated to assignment; remove local electricity and hardware already included by supplier, then divide once by Q.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_cloud_compute`
- Sources: `doe-ntp-study`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_compute)
  - Upper: max(H_cloud_compute)
  - Unit: server-hour
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### District heat delivered at building inlet (`district_heat`)

Actual metered physical heat supplied to engineering premises, allocated before expansion and divided once by Q.

- Selected flow: District heat delivered at building inlet
- Flow property / unit: Energy / MJ
- Amount rule: Actual metered physical heat supplied to engineering premises, allocated before expansion and divided once by Q.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_district_heat`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_district_heat)
  - Upper: max(H_district_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for district_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Potable municipal tap water (`tap_water`)

Metered potable municipal water attributable to service premises divided once by Q; no mass conversion without measured density and conditions.

- Selected flow: Potable municipal tap water
- Flow property / unit: Volume / m3
- Amount rule: Metered potable municipal water attributable to service premises divided once by Q; no mass conversion without measured density and conditions.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_tap_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tap_water)
  - Upper: max(H_tap_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for tap_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Site investigation and visits (`field`)

#### Inputs

##### Product flows

###### Alternating current (`survey_electricity`)

Actual survey/instrument electricity ×3.6 from kWh, allocated and divided once by Q; exclude electricity already inside a hired survey service.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual survey/instrument electricity ×3.6 from kWh, allocated and divided once by Q; exclude electricity already inside a hired survey service.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_survey_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_survey_electricity)
  - Upper: max(H_survey_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for survey_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger rail transport service (`rail_travel`)

Actual engineering passenger distance, including attributable return/failed visits, divided once by Q.

- Selected flow: Passenger rail transport service
- Flow property / unit: Service activity / passenger-km
- Amount rule: Actual engineering passenger distance, including attributable return/failed visits, divided once by Q.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rail_travel`
- Sources: `ghg-product-2011`

###### Occupied hotel room-night service (`hotel_stay`)

Actual occupied room-nights attributable to site duties, divided once by Q.

- Selected flow: Occupied hotel room-night service
- Flow property / unit: Service activity / room-night
- Amount rule: Actual occupied room-nights attributable to site duties, divided once by Q.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hotel_stay`
- Sources: `ghg-product-2011`

###### Portable electrical power analyzer (`analyzer_asset`)

Only eligible native manufacture draw under the asset phase ledger; hired instrument service must not duplicate ownership manufacture.

- Selected flow: Portable electrical power analyzer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only eligible native manufacture draw under the asset phase ledger; hired instrument service must not duplicate ownership manufacture.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_analyzer_asset`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_analyzer_asset)
  - Upper: max(H_analyzer_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for analyzer_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Engineering tests and commissioning support (`test`)

#### Inputs

##### Product flows

###### Alternating current (`test_electricity`)

Actual engineering test/commissioning electricity only ×3.6 from kWh, allocated and divided once by original Q; client commercial operation is separate.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual engineering test/commissioning electricity only ×3.6 from kWh, allocated and divided once by original Q; client commercial operation is separate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_test_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_test_electricity)
  - Upper: max(H_test_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for test_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Newly manufactured sulphur hexafluoride gas (`sf6_new`)

Conditional on actual SF6-insulated equipment testing under engineer responsibility; record only eligible new-gas manufacture stock draw, divided once by Q.

- Selected flow: Newly manufactured sulphur hexafluoride gas
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional on actual SF6-insulated equipment testing under engineer responsibility; record only eligible new-gas manufacture stock draw, divided once by Q.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sf6_new`
- Sources: `ghg-product-2011`

###### Recovered sulphur hexafluoride gas (`sf6_recovered`)

Record only recovered gas crossing the declared process boundary; internal paired recovery is a nonexchange transfer. No new virgin-gas manufacture call; compatible recovery service burden only if not already included.

- Selected flow: Recovered sulphur hexafluoride gas
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Record only recovered gas crossing the declared process boundary; internal paired recovery is a nonexchange transfer. No new virgin-gas manufacture call; compatible recovery service burden only if not already included.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sf6_recovered`
- Sources: `ghg-product-2011`

#### Outputs

##### Waste flows

###### Contaminated sulphur hexafluoride gas waste (`sf6_waste`)

Conditional actual contaminated gas generated, separately tracked through storage, dispatch, receipt and completed recovery; generation makes zero supplier calls.

- Selected flow: Contaminated sulphur hexafluoride gas waste
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional actual contaminated gas generated, separately tracked through storage, dispatch, receipt and completed recovery; generation makes zero supplier calls.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sf6_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sf6_waste)
  - Upper: max(H_sf6_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sf6_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Sulphur hexafluoride, air (`sf6_air`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Actual evidenced SF6 emission to air divided once by original Q; exclude recovered, retained, waste and unknown compartments.

- Selected flow: sulphur hexafluoride `fe0acd60-3ddc-11dd-ac51-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual evidenced SF6 emission to air divided once by original Q; exclude recovered, retained, waste and unknown compartments.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sf6_air`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sf6_air)
  - Upper: max(H_sf6_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sf6_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Review, delivery and finite follow-up (`delivery`)

#### Inputs

##### Product flows

###### Alternating current (`followup_electricity`)

Actual internal review/correction/support-event electricity, converted by ×3.6 from kWh, attributed to original package Q and replacing matched forecast once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual internal review/correction/support-event electricity, converted by ×3.6 from kWh, attributed to original package Q and replacing matched forecast once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_followup_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Power-project engineering deliverable package (`engineering_output`)

1 Item(s)

- Selected flow: Power-project engineering deliverable package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_engineering_output`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Discarded uncoated chemical-pulp-based office paper (`paper_waste`)

Actual waste generated from use or irreversible unused loss, divided once by original generating Q; zero upstream supplier calls from this output.

- Selected flow: Discarded uncoated chemical-pulp-based office paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual waste generated from use or irreversible unused loss, divided once by original generating Q; zero upstream supplier calls from this output.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Actual route-specific waste treatment (`treatment`)

#### Inputs

##### Product flows

###### Completed source-separated office-paper repulping service (`paper_repulping`)

Only actual completed dry-paper input through documented sorting, repulping and separation to recovered pulp/rejects at supplier gate; divide by original generating Q. Compatible S is completed dry-paper kg, not custody receipt.

- Selected flow: Completed source-separated office-paper repulping service
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only actual completed dry-paper input through documented sorting, repulping and separation to recovered pulp/rejects at supplier gate; divide by original generating Q. Compatible S is completed dry-paper kg, not custody receipt.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper_repulping`
- Sources: `ghg-product-2011`

###### Completed contaminated-SF6 purification and recovery service (`sf6_recovery`)

Only actual completed gross contaminated-gas input through documented filtration, drying, separation and recovered-gas certification; compatible S matches inlet composition and completed gross kg. Final contaminant disposal beyond the supplier gate remains a separate evidenced route.

- Selected flow: Completed contaminated-SF6 purification and recovery service
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only actual completed gross contaminated-gas input through documented filtration, drying, separation and recovered-gas certification; compatible S matches inlet composition and completed gross kg. Final contaminant disposal beyond the supplier gate remains a separate evidenced route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_sf6_recovery`
- Sources: `ghg-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_pool | shared resources | Subdivide/directly attribute first; allocate positive shared pools with finite nonnegative drivers and finite positive denominator. Known-zero pools bypass division; unknown is not zero. Include failure/rework/idle beneficiaries; a failed project cannot be the final zero-output burden sink—transfer by evidenced responsibility to actual output cohorts or disclose an unresolved gap. | ghg-product-2011 |
| a_expansion | eligible upstream inputs | Only eligible unexpanded upstream product/service INPUTS can multiply a supplier environmental vector by q_native/S, with finite positive compatible supplier reference S. Allocate in native units first and divide once by original Q last. Elementary emissions and waste-generation OUTPUTS make zero supplier calls; actual treatment is a separate route input. Post already-expanded carried vectors directly once, never re-expand them as physical quantities. | ghg-product-2011 |
| a_assets | reusable assets | Each manufacturing stage/portion is exclusively finalized, unexpanded native-eligible, or already-expanded carried vector. Preserve original N0, phase histories, R, carried vector V, C, d, beneficiaries and retirement responsibility; V is distinct from supplier reference S. Before EVERY branch validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C and reconciled histories; each V component must be finite and may be signed. Valid d=0 posts zero draw without division, preserving R,V,C and history, including C=0 with remaining burden; zero use alone requires no revision or retirement. Positive use requires C>0. For an eligible native portion exclusively draw D=R*d/C and set R_next=R-D; for an already-expanded carried portion exclusively draw D_V=V*d/C and set V_next=V-D_V, component by component. Either positive-use branch records C_next=C-d. A known zero native burden or all-zero carried vector bypasses burden division while still decrementing capacity for valid positive use; validation precedes this bypass. If positive use cannot be supported by remaining capacity, block the draw until an evidenced prospective revision or retirement settlement, without rewriting history. Preserve original-stage and signed-vector conservation and allocate actual retirement residual to responsible beneficiaries. | ghg-product-2011 |
| a_stock | consumable stocks | Manufacture already posted is not historical physical consumption; opening stock=original receipts+additions−historical physical consumption−historical physical loss. Preserve posted/native/carried manufacture by portion; posted physical movements make zero new manufacturing calls. Unexpanded manufacture of irreversible unused loss must reach responsible cohorts. | ghg-product-2011 |
| a_treatment | waste and recovery | Separate generation, storage, dispatch, receipt, actual completion and pending scenarios. Currently treating historically stored waste is allowed while preserving original generating Q/responsibility. Actuals replace matched forecasts or post a versioned delta once. Current treatment operations do not acquire durable asset-life shares. Match specific technology and completed-input S; retain recovered outputs, residues, species emissions and unresolved downstream scope without default credits. | ghg-product-2011 |

These detailed allocation/stock/asset/event rules are explicit authored candidate policy. The read GHG source supports general functional-unit, attribution, disclosure and subdivision/justified-allocation principles, not these category-specific algorithms.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_design_electricity | design | design_electricity | Foreground records and historical ledgers | meter ID; start/end readings; interval; workstation/server inclusion; shared drivers; failed/idle beneficiaries; original cohort Q; supplier coverage | Read calibrated electricity meters or measured W×h/1000; reconcile office total and supplier-covered consumption. | MJ | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_desktop_asset | design | desktop_asset | Foreground records and historical ledgers | asset ID; CPU model/count; RAM capacity; storage type/capacity; GPU; display/peripheral inclusions; original native N0; posted history; R; C; d; revision/retirement beneficiaries; vector status | Match serial/configuration and acquisition records; read actual use logs and approved prospective remaining-capacity estimates, retaining every earlier phase. | Item(s) | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_paper_input | design | paper_input | Foreground records and historical ledgers | paper grade; dry/net basis; N0; prior physically consumed mass; prior manufacture posted mass; opening stock; receipts; issues; unused losses and fate; closing stock; portion state; original Q | Weigh grade-specific stock and issued sheets with calibrated scales or verified count×measured sheet mass; reconcile stock and burden histories separately. | kg | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_cloud_compute | design | cloud_compute | Foreground records and historical ledgers | job ID; CPU architecture/core reservation; RAM; storage; GPU exclusion/inclusion; start/end; allocated server fraction; region; supplier energy/capital/network scope; S | Read provider job and billing logs, not simulated plant operating hours; convert seconds/3600 and apply verified fractional reservation. | server-hour | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_district_heat | design | district_heat | Foreground records and historical ledgers | heat-meter ID; readings; interval; supply/return conditions; physical heat-network conveyance boundary; supplier included losses; building drivers; Q | Read calibrated heat meter and supplier declared delivery boundary; do not invent a heat-loss factor. | MJ | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_tap_water | design | tap_water | Foreground records and historical ledgers | water grade; calibrated water-meter ID; start/end; leaks; interval; shared drivers; supplier boundary; Q | Use water meters and invoices for the actual potable grade, separating process water and wastewater. | m3 | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_survey_electricity | field | survey_electricity | Foreground records and historical ledgers | instrument ID; charger/meter; start/end; W; energized hours; battery start/end energy; site/project; excluded supplier resources; Q | Meter instruments/chargers and reconcile battery storage; do not use designed line electricity throughput. | MJ | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_rail_travel | field | rail_travel | Foreground records and historical ledgers | ticket; actual itinerary; travel date; passenger count; distance; mode/class; reason; cancelled journeys; supplier scope; Q | Reconcile completed journey evidence and passenger×distance; a cancelled ticket alone proves no travel. | passenger-km | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_hotel_stay | field | hotel_stay | Foreground records and historical ledgers | hotel/location; room count; check-in/out; occupants; night allocation; cancellation; actual standby capacity evidence; supplier inclusions; Q | Read occupancy folios and trip records; cancellation fees do not establish occupancy; evidenced reserved-capacity duties require a distinct compatible card. | room-night | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_analyzer_asset | field | analyzer_asset | Foreground records and historical ledgers | serial; voltage/current channels; sensors/accessories; calibration; N0; manufacture stage status; R; C; d; deployment/idle/failure logs; prospective revisions; retirement responsibility | Read item-specific asset and calibrated deployment records, with remaining service capacity in compatible instrument-hours; do not infer analyzer mass. | Item(s) | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_test_electricity | test | test_electricity | Foreground records and historical ledgers | test ID; responsibility; client/engineer meter split; import/export readings; energized duration; test plan; event version; original Q; supplier-covered test scope | Use metered engineer-responsible test boundaries and reconcile imports, export and recirculation separately; modeled generator output is not measured service electricity. | MJ | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_sf6_new | test | sf6_new | Foreground records and historical ledgers | chemical purity; cylinder tare/gross; lot; virgin unused U; circuit C; recovered Rg; paired charges/recovery/returns; opening/closing; prior-posted manufacture; native manufacture remaining; Q | Weigh identified compartments with calibrated balances and leak-test records; maintain stock_ledger separately from actual gas fates. | kg | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_sf6_recovered | test | sf6_recovered | Foreground records and historical ledgers | origin lot; recovered purity; donor/recipient compartments; paired transfer IDs; mass; original manufacture posted/carried state; recovery service inclusion; Q | Verify recovered-gas certificates and matched weighed transfers; preserve carried vector directly and never reinterpret recovered charge as new production. | kg | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_sf6_waste | test | sf6_waste | Foreground records and historical ledgers | gross mixture mass; SF6 fraction; contaminants; lot; original generating cohort Q; container/custodian; generation/storage/dispatch/receipt/completion dates; unknown fate | Weigh closed cylinders, sample composition and retain custody records; component mass cannot substitute for gross waste-input basis. | kg | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_sf6_air | test | sf6_air | Foreground records and historical ledgers | species; air compartment; leak monitoring/measurement; instrument calibration; time; all U/C/Rg opening/inflow/outflow/closing; measurement uncertainty; unknown/non-air fate; Q | Use species-specific calibrated leak measurement or a validated compartment model with evidenced fates; unexplained residual is a gap, not automatically air. | kg | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_engineering_output | delivery | engineering_output | Foreground records and historical ledgers | assignment ID; technology stratum; capacity/voltage/site/line descriptors; stage; brief; deliverable/version; acceptance/date; equivalent accepted count Q; finite event IDs and closure | Count accepted equivalent complete assignments against signed evidence; count revision files as part of original package rather than new outputs. | Item(s) | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_followup_electricity | delivery | followup_electricity | Foreground records and historical ledgers | event ID; original cohort Q; finite duty/due window; performing staff/process; meter/job logs; actual subtotal; pending remainder; scenario version; matched replacement IDs | Link nonexchange event register to actual performing electricity records, excluding purchased support overlap; reconcile partial then final versions. | MJ | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_paper_waste | delivery | paper_waste | Foreground records and historical ledgers | grade; measured dry/gross basis; consumed versus unused loss; original stock lot and Q; generation; stored mass; dispatch; receipt; completed route; pending amount | Weigh segregated paper and reconcile stock withdrawals to waste/nonwaste uses; retain original responsibility even when treatment occurs later. | kg | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_paper_repulping | treatment | paper_repulping | Foreground records and historical ledgers | original waste lot/Q; dry-paper input; moisture; dispatch/receipt/completed masses; completion certificate; technology; process water; pulp/reject output masses; supplier included energy; S; downstream unresolved routes; scenario/version | Use operator completion and dry-basis mass/technology records; document separated outputs without default yield/credit. Retain downstream reject-treatment gaps if not included. | kg | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |
| cp_sf6_recovery | treatment | sf6_recovery | Foreground records and historical ledgers | original waste lot/Q; gross mixture/component masses; inlet composition; operator technology; generation/storage/dispatch/receipt/completion; recovered gas purity/mass; captured contaminant mass; air measurement; S; included stages; pending versions | Verify operator-specific completion, component/gross balances and destinations; no universal recovery yield or disposal assumption. Returned recovered gas receives no new virgin manufacture. | kg | Each event and period reconciliation | Complete assignment and original-cohort duties | Actual performing site and stated supplier boundary | per reference flow | Original records, calibration, responsibility/version matching and gaps |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| native_allocation | all inventory rows | Positive pool X: X_i=X×w_i/sum(w); conserve total and settle failure/idle responsibility before expansion. | X; w; original Q | allocated native quantities | ghg-product-2011 |
| supplier_expansion | eligible product inputs | Environmental cohort vector B_i=sum((q_native/S)×U_supplier)+B_carried+B_direct; final B_i/Q. U_supplier is the vector for known S, distinct from asset N0 and R. | q_native; S; U_supplier; B_carried; B_direct; Q | one normalized vector | ghg-product-2011 |
| asset_ledger | desktop_asset; analyzer_asset | Before every branch validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled histories and finite signed V components under a_assets. Valid d=0: D=0 or D_V=0 without division; R_next=R, V_next=V, C_next=C, histories unchanged, even C=0 with remaining burden and no forced revision/retirement. Positive use requires C>0: mutually exclusive native D=R*d/C, R_next=R-D, or carried D_V=V*d/C, V_next=V-D_V; either has C_next=C-d. Known zero burden bypasses burden division but still records C-d for valid positive use. Retain original N0/histories, distinct supplier S, component conservation and responsibility for actual retirement residual. | N0; R; V; C; d; histories; beneficiaries | native draw or carried-vector draw | ghg-product-2011 |
| stock_ledger | paper_input; sf6_new; sf6_recovered | Physical opening+receipts=use+returns/recovery transfers+waste+evidenced emissions+closing+unresolved difference; paired internal transfers cancel and unknown is not air. Manufacture portions conserve separately and expand once. | compartment quantities; manufacture states; fates | physical and manufacturing ledgers | ghg-product-2011 |
| event_settlement | followup_electricity; paper_repulping; sf6_recovery | Original Q remains fixed; retain partial actual and pending forecast separately; final actual replaces matched forecast or posts a versioned delta once, never actual plus old complete forecast. | event ID; original Q; scenario/actual versions | actual result and pending disclosure | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity | all rows | Verify flow/property/unit-group identities separately; leave unsupported UUIDs blank without inferring by name or unit. | Full official objects/integrity chain and package qualifiers |
| coverage | all processes | Screen each technology and actual duty; missing routes/components/supplier scope, unknown fates and indefinite duties remain gaps, never zeros. | Brief, process/supplier inventory and unresolved register |
| records | all protocols | Every required operand must trace to actual records; synthetic examples are never defaults. | Calibration, ledgers and version records |

### Synthetic accounting examples (not empirical values or defaults)

All examples are independent synthetic tests. a and b are explicitly declared abstract environmental vector component units, not real impact categories. A has Q=2 compatible packages, B has Q=1.

A measured shared100 kWh pool has drivers A:B:failed F=6:2:2, initially60/20/20 kWh. Evidenced F responsibility transfers3:1 to A/B, yielding75/25 kWh and conserving100. A finite internal review event E links actual performing meters through cp_followup_electricity: initial scenario10 kWh; partial version actual4 plus pending forecast6, never plus old10; final actual9 replaces10 (add actual5 to partial and cancel pending6). Final A84/B25 totals109 kWh. A=302.4 MJ; supplier S=7.2 MJ (2 kWh), U_supplier=(1a), gives42 calls and42a, then21a/package and151.2 MJ/package. B=90 MJ,12.5 calls,12.5a; total54.5 calls matches109 kWh. A measured250W for4h=1 kWh=3.6 MJ. This event uses internal electricity, no invented purchased support; partial results disclose pending scope.

Independent analyzer manufacture ledger N0=R=1 Item(s), C=100 instrument-hours: A draws d20 giving0.2, leaving R0.8/C80. An evidenced prospective revision changes only remaining C to160; A draws40 giving0.2, leaving R0.6/C120 without changing earlier0.2. Retirement settles unused0.6 by evidenced A:B=3:1, giving0.45/0.15; final A0.85/B0.15 conserves original1. Compatible manufacturing supplier S=2 Item(s), vector(10a,-2b): A calls0.425 times, then Q2 gives(2.125a,-0.425b)/package; B calls0.075 yielding(0.75a,-0.15b); total(5a,-1b). No arbitrary item mass is introduced.

Independent desktop already-expanded original vector(10a,-2b), finalized history(4a,-0.8b), remaining(6a,-1.2b), C60h: A draws20 yielding(2a,-0.4b), leaving(4a,-0.8b)/C40; B takes all retirement residual. History+A+B=(10a,-2b), zero new manufacturing calls; A/Q2=(1a,-0.2b)/package. Every branch still validates finite nonnegative C,d and0<=d<=C first.

Independent paper stock originally10 kg has historically physically consumed3 kg but manufacture already posted4 kg. Opening physical7 kg=posted-unused1+unexpanded native6. A consumes native2, B native1, posted-unused1 suffers irreversible loss, closing usable native3:7=2+1+1+3. New current manufacture calls only native3/S; at S=5kg this is0.6 total calls. A2kg/Q2=1kg and0.2 calls/package; B1kg/Q1=1kg and0.2 calls/package (A cohort0.4 and B cohort0.2 calls). The1 kg unused loss makes0 new manufacturing calls because its manufacture is already posted to original H, Q_H=1; retain H history. Remaining3 kg retains native future manufacturing responsibility and is not finalized. Suppose the1 kg loss is evidenced paper waste, not air: original H retains treatment responsibility. Dispatch/receipt1 does not establish completion: partial completed0.6/pending0.4; compatible S=2 dry-paper kg gives actual0.3 calls and separately pending0.2 forecast. Final completed1 replaces the partial/pending state with total actual0.5 calls, never0.3+0.5. Supplier vector includes actual repulping resources, without duplicating local water/electricity. Synthetic partial process0.6 dry paper+1 water=1.4 wet pulp+0.2 wet rejects; final1 dry paper+2 water=2.7 wet pulp+0.3 wet rejects. Reject downstream fate lacks evidence and remains an explicit scope gap; mass closure does not prove fate completeness or a recovery credit.

Independent SF6 physical example: unused virgin U opening1, circuit C opening0.2, recovered Rg opening0 kg; new supply0.5. Transfer U→C0.4; species-measured air0.01, C→Rg recovery0.5; closing U1.1/C0.09/Rg0.5.1+0.2+0.5=1.1+0.09+0.5+0.01=1.7kg; internal transfers cancel. Evidence specifies manufacture of opening U1 and circuit0.2 already posted; of new lot0.5 only0.4 is drawn and expanded once, unused0.1 retains native manufacture responsibility; recovered0.5 acquires no new virgin manufacture. This example belongs to A/Q2: native new-gas manufacture0.4kg with compatible S=2kg and vector4a gives cohort0.2 calls/0.8a and0.1 calls/0.4a per package; direct air emission0.005kg/package makes zero supplier calls. No contaminated gas waste is generated in this example; actual gas technology still requires verification and air fate is not inferred from a mass residual.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | all rows | Verify qualifiers, finite positive Q, fixed output1 and bilingual units/protocols; never average incompatible packages. | ghg-product-2011 |
| v_conservation | all ledgers | Reconcile shared pools, failure responsibility, asset phases, physical/manufacture stock histories, signed vectors, compatible S and single expansion/normalization; over-capacity, unknown or negative physical states block completeness. | ghg-product-2011 |
| v_completion | treatment and events | Receipt is not completed treatment; verify original generating Q, specific routes, actual/pending versions, performing follow-up resources, gas compartments and fates; report skipped/unknown scope without treating structural checks as scientific approval. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Qualified engineering-service foreground inventory |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Service input matching stated technology/stage/duties with explicit boundary compatibility |
| excluded_use | Unqualified per-MWh electricity factor; whole client plant LCA; default savings credits; universal average across incompatible technologies/duties |
| required_metadata | All qualifiers, Q, historical ledgers, supplier S/inclusions, event versions and sources |
| required_quality_disclosure | Unresolved UUIDs, pending duties/scenarios, exclusions, route/fate gaps and actual representativeness |
| update_trigger | Changed duties, technology, acceptance, event completion, supplier, stock/asset revisions or evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes (30June2025), PDF421–425. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Engineering parent, full83324 technology scope and adjacent exclusions only; no LCA algorithms |
| ghg-product-2011 | official_guidance | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), PDF30,33,38,44,64–65 (printed28,31,36,42,62–63). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General functional service unit, boundary/exclusion disclosure, subdivision and justified-allocation principles; no resource factors or authored ledger algorithms |
| doe-ntp-study | official_guidance | US DOE, National Transmission Planning Study, original web article and FAQ, snapshot2026-12-07. https://www.energy.gov/oe/national-transmission-planning-study-0 | US transmission-planning simulation/data-management case and study limits only; not universal engineering recipe or project approval |
