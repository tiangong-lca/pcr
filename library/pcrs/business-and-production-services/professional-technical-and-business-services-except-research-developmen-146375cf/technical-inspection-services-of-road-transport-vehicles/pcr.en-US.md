---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.technical-inspection-services-of-road-transport-vehicles
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Technical inspection services of road transport vehicles

## 1. Scope and Applicability

This PCR covers periodic technical inspection of road vehicles across brands: automobiles, motorcycles, buses, light/heavy lorries, trucks and other road transport vehicles. Stratify by vehicle class, propulsion, inspection scheme/version, initial or included retest scope and onsite/mobile route; aggregate only functionally and qualitatively compatible episodes. A valid failed technical verdict still provides inspection service; repair and insurance damage assessment do not. Exemplar cards do not limit the UN category. UN supports classification identity only; the GHG source supports general functional-unit, boundary-disclosure and allocation principles only. Specific resource choices, asset/stock ledgers and event settlement equations here are authored candidate policies requiring review, not source-mandated industry lives, legal limits or observed intensities.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.technical-inspection-services-of-road-transport-vehicles |
| classification_refs | CPC 3.0 83444 |
| covered_products | Periodic roadworthiness inspection across road vehicle classes and finite included follow-up |
| excluded_products | Insurance damage assessment; maintenance/repair; vehicle production; separate design-performance testing; non-road ship/aircraft certification |
| representative_product | One periodic inspection of one vehicle under the declared scheme with traceable report; no brand restriction |
| production_route | Registration/scheme confirmation → actual functional tests → verdict/report → finite included follow-up; assets and waste follow relevant stages |
| market_state | Completed traceable service including its declared finite duties; not sale of a passed vehicle |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Inspect one road vehicle under the declared periodic scheme and deliver documented findings |
| How much | 1 completed inspection episode |
| How well | Declared scheme/contract test scope, methods, calibrated equipment and technical verdict, including valid failed verdicts |
| How long or cycle | Registration through report and declared finite follow-up completion; record contract deadline, not vehicle useful life or statutory inspection interval |
| reference_flow_link | inspection_episode |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed periodic road vehicle technical inspection episode |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | vehicle class; propulsion and fuel; inspection scheme and version; geography and dates; test scope and methods; station or mobile route; verdict and report acceptance; finite follow-up scope and deadline; original cohort Q; asset manufacture and waste-treatment boundaries |

Declare every required qualifier in data-package metadata, process notes or equivalent fields. Count support does not establish service product-flow identity; its UUID is unverified.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | inspection_episode | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Original collection cohort Q is finite positive; output reference is 1 Item(s). Attribute resources to cohort before expansion, then divide by Q once. |
| m_energy | admin_electricity; inspection_electricity; followup_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Meter kWh times 3.6 gives MJ; W*h/1000 gives kWh, then multiply 3.6. Energy unit of the electricity UUID does not determine supply technology. |
| m_supplier | all inventory rows | Compatible physical property | native unit | Record unit and boundary of every supplier S; L-to-kg needs measured density at stated temperature, item-to-kg needs measured mass of the same complete configuration. Unit compatibility does not establish flow identity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Record station, inspected vehicles, stock and each asset original manufacture stage, available capacity and responsible cohorts; no default all-new start |
| starting_condition_role | Foreground collection and historical-burden separation basis |
| product_classification_scope | Full semantic UN CPC 3.0 83444 scope; classification sets no LCA quantities |
| recursive_input_rule | Expand actually purchased same-category inspection on compatible supplier reference, replacing overlapping internal resources |
| upstream_dataset_requirement | Each input requires compatible chemistry, configuration, geography, period, unit and boundary; disclose missing or incompatible supply |
| disclosure | Disclose opening states, historic manufacture, original Q, actual/scenario versions, supplier inclusions, exclusions and unknown fates |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | all processes | Cover periodic inspection across automobiles, motorcycles, buses, lorries, trucks and other road vehicles, all brands and propulsion systems. Include actual identification, safety/function and environmental checks required by the declared scheme; do not infer a universal checklist, legal limit or frequency. Exclude insurance damage assessment, maintenance and repair; a repair part does not become an inspection input because repair follows failure. | un-cpc-3-2025 |
| b_lifecycle | all processes | Collect attributable upstream supplies, installed asset manufacture and installation, test fuel/energy and direct emissions, reporting, finite included duties and actual waste treatment. This candidate includes attributable capital and facility support explicitly; the GHG source does not mandate that inclusion. Separate client vehicle manufacture, ordinary driving, subsequent repairs and accident-avoidance claims; any broader vehicle study requires its own goal/scope method and any avoided-impact claim a justified counterfactual. | ghg-product-2011 |
| b_routes | all inventory rows | Cards are specific exemplars, never a category limit or universal recipe. Select by actual scheme, vehicle class, propulsion, onsite/mobile method and equipment: visual/OBD and mechanical inspection may coexist; combustion checks require actual test fuel and species, electric vehicles do not inherit diesel rows. Add separate atomic cards and performing protocols for each actual gasoline, LPG, calibration mixture, water grade, heat, cleaning chemical, mobile travel, refrigerant, particulate emission, other waste and treatment technology before data qualification. Absent means evidenced zero; unknown remains a route or data gap. | ghg-product-2011 |
| b_recursive | upstream inputs | For an actually purchased same-category inspection, retain supplier boundary, reference S and cohort linkage; substitute that supplier coverage for overlapping internal resources. No infinite recursive restatement, duplicate upstream expansion or automatic universal supplier selection. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_admin | Registration, report and site support | required | Actual contract and resource evidence | Foreground resources and responsibility | per reference flow; original cohort Q |
| p_inspect | Periodic technical inspection | required | Actual contract and resource evidence | Foreground resources and responsibility | per reference flow; original cohort Q |
| p_assets | Reusable inspection assets | required | Actual contract and resource evidence | Foreground resources and responsibility | per reference flow; original cohort Q |
| p_followup | Finite included follow-up | conditional | Actual contract and resource evidence | Foreground resources and responsibility | per reference flow; original cohort Q |
| p_residual | Waste custody and actual treatment | conditional | Actual contract and resource evidence | Foreground resources and responsibility | per reference flow; original cohort Q |

