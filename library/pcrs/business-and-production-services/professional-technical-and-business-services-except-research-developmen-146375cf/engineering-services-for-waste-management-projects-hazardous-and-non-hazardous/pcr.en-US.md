---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-waste-management-projects-hazardous-and-non-hazardous
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Engineering services for waste management projects (hazardous and non-hazardous)

## 1. Scope and Applicability

This candidate method covers project-specific hazardous and non-hazardous waste-management engineering across all strata listed below, independent of provider size or delivery channel. It models the engineering service, not tonnes treated or the client facility life cycle. No treatment recipe, default service life, universal dose or regulatory approval is asserted. Specific cards below demonstrate collection for actual routes; absence from the example does not exclude a category. Source UN CPC defines classification only; GHG Protocol supports functional scope and allocation principles only. Detailed ledgers and conditional cards are authored candidate rules requiring actual records. Each card citation to ghg-product-2011 supports general service scope/attribution principles only; it does not establish that card’s chemical identity, specific technology, measurement method, supplier performance or quantities.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.engineering-services-for-waste-management-projects-hazardous-and-non-hazardous |
| classification_refs | CPC 3.0 83326 |
| covered_products | Household garbage collection/disposal engineering: recycling, composting, transfer, resource recovery, landfill; industrial air/water/solid-waste engineering; nuclear waste, chemical-agent destruction, brownfield redevelopment, groundwater modelling and contaminated-site remediation engineering. |
| excluded_products | Physical construction, collection, treatment, remediation execution or facility operation as reference output; general environmental consulting; drinking-water/sewage/drainage engineering except industrial wastewater; independent R&D. |
| representative_product | One accepted bounded engineering assignment with plans/studies, quality and finite actual duties. |
| production_route | Brief; investigation/modelling; design; independent project review; delivery; actual contracted finite follow-up. |
| market_state | Delivered professional project service; project scope and waste hazard/technology declared. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Accepted waste-management project engineering with documented deliverables. |
| How much | One complete accepted assignment; original cohort output Q is a finite positive count of compatible assignments. |
| How well | Contracted design stage, hazard class, engineering discipline, acceptance tests, review and site-specific performance criteria; no implied permit approval. |
| How long or cycle | Declared dated assignment interval and finite contracted follow-up obligations through their actual completion. |
| reference_flow_link | assignment_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted waste-management engineering assignment |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | project/site; stratum; waste hazard and composition; engineering stage and discipline; deliverables; quality/acceptance; geography/date; provider boundary; original Q; follow-up interval/events; route applicability; unresolved scope |

Declare every qualifier in the foreground package. Count property support does not establish the unresolved service flow identity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use 1 Item(s) reference output and cp_assignment_output. Collect all rows per reference flow; original cohort total divided by original finite positive Q exactly once. |
| energy_units | design_electricity; field_electricity; pilot_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Preserve energy basis: kWh*3.6=MJ; integrated W*h/1000=kWh, then multiply 3.6. Supplier S uses compatible MJ, not service count. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted site/project brief with actual data availability, existing stocks, asset histories and original cohorts disclosed. |
| starting_condition_role | Service foreground entry; upstream manufacture and actual duties remain accounted for. |
| product_classification_scope | Full hazardous/non-hazardous waste-management engineering boundary; UN classification only. |
| recursive_input_rule | Record subcontracted same-category engineering once as compatible bounded upstream input; disclose exclusions and avoid re-expanding included resources. |
| upstream_dataset_requirement | Compatible positive supplier reference S; units, grade, provider, period, included manufacturing/operating/treatment stages and omissions documented. |
| disclosure | Engineering/client distinction; strata; actual internal and subcontract boundaries; stock/asset provenance; duties/scenarios; unresolved identities, fates and exclusions. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_service | all processes | Collect provider resources from accepted brief through investigation, design, review, delivery and actual finite contracted follow-up. Include unsuccessful work and rework attributable to the delivered cohort, and its measured overhead, upstream inputs, reusable asset manufacture shares and actual waste duties. Client planned construction quantities, future plant energy and avoided pollution are design outputs, not exchanges consumed by this engineering assignment. A separate goal/scope-appropriate infrastructure study is needed; counterfactual benefits need separately justified consequence analysis. | ghg-product-2011 |
| b_strata | category applicability | Record stratum and actual engineering deliverables: household collection/disposal, recycling, composting, transfer, resource recovery or landfill; industrial air, industrial wastewater or industrial solid-waste programmes; nuclear-waste management, chemical-agent destruction, brownfield redevelopment, groundwater modelling or contaminated-site remediation. All are eligible engineering strata, not prescribed treatment technologies. Drinking-water, ordinary sewage and drainage engineering belongs outside this category; industrial wastewater engineering remains inside. Separate general environmental consulting from project engineering and physical waste/remediation execution. | un-cpc-2025 |
| b_routes | conditional inventory | Inventory cards are specific exemplars, never a category limit or a recipe. Record whether field investigation, laboratory, pilot, commissioning support and follow-up actually occur. Add separate atomic cards and performing-process protocols for actual routes, radionuclides, containment materials, reagent grades, sorbents, fuels, travel, heat, cooling, emissions and waste species before claiming complete coverage. Nuclear and chemical-agent designs do not imply provider handling of such materials. A blank UUID is unresolved identity, not zero activity. |  |
| b_expand | upstream product and service inputs | Keep native inventory, supplier reference and expanded environmental vector distinct. Allocate native inputs before expansion. Only an eligible, previously unexpanded upstream product/service INPUT calls a compatible supplier with q_native/S, where finite S>0 has matching unit, quality, geography, date and included stages. Direct elementary emissions and waste-generation outputs have zero supplier calls. Physical movements whose manufacture is finalized or carried are nonexpandable; post the carried signed environmental vector directly once. Normalize the cohort sum by original Q only once. Reference output stays 1 Item(s), never q_native/S. |  |
| b_waste | waste and follow-up register | Separate generation, storage, dispatch, custody receipt, demonstrated completed treatment and pending/scenario quantities with dated versions, original generating cohort and finite positive original Q. Receipt does not demonstrate completed treatment. Actuals replace matched forecasts or post one identified delta; never add both. Current operational treatment is an event with its original waste-generating responsibility, including old stored waste, never an automatic asset-lifetime share. Finite internal follow-up is a nonexchange event register linked to actual performing resource rows, not a purchased support session. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| design | Engineering design, review and delivery | required | Every assignment | Engineering service foreground | assignment_output |
| field | Project field investigation | conditional | Only actual contracted activity/duty | Engineering service foreground | assignment_output |
| pilot | Contracted bench/pilot and internal follow-up | conditional | Only actual contracted activity/duty | Engineering service foreground | assignment_output |
| settlement | Actual waste-duty settlement | conditional | Only actual contracted activity/duty | Engineering service foreground | assignment_output |

### Process: Engineering design, review and delivery (`design`)

#### Inputs

##### Product flows

###### Alternating current (`design_electricity`)

Meter design/compute and attributable office electricity; apply energy conversion and shared pool before supplier expansion.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Meter design/compute and attributable office electricity; apply energy conversion and shared pool before supplier expansion.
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

###### Desktop engineering workstation, specified configuration (`desktop_draw`)

Eligible unexpanded manufacture draw D only; carried/finalized physical use makes zero new manufacture calls. Record CPU, memory, storage and included monitor/components with measured history, not a default mass or life.

- Selected flow: Desktop engineering workstation, specified configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Eligible unexpanded manufacture draw D only; carried/finalized physical use makes zero new manufacture calls. Record CPU, memory, storage and included monitor/components with measured history, not a default mass or life.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_desktop_draw`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted waste-management engineering assignment (`assignment_output`)

1 Item(s) accepted complete engineering assignment; Q counted by cp_assignment_output; not one tonne of client waste.

- Selected flow: Accepted waste-management engineering assignment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_assignment_output`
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

##### Elementary flows

### Process: Project field investigation (`field`)

#### Inputs

##### Product flows

###### Groundwater sample analysis service for dissolved lead by ICP-MS (`lab_service`)

Only actual contracted analysis within engineering; count completed sample analyses; supplier includes its lab energy/reagents/waste only when documented, otherwise disclose gaps and add specific resources.