### Process: Registration, report and site support (`p_admin`)

#### Inputs

##### Product flows

###### Alternating current (`admin_electricity`)

Mandatory quantity determination: Allocated registration, report and facility-support electricity from cp_admin_energy; apply calc_energy and calc_total.

Allocated registration, report and facility-support electricity from cp_admin_energy; apply calc_energy and calc_total.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_admin_energy`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_admin_electricity)
  - Upper: max(H_admin_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for admin_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated A4 chemical-pulp-based printing paper (`report_paper`)

Mandatory quantity determination: Eligible unexpanded paper manufacture from cp_paper: consumed plus irreversibly lost unused stock; exclude manufacture already posted or carried, apply calc_stock and calc_total. Electronic-only records justify zero physical paper.

Eligible unexpanded paper manufacture from cp_paper: consumed plus irreversibly lost unused stock; exclude manufacture already posted or carried, apply calc_stock and calc_total. Electronic-only records justify zero physical paper.

- Selected flow: Uncoated A4 chemical-pulp-based printing paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`

### Process: Periodic technical inspection (`p_inspect`)

#### Inputs

##### Product flows

###### Alternating current (`inspection_electricity`)

Mandatory quantity determination: Metered test-lane motors, lifts, analyzers and evidenced vehicle charging attributable to inspection; cp_lane_energy, calc_energy, calc_total. Never add vehicle charging already included in a purchased inspection input.

Metered test-lane motors, lifts, analyzers and evidenced vehicle charging attributable to inspection; cp_lane_energy, calc_energy, calc_total. Never add vehicle charging already included in a purchased inspection input.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_lane_energy`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_inspection_electricity)
  - Upper: max(H_inspection_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for inspection_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### EN 590 automotive diesel fuel (`diesel_supply`)

Mandatory quantity determination: Conditional actual EN 590 diesel used by the inspected vehicle during warm-up, roller testing and necessary onsite movement, plus eligible irreversible unused diesel loss; cp_diesel and calc_stock. Customer ownership does not remove incremental test consumption. Other fuels require distinct cards.

Conditional actual EN 590 diesel used by the inspected vehicle during warm-up, roller testing and necessary onsite movement, plus eligible irreversible unused diesel loss; cp_diesel and calc_stock. Customer ownership does not remove incremental test consumption. Other fuels require distinct cards.

- Selected flow: EN 590 automotive diesel fuel
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_diesel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_supply)
  - Upper: max(H_diesel_supply)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_supply
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dry nitrogen gas, purity 99.999 percent (`zero_nitrogen`)

Mandatory quantity determination: Conditional analyzer zeroing with this documented grade only; actual new gas draw and irreversible unused loss from cylinder balance in cp_nitrogen; calc_stock. Cylinder shell is a separate reusable asset, not this gas flow. Other grades or calibration mixtures need their own cards.

Conditional analyzer zeroing with this documented grade only; actual new gas draw and irreversible unused loss from cylinder balance in cp_nitrogen; calc_stock. Cylinder shell is a separate reusable asset, not this gas flow. Other grades or calibration mixtures need their own cards.

- Selected flow: Dry nitrogen gas, purity 99.999 percent
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_nitrogen`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Completed periodic road vehicle technical inspection episode (`inspection_episode`)

1 Item(s) per reference flow; cp_episode links original cohort Q to one attributable completed documented inspection, including valid failed technical verdicts and the declared finite contractual follow-up duty. A passed vehicle is not the output definition.

- Selected flow: Completed periodic road vehicle technical inspection episode
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_episode`
- Sources: `ghg-product-2011`

##### Elementary flows

###### Carbon dioxide, fossil, to air (`inspection_co2`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Mandatory quantity determination: Actual test combustion only and fossil-origin attribution requires evidence: multiply measured total CO2 by validated emitted-CO2 fossil-origin fraction x_CO2_fossil, or calculate m_combusted*f_C_fossil*g_fossil_to_CO2*44/12, where f_C_fossil is kg fossil carbon per kg combusted fuel and g_fossil_to_CO2 is the share of that fossil carbon reaching CO2. Reconcile origin-separated carbon in CO and other fates under cp_exhaust and calc_species. EN 590 naming never proves all-fossil carbon and no biogenic blend default applies. Actual biogenic CO2 requires a separate atomic flow and identity, otherwise an explicit route/identity gap; unknown origin cannot be assigned fossil. Fuel upstream manufacture and unproven loss fates are excluded from this direct-emission amount.

Actual test combustion only and fossil-origin attribution requires evidence: multiply measured total CO2 by validated emitted-CO2 fossil-origin fraction x_CO2_fossil, or calculate m_combusted*f_C_fossil*g_fossil_to_CO2*44/12, where f_C_fossil is kg fossil carbon per kg combusted fuel and g_fossil_to_CO2 is the share of that fossil carbon reaching CO2. Reconcile origin-separated carbon in CO and other fates under cp_exhaust and calc_species. EN 590 naming never proves all-fossil carbon and no biogenic blend default applies. Actual biogenic CO2 requires a separate atomic flow and identity, otherwise an explicit route/identity gap; unknown origin cannot be assigned fossil. Fuel upstream manufacture and unproven loss fates are excluded from this direct-emission amount.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exhaust`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_inspection_co2)
  - Upper: max(H_inspection_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for inspection_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon monoxide, to air (`inspection_co`)

Mandatory quantity determination: Integrate species-specific measured concentration with exhaust flow, pressure, temperature, wet/dry basis and test time, or use an independently justified vehicle/test-specific CO factor; cp_exhaust and calc_species. Do not use the CO2 carbon formula.

Integrate species-specific measured concentration with exhaust flow, pressure, temperature, wet/dry basis and test time, or use an independently justified vehicle/test-specific CO factor; cp_exhaust and calc_species. Do not use the CO2 carbon formula.

- Selected flow: Carbon monoxide, to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exhaust`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_inspection_co)
  - Upper: max(H_inspection_co)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for inspection_co
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen oxides as nitrogen dioxide, to air (`inspection_nox`)

Mandatory quantity determination: Only for records explicitly reporting NOx as NO2 mass-equivalent; integrate compatible measurements or use an evidenced test-specific factor; cp_exhaust and calc_species. An opacity reading or legal limit alone is not NOx mass.

Only for records explicitly reporting NOx as NO2 mass-equivalent; integrate compatible measurements or use an evidenced test-specific factor; cp_exhaust and calc_species. An opacity reading or legal limit alone is not NOx mass.

- Selected flow: Nitrogen oxides as nitrogen dioxide, to air
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_exhaust`
- Sources: `ghg-product-2011`

### Process: Reusable inspection assets (`p_assets`)

#### Inputs

##### Product flows

###### Complete roller brake tester, installed configuration (`roller_tester`)

Mandatory quantity determination: Only eligible unexpanded native manufacture draw D under calc_asset is an input to a compatible complete-tester supplier. Already-posted or carried physical use makes zero new manufacturing calls; carried vector draw posts directly once. cp_roller must separate included foundations, sensors and motor configuration.

Only eligible unexpanded native manufacture draw D under calc_asset is an input to a compatible complete-tester supplier. Already-posted or carried physical use makes zero new manufacturing calls; carried vector draw posts directly once. cp_roller must separate included foundations, sensors and motor configuration.

- Selected flow: Complete roller brake tester, installed configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_roller`
- Sources: `ghg-product-2011`

###### Desktop inspection-report workstation, complete configuration (`report_terminal`)

Mandatory quantity determination: Eligible native manufacture draw only; cp_terminal and calc_asset. Explicitly list chassis, CPU, memory, storage, display and peripherals included by supplier; already carried manufacture is posted as vector, not expanded again.

Eligible native manufacture draw only; cp_terminal and calc_asset. Explicitly list chassis, CPU, memory, storage, display and peripherals included by supplier; already carried manufacture is posted as vector, not expanded again.

- Selected flow: Desktop inspection-report workstation, complete configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_terminal`
- Sources: `ghg-product-2011`

###### Reinforced-concrete vehicle-inspection hall structure (`inspection_hall`)

Mandatory quantity determination: Conditional native manufacture draw for this actual hall structure using cp_hall and calc_asset; installed size, foundations and supplier inclusions must match. No fabricated building mass or default service life; mass-based suppliers require measured compatible structure mass and explicit conversion.

Conditional native manufacture draw for this actual hall structure using cp_hall and calc_asset; installed size, foundations and supplier inclusions must match. No fabricated building mass or default service life; mass-based suppliers require measured compatible structure mass and explicit conversion.

- Selected flow: Reinforced-concrete vehicle-inspection hall structure
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hall`
- Sources: `ghg-product-2011`

### Process: Finite included follow-up (`p_followup`)

#### Inputs

##### Product flows

###### Alternating current (`followup_electricity`)

Mandatory quantity determination: Actual electricity performing original finite report correction or included retest, matched to cp_followup_event and metered under cp_followup_energy; calc_event and calc_energy. Exclude electricity already in cp_lane_energy. Internal work is never replaced by a purchased support-session flow.

Actual electricity performing original finite report correction or included retest, matched to cp_followup_event and metered under cp_followup_energy; calc_event and calc_energy. Exclude electricity already in cp_lane_energy. Internal work is never replaced by a purchased support-session flow.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_followup_energy`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Waste custody and actual treatment (`p_residual`)

#### Inputs

##### Product flows

###### Completed hydropulping recycling of sorted dry uncoated chemical-pulp-based waste paper (`paper_pulping`)

Mandatory quantity determination: Conditional actual operator route only: sorted compatible waste enters, hydropulping and separation finish, pulp and rejects leave the declared operator boundary. Completed-input kg, not custody receipts, selects compatible supplier S. Transport, rejects treatment and any deinking excluded by supplier remain separate route gaps; no default yield or avoided-pulp credit. cp_paper_treatment, calc_custody, calc_event.

Conditional actual operator route only: sorted compatible waste enters, hydropulping and separation finish, pulp and rejects leave the declared operator boundary. Completed-input kg, not custody receipts, selects compatible supplier S. Transport, rejects treatment and any deinking excluded by supplier remain separate route gaps; no default yield or avoided-pulp credit. cp_paper_treatment, calc_custody, calc_event.

- Selected flow: Completed hydropulping recycling of sorted dry uncoated chemical-pulp-based waste paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_pulping)
  - Upper: max(H_paper_pulping)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_pulping
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Discarded dry uncoated chemical-pulp-based printing paper (`discarded_paper`)