- Selected flow: Groundwater sample analysis service for dissolved lead by ICP-MS
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Only actual contracted analysis within engineering; count completed sample analyses; supplier includes its lab energy/reagents/waste only when documented, otherwise disclose gaps and add specific resources.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lab_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lab_service)
  - Upper: max(H_lab_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for lab_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel fuel for field-investigation van (`field_diesel`)

Measured fuel consumed for project field transport; use actual density to convert volume, not a universal factor. Upstream fuel excludes foreground combustion.

- Selected flow: Diesel fuel for field-investigation van
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measured fuel consumed for project field transport; use actual density to convert volume, not a universal factor. Upstream fuel excludes foreground combustion.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_field_diesel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_field_diesel)
  - Upper: max(H_field_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for field_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Portable electric groundwater sampling pump (`pump_draw`)

Apply asset rule only to sampling pump manufacture portion not already finalized or carried; operating electricity separately metered.

- Selected flow: Portable electric groundwater sampling pump
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Apply asset rule only to sampling pump manufacture portion not already finalized or carried; operating electricity separately metered.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pump_draw`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pump_draw)
  - Upper: max(H_pump_draw)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for pump_draw
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alternating current (`field_electricity`)

Measured pump and field-instrument electricity, excluding energy already inside a purchased field package.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Measured pump and field-instrument electricity, excluding energy already inside a purchased field package.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_field_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_field_electricity)
  - Upper: max(H_field_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for field_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### Carbon dioxide, fossil, to air (`diesel_co2`)

Identity qualifier: this binding is to emissions to air, unspecified; it is not a long-term, indoor, urban-ground-level, high-stack or stratospheric-specific flow. Retain actual location, height, timing and species evidence; rebind if the actual study requires a more specific compartment.

Use actually combusted diesel mass m_combusted, measured/documented fossil-carbon mass per kg of that actual fuel w_C_fossil, and the evidenced fraction of that fossil carbon converted to CO2 before capture f_fossil_to_CO2: q_fossil_air = m_combusted*w_C_fossil*f_fossil_to_CO2*44/12 - captured_fossil_CO2. Require 0<=w_C_fossil<=w_C_total<=1 and 0<=f_fossil_to_CO2<=1; captured_fossil_CO2 must be evidenced for the same equipment and interval and lie between zero and the formed fossil CO2. If measured net exhaust CO2 is used instead, multiply it by an evidenced fossil-origin share of that net CO2; do not assume the fuel-carbon share equals the exhaust share. Do not deduct capture twice. Retain separate fossil/biogenic carbon balances for CO2, other species, residues and non-air fates. Fuel name alone proves neither origin nor complete oxidation. If biogenic CO2 occurs, add a separate atomic emission card/protocol and disclose any unresolved identity before claiming completeness; unknown origin or conversion remains an evidence gap, not an assumed zero or all-fossil value. CH4, N2O and other species need their own measured/modelled basis and cards; this formula does not represent them.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Use actually combusted diesel mass m_combusted, measured/documented fossil-carbon mass per kg of that actual fuel w_C_fossil, and the evidenced fraction of that fossil carbon converted to CO2 before capture f_fossil_to_CO2: q_fossil_air = m_combusted*w_C_fossil*f_fossil_to_CO2*44/12 - captured_fossil_CO2. Require 0<=w_C_fossil<=w_C_total<=1 and 0<=f_fossil_to_CO2<=1; captured_fossil_CO2 must be evidenced for the same equipment and interval and lie between zero and the formed fossil CO2. If measured net exhaust CO2 is used instead, multiply it by an evidenced fossil-origin share of that net CO2; do not assume the fuel-carbon share equals the exhaust share. Do not deduct capture twice. Retain separate fossil/biogenic carbon balances for CO2, other species, residues and non-air fates. Fuel name alone proves neither origin nor complete oxidation. If biogenic CO2 occurs, add a separate atomic emission card/protocol and disclose any unresolved identity before claiming completeness; unknown origin or conversion remains an evidence gap, not an assumed zero or all-fossil value. CH4, N2O and other species need their own measured/modelled basis and cards; this formula does not represent them.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_diesel_co2`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_co2)
  - Upper: max(H_diesel_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Contracted bench/pilot and internal follow-up (`pilot`)

#### Inputs

##### Product flows

###### Alternating current (`pilot_electricity`)

Actual engineering bench/pilot electricity only, including failed tests and finite follow-up runs, not client future plant operation.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual engineering bench/pilot electricity only, including failed tests and finite follow-up runs, not client future plant operation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pilot_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pilot_electricity)
  - Upper: max(H_pilot_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for pilot_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Deionized water supplied for engineering bench tests (`deionized_water`)

Identity applicability: this UUID identifies the actual declared material on its native mass basis; it does not select a supplier process, empirical factor or geographical applicability. Verify actual grade, moisture state, specification, supplier S, delivery transport and packaging boundaries under the original protocols; use a separate atomic row or retain unresolved identity for an incompatible variant. It applies to supplied deionised water, not automatically to distilled water or an unverified reagent-water grade; no default mass/volume conversion is adopted.

Only actual deionized grade water; measure delivered/used quantity, purity, source and density if volume-derived. Other grades need separate cards; use is not identity.

- Selected flow: Deionised water `5b3acbab-2518-4406-8736-d21f222d757a`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Only actual deionized grade water; measure delivered/used quantity, purity, source and density if volume-derived. Other grades need separate cards; use is not identity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_deionized_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_deionized_water)
  - Upper: max(H_deionized_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for deionized_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium hydroxide aqueous solution, 30% by mass (`naoh_solution`)

Conditional specific reagent when certificate and test show this exact concentration; record gross solution stock and measured component fraction. Apply stock ledger; no universal dose.

- Selected flow: Sodium hydroxide aqueous solution, 30% by mass
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional specific reagent when certificate and test show this exact concentration; record gross solution stock and measured component fraction. Apply stock ledger; no universal dose.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_naoh_solution`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Spent aqueous alkaline sodium-hydroxide bench-test solution (`alkaline_waste`)

Measure gross spent solution and composition; generation is not treatment. Reconcile consumed reagent/water, retained sample, storage and actual dispatch; no automatic recycling credit or default safe release.

- Selected flow: Spent aqueous alkaline sodium-hydroxide bench-test solution
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Measure gross spent solution and composition; generation is not treatment. Reconcile consumed reagent/water, retained sample, storage and actual dispatch; no automatic recycling credit or default safe release.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_alkaline_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_alkaline_waste)
  - Upper: max(H_alkaline_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for alkaline_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Actual waste-duty settlement (`settlement`)

#### Inputs

##### Product flows

###### Off-site hydrochloric-acid neutralization service for spent sodium-hydroxide test solution (`neutralization_service`)

Conditional on documented operator acceptance of this exact waste chemistry and demonstrated completed neutralization. Supplier boundary includes receipt, dosing HCl, mixing and pH verification per kg COMPLETED gross input, with brine/sludge separated; downstream brine/sludge transport and final fate are excluded unless explicitly covered, requiring separate specific cards before completeness. No assumed yield, default route or credit.

- Selected flow: Off-site hydrochloric-acid neutralization service for spent sodium-hydroxide test solution
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66`; Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- Amount rule: Conditional on documented operator acceptance of this exact waste chemistry and demonstrated completed neutralization. Supplier boundary includes receipt, dosing HCl, mixing and pH verification per kg COMPLETED gross input, with brine/sludge separated; downstream brine/sludge transport and final fate are excluded unless explicitly covered, requiring separate specific cards before completeness. No assumed yield, default route or credit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_neutralization_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_neutralization_service)
  - Upper: max(H_neutralization_service)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for neutralization_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_pool | shared activity | First subdivide actual engineering jobs. Where unavoidable, justify a causal measured driver (equipment occupancy or staff activity) before economic allocation, disclose alternatives and include all responsible beneficiaries including failed, idle and rework cohorts. For positive pool P use finite nonnegative w_i with finite sum(w_i)>0; P_i=P*w_i/sum(w_i). Known P=0 bypasses division; unknown is not zero. Resolve failed/idle responsibility to actual output cohorts; a zero-output account is not a final sink. Do not divide by unknown or zero Q. | ghg-product-2011 |
| a_asset | desktop_draw, pump_draw | For every asset original stage, retain N0, finalized history, remaining unexpanded native burden R OR finite signed carried vector V, phase capacity C and draw d, beneficiaries and retirement responsibility. Before EVERY branch validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C and reconciled history; validate signed V separately. Valid d=0 preserves R,V,C and history without division even C=0 and R>0. Positive d needs C>0. Mutually exclusive native branch D=R*d/C; R_next=R-D or carried branch D_V=V*d/C; V_next=V-D_V; both C_next=C-d. Zero known burden bypasses division after validation but positive use still decreases C. Do not expand carried/finalized manufacture again. Revise prospective capacity only with evidence, preserving past charges; settle retirement residual to actual responsible cohorts, never erase it. |  |
| a_stock | naoh_solution | Stock ledger separates historically physically consumed stock from current physical stock, and each manufacture portion as finalized, eligible unexpanded native or carried vector. For one consistent gross-solution basis, opening+new=consumption+transfer+irreversible loss+closing; track NaOH component mass using measured fractions separately. Previously posted manufacture never reappears; carried vector accompanies consumed or irreversibly lost portions once. Keep unused irreversibly lost stock responsibility; unknown fate is a gap, not presumed air or safe disposal. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_design_electricity | design | Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` | Foreground measurement and register | meter start/end kWh; compute power W; hours; job id; overhead pool; drivers; supplier stages | Read calibrated electricity meter or validate integrated power logs against billing; separate cloud electricity included in purchased compute. | MJ | Each event/run and period reconciliation | Original cohort interval plus actual finite duties | Actual provider process and named subcontractor | per reference flow | Dated signed records; calibration/QA; stage provenance; complete units; uncertainty and gaps |
| cp_desktop_draw | design | Desktop engineering workstation, specified configuration | Foreground measurement and register | asset id; CPU; memory; storage; monitor; included components; original N0; finalized stages; R or V; C hours; d hours; beneficiary; retirement owner | Reconcile procurement and prior manufacture postings; use equipment occupancy logs and prospective capacity evidence; keep signed vector units distinct. | Item(s) | Each event/run and period reconciliation | Original cohort interval plus actual finite duties | Actual provider process and named subcontractor | per reference flow | Dated signed records; calibration/QA; stage provenance; complete units; uncertainty and gaps |
| cp_assignment_output | design | Accepted waste-management engineering assignment | Foreground measurement and register | contract id; project stratum; site; delivered plans/studies; acceptance date; quality criteria; duty interval; original cohort; original Q; outstanding events | Reconcile signed scope, accepted deliverables and original positive Q; preserve finite contracted support events through completion. | Item(s) | Each event/run and period reconciliation | Original cohort interval plus actual finite duties | Actual provider process and named subcontractor | per reference flow | Dated signed records; calibration/QA; stage provenance; complete units; uncertainty and gaps |
| cp_lab_service | field | Groundwater sample analysis service for dissolved lead by ICP-MS | Foreground measurement and register | sample ids; filtration/preservation; analyte; method; completed analyses; lab QA; supplier S analyses; included stages; custody | Use sample chain-of-custody plus completed analytical reports and invoices; custody alone is not completed analysis. | Item(s) | Each event/run and period reconciliation | Original cohort interval plus actual finite duties | Actual provider process and named subcontractor | per reference flow | Dated signed records; calibration/QA; stage provenance; complete units; uncertainty and gaps |
| cp_field_diesel | field | Diesel fuel for field-investigation van | Foreground measurement and register | fuel grade/batch and origin evidence; total and fossil-carbon kg per kg actual fuel; blend composition without equating volume share to carbon share; fuel receipts; opening/closing tank; consumed and actually combusted kg; unused loss and fate; litres; density and temperature; route; km; vehicle load; passengers/jobs; combustion boundary | Reconcile tank and purchase logs; allocate actual shared route by justified driver before expansion; retain empty return responsibility. | kg | Each event/run and period reconciliation | Original cohort interval plus actual finite duties | Actual provider process and named subcontractor | per reference flow | Dated signed records; calibration/QA; stage provenance; complete units; uncertainty and gaps |
| cp_pump_draw | field | Portable electric groundwater sampling pump | Foreground measurement and register | pump serial; wetted materials; motor rating; N0; original manufacturing history; R or V; C pump-hours; d pump-hours; decontamination; retirement | Use procurement configuration, pump-hour meter, prior postings and capacity review; actual decontamination chemicals need separate cards. | Item(s) | Each event/run and period reconciliation | Original cohort interval plus actual finite duties | Actual provider process and named subcontractor | per reference flow | Dated signed records; calibration/QA; stage provenance; complete units; uncertainty and gaps |
| cp_field_electricity | field | Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` | Foreground measurement and register | pump meter kWh; instrument power W; operating hours; job; meter uncertainty; provider; supplier boundary | Use calibrated plug meter or validated power-time integration for the actual equipment interval. | MJ | Each event/run and period reconciliation | Original cohort interval plus actual finite duties | Actual provider process and named subcontractor | per reference flow | Dated signed records; calibration/QA; stage provenance; complete units; uncertainty and gaps |
| cp_diesel_co2 | field | Carbon dioxide, fossil, to air | Foreground measurement and register | actually combusted diesel kg; batch and origin evidence; total/fossil carbon mass fractions; fossil carbon-to-CO2 fraction; origin-specific formed/captured/net CO2; measured net exhaust fossil share if used; test/model source and interval; air compartment; fossil/biogenic carbon residues and other species; unresolved-origin coverage | Link the actual-combustion balance and fuel-origin evidence to the fossil-only CO2 rule; verify origin-specific conversion, capture, measured-net alternative and remaining carbon fates without double deduction. Unknown origin or fate blocks completeness; no generic emission factor is supplied. | kg | Each event/run and period reconciliation | Original cohort interval plus actual finite duties | Actual provider process and named subcontractor | per reference flow | Dated signed records; calibration/QA; stage provenance; complete units; uncertainty and gaps |
| cp_pilot_electricity | pilot | Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` | Foreground measurement and register | run id; contracted purpose; meter kWh; duty event/version; failed/idle interval; project cohort; original Q | Read calibrated pilot meter by run; reconcile idle/failure and follow-up event versions to original cohort. | MJ | Each event/run and period reconciliation | Original cohort interval plus actual finite duties | Actual provider process and named subcontractor | per reference flow | Dated signed records; calibration/QA; stage provenance; complete units; uncertainty and gaps |
| cp_deionized_water | pilot | Deionized water supplied for engineering bench tests | Foreground measurement and register | water batch; conductivity; grade; source; calibrated water meter volume; temperature; density; consumed/remaining; test id | Weigh supply bottles or read calibrated water meter and actual density; reconcile rinse and sample destinations. | kg | Each event/run and period reconciliation | Original cohort interval plus actual finite duties | Actual provider process and named subcontractor | per reference flow | Dated signed records; calibration/QA; stage provenance; complete units; uncertainty and gaps |
| cp_naoh_solution | pilot | Sodium hydroxide aqueous solution, 30% by mass | Foreground measurement and register | batch; certificate fraction; gross opening; historically consumed; newly purchased; native/finalized/carried manufacture portions; consumed; transfer; loss fate; closing; V units | Weigh solution withdrawals and closing stock with calibrated scales; reconcile safety and inventory records; measure composition for component balance. | kg | Each event/run and period reconciliation | Original cohort interval plus actual finite duties | Actual provider process and named subcontractor | per reference flow | Dated signed records; calibration/QA; stage provenance; complete units; uncertainty and gaps |
| cp_alkaline_waste | pilot | Spent aqueous alkaline sodium-hydroxide bench-test solution | Foreground measurement and register | test id; gross kg; NaOH fraction; contaminants; container tare; generation; stored; dispatch; receipt; completed treatment; original cohort/Q; fate gaps | Weigh waste at generation/storage/dispatch and reconcile compositional assay and hazardous classification with actual route evidence. | kg | Each event/run and period reconciliation | Original cohort interval plus actual finite duties | Actual provider process and named subcontractor | per reference flow | Dated signed records; calibration/QA; stage provenance; complete units; uncertainty and gaps |
| cp_neutralization_service | settlement | Off-site hydrochloric-acid neutralization service for spent sodium-hydroxide test solution | Foreground measurement and register | waste batch; chemistry; operator; route; dispatch; custody receipt; completed kg; pH completion certificate; supplier S completed kg; brine/sludge outputs and downstream exclusions; original Q; prior forecast version | Reconcile batch completion certificate and supplier reference basis; preserve pending portion, replace matching scenario once; old waste keeps original generating Q. | kg | Each event/run and period reconciliation | Original cohort interval plus actual finite duties | Actual provider process and named subcontractor | per reference flow | Dated signed records; calibration/QA; stage provenance; complete units; uncertainty and gaps |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_energy | design_electricity; field_electricity; pilot_electricity | MJ=3.6*kWh; kWh=sum(W*h)/1000. Allocate metered pool first; normalize original cohort once. | cp_design_electricity; cp_field_electricity; cp_pilot_electricity | Native electricity in MJ per reference flow |  |
| calc_supplier | all upstream product/service inputs | After native allocation, q_native is the eligible unexpanded INPUT quantity for the original cohort; multiplier=q_native/S with compatible finite S>0. Sum supplier-expanded cohort vectors with direct elementary and carried cohort vectors, then divide that sum by original finite positive Q exactly once. Existing per-reference numerical views are algebraically equivalent reporting of this operation, not a second normalization. Native and carried pathways are exclusive; no supplier call for waste outputs or elementary emissions. | native ledger; stage history; supplier scope and S | Once-only expanded vector |  |
| calc_asset | desktop_draw; pump_draw | Apply a_asset in declared phase and native OR carried branch; preserve N0/history and allocate retirement residual without rewriting prior outputs. | cp_desktop_draw; cp_pump_draw | D or D_V and conserved remaining capacity/burden |  |
| calc_stock | naoh_solution; alkaline_waste | Apply a_stock on gross solution kg and separately NaOH component; unknown fate is explicit. Treatment completion is independently measured gross input, not component mass. | cp_naoh_solution; cp_deionized_water; cp_alkaline_waste | Conserved physical and stage ledgers |  |
| calc_duties | pilot_electricity; neutralization_service | Maintain nonexchange event id, original Q, performing-process row ids, pending estimate, actual interval and matched replacement/delta version. Receipt is not completion; actual replaces matching scenario once. | cp_pilot_electricity; cp_neutralization_service; cp_assignment_output | Actual and pending separately; no double count |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_sources | all rows | Record actual chemistry/grade/technology, temporal/geographic coverage, detection/measurement uncertainty, data gaps, supplier boundary and UUID status. No borrowed default dose, life or factor. | Certificates, meter QA, contracts and full compatible supplier record |
| dq_scope | all strata | Map actual resources and missing cards per stratum; mere engineering coverage does not prove a radioactive/chemical-agent handling inventory. Do not claim full cradle-to-grave compliance or permit approval from these general source pages. | Applicability matrix; boundary and exclusions register |

### Synthetic conservation examples (illustration only; no defaults)

All numbers below are synthetic. Original cohort Q=2 accepted compatible assignments. A measured 30 MJ pool has drivers 4 and 2 for the delivered work and a failed/idle activity; the failed/idle activity is traced to the same original cohort. Shares 20+10=30 MJ; no burden is left in the zero-output activity. Thus 15 MJ/reference flow calls an electricity supplier with S=5 MJ exactly 3 times, not 15 times; output remains 1 Item(s). Supplier vector [10,-2] uses declared abstract environmental component units [U1,U2] per 5 MJ; the expanded vector is [30,-6] U1,U2 per reference flow. These are finite signed abstract component units, not emission factors. A known zero pool bypasses division; unknown drivers block.

Desktop manufacture: N0=1 Item(s), finalized history=0.2 Item(s), unexpanded R=0.8 Item(s), C=80 hours. d=20 hours gives D=0.2 Item(s), R_next=0.6 and C_next=60. Of D, 0.15 serves design and 0.05 failed review, both assigned to original Q=2. A compatible manufacturer S=2 Item(s) yields (0.2/2)/2=0.05 supplier calls/reference flow. Preserve history 0.2+draw0.2+remaining0.6=1. Evidence revises remaining C prospectively from60 to30 hours without changing history; next d=10 gives D=0.2, R_next=0.4,C_next=20, the next draw0.2 again belongs to original Q=2, and retirement with no further use settles remaining0.4 to that same responsible cohort: manufacturer calls (0.4/2)/2=0.1 per reference flow. Finalized history0.2+first draw0.2+second draw0.2+retirement0.4=1, remaining manufacture0; unused capacity20 is retired, not a further draw. Actual equipment disposal remains a separate route gap, not presumed by manufacture settlement. A carried alternative for the same initial phase is V=[8,-4] U1,U2, d20/C80 => draw[2,-1], remaining[6,-3], capacity60; no native manufacture call and never combine it with the native branch. If d=0,C=0,R=0.8, preserve all; if R=0,C=8,d=2, no division for burden and C_next=6. Invalid negative/unknown operands block before these branches.

NaOH stock: original10 kg solution had2 kg historically consumed (manufacture finalized), leaving8 kg physical opening; add2 kg newly purchased unexpanded, total10. Opening8 kg carries vector[8,4] U1,U2. Consume3 kg from opening plus1 kg new; lose1 kg opening irreversibly to an unlocated spill; close4 kg opening plus1 kg new. Gross balance8+2=4 consumed+1 loss+5 closing. Carried postings[3,1.5]+[1,0.5]=[4,2]; closing[4,2], total[8,4]. New unexpanded manufacture1 kg consumed calls S=2 kg solution 0.5 times/cohort (0.25/reference); remaining new1 kg stays eligible, no old manufacture repeats. All solution fractions in this example are0.30 NaOH: opening component2.4+new0.6=consumed1.2+loss0.3+closing1.5 kg. Add6 kg measured deionized water to consumed4 kg solution =>10 kg spent solution containing1.2 kg NaOH. Loss1 kg gross (0.3 kg NaOH) is not added to spent solution and has unknown air/non-air fate, an explicit unresolved gap; no false air closure.

Waste cohort Q=2 generates10 kg spent solution. Dispatch8, store2; operator receives8 but completion versionv1 proves only5 kg neutralized, leaving3 received pending plus2 stored pending. On compatible S=2 kg completed-input treatment basis actual calls=5/2=2.5 per cohort,1.25/reference; a scenario of total10 kg must be replaced for the matching5 kg, leaving5 kg pending scenario separately. Versionv2 completes the other3 received kg: actual increment3/2=1.5 calls/cohort (0.75/reference), cumulative4 calls/cohort (2/reference), pending2 kg remains stored. Finalv3 dispatches/receives/completes2 kg: increment1 call/cohort (0.5/reference), total5 calls/cohort (2.5/reference), pending0; do not add v1/v2 cumulative totals again. Brine/sludge downstream fates remain unresolved unless separately evidenced; neutralization completion does not close them.

Finite internal follow-up event F belongs to original Q=2: pending scenario6 kWh, linked to pilot_electricity. Partial actual2 kWh replaces matched2, leaving4 pending; final actual3 kWh for remaining scope replaces pending4, total actual5 kWh=18 MJ/cohort=9 MJ/reference. A compatible S=3 MJ supplier is called3 times/reference. Partial actual7.2 MJ/cohort plus14.4 MJ pending scenario are separate; final18 MJ replaces their matched scope, rather than adding to them. Every actual run has performing-process protocol cp_pilot_electricity; no purchased session is invented. Unknown treatment or support remains pending, never zero.

Synthetic carbon-origin diagnostic only (not a fuel factor): actually combusted fuel=1 kg, total carbon=0.8 kg, fossil share of that carbon=0.75, all carbon forms CO2, captured fossil CO2=0.22 kg and biogenic capture=0. Then w_C_fossil=0.6, formed fossil CO2=2.2 kg, net fossil CO2=1.98 kg and uncaptured biogenic CO2=0.733333 kg; net total=2.713333 kg. A measured net-exhaust route must reproduce that partition using its evidenced net fossil share, with no second capture deduction. Unknown origin or capture exceeding formed fossil CO2 blocks a complete result; do not clamp a negative result to zero.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_identity | all rows | Require one accepted assignment with full qualifiers and unambiguous boundary; every applicable row has a specific identity, process-owned protocol, compatible unit, collection coverage and actual source. Unresolved UUIDs, supplier scopes, missing route cards, physical fates and unknown duties remain explicit blockers to completeness; candidate status grants no scientific, regulatory or translation approval. |  |
| v_conservation | all processes | Check native/carried/finalized exclusivity, original Q, all pool beneficiaries, capacity/history/retirement conservation, gross-mixture and component balances, species-specific air/non-air fates, waste timing and once-only settlement. Test zero draw, zero pool, zero remaining burden, unknown/negative/nonfinite inputs and positive non-unit supplier reference. Reconcile both languages and separate measured, estimated, pending and not_applicable statuses. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Candidate engineering-service foreground inventory for one qualified assignment. |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Compatible declared engineering assignment after resolving actual data and identity gaps. |
| excluded_use | Waste treatment per tonne, automatic client facility lifecycle, avoided-impact credits, universal nuclear/chemical-agent handling, regulatory approval or unqualified comparisons. |
| required_metadata | Reference qualifiers; original Q; actual boundary/processes; cohort histories; source and supplier scopes; duties/versions; methods; uncertainty. |
| required_quality_disclosure | Unresolved service and inventory identities, blank unsupported property/unit UUIDs, route gaps, historical identity evidence, pending treatment/follow-up, unknown loss fate. |
| update_trigger | New scope/stratum/chemistry, completed duty, changed supplier or capacity, corrected stock/fate record or new identity evidence. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | United Nations Statistics Division, CPC Ver.3.0 Explanatory Notes, 30 June 2025, PDF pp.423–425. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full category and adjacent exclusions only; no lifecycle boundary, treatment factor, technology approval or service amount. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pp.30,33,38,44,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf  Also PDF p.88, section11.2, origin-separated reporting.| Functional service magnitude/duration/quality, disclosed boundary/exclusions and allocation principles only. Atomic cards, ledgers and numerical examples are authored candidate policies, not empirical source recipes; no whole-standard compliance claimed.  Supports separate biogenic/non-biogenic reporting; origin-specific stoichiometry is an authored candidate calculation, not a source emission factor or proof of fuel origin.|