Mandatory quantity determination: Newly discarded paper only, including evidenced unused loss that actually becomes this waste; cp_paper_custody and calc_custody. Opening stored waste, archived reports and returned usable stock are not newly generated waste. Waste output makes no supplier call.

Newly discarded paper only, including evidenced unused loss that actually becomes this waste; cp_paper_custody and calc_custody. Opening stored waste, archived reports and returned usable stock are not newly generated waste. Waste output makes no supplier call.

- Selected flow: Discarded dry uncoated chemical-pulp-based printing paper
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Actual attributable quantity determined by the mandatory quantity rule in this flow card; reported per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_custody`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_discarded_paper)
  - Upper: max(H_discarded_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for discarded_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_pools | all processes | First subdivide measured resources. For a positive shared native pool P use finite nonnegative causal drivers a_i over every beneficiary, including other services, failed attempts, rework, standby and idle beneficiaries; require finite positive sum(a_i), allocate P*a_i/sum(a_i) and reconcile to P. Known P=0 bypasses division; unknown is not zero. Final failure and idle responsibility must reach actual completed responsible cohorts or remain an unresolved gap, never stop at a zero-output account. | ghg-product-2011 |
| a_expand | all inventory rows | Allocate original-cohort native quantities first. Only eligible unexpanded upstream product/service INPUT q_native calls a boundary-compatible supplier with finite positive reference S in compatible units: (q_native/S)*supplier vector. Direct elementary outputs, waste-generation outputs and physical movements of already-posted manufacture make zero supplier calls. Carried signed environmental vectors post directly once; they are not q_native or S. Add cohort direct/carried vectors to expanded inputs, then divide by original finite positive Q exactly once. Reference output is 1; displayed per-reference arithmetic is equivalent reporting, not a second normalization. | ghg-product-2011 |
| a_assets | p_assets | Keep each original manufacture stage mutually exclusive: finalized history, unexpanded native remaining R, or expanded carried vector V. Validate finite nonnegative N0,R,C,d; 0<=R<=N0; 0<=d<=C; reconciled original histories; and finite signed V before EVERY branch. Valid d=0 preserves R,V,C and history without division, even C=0 with remaining burden. Positive d requires C>0. Native mode: D=R*d/C, R_next=R-D. Carried mode: D_V=V*d/C, V_next=V-D_V, eligible native R=0 for that fully expanded stage. Both use C_next=C-d. Known-zero remaining burden bypasses division after state validation but positive use still decrements C. Never use both native and carried manufacturing draws for one portion. Prospective evidenced capacity revision changes only C, preserving N0, finalized history, R and every V component. Actual retirement settles residual R or V to evidenced responsible cohorts or disclosed unresolved responsibility, separately from physical treatment. No default useful life, mass or silent residual write-off. | ghg-product-2011 |
| a_stock | report_paper; diesel_supply; zero_nitrogen | Maintain separate physical stock, eligible manufacture and carried-vector ledgers. Opening+new receipt=actual consumption+irreversible unused loss+paired returns+closing, with evidenced other transfers separately. Manufacture previously finalized is independent of payment; physical stock remains until used/lost/returned. Only eligible unexpanded manufacture for consumption AND irreversible unused loss calls a compatible supplier; carried consumption/loss vector posts once, while already-posted manufacture makes no new call. Loss fate needs evidence and is never assumed to be air. Refill return movements cannot acquire new manufacture. | ghg-product-2011 |
| a_events | p_followup; p_residual | Finite contractual retest/correction and actual treatment are versioned event obligations linked to original cohorts/Q, not asset-lifetime fractions. Register contract scope/deadline, actual performing resource protocols, unique settlement keys and matched forecasts. Keep actual and pending scope separate; actual replaces matched scenario or posts a versioned actual-minus-scenario delta once. Current operational waste cannot acquire durable lifetime shares; prior stored waste retains original generating Q and may be actually treated later. Completed-treatment inputs require completion proof and matching completed-input supplier basis, not receipt alone. Do not claim default disposal, recovered-product yield or avoided impacts. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_episode | p_inspect | inspection_episode | service_register | original cohort ID; Q; vehicle class; propulsion; vehicle identifier; legal scheme and version; test scope; dates; technical verdict; report acceptance; finite follow-up scope and deadline; cancellations; responsible cohort | Reconcile signed test reports, booking and contract records; valid failed verdicts qualify; unfinished tests do not become completed output. Reassign failed attempts and idle resources to actual responsible completed cohorts, or disclose an unresolved attribution gap. Aggregation method: Q is finite positive completed original episodes; reference output fixed at 1. | Item(s) | each episode | Original cohort with linked history and settlement versions | Actual station and performing operator | per reference flow | signed reports; contract scope; failure responsibility |
| cp_admin_energy | p_admin | admin_electricity | meter | meter ID; opening kWh; closing kWh; interval; registry and report loads; hall lighting and HVAC loads; beneficiary drivers; idle and failed work; supplier inclusions | Read calibrated branch meters, match invoices and disjoint lane/follow-up meters; justify each shared-load driver and include all beneficiary cohorts. Aggregation method: allocate native kWh before expansion; convert by calc_energy | kWh | each meter interval | Original cohort with linked history and settlement versions | Actual station and performing operator | per reference flow | meter calibration; complete reconciliation |
| cp_lane_energy | p_inspect | inspection_electricity | meter | lane ID; meter ID; opening kWh; closing kWh; interval; test and warm-up duration; actual vehicle charging; charger losses boundary; test vehicle/cohort; failed and idle intervals | Use calibrated test-lane/charger meters; when modelling log equipment W and operating h by mode; prevent overlap with hall and follow-up meters. Aggregation method: sum disjoint assigned kWh for original Q | kWh | each test and interval | Original cohort with linked history and settlement versions | Actual station and performing operator | per reference flow | calibration; mode logs; charging boundary |
| cp_paper | p_admin | report_paper | stock_ledger | paper grade; measured sheet mass; opening usable kg; receipts; returns; physically consumed kg; irreversible unused loss kg; closing usable kg; original manufacture stage; finalized manufacture; eligible native kg; carried signed vector; loss fate; original Q | Weigh grade-specific stock and check issue/return and printing records; distinguish physical historical consumption from manufacture already posted; pair transfers and retain loss fate evidence. Aggregation method: calc_stock keeps physical, native-manufacture and vector ledgers separate | kg | each issue and close | Original cohort with linked history and settlement versions | Actual station and performing operator | per reference flow | scale calibration; stock history; disposal proof |
| cp_diesel | p_inspect | diesel_supply | stock_and_use | fuel grade; tank opening kg; actual supply kg; return kg; combusted test kg; irreversible unused loss kg; closing kg; vehicle/cohort; temperature and density if measured in L; historical posted manufacture; eligible native; carried vector; loss fate | Use weighed fuel supply or calibrated test-fuel metering with grade-specific measured density and fuel-return reconciliation; identify customer-owned test consumption separately from normal road travel. Aggregation method: eligible consumed plus irreversible unused loss manufacture; combustion species use combusted amount only | kg | each fuel test | Original cohort with linked history and settlement versions | Actual station and performing operator | per reference flow | fuel certificates; calibration; carbon and fate records |
| cp_nitrogen | p_inspect | zero_nitrogen | cylinder_ledger | gas identity; purity; cylinder tare and gross masses; opening gas; new gas; analyzer use; returned gas; vented nitrogen; other losses and fate; closing gas; native eligibility; posted history; carried vector; regulator residues | Read certificates and calibrated cylinder balances or compatible gas flow meters, convert volume with actual pressure/temperature/composition; record air venting only when evidenced and add an explicit nitrogen elementary card if material. Aggregation method: calc_stock; shell and returned refill gas never acquire duplicate manufacture | kg | each cylinder and test | Original cohort with linked history and settlement versions | Actual station and performing operator | per reference flow | certificate; calibration; paired returns; fate records |
| cp_exhaust | p_inspect | inspection_co2; inspection_co; inspection_nox | species_measurement | vehicle and engine; actual fuel chemistry and fossil/biogenic origin evidence; combusted mass m_combusted; total carbon mass fraction f_C_total; fossil carbon mass fraction f_C_fossil; biogenic carbon mass fraction f_C_biogenic; fossil carbon to CO2 share g_fossil_to_CO2; concentration per species; exhaust flow; pressure; temperature; wet/dry basis; dilution; time; background; measured total CO2 mass; measured emitted-CO2 fossil-origin fraction x_CO2_fossil and attribution method; origin-separated carbon in CO; other origin-separated carbon fates; unresolved carbon origins and fates; factor edition and applicability; uncertainty | Integrate calibrated species-analyzer and exhaust-flow records over the actual test; isolated regulatory concentration/opacity observations do not establish mass emissions. Establish carbon origins and mass fractions from actual fuel-lot composition certificates, traceable feedstock provenance or a validated origin-measurement method; name or EN 590 grade alone cannot establish all-fossil carbon. Validate finite nonnegative m_combusted and m_CO2_total, and finite nonnegative origin-separated carbon masses in CO/other fates, 0<=f_C_fossil, 0<=f_C_biogenic, f_C_fossil+f_C_biogenic<=f_C_total<=1, 0<=g_fossil_to_CO2<=1 and 0<=x_CO2_fossil<=1, with all operands finite; retain any difference or unknown origin/fate as unresolved. Reconcile carbon to CO2, CO and other fates separately for each origin; undifferentiated measured CO2 is not fossil CO2, and the fossil share of fuel carbon cannot automatically substitute for the fossil share of emitted CO2. Actual biogenic CO2 remains a route gap until its separate atomic card and identity are supplied; no blend default. Validate any model against actual engine, fuel and duty. Aggregation method: calc_species; never infer non-CO2 mass from the CO2 formula. | kg | each species and test | Original cohort with linked history and settlement versions | Actual station and performing operator | per reference flow | calibration; wet/dry conversion; factor scope; carbon balance |
| cp_roller | p_assets | roller_tester | asset_history | asset ID; motor; sensors; roller geometry; installed foundations boundary; supplier configuration; N0; finalized manufacture history; remaining native R; signed carried V; accounting mode; capacity C; draw d; all beneficiary cohorts; idle and failed use; prospective revisions; retirement responsibility | Match original purchase/configuration and maintenance/capacity records with lane-hour logs; N0 and R are tester-item equivalents, C and d are compatible attributable lane hours. Keep lifetime drivers and retirement forecasts evidenced, never invented. Aggregation method: calc_asset; physical use is not automatically native manufacture | Item(s); h | each draw and revision | Original cohort with linked history and settlement versions | Actual station and performing operator | per reference flow | original invoice; configuration; complete stage history |
| cp_terminal | p_assets | report_terminal | asset_history | asset ID; chassis; CPU; memory; storage capacity; display; peripherals; supplier inclusions; N0; finalized history; remaining native R; signed carried V; accounting mode; C; d; all beneficiaries; idle hours; revisions; retirement responsibility | Reconcile serialized workstation configuration, original manufacturing account and assigned workstation-hour logs, including report rework and other services; preserve posted and carried histories. Aggregation method: calc_asset on compatible workstation hours | Item(s); h | each draw and revision | Original cohort with linked history and settlement versions | Actual station and performing operator | per reference flow | configuration and usage audit |
| cp_hall | p_assets | inspection_hall | asset_history | hall ID; structural configuration; area; actual included foundations; measured structure mass if needed; supplier boundary; original N0; finalized history; remaining native R; signed V; mode; C; d; beneficiaries; idle reserved area-hours; revisions; retirement responsibility | Read as-built structural quantities and occupied/reserved area-hour records; match supplier configuration before item or mass conversion; preserve all beneficiaries of shared space. Aggregation method: calc_asset on conserved structure account and area-hours | Item(s); m2*h | each draw and revision | Original cohort with linked history and settlement versions | Actual station and performing operator | per reference flow | as-built records; area plan; capacity assumptions |
| cp_followup_event | p_followup | nonexchange finite internal event register | event_register | original event ID; original cohort; original Q; contract duty; deadline; performing process p_followup; actual resource protocols; version; matched forecast ID; pending scope; completion evidence; unique settlement key; actual/scenario difference | Register finite included retests or report corrections without creating an exchange; link performing cp_followup_energy and any additional actual resource cards before closing. Every version names the original Q and matched forecast. Aggregation method: calc_event settles actual replacing matched forecast once; no asset-lifetime share | event | each event version | Original cohort with linked history and settlement versions | Actual station and performing operator | per reference flow | contract; deadline; execution and version reconciliation |
| cp_followup_energy | p_followup | followup_electricity | meter | event ID; settlement key; meter; interval; opening kWh; closing kWh; W and h if modelled; original Q; excluded already-posted lane loads; additional asset use | Meter the actual performing work; separate internal resources from purchased services and record other fuel, gas or asset use with own cards and protocols when present. Aggregation method: calc_energy then calc_event on original Q, no new reference output | kWh | each completed event | Original cohort with linked history and settlement versions | Actual station and performing operator | per reference flow | meter and event linkage; nonoverlap |
| cp_paper_custody | p_residual | discarded_paper | waste_custody | waste lot; paper chemistry; original generator; original Q; onsite opening; new discard; dispatch; transit opening; receipt; operator opening; completed input; other returns/transfers/losses; onsite closing; transit closing; operator closing; archived nonwaste | Weigh each custody transfer and reconcile separate onsite, transit and operator pending compartments; retain original waste designation date and never generate opening waste again. Aggregation method: calc_custody keeps generation and completion distinct | kg | each transfer and close | Original cohort with linked history and settlement versions | Actual station and performing operator | per reference flow | weigh tickets; custody chain; separate compartment checks |
| cp_paper_treatment | p_residual | paper_pulping | completion_record | lot and original Q; operator identity; actual hydropulping technology; accepted chemistry; supplier completed-input S; included transport and energy; receipt kg; completed input kg; pulp output; reject output; reject fate gap; pending kg; forecast ID; version; settlement key; completion date | Verify operator completion certificates and input-output scope; a receipt proves custody only. Keep downstream reject treatment unresolved unless separately evidenced and modelled; match completion and forecasts once. Aggregation method: calc_custody and calc_event; completed kg expands supplier once under original Q | kg | each completion version | Original cohort with linked history and settlement versions | Actual station and performing operator | per reference flow | operator technology; completion proof; supplier scope |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_energy | admin_electricity; inspection_electricity; followup_electricity | E_kWh=closing-opening for disjoint meters, or sum(W*h)/1000 for evidenced mode integration; E_MJ=3.6*E_kWh. Allocate before supplier expansion; no duplicated network or supplier-included losses. | opening kWh; closing kWh; W; h; beneficiary driver | allocated MJ | ghg-product-2011 |
| calc_stock | report_paper; diesel_supply; zero_nitrogen | Reconcile opening+receipt-consumption-unused_loss-return=closing; retain distinct other actual transfers. For each original stage draw eligible native manufacture for consumed+unused_loss, or its carried vector, never both. Physical closing and remaining manufacturing account reconcile independently. | opening; receipt; consumption; unused loss; return; closing; original stage; native eligibility; carried vector | eligible native input and separately carried vector | ghg-product-2011 |
| calc_species | inspection_co2; inspection_co; inspection_nox | Integrate each species mass using compatible concentration, flow and time with pressure/temperature/dilution correction. For fossil CO2, mass balance is m_CO2_fossil=m_combusted*f_C_fossil*g_fossil_to_CO2*44/12; f_C_fossil is kg fossil carbon/kg combusted fuel. If total carbon fraction and its fossil-origin share are measured separately, multiply them with supporting evidence to obtain f_C_fossil first. g_fossil_to_CO2 is the share of that fossil carbon reaching CO2; origin-separated carbon in CO and other fates must reconcile with carbon reaching CO2 to the original carbon quantity. Measured route: m_CO2_fossil=m_CO2_total*x_CO2_fossil, with validated origin attribution of emitted CO2; never infer x_CO2_fossil from fuel naming or an unproven equal-oxidation assumption. Apply all finite physical domains in cp_exhaust; unknown origin/fate never defaults all-fossil and prevents final completeness. Actual biogenic CO2 needs a separate atomic flow and identity, otherwise a route/identity gap. NOx and CO retain independent measured/modelled bases and never use the CO2 formula. | species concentration; exhaust flow; test time; pressure; temperature; dilution; combusted mass; total carbon mass fraction; fossil carbon mass fraction; biogenic carbon mass fraction; origin evidence; fossil carbon to CO2 share; measured total CO2 mass; measured CO2 fossil-origin fraction; origin-separated carbon in CO; other origin-separated carbon fates; unresolved carbon origins and fates | direct species kg, no supplier call | ghg-product-2011 |
| calc_asset | roller_tester; report_terminal; inspection_hall | Apply a_assets state validation, no-draw branch, mutually exclusive D=R*d/C or D_V=V*d/C, C_next=C-d and remaining balances. Validate before zero-burden bypass; preserve histories and conserved prospective revisions. | N0; R; V; C; d; original stage history; mode; revision; retirement responsibility | eligible native D or carried D_V; remaining account | ghg-product-2011 |
| calc_custody | discarded_paper; paper_pulping | Onsite_close=onsite_open+new_generation-dispatch; transit_close=transit_open+dispatch-receipt; operator_close=operator_open+receipt-completion. Record any other actual returns/transfers/losses in the respective compartment. Receipt does not equal completion; preserve original Q for each waste lot. | onsite opening; new generation; dispatch; transit opening; receipt; operator opening; completion; other movements; original Q | three independent custody closings; completed treatment | ghg-product-2011 |
| calc_event | followup_electricity; paper_pulping | By unique event key and original Q, replace exactly matched forecast with actual, or post delta=actual-matched_forecast once; retain unmatched pending scope explicitly. Internal work is computed from performing resource rows; no purchased support surrogate. | event ID; original Q; performing resources; forecast ID; version; settlement key; actual; pending scope | once-settled original cohort vector and disclosed pending scope | ghg-product-2011 |
| calc_total | all inventory rows | Allocate native input to cohort, expand eligible q_native/S using finite positive compatible S, add direct and carried cohort vectors, divide original Q once. Direct and waste outputs generate no supplier calls. | allocated q_native; supplier S; supplier vector; direct vector; carried vector; original Q | inventory per 1 Item(s) reference flow | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_configuration | all processes | Record functional strata separately and disclose cross-stratum aggregation weights; test-equipment calibration is not inventory calibration. | Scheme, class, propulsion, calibration and reports |
| dq_sources | all inventory rows | Retain primary records, complete supplier references/versions, uncertainty and gaps; no default observed quantities. | Primary records and supplier scopes |
| dq_history | p_assets; p_residual; p_followup | Freeze finalized history; evidenced revisions affect prospective capacity only; conserve vector components and settle actual/scenario uniquely. | Original-stage accounts and versioned event chains |

### Synthetic examples: not observations or defaults

All quantities below are invented arithmetic demonstrations only. Original cohort Q=20 completed episodes includes 4 valid failed verdicts. An additional abandoned attempt is not output; its 2 kWh and 1 idle kWh are explicitly assigned to this responsible cohort. Initial inspection 7 kWh plus those 3 kWh gives 10 kWh=36 MJ. Compatible electricity supplier S=10 MJ has abstract component vector (5 u), where u is one declared illustrative environmental-component unit, not kg CO2e. Native expansion is 36/10*5=18 u. No direct/waste output is expanded.

Finite original correction event F has deadline and original Q=20 under cp_followup_event. Forecast v0 is 2 kWh=7.2 MJ, expanded to 3.6 u. At v1 actual first part is 1 kWh=3.6 MJ, expanded to 1.8 u; matched forecast part 1.5 kWh=5.4 MJ was 2.7 u, so delta=-0.9 u; remaining forecast 0.5 kWh=1.8 MJ is 0.9 u. Partial total is 1.8 actual+0.9 pending=2.7 u, disclosed incomplete. At v2 final part actually uses 0.4 kWh=1.44 MJ, expanded to 0.72 u; replace 0.9 u pending with 0.72 u, delta=-0.18 u. Final event total=2.52 u, no pending; no new output and no purchased support session. These synthetic corrections use electricity only, no additional asset draw; actual retests using assets must add their actual resource rows. Final initial+event electricity=20.52 u, divided once by 20 gives 1.026 u/episode.

Alternative original tester accounts illustrate a_assets. Native account N0=1 item-equivalent, finalized 0.2, R=0.8, V=0, C=800 h. d=100 h gives D=0.1 item, R_next=0.7, C_next=700 h; supplier S=2 item-equivalents with vector 100 u gives 0.1/2*100=5 u. The 0.2 finalized portion remains history, never re-expanded. A different fully expanded carried account has N0=1, R=0, V=40 u after earlier finalized draw 10 u from original 50 u, C=800 h. d=100 h posts 5 u directly, leaves V=35 u and C=700 h, with zero new manufacture calls. Its evidenced prospective C revision to 1000 h preserves N0=1, R=0, prior 15 u history and V=35 u. A later d=200 h posts 7 u, leaves V=28 u, C=800 h; total 22+28=50 u. Alternatively immediate retirement before that revision settles 35 u to responsible cohorts; retirement and later use are mutually exclusive branches. Valid d=0 at C=0 and R=0.3 preserves R=0.3 without division; it does not authorize positive use. Any future positive use requires evidenced C revision, or retirement settles R. Invalid negative/nonfinite states fail before every zero branch.

Paper stock example: opening usable 3 kg consists of 1 kg whose manufacture was already finalized and 2 kg eligible native; prior physical consumption is excluded from this opening. No new receipt. Consume 1.5 kg (1 kg finalized+0.5 kg native); irreversibly discard 0.5 kg unused native with evidenced paper-waste fate; closing 1 kg native, so 3=1.5+0.5+1. Native manufacture draw is 1 kg, not 0.5; supplier S=2 kg with vector 6 u gives 3 u. The finalized 1 kg adds zero new manufacture; its history is retained. These 2 kg native originally partition as 1 kg drawn+1 kg remaining; physically consumed 1.5 kg is archived nonwaste in this interval. Newly generated waste is only 0.5 kg unused loss. No air emission is inferred.

Paper custody includes older stored waste: for original old cohort Q_old=10, onsite opening 0.4 kg, new generation 0, dispatch 0.4, receipt 0.3 and completion 0.2 give onsite 0, transit 0.1 and operator pending 0.1 kg. For new Q=20 waste, opening 0, new generation 0.5, dispatch 0.3, receipt 0.2, completion 0.1 give onsite 0.2, transit 0.1 and operator pending 0.1. Total opening 0.4+new 0.5=completed 0.3+onsite 0.2+transit 0.2+operator 0.2=0.9 kg, and each compartment also closes independently. Conditional pulping supplier S=2 kg completed input, vector 4 u, makes old actual 0.4 u and new actual 0.2 u. Suppose old pending 0.2 kg forecast is 0.4 u and new pending 0.4 kg is 0.8 u; these remain separate scenarios, not actual completion. At final completion old: receive prior transit 0.1, complete remaining 0.2 without redispatching material already received; new: dispatch remaining onsite 0.2, receive prior transit 0.1 plus new dispatch 0.2=0.3, complete remaining 0.4. All three compartments become zero. Additional old completion 0.2 kg=0.4 u replaces only its matched old pending forecast 0.4 u once; prior actual 0.4 u+additional actual 0.4 u=cumulative 0.8 u for cumulative completion 0.4 kg. Additional new completion 0.4 kg=0.8 u replaces only its matched pending forecast 0.8 u once; prior actual 0.2 u+additional actual 0.8 u=cumulative 1 u for cumulative completion 0.5 kg. Cumulative old 0.8 u divides original Q_old=10, giving 0.08 u/old episode; cumulative new 1 u divides Q=20, giving 0.05 u/new episode. Cumulative totals are reported only, never added again to prior actuals or used as incremental replacements. No opening waste is generated again, no durable lifetime share or recovered-pulp credit is applied. Transport and reject fates are explicitly outside these illustrative vectors and unresolved; these are arithmetic partial-boundary examples, not complete environmental results.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | all processes | Require complete qualifiers and signed episode records; finite Q>0; reference output 1; EN/ZH row identities, qualifier order and denominators aligned. No pass-only selection or unassigned failed/idle sink. | ghg-product-2011 |
| v_identity | all inventory rows | Unverified UUIDs remain absent. Count/energy support cannot establish service or asset identity. Confirm actual chemistry, grade, unit and supplier boundary before reuse; independently record any added route gap. | ghg-product-2011 |
| v_ledgers | all inventory rows | Check native/carried/finalized exclusivity, physical stock and losses, every asset-domain branch and capacity draw, all signed-vector components, shared-pool denominators, supplier S and original Q before calculations. No duplicate manufacture, missing unused-loss burden or retirement write-off. | ghg-product-2011 |
| v_events | p_residual; p_followup | Check separate opening-inclusive onsite, transit and operator balances and original generating responsibility. Completion evidence and actual/scenario versions must match exactly once. Pending duties, unknown fates and downstream reject routes prevent a claim of complete final inventory. | ghg-product-2011 |
| v_scope | all processes | Qualify only the actual configuration with all material resources and species represented. This candidate has no numerical default intensity, life, inspection limit or universal treatment route and does not certify roadworthiness or scientific approval. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Per-episode inventory used within declared class, propulsion, scheme and finite-duty scope |
| allowed_use | Service modelling with explicit applicability assessment, compatible supplier bases and disclosed gaps |
| excluded_use | No statutory roadworthiness certification, default repair burdens, avoided-accident credits or unconditional cross-scheme comparison |
| required_metadata | Class, propulsion, geography, time, scheme version, original Q, opening asset/stock histories, actual/scenario versions and supplier scope |
| required_quality_disclosure | Measurement/model uncertainty, UUID gaps, unknown fates, pending duties and downstream route gaps |
| update_trigger | Scheme/configuration change; new resource/species; actual replacing forecast; evidenced capacity revision; data or supplier-version change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-3-2025 | official_guidance | UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp.427–430. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification identity, parent and adjacent exclusions only; no inspection thresholds or environmental quantities |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapters 6,7,9, PDF pp.29–32,37–40,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional service, boundary disclosure, process map and allocation principles; GHG scope only. Specific stock/asset/event algorithms are authored candidate policies; capital exclusion, minimum time horizon and recycling defaults/credits are not adopted. |
