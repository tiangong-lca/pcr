---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-furniture-and-other-household-appliances
status: candidate
content_maturity: authored_methodology
language: en-US
sync_with: pcr.zh-CN.md
---

# Leasing or rental services concerning furniture and other household appliances

## 1. Scope and Applicability

This candidate methodology covers non-financial rental without operator across providers, brands and models for every household furnishing/appliance function in UN CPC3 73230. Classification duration is irrelevant, while duration is essential to measurement. It supplies one availability-hour reference package with separate functional/configuration strata, not a claim that all goods deliver equivalent benefit. It includes mattresses/supports; electrical and non-electrical refrigerators/cookers/washers/fans/toasters/mixers and other actual appliances; kitchen/tableware, crockery, cutlery and ornaments. Conditional cards illustrate exact configurations; actual alternatives remain in scope and require additional specific cards and evidence.

Exclude financial leasing, sale/ownership transfer as the output, operator-supplied activities, separately sold repair, office furniture/equipment of 73123, home-entertainment equipment/media of 73210/73220, household linen 73250 and DIY machinery 73270. Do not exclude a 73230 household chair or crockery solely because used at an event. An entire multi-function event hire package needs separately reviewed classification and split outputs. GHG source supports product-GHG principles only; JRC2017 is furniture procurement guidance and JRC2019 is a historical household-appliance research example, not a rental standard, current law or full EF conformity. This PCR authors the explicit accounting/collection rules below and adopts no empirical numerical defaults from them.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-furniture-and-other-household-appliances |
| classification_refs | CPC 3.0 73230 (scope proposal, not an accepted mapping) |
| covered_products | Household furniture including mattresses/supports; electrical/non-electrical household appliances; kitchen/tableware; crockery; cutlery; ornaments |
| excluded_products | Financial leasing; goods sales; operator services; separately sold repair; adjacent office/entertainment/linen/DIY classes |
| representative_product | One qualified promised household item available for one hour in its declared function/configuration stratum |
| production_route | owned asset or disjoint external rental; preparation; delivery; fulfilled functional availability; return; maintenance; retirement |
| market_state | Temporary possession/access without operator or financing output; original and reused assets declared |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Qualified availability of one promised household furniture/appliance/tableware/ornament object with declared function and performance |
| How much | 1 Item(s), explicitly one promised-object-hour rental package, output row rental_output |
| How well | Capacity, dimensions, safety/hygiene and function tested for the declared stratum; standby and substitute duties meet the same promise |
| How long or cycle | One actual elapsed hour; Q computed from qualified clipped seconds, never contract billing days by assumption |
| reference_flow_link | rental_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | One qualified household-item rental hour |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum; exact object/configuration and chemistry; promised quantity and capacity; dimensions/performance; hygiene/safety evidence; duty interval and timezone; observation window and elapsed-time rule; owned/subrental stage owner; actual-use profile; original/prior-posting state; lifetime and remaining-capacity basis; observation/completed/prospective mode; future obligations/scenarios; supplier/reference/vector cuts; waste/treatment responsibility; identity and evidence gaps |

All required qualifiers must be declared in dataset metadata, process notes or reference-flow comments. Count support is a package-count convention, not an official time-service identity; the reference product UUID remains unresolved.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| mu_service | reference output | declared service package count | Item(s) | Use cr_service seconds/(3600 s/package), then 1 package=1 Item(s); do not infer h property from count identity. No kilograms, seating capacity, washing cycles or cooled volume convert to reference count without an explicit separate function model. |
| mu_energy | electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Original kWh *3.6 MJ/kWh once before attribution and supplier-reference matching. cp_preparation, cp_use and cp_support keep disjoint scopes. |
| mu_native | assets transport materials waste | compatible physical property | Item(s); kg; t km; vehicle km | Use original quantity and unit, evidence-backed volume-density/moisture conversions, matching supplier R and single normalization. Asset count/mass and native service hours differ; waste wet feed is not contained solute mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified owned or purchased rental objects with original manufacture and acquisition/posting history; do not begin with a burden-free used item |
| starting_condition_role | Auditable entry to this provider service chain, not a cut-off from earlier manufacture |
| product_classification_scope | CPC 3.0 73230; un-cpc3-2025 |
| recursive_input_rule | External same-category input uses actual compatible native rental service and supplier included-stage cut once; no self-recursion |
| upstream_dataset_requirement | Positive unit-compatible original supplier reference, exact configuration/chemistry/geography/time and included manufacture/operation/treatment stages; missing background remains gap |
| disclosure | Strata, functional promise, Q, period/lifetime mode, owned/subrent responsibilities, full stock/capacity histories, future scenarios, supplier cuts and every omitted identity/route/elementary flow |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| sb_scope | all functional strata | Cover the entire cross-brand household rental category: furniture including mattresses/supports, electrical and non-electrical appliances, kitchen/tableware, crockery, cutlery and ornaments. A wooden chair is not a mattress, a refrigerator is not a washing machine, a knife is not an ornament. Preserve configuration-specific function, capacity, hygiene and performance strata; do not pool incompatible Q or imply comparability from equal count/hours. | un-cpc3-2025 |
| sb_life | all lifecycle stages | Full lifecycle includes attributable manufacture of original assets and replacements, packaging, provider/user functional operation, preparation/hygiene, storage/idle, delivery/collection, maintenance/refurbishment, support premises and actual retirement treatment. Include physical user-site energy/water/fuel caused by supplied function even when tenant procures it; exclude independently unrelated household activities with evidence. Capital/support inclusion is this PCR boundary, not a claim that GHG requires every non-attributable overhead. | ghg-product-2011; jrc-furniture-2017; jrc-appliances-2019 |
| sb_states | observed and lifetime results | Declare observed-period, completed-lifetime or prospective-full-lifecycle mode. An observed period alone is not a full lifecycle: carry conserved asset/manufacture and future maintenance/replacement/retirement obligations to the same responsible beneficiary population, with scenarios and uncertainty where evidence is future. Completed lifetime closes all residuals. Missing future burden blocks a complete claim; never dump whole retirement burdens only into its final reporting period. | ghg-product-2011 |
| sb_routes | conditional atomic candidates | The inventory supplies concrete conditional candidates, not universal BOM or verified disposal routes. For every actual material, fuel, battery chemistry, refrigerant, repair part, coating, biocide, direct emission or treatment absent from cards, add a specific atomic card and process-owned protocol or retain an explicit blocking gap; never silently exclude non-electrical goods, mattresses, tableware or alternate technologies. JRC furniture criteria have a narrower procurement scope; JRC appliances historical sample omits many UN products. Their empirical lives, 1% maintenance, collection/transport rates, generic landfill and credits are not defaults. | jrc-furniture-2017; jrc-appliances-2019 |
| sb_cut | supplier and recursive inputs | Select one auditable supply cut per duty slice: owned manufacture/obligations or compatible purchased rental, with supplier R, units and included stages. A same-category rental input is purchased native service, never recursively rebuilt inside itself. Either a complete assembly vector or disaggregated parts model, never both. Inherited expanded vectors retain stated unit, allocation and normalization basis and are not new purchased flows. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assets | Asset and lifetime obligation attribution | required | actual category duties; conditional rows require occurrence/absence evidence | foreground stage; separate supplier cut | Q Item(s) |
| logistics | Delivery and collection | required | actual category duties; conditional rows require occurrence/absence evidence | foreground stage; separate supplier cut | Q Item(s) |
| preparation | Cleaning repair and refrigerant handling | required | actual category duties; conditional rows require occurrence/absence evidence | foreground stage; separate supplier cut | Q Item(s) |
| use | Supplied functional use | required | actual category duties; conditional rows require occurrence/absence evidence | foreground stage; separate supplier cut | Q Item(s) |
| retirement | Waste custody and actual treatment | required | actual category duties; conditional rows require occurrence/absence evidence | foreground stage; separate supplier cut | Q Item(s) |
| support | Rental support and premises | required | actual category duties; conditional rows require occurrence/absence evidence | foreground stage; separate supplier cut | Q Item(s) |

### Process: Asset and lifetime obligation attribution (`assets`)

#### Inputs

##### Product flows

###### Solid-wood dining chair (`asset_chair`)

Mandatory quantity derivation: For the evidenced exact configuration apply cr_capital to its original native quantity N0, residual fraction f and complete remaining capacity C. B=N0*f*d/C in original item units; expand B/R with the matching manufacture-only supplier vector, then divide by Q once. Do not separately add supplier-contained BOM, assembly, initial refrigerant or packaging.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Conditional representative configuration for seating furniture; not a universal proxy for other functions or materials.

Source role: UN establishes the household rental class, including mattresses/supports. JRC furniture PDF20,23-26 gives furniture/mattress scope and general materials/manufacture/refurbishment lifecycle context only. GHG gives general unit/lifecycle/allocation principles. Exact wood, foam, steel, configuration, quantity and lifetime in this card are authored conditional candidates requiring foreground/supplier evidence, not verified by these citations.

- Selected flow: Solid-wood dining chair
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`; `jrc-furniture-2017`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_chair)
  - Upper: max(H_asset_chair)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_chair
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polyurethane-foam mattress (`asset_mattress`)

Mandatory quantity derivation: For the evidenced exact configuration apply cr_capital to its original native quantity N0, residual fraction f and complete remaining capacity C. B=N0*f*d/C in original item units; expand B/R with the matching manufacture-only supplier vector, then divide by Q once. Do not separately add supplier-contained BOM, assembly, initial refrigerant or packaging.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Conditional representative configuration for mattress with evidenced foam and cover configuration; not a universal proxy for other functions or materials.

Source role: UN establishes the household rental class, including mattresses/supports. JRC furniture PDF20,23-26 gives furniture/mattress scope and general materials/manufacture/refurbishment lifecycle context only. GHG gives general unit/lifecycle/allocation principles. Exact wood, foam, steel, configuration, quantity and lifetime in this card are authored conditional candidates requiring foreground/supplier evidence, not verified by these citations.

- Selected flow: Polyurethane-foam mattress
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`; `jrc-furniture-2017`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_mattress)
  - Upper: max(H_asset_mattress)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_mattress
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Steel mattress support frame (`asset_support_frame`)

Mandatory quantity derivation: For the evidenced exact configuration apply cr_capital to its original native quantity N0, residual fraction f and complete remaining capacity C. B=N0*f*d/C in original item units; expand B/R with the matching manufacture-only supplier vector, then divide by Q once. Do not separately add supplier-contained BOM, assembly, initial refrigerant or packaging.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Conditional representative configuration for mattress supports; not a universal proxy for other functions or materials.

Source role: UN establishes the household rental class, including mattresses/supports. JRC furniture PDF20,23-26 gives furniture/mattress scope and general materials/manufacture/refurbishment lifecycle context only. GHG gives general unit/lifecycle/allocation principles. Exact wood, foam, steel, configuration, quantity and lifetime in this card are authored conditional candidates requiring foreground/supplier evidence, not verified by these citations.

- Selected flow: Steel mattress support frame
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`; `jrc-furniture-2017`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_support_frame)
  - Upper: max(H_asset_support_frame)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_support_frame
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a domestic refrigerator (`asset_fridge`)

Mandatory quantity derivation: For the evidenced exact configuration apply cr_capital to its original native quantity N0, residual fraction f and complete remaining capacity C. B=N0*f*d/C in original item units; expand B/R with the matching manufacture-only supplier vector, then divide by Q once. Do not separately add supplier-contained BOM, assembly, initial refrigerant or packaging.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Conditional representative configuration for R134a refrigeration equipment; not a universal proxy for other functions or materials.

Source role: UN establishes the rental class. JRC appliances PDF19-25 supports general manufacture, use, maintenance and retirement context for refrigerators, room air conditioners and washing machines in its sample. It does not verify this R134a/R32 chemistry, exact configuration/BOM or any default quantity/life. GHG gives general accounting principles; the specific configuration and phase method are authored candidates requiring primary evidence.

- Selected flow: R134a domestic refrigerator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`; `jrc-appliances-2019`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_fridge)
  - Upper: max(H_asset_fridge)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_fridge
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R32 room air conditioner (`asset_aircon`)

Mandatory quantity derivation: For the evidenced exact configuration apply cr_capital to its original native quantity N0, residual fraction f and complete remaining capacity C. B=N0*f*d/C in original item units; expand B/R with the matching manufacture-only supplier vector, then divide by Q once. Do not separately add supplier-contained BOM, assembly, initial refrigerant or packaging.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Conditional representative configuration for R32 room cooling equipment; not a universal proxy for other functions or materials.

Source role: UN establishes the rental class. JRC appliances PDF19-25 supports general manufacture, use, maintenance and retirement context for refrigerators, room air conditioners and washing machines in its sample. It does not verify this R134a/R32 chemistry, exact configuration/BOM or any default quantity/life. GHG gives general accounting principles; the specific configuration and phase method are authored candidates requiring primary evidence.

- Selected flow: R32 room air conditioner
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`; `jrc-appliances-2019`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_aircon)
  - Upper: max(H_asset_aircon)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_aircon
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electric household washing machine (`asset_washer`)

Mandatory quantity derivation: For the evidenced exact configuration apply cr_capital to its original native quantity N0, residual fraction f and complete remaining capacity C. B=N0*f*d/C in original item units; expand B/R with the matching manufacture-only supplier vector, then divide by Q once. Do not separately add supplier-contained BOM, assembly, initial refrigerant or packaging.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Conditional representative configuration for washing appliance; not a universal proxy for other functions or materials.

Source role: UN establishes the rental class. JRC appliances PDF19-25 supports general manufacture, use, maintenance and retirement context for refrigerators, room air conditioners and washing machines in its sample. It does not verify this R134a/R32 chemistry, exact configuration/BOM or any default quantity/life. GHG gives general accounting principles; the specific configuration and phase method are authored candidates requiring primary evidence.

- Selected flow: Electric household washing machine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`; `jrc-appliances-2019`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_washer)
  - Upper: max(H_asset_washer)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_washer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electric household fan (`asset_fan`)

Mandatory quantity derivation: For the evidenced exact configuration apply cr_capital to its original native quantity N0, residual fraction f and complete remaining capacity C. B=N0*f*d/C in original item units; expand B/R with the matching manufacture-only supplier vector, then divide by Q once. Do not separately add supplier-contained BOM, assembly, initial refrigerant or packaging.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Conditional representative configuration for air movement appliance; not a universal proxy for other functions or materials.

Source role: UN supports only the household product/rental classification scope. GHG supports functional/reference-unit, lifecycle and allocation principles only. The exact selected configuration, chemical composition, availability package and quantity path are authored choices requiring the declared collection and supplier evidence; no JRC product or chemistry verification is claimed.

- Selected flow: Electric household fan
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_fan)
  - Upper: max(H_asset_fan)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_fan
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electric bread toaster (`asset_toaster`)

Mandatory quantity derivation: For the evidenced exact configuration apply cr_capital to its original native quantity N0, residual fraction f and complete remaining capacity C. B=N0*f*d/C in original item units; expand B/R with the matching manufacture-only supplier vector, then divide by Q once. Do not separately add supplier-contained BOM, assembly, initial refrigerant or packaging.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Conditional representative configuration for toasting appliance; not a universal proxy for other functions or materials.

Source role: UN supports only the household product/rental classification scope. GHG supports functional/reference-unit, lifecycle and allocation principles only. The exact selected configuration, chemical composition, availability package and quantity path are authored choices requiring the declared collection and supplier evidence; no JRC product or chemistry verification is claimed.

- Selected flow: Electric bread toaster
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_toaster)
  - Upper: max(H_asset_toaster)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_toaster
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electric food mixer (`asset_mixer`)

Mandatory quantity derivation: For the evidenced exact configuration apply cr_capital to its original native quantity N0, residual fraction f and complete remaining capacity C. B=N0*f*d/C in original item units; expand B/R with the matching manufacture-only supplier vector, then divide by Q once. Do not separately add supplier-contained BOM, assembly, initial refrigerant or packaging.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Conditional representative configuration for mixing appliance; not a universal proxy for other functions or materials.

Source role: UN supports only the household product/rental classification scope. GHG supports functional/reference-unit, lifecycle and allocation principles only. The exact selected configuration, chemical composition, availability package and quantity path are authored choices requiring the declared collection and supplier evidence; no JRC product or chemistry verification is claimed.

- Selected flow: Electric food mixer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_mixer)
  - Upper: max(H_asset_mixer)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_mixer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Propane household cooktop (`asset_gas_cooker`)

Mandatory quantity derivation: For the evidenced exact configuration apply cr_capital to its original native quantity N0, residual fraction f and complete remaining capacity C. B=N0*f*d/C in original item units; expand B/R with the matching manufacture-only supplier vector, then divide by Q once. Do not separately add supplier-contained BOM, assembly, initial refrigerant or packaging.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Conditional representative configuration for non-electrical cooking appliance; not a universal proxy for other functions or materials.

Source role: UN supports only the household product/rental classification scope. GHG supports functional/reference-unit, lifecycle and allocation principles only. The exact selected configuration, chemical composition, availability package and quantity path are authored choices requiring the declared collection and supplier evidence; no JRC product or chemistry verification is claimed.

- Selected flow: Propane household cooktop
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_gas_cooker)
  - Upper: max(H_asset_gas_cooker)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_gas_cooker
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Stainless-steel saucepan (`asset_saucepan`)

Mandatory quantity derivation: For the evidenced exact configuration apply cr_capital to its original native quantity N0, residual fraction f and complete remaining capacity C. B=N0*f*d/C in original item units; expand B/R with the matching manufacture-only supplier vector, then divide by Q once. Do not separately add supplier-contained BOM, assembly, initial refrigerant or packaging.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Conditional representative configuration for non-electrical kitchenware; not a universal proxy for other functions or materials.

Source role: UN supports only the household product/rental classification scope. GHG supports functional/reference-unit, lifecycle and allocation principles only. The exact selected configuration, chemical composition, availability package and quantity path are authored choices requiring the declared collection and supplier evidence; no JRC product or chemistry verification is claimed.

- Selected flow: Stainless-steel saucepan
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_saucepan)
  - Upper: max(H_asset_saucepan)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_saucepan
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Porcelain dinner plate (`asset_plate`)

Mandatory quantity derivation: For the evidenced exact configuration apply cr_capital to its original native quantity N0, residual fraction f and complete remaining capacity C. B=N0*f*d/C in original item units; expand B/R with the matching manufacture-only supplier vector, then divide by Q once. Do not separately add supplier-contained BOM, assembly, initial refrigerant or packaging.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Conditional representative configuration for crockery and tableware; not a universal proxy for other functions or materials.

Source role: UN supports only the household product/rental classification scope. GHG supports functional/reference-unit, lifecycle and allocation principles only. The exact selected configuration, chemical composition, availability package and quantity path are authored choices requiring the declared collection and supplier evidence; no JRC product or chemistry verification is claimed.

- Selected flow: Porcelain dinner plate
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_plate)
  - Upper: max(H_asset_plate)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_plate
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Stainless-steel table knife (`asset_knife`)

Mandatory quantity derivation: For the evidenced exact configuration apply cr_capital to its original native quantity N0, residual fraction f and complete remaining capacity C. B=N0*f*d/C in original item units; expand B/R with the matching manufacture-only supplier vector, then divide by Q once. Do not separately add supplier-contained BOM, assembly, initial refrigerant or packaging.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Conditional representative configuration for cutlery; not a universal proxy for other functions or materials.

Source role: UN supports only the household product/rental classification scope. GHG supports functional/reference-unit, lifecycle and allocation principles only. The exact selected configuration, chemical composition, availability package and quantity path are authored choices requiring the declared collection and supplier evidence; no JRC product or chemistry verification is claimed.

- Selected flow: Stainless-steel table knife
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_knife)
  - Upper: max(H_asset_knife)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_knife
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Soda-lime-glass ornament (`asset_ornament`)

Mandatory quantity derivation: For the evidenced exact configuration apply cr_capital to its original native quantity N0, residual fraction f and complete remaining capacity C. B=N0*f*d/C in original item units; expand B/R with the matching manufacture-only supplier vector, then divide by Q once. Do not separately add supplier-contained BOM, assembly, initial refrigerant or packaging.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Conditional representative configuration for ornaments; not a universal proxy for other functions or materials.

Source role: UN supports only the household product/rental classification scope. GHG supports functional/reference-unit, lifecycle and allocation principles only. The exact selected configuration, chemical composition, availability package and quantity path are authored choices requiring the declared collection and supplier evidence; no JRC product or chemistry verification is claimed.

- Selected flow: Soda-lime-glass ornament
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s); Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_asset_ornament)
  - Upper: max(H_asset_ornament)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for asset_ornament
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a refrigerator rental service (`subrental_fridge`)

Mandatory quantity derivation: Actual purchased native item h for identified fridge duty slices, using cp_subrent and cr_supplier; exclude the same slices from owned manufacture/obligations and subtract supplier-covered operation, transport and treatment from own rows. Other purchased configurations require separate specific cards.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


When an external provider supplies a refrigerator to fulfil the promise.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: R134a refrigerator rental service
- Flow property / unit: Rental-service quantity / item h; compatible service property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_subrent`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subrental_fridge)
  - Upper: max(H_subrental_fridge)
  - Unit: item h
  - Basis: Per reference flow, independently screened by qa_matched_records for subrental_fridge
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reusable polypropylene transport crate (`reusable_crate`)

Mandatory quantity derivation: Use original manufactured crate mass N0 in kg, not crate-loss mass per turn; apply cr_capital with actual compatible cycles or crate h, prior postings, capacity and idle users. Loss/retirement closes residual mass-equivalent burden and adds only uncovered actual waste treatment.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


When a reusable polypropylene crate crosses the boundary and its manufacture is not supplier-contained.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Reusable polypropylene transport crate
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_reusable_crate)
  - Upper: max(H_reusable_crate)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for reusable_crate
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Delivery and collection (`logistics`)

#### Inputs

##### Product flows

###### Loaded road freight transport service (`loaded_road`)

Mandatory quantity derivation: B=sum(actual allocated cargo tonnes * loaded leg km); use actual gross transported product plus packaging mass, complete cargo beneficiaries and cr_supplier. Record mode/load and supplier empty-return coverage. No generic distance assumption.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Actual outsourced loaded road delivery or collection outside another supplier cut.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Loaded road freight transport service
- Flow property / unit: Freight transport / t km; compatible flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_loaded_road)
  - Upper: max(H_loaded_road)
  - Unit: t km
  - Basis: Per reference flow, independently screened by qa_matched_records for loaded_road
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Empty diesel van travel service (`empty_van`)

Mandatory quantity derivation: Only actual empty vehicle km excluded from loaded supplier coverage. Allocate the leg once to all linked deliveries/returns using evidenced causal routing; cr_supplier. No addition of vehicle km to t km and no separate diesel for supplier-covered travel.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Actual empty diesel van leg not contained in loaded freight vector; different vehicles require specific new rows.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Empty diesel van travel service
- Flow property / unit: Vehicle distance / vehicle km; compatible flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_empty_van)
  - Upper: max(H_empty_van)
  - Unit: vehicle km
  - Basis: Per reference flow, independently screened by qa_matched_records for empty_van
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Cleaning repair and refrigerant handling (`preparation`)

#### Inputs

##### Product flows

###### Alternating current (`prep_power`)

Mandatory quantity derivation: Metered cleaning, testing and repair kWh * 3.6 MJ/kWh; disjoint attribution under cr_shared, then cr_supplier. No grid technology or factor follows from identity.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Electric preparation actually occurs.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_preparation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_prep_power)
  - Upper: max(H_prep_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for prep_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water (`wash_water`)

Mandatory quantity derivation: Metered or weighed freshwater delivered for preparation; convert volume with measured applicable density if needed; cr_shared then cr_supplier. Reused internal water is paired transfer, not new supply.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Water cleaning actually occurs.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Tap water
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_preparation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wash_water)
  - Upper: max(H_wash_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wash_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium carbonate (`sodium_carbonate`)

Mandatory quantity derivation: Actual formulation-specific sodium carbonate supply under cr_lots; pure-solute mass distinct from solution and wastewater mass; cr_supplier. Other detergent components require separate named cards and chemistry evidence.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Documented sodium-carbonate cleaning formulation; no universal detergent recipe.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Sodium carbonate
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_preparation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sodium_carbonate)
  - Upper: max(H_sodium_carbonate)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sodium_carbonate
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polyurethane mattress foam (`foam_repair`)

Mandatory quantity derivation: Actual new foam irreversibly used or lost in mattress repair under cr_lots then cr_supplier, excluding manufacture-only original foam. Collect chemistry, density and fire-treatment configuration.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Documented polyurethane foam repair.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Polyurethane mattress foam
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_preparation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_foam_repair)
  - Upper: max(H_foam_repair)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for foam_repair
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Stainless-steel screw (`steel_repair`)

Mandatory quantity derivation: Actual new screw mass under cr_lots then cr_supplier; document grade, replacement versus original components and surplus stocks. Other parts require their own cards.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Actual stainless-steel fastener replacement.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Stainless-steel screw
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_preparation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_repair)
  - Upper: max(H_steel_repair)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_repair
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Corrugated-cardboard box (`carton`)

Mandatory quantity derivation: Net newly supplied box mass irreversibly used or discarded under cr_lots, cr_shared and cr_supplier, with supplier-contained packaging excluded.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Actual disposable corrugated box outside supplier cut.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Corrugated-cardboard box
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_preparation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_carton)
  - Upper: max(H_carton)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for carton
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Virgin refrigerant R134a (`r134a_supply`)

Mandatory quantity derivation: For this exact chemical apply cr_refrigerant and cr_lots: new upstream quantity is previously unposted mass actually charged plus unposted irreversible handling/disposal loss. Already posted initial equipment charge or recovered reuse is no new virgin supply. Partial lots retain posted/unposted child state.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Only the matching actual refrigerant; blends, hydrocarbons and other chemistries require separate specific chains.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Virgin refrigerant R134a
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_refrigerant`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_supply)
  - Upper: max(H_r134a_supply)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_supply
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Virgin refrigerant R32 (`r32_supply`)

Mandatory quantity derivation: For this exact chemical apply cr_refrigerant and cr_lots: new upstream quantity is previously unposted mass actually charged plus unposted irreversible handling/disposal loss. Already posted initial equipment charge or recovered reuse is no new virgin supply. Partial lots retain posted/unposted child state.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Only the matching actual refrigerant; blends, hydrocarbons and other chemistries require separate specific chains.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Virgin refrigerant R32
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_refrigerant`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r32_supply)
  - Upper: max(H_r32_supply)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r32_supply
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### R134a, to air (`r134a_air`)

Mandatory quantity derivation: Single posting owner for independently evidenced atmospheric release events from unused, staging, installed and recovered ledgers under cr_refrigerant; all use-stage records are cross-references. Attribute event once, divide by Q only, no supply expansion. Unexplained balance residual is an unresolved gap, never assumed air.

Original collection and normalization context: Direct attributable elementary quantity B in kg; normalize B/Q exactly once; no supplier expansion, no second share after event attribution.


Matching actual chemical releases; absence requires evidence.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: R134a, to air
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_refrigerant`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_air)
  - Upper: max(H_r134a_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R32, to air (`r32_air`)

Mandatory quantity derivation: Single posting owner for independently evidenced atmospheric release events from unused, staging, installed and recovered ledgers under cr_refrigerant; all use-stage records are cross-references. Attribute event once, divide by Q only, no supply expansion. Unexplained balance residual is an unresolved gap, never assumed air.

Original collection and normalization context: Direct attributable elementary quantity B in kg; normalize B/Q exactly once; no supplier expansion, no second share after event attribution.


Matching actual chemical releases; absence requires evidence.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: R32, to air
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_refrigerant`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r32_air)
  - Upper: max(H_r32_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r32_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Supplied functional use (`use`)

#### Inputs

##### Product flows

###### Alternating current (`use_power`)

Mandatory quantity derivation: Actual attributable functional-use, standby and required idle energy during duty: metered kWh * 3.6 MJ/kWh, cr_shared then cr_supplier. Supplier-contained electricity excluded; tenant purchase does not remove product use from a full lifecycle result.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Electricity-using appliance/furniture configuration.

Source role: JRC appliances PDF19,24-25 supports function-related energy/water use for the appliances actually covered by its sample only, with no reuse of numerical profiles or inference for every other household product. GHG supports lifecycle attribution principles. This card applies to other evidenced configurations by the authored collection requirement, not by claiming JRC coverage; actual quantities and supplier cuts require foreground evidence.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_use`
- Sources: `jrc-appliances-2019`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_use_power)
  - Upper: max(H_use_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for use_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tap water (`use_water`)

Mandatory quantity derivation: Actual water for the supplied washing/cooking function, not all household demand; cr_shared then cr_supplier; volume conversion needs original unit and applicable density.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Water-consuming household appliance functional use.

Source role: JRC appliances PDF19,24-25 supports function-related energy/water use for the appliances actually covered by its sample only, with no reuse of numerical profiles or inference for every other household product. GHG supports lifecycle attribution principles. This card applies to other evidenced configurations by the authored collection requirement, not by claiming JRC coverage; actual quantities and supplier cuts require foreground evidence.

- Selected flow: Tap water
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_use`
- Sources: `jrc-appliances-2019`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_use_water)
  - Upper: max(H_use_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for use_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Propane (`propane`)

Mandatory quantity derivation: Actual supplied propane under cr_lots and cr_supplier. Burned mass, unused return, unburned handling losses and remaining stock are separate; upstream net supply is not identical to burned mass.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Propane cooktop configuration; other fuels require specific supply/emissions cards.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Propane
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_propane)
  - Upper: max(H_propane)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for propane
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### One qualified household-item rental hour (`rental_output`)

Mandatory quantity derivation: 1 Item(s)

Original collection and normalization context: Reference output Q Item(s), one item defined as one fulfilled promised-object-hour package; excluded from environmental-vector summation and supplier expansion.


All supplied functional strata; calculate separate Q for incompatible functions/configurations.

Source role: UN supports only the household product/rental classification scope. GHG supports functional/reference-unit, lifecycle and allocation principles only. The exact selected configuration, chemical composition, availability package and quantity path are authored choices requiring the declared collection and supplier evidence; no JRC product or chemistry verification is claimed.

- Selected flow: One qualified household-item rental hour
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_service`
- Sources: `un-cpc3-2025`; `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows


###### Carbon dioxide, fossil, to air (`co2_air`)

Mandatory quantity derivation: Direct attributable measured fossil CO2, or kg carbon actually oxidized to CO2 * 44/12 using cr_carbon; divide by Q without supplier expansion. No full oxidation default and no second capture subtraction from net measured exhaust.

Original collection and normalization context: Direct attributable elementary quantity B in kg; normalize B/Q exactly once; no supplier expansion, no second share after event attribution.


Actual own controlled propane combustion outside supplier vectors.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2_air)
  - Upper: max(H_co2_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Waste custody and actual treatment (`retirement`)

#### Inputs

##### Product flows

###### Wood chipping service for untreated solid-wood furniture waste (`treat_wood`)

Mandatory quantity derivation: In a prospective result, a separately labelled scenario follows the same generating-responsibility branch under cr_treatment_responsibility; only an independently evidenced durable-lifetime obligation uses L0 and cr_obligations before expansion. The scenario is not proof of actual treatment and is replaced by actual evidence. Candidate actual route only: only untreated wood with coating/contamination proof; dust/residues and their uncovered fates. B is actually treated matching feed mass, independently tied to dispatch IDs and owned responsibility; use cr_treatment_responsibility to select generating-job, stored-history or durable-obligation attribution, then cr_supplier. Already-attributed actual treatment bypasses any lifetime share. Supplier reference R must match feed cut and wet/dry mass. Close all outputs/residues through supplier coverage or new atomic cards and gaps; no automatic avoided-product credit.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Use only when this exact route is evidenced; another actual route needs a separate specific treatment card. Pending treatment remains gap or separately tagged scenario, replaced when actual evidence arrives.

Source role: GHG is cited only for general lifecycle/allocation/accounting principles. This exact feed/technology route is an authored conditional candidate: the citation verifies neither chemistry, facility acceptance, actual treatment, destruction/removal performance nor residue fate. Primary operator/feed/reference evidence is required; no furniture/appliance report is used as route proof.

- Selected flow: Wood chipping service for untreated solid-wood furniture waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_wood)
  - Upper: max(H_treat_wood)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_wood
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Controlled incineration service for polyurethane mattress foam waste (`treat_foam`)

Mandatory quantity derivation: In a prospective result, a separately labelled scenario follows the same generating-responsibility branch under cr_treatment_responsibility; only an independently evidenced durable-lifetime obligation uses L0 and cr_obligations before expansion. The scenario is not proof of actual treatment and is replaced by actual evidence. Candidate actual route only: actual foam formulation/fire additives, moisture and incinerator compatibility; ash/flue-gas residue responsibility. B is actually treated matching feed mass, independently tied to dispatch IDs and owned responsibility; use cr_treatment_responsibility to select generating-job, stored-history or durable-obligation attribution, then cr_supplier. Already-attributed actual treatment bypasses any lifetime share. Supplier reference R must match feed cut and wet/dry mass. Close all outputs/residues through supplier coverage or new atomic cards and gaps; no automatic avoided-product credit.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Use only when this exact route is evidenced; another actual route needs a separate specific treatment card. Pending treatment remains gap or separately tagged scenario, replaced when actual evidence arrives.

Source role: GHG is cited only for general lifecycle/allocation/accounting principles. This exact feed/technology route is an authored conditional candidate: the citation verifies neither chemistry, facility acceptance, actual treatment, destruction/removal performance nor residue fate. Primary operator/feed/reference evidence is required; no furniture/appliance report is used as route proof.

- Selected flow: Controlled incineration service for polyurethane mattress foam waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_foam)
  - Upper: max(H_treat_foam)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_foam
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Stainless-steel remelting service (`treat_steel`)

Mandatory quantity derivation: In a prospective result, a separately labelled scenario follows the same generating-responsibility branch under cr_treatment_responsibility; only an independently evidenced durable-lifetime obligation uses L0 and cr_obligations before expansion. The scenario is not proof of actual treatment and is replaced by actual evidence. Candidate actual route only: actual grade and contamination; slag/dust treatment ownership. B is actually treated matching feed mass, independently tied to dispatch IDs and owned responsibility; use cr_treatment_responsibility to select generating-job, stored-history or durable-obligation attribution, then cr_supplier. Already-attributed actual treatment bypasses any lifetime share. Supplier reference R must match feed cut and wet/dry mass. Close all outputs/residues through supplier coverage or new atomic cards and gaps; no automatic avoided-product credit.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Use only when this exact route is evidenced; another actual route needs a separate specific treatment card. Pending treatment remains gap or separately tagged scenario, replaced when actual evidence arrives.

Source role: GHG is cited only for general lifecycle/allocation/accounting principles. This exact feed/technology route is an authored conditional candidate: the citation verifies neither chemistry, facility acceptance, actual treatment, destruction/removal performance nor residue fate. Primary operator/feed/reference evidence is required; no furniture/appliance report is used as route proof.

- Selected flow: Stainless-steel remelting service
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_steel)
  - Upper: max(H_treat_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical dismantling service for refrigerant-depleted household appliances (`treat_eee`)

Mandatory quantity derivation: In a prospective result, a separately labelled scenario follows the same generating-responsibility branch under cr_treatment_responsibility; only an independently evidenced durable-lifetime obligation uses L0 and cr_obligations before expansion. The scenario is not proof of actual treatment and is replaced by actual evidence. Candidate actual route only: proof of refrigerant/oil removal and actual electronic/battery scope; sorted metals/plastics, dust and hazardous residues. B is actually treated matching feed mass, independently tied to dispatch IDs and owned responsibility; use cr_treatment_responsibility to select generating-job, stored-history or durable-obligation attribution, then cr_supplier. Already-attributed actual treatment bypasses any lifetime share. Supplier reference R must match feed cut and wet/dry mass. Close all outputs/residues through supplier coverage or new atomic cards and gaps; no automatic avoided-product credit.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Use only when this exact route is evidenced; another actual route needs a separate specific treatment card. Pending treatment remains gap or separately tagged scenario, replaced when actual evidence arrives.

Source role: GHG is cited only for general lifecycle/allocation/accounting principles. This exact feed/technology route is an authored conditional candidate: the citation verifies neither chemistry, facility acceptance, actual treatment, destruction/removal performance nor residue fate. Primary operator/feed/reference evidence is required; no furniture/appliance report is used as route proof.

- Selected flow: Mechanical dismantling service for refrigerant-depleted household appliances
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_eee)
  - Upper: max(H_treat_eee)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_eee
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Inert-waste landfill service for porcelain crockery (`treat_porcelain`)

Mandatory quantity derivation: In a prospective result, a separately labelled scenario follows the same generating-responsibility branch under cr_treatment_responsibility; only an independently evidenced durable-lifetime obligation uses L0 and cr_obligations before expansion. The scenario is not proof of actual treatment and is replaced by actual evidence. Candidate actual route only: actual porcelain feed and local facility acceptance; not assumed fate for unknown waste. B is actually treated matching feed mass, independently tied to dispatch IDs and owned responsibility; use cr_treatment_responsibility to select generating-job, stored-history or durable-obligation attribution, then cr_supplier. Already-attributed actual treatment bypasses any lifetime share. Supplier reference R must match feed cut and wet/dry mass. Close all outputs/residues through supplier coverage or new atomic cards and gaps; no automatic avoided-product credit.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Use only when this exact route is evidenced; another actual route needs a separate specific treatment card. Pending treatment remains gap or separately tagged scenario, replaced when actual evidence arrives.

Source role: GHG is cited only for general lifecycle/allocation/accounting principles. This exact feed/technology route is an authored conditional candidate: the citation verifies neither chemistry, facility acceptance, actual treatment, destruction/removal performance nor residue fate. Primary operator/feed/reference evidence is required; no furniture/appliance report is used as route proof.

- Selected flow: Inert-waste landfill service for porcelain crockery
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_porcelain)
  - Upper: max(H_treat_porcelain)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_porcelain
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cullet preparation service for soda-lime glass (`treat_glass`)

Mandatory quantity derivation: In a prospective result, a separately labelled scenario follows the same generating-responsibility branch under cr_treatment_responsibility; only an independently evidenced durable-lifetime obligation uses L0 and cr_obligations before expansion. The scenario is not proof of actual treatment and is replaced by actual evidence. Candidate actual route only: actual glass composition and contamination; reject fraction and uncovered disposal. B is actually treated matching feed mass, independently tied to dispatch IDs and owned responsibility; use cr_treatment_responsibility to select generating-job, stored-history or durable-obligation attribution, then cr_supplier. Already-attributed actual treatment bypasses any lifetime share. Supplier reference R must match feed cut and wet/dry mass. Close all outputs/residues through supplier coverage or new atomic cards and gaps; no automatic avoided-product credit.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Use only when this exact route is evidenced; another actual route needs a separate specific treatment card. Pending treatment remains gap or separately tagged scenario, replaced when actual evidence arrives.

Source role: GHG is cited only for general lifecycle/allocation/accounting principles. This exact feed/technology route is an authored conditional candidate: the citation verifies neither chemistry, facility acceptance, actual treatment, destruction/removal performance nor residue fate. Primary operator/feed/reference evidence is required; no furniture/appliance report is used as route proof.

- Selected flow: Cullet preparation service for soda-lime glass
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_glass)
  - Upper: max(H_treat_glass)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_glass
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Repulping service for corrugated-cardboard waste (`treat_cardboard`)

Mandatory quantity derivation: In a prospective result, a separately labelled scenario follows the same generating-responsibility branch under cr_treatment_responsibility; only an independently evidenced durable-lifetime obligation uses L0 and cr_obligations before expansion. The scenario is not proof of actual treatment and is replaced by actual evidence. Candidate actual route only: actual dry/wet feed and contamination; sludge/reject responsibility. B is actually treated matching feed mass, independently tied to dispatch IDs and owned responsibility; use cr_treatment_responsibility to select generating-job, stored-history or durable-obligation attribution, then cr_supplier. Already-attributed actual treatment bypasses any lifetime share. Supplier reference R must match feed cut and wet/dry mass. Close all outputs/residues through supplier coverage or new atomic cards and gaps; no automatic avoided-product credit.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Use only when this exact route is evidenced; another actual route needs a separate specific treatment card. Pending treatment remains gap or separately tagged scenario, replaced when actual evidence arrives.

Source role: GHG is cited only for general lifecycle/allocation/accounting principles. This exact feed/technology route is an authored conditional candidate: the citation verifies neither chemistry, facility acceptance, actual treatment, destruction/removal performance nor residue fate. Primary operator/feed/reference evidence is required; no furniture/appliance report is used as route proof.

- Selected flow: Repulping service for corrugated-cardboard waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_cardboard)
  - Upper: max(H_treat_cardboard)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_cardboard
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical recycling service for polypropylene crate waste (`treat_pp`)

Mandatory quantity derivation: In a prospective result, a separately labelled scenario follows the same generating-responsibility branch under cr_treatment_responsibility; only an independently evidenced durable-lifetime obligation uses L0 and cr_obligations before expansion. The scenario is not proof of actual treatment and is replaced by actual evidence. Candidate actual route only: actual PP grade and additives; wash-water/sludge/reject responsibility. B is actually treated matching feed mass, independently tied to dispatch IDs and owned responsibility; use cr_treatment_responsibility to select generating-job, stored-history or durable-obligation attribution, then cr_supplier. Already-attributed actual treatment bypasses any lifetime share. Supplier reference R must match feed cut and wet/dry mass. Close all outputs/residues through supplier coverage or new atomic cards and gaps; no automatic avoided-product credit.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Use only when this exact route is evidenced; another actual route needs a separate specific treatment card. Pending treatment remains gap or separately tagged scenario, replaced when actual evidence arrives.

Source role: GHG is cited only for general lifecycle/allocation/accounting principles. This exact feed/technology route is an authored conditional candidate: the citation verifies neither chemistry, facility acceptance, actual treatment, destruction/removal performance nor residue fate. Primary operator/feed/reference evidence is required; no furniture/appliance report is used as route proof.

- Selected flow: Mechanical recycling service for polypropylene crate waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_pp)
  - Upper: max(H_treat_pp)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_pp
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### High-temperature destruction service for R134a waste (`treat_r134a`)

Mandatory quantity derivation: In a prospective result, a separately labelled scenario follows the same generating-responsibility branch under cr_treatment_responsibility; only an independently evidenced durable-lifetime obligation uses L0 and cr_obligations before expansion. The scenario is not proof of actual treatment and is replaced by actual evidence. Candidate actual route only: actual refrigerant purity and destruction technology; acid gas, scrubber effluent and residue closure. B is actually treated matching feed mass, independently tied to dispatch IDs and owned responsibility; use cr_treatment_responsibility to select generating-job, stored-history or durable-obligation attribution, then cr_supplier. Already-attributed actual treatment bypasses any lifetime share. Supplier reference R must match feed cut and wet/dry mass. Close all outputs/residues through supplier coverage or new atomic cards and gaps; no automatic avoided-product credit.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Use only when this exact route is evidenced; another actual route needs a separate specific treatment card. Pending treatment remains gap or separately tagged scenario, replaced when actual evidence arrives.

Source role: GHG is cited only for general lifecycle/allocation/accounting principles. This exact feed/technology route is an authored conditional candidate: the citation verifies neither chemistry, facility acceptance, actual treatment, destruction/removal performance nor residue fate. Primary operator/feed/reference evidence is required; no furniture/appliance report is used as route proof.

- Selected flow: High-temperature destruction service for R134a waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_r134a)
  - Upper: max(H_treat_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### High-temperature destruction service for R32 waste (`treat_r32`)

Mandatory quantity derivation: In a prospective result, a separately labelled scenario follows the same generating-responsibility branch under cr_treatment_responsibility; only an independently evidenced durable-lifetime obligation uses L0 and cr_obligations before expansion. The scenario is not proof of actual treatment and is replaced by actual evidence. Candidate actual route only: actual refrigerant purity and destruction technology; acid gas, scrubber effluent and residue closure. B is actually treated matching feed mass, independently tied to dispatch IDs and owned responsibility; use cr_treatment_responsibility to select generating-job, stored-history or durable-obligation attribution, then cr_supplier. Already-attributed actual treatment bypasses any lifetime share. Supplier reference R must match feed cut and wet/dry mass. Close all outputs/residues through supplier coverage or new atomic cards and gaps; no automatic avoided-product credit.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Use only when this exact route is evidenced; another actual route needs a separate specific treatment card. Pending treatment remains gap or separately tagged scenario, replaced when actual evidence arrives.

Source role: GHG is cited only for general lifecycle/allocation/accounting principles. This exact feed/technology route is an authored conditional candidate: the citation verifies neither chemistry, facility acceptance, actual treatment, destruction/removal performance nor residue fate. Primary operator/feed/reference evidence is required; no furniture/appliance report is used as route proof.

- Selected flow: High-temperature destruction service for R32 waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_r32)
  - Upper: max(H_treat_r32)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_r32
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Neutralization and biological treatment service for sodium-carbonate cleaning wastewater (`treat_ww`)

Mandatory quantity derivation: In a prospective result, a separately labelled scenario follows the same generating-responsibility branch under cr_treatment_responsibility; only an independently evidenced durable-lifetime obligation uses L0 and cr_obligations before expansion. The scenario is not proof of actual treatment and is replaced by actual evidence. Candidate actual route only: actual wet feed, pH, sodium/carbonate, COD and facility acceptance; sludge, treated effluent and air ownership. B is actually treated matching feed mass, independently tied to dispatch IDs and owned responsibility; use cr_treatment_responsibility to select generating-job, stored-history or durable-obligation attribution, then cr_supplier. Already-attributed actual treatment bypasses any lifetime share. Supplier reference R must match feed cut and wet/dry mass. Close all outputs/residues through supplier coverage or new atomic cards and gaps; no automatic avoided-product credit.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Use only when this exact route is evidenced; another actual route needs a separate specific treatment card. Pending treatment remains gap or separately tagged scenario, replaced when actual evidence arrives.

Source role: GHG is cited only for general lifecycle/allocation/accounting principles. This exact feed/technology route is an authored conditional candidate: the citation verifies neither chemistry, facility acceptance, actual treatment, destruction/removal performance nor residue fate. Primary operator/feed/reference evidence is required; no furniture/appliance report is used as route proof.

- Selected flow: Neutralization and biological treatment service for sodium-carbonate cleaning wastewater
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_ww)
  - Upper: max(H_treat_ww)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_ww
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Untreated solid-wood furniture waste (`waste_wood`)

Mandatory quantity derivation: Actual measured dispatch is the ledger quantity; generation, opening/closing temporary stock, receipt and actually treated mass remain distinct under cr_waste. Never adjust dispatch again by stock balance and never expand a waste output as purchased product.

Original collection and normalization context: Ledger-only actual dispatch kg; no supplier expansion and no environmental-vector contribution; cp_waste retains attributed custody quantity, with no second stock correction.


Conditional specific stream with actual evidence; no default generation or fate.

Source role: GHG is cited only for general lifecycle/accounting principles. The specific waste identity, chemistry, generation, custody and dispatch model are authored conditional candidates requiring actual job/material, sampling and custody evidence; no cited report verifies this waste occurrence or disposal route.

- Selected flow: Untreated solid-wood furniture waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_wood)
  - Upper: max(H_waste_wood)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_wood
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polyurethane mattress foam waste (`waste_foam`)

Mandatory quantity derivation: Actual measured dispatch is the ledger quantity; generation, opening/closing temporary stock, receipt and actually treated mass remain distinct under cr_waste. Never adjust dispatch again by stock balance and never expand a waste output as purchased product.

Original collection and normalization context: Ledger-only actual dispatch kg; no supplier expansion and no environmental-vector contribution; cp_waste retains attributed custody quantity, with no second stock correction.


Conditional specific stream with actual evidence; no default generation or fate.

Source role: GHG is cited only for general lifecycle/accounting principles. The specific waste identity, chemistry, generation, custody and dispatch model are authored conditional candidates requiring actual job/material, sampling and custody evidence; no cited report verifies this waste occurrence or disposal route.

- Selected flow: Polyurethane mattress foam waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_foam)
  - Upper: max(H_waste_foam)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_foam
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Separated stainless-steel waste (`waste_steel`)

Mandatory quantity derivation: Actual measured dispatch is the ledger quantity; generation, opening/closing temporary stock, receipt and actually treated mass remain distinct under cr_waste. Never adjust dispatch again by stock balance and never expand a waste output as purchased product.

Original collection and normalization context: Ledger-only actual dispatch kg; no supplier expansion and no environmental-vector contribution; cp_waste retains attributed custody quantity, with no second stock correction.


Conditional specific stream with actual evidence; no default generation or fate.

Source role: GHG is cited only for general lifecycle/accounting principles. The specific waste identity, chemistry, generation, custody and dispatch model are authored conditional candidates requiring actual job/material, sampling and custody evidence; no cited report verifies this waste occurrence or disposal route.

- Selected flow: Separated stainless-steel waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_steel)
  - Upper: max(H_waste_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Refrigerant-depleted household electrical-appliance waste (`waste_eee`)

Mandatory quantity derivation: Actual measured dispatch is the ledger quantity; generation, opening/closing temporary stock, receipt and actually treated mass remain distinct under cr_waste. Never adjust dispatch again by stock balance and never expand a waste output as purchased product.

Original collection and normalization context: Ledger-only actual dispatch kg; no supplier expansion and no environmental-vector contribution; cp_waste retains attributed custody quantity, with no second stock correction.


Conditional specific stream with actual evidence; no default generation or fate.

Source role: GHG is cited only for general lifecycle/accounting principles. The specific waste identity, chemistry, generation, custody and dispatch model are authored conditional candidates requiring actual job/material, sampling and custody evidence; no cited report verifies this waste occurrence or disposal route.

- Selected flow: Refrigerant-depleted household electrical-appliance waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_eee)
  - Upper: max(H_waste_eee)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_eee
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Porcelain crockery waste (`waste_porcelain`)

Mandatory quantity derivation: Actual measured dispatch is the ledger quantity; generation, opening/closing temporary stock, receipt and actually treated mass remain distinct under cr_waste. Never adjust dispatch again by stock balance and never expand a waste output as purchased product.

Original collection and normalization context: Ledger-only actual dispatch kg; no supplier expansion and no environmental-vector contribution; cp_waste retains attributed custody quantity, with no second stock correction.


Conditional specific stream with actual evidence; no default generation or fate.

Source role: GHG is cited only for general lifecycle/accounting principles. The specific waste identity, chemistry, generation, custody and dispatch model are authored conditional candidates requiring actual job/material, sampling and custody evidence; no cited report verifies this waste occurrence or disposal route.

- Selected flow: Porcelain crockery waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_porcelain)
  - Upper: max(H_waste_porcelain)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_porcelain
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Separated soda-lime-glass waste (`waste_glass`)

Mandatory quantity derivation: Actual measured dispatch is the ledger quantity; generation, opening/closing temporary stock, receipt and actually treated mass remain distinct under cr_waste. Never adjust dispatch again by stock balance and never expand a waste output as purchased product.

Original collection and normalization context: Ledger-only actual dispatch kg; no supplier expansion and no environmental-vector contribution; cp_waste retains attributed custody quantity, with no second stock correction.


Conditional specific stream with actual evidence; no default generation or fate.

Source role: GHG is cited only for general lifecycle/accounting principles. The specific waste identity, chemistry, generation, custody and dispatch model are authored conditional candidates requiring actual job/material, sampling and custody evidence; no cited report verifies this waste occurrence or disposal route.

- Selected flow: Separated soda-lime-glass waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_glass)
  - Upper: max(H_waste_glass)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_glass
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Corrugated-cardboard waste (`waste_cardboard`)

Mandatory quantity derivation: Actual measured dispatch is the ledger quantity; generation, opening/closing temporary stock, receipt and actually treated mass remain distinct under cr_waste. Never adjust dispatch again by stock balance and never expand a waste output as purchased product.

Original collection and normalization context: Ledger-only actual dispatch kg; no supplier expansion and no environmental-vector contribution; cp_waste retains attributed custody quantity, with no second stock correction.


Conditional specific stream with actual evidence; no default generation or fate.

Source role: GHG is cited only for general lifecycle/accounting principles. The specific waste identity, chemistry, generation, custody and dispatch model are authored conditional candidates requiring actual job/material, sampling and custody evidence; no cited report verifies this waste occurrence or disposal route.

- Selected flow: Corrugated-cardboard waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_cardboard)
  - Upper: max(H_waste_cardboard)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_cardboard
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Polypropylene transport-crate waste (`waste_pp`)

Mandatory quantity derivation: Actual measured dispatch is the ledger quantity; generation, opening/closing temporary stock, receipt and actually treated mass remain distinct under cr_waste. Never adjust dispatch again by stock balance and never expand a waste output as purchased product.

Original collection and normalization context: Ledger-only actual dispatch kg; no supplier expansion and no environmental-vector contribution; cp_waste retains attributed custody quantity, with no second stock correction.


Conditional specific stream with actual evidence; no default generation or fate.

Source role: GHG is cited only for general lifecycle/accounting principles. The specific waste identity, chemistry, generation, custody and dispatch model are authored conditional candidates requiring actual job/material, sampling and custody evidence; no cited report verifies this waste occurrence or disposal route.

- Selected flow: Polypropylene transport-crate waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_pp)
  - Upper: max(H_waste_pp)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_pp
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R134a waste (`waste_r134a`)

Mandatory quantity derivation: Actual measured dispatch is the ledger quantity; generation, opening/closing temporary stock, receipt and actually treated mass remain distinct under cr_waste. Never adjust dispatch again by stock balance and never expand a waste output as purchased product.

Original collection and normalization context: Ledger-only actual dispatch kg; no supplier expansion and no environmental-vector contribution; cp_waste retains attributed custody quantity, with no second stock correction.


Conditional specific stream with actual evidence; no default generation or fate.

Source role: GHG is cited only for general lifecycle/accounting principles. The specific waste identity, chemistry, generation, custody and dispatch model are authored conditional candidates requiring actual job/material, sampling and custody evidence; no cited report verifies this waste occurrence or disposal route.

- Selected flow: Recovered R134a waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_r134a)
  - Upper: max(H_waste_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R32 waste (`waste_r32`)

Mandatory quantity derivation: Actual measured dispatch is the ledger quantity; generation, opening/closing temporary stock, receipt and actually treated mass remain distinct under cr_waste. Never adjust dispatch again by stock balance and never expand a waste output as purchased product.

Original collection and normalization context: Ledger-only actual dispatch kg; no supplier expansion and no environmental-vector contribution; cp_waste retains attributed custody quantity, with no second stock correction.


Conditional specific stream with actual evidence; no default generation or fate.

Source role: GHG is cited only for general lifecycle/accounting principles. The specific waste identity, chemistry, generation, custody and dispatch model are authored conditional candidates requiring actual job/material, sampling and custody evidence; no cited report verifies this waste occurrence or disposal route.

- Selected flow: Recovered R32 waste
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_r32)
  - Upper: max(H_waste_r32)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_r32
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium-carbonate cleaning wastewater (`waste_ww`)

Mandatory quantity derivation: Actual measured dispatch is the ledger quantity; generation, opening/closing temporary stock, receipt and actually treated mass remain distinct under cr_waste. Never adjust dispatch again by stock balance and never expand a waste output as purchased product.

Original collection and normalization context: Ledger-only actual dispatch kg; no supplier expansion and no environmental-vector contribution; cp_waste retains attributed custody quantity, with no second stock correction.


Conditional specific stream with actual evidence; no default generation or fate.

Source role: GHG is cited only for general lifecycle/accounting principles. The specific waste identity, chemistry, generation, custody and dispatch model are authored conditional candidates requiring actual job/material, sampling and custody evidence; no cited report verifies this waste occurrence or disposal route.

- Selected flow: Sodium-carbonate cleaning wastewater
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_ww)
  - Upper: max(H_waste_ww)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_ww
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Rental support and premises (`support`)

#### Inputs

##### Product flows

###### Alternating current (`support_power`)

Mandatory quantity derivation: Actual rental depot/admin electricity in kWh * 3.6 MJ/kWh; cp_support complete driver attribution then cr_supplier. Distinguish other business and idle service capacity; exclude amounts metered in preparation/use.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Actual support electricity.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_power)
  - Upper: max(H_support_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rental-depot building construction (`depot_building`)

Mandatory quantity derivation: Original evidenced construction-material mass N0 for the specified complete building supplier reference, apply cr_capital using compatible floor-area-time capacity; never use attributed area as the original whole-building vector size. Unknown construction mass/vector/reference remains a gap.

Original collection and normalization context: Attributable native B before Q; convert B and positive supplier R to compatible units, expand I=(B/R)*V once, then contribution I/Q once; already-attributed B receives no additional share.


Owned premises construction not already covered by purchased occupancy service; other facility configurations require specific cards.

Source role: GHG is cited only for general functional/reference-unit, lifecycle and allocation principles. The specific configuration, material/chemical, recipe, emission, supplier cut and collection/stock method in this card are authored conditional requirements, not source-verified empirical data or technologies. Actual occurrence, compatibility and quantities require the stated foreground and supplier evidence.

- Selected flow: Rental-depot building construction
- Flow property / unit: Mass / kg; flow-property and unit-group UUID unresolved
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_depot_building)
  - Upper: max(H_depot_building)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for depot_building
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| al_direct | all pools | Subdivide direct quantities first. Shared positive pool B_pool uses a physically justified driver with complete finite nonnegative population including other customers, failed/cancelled work and idle capacity; denominator D>0, target d<=D, with D and all drivers bounded by evidenced physical pool capacity. B=B_pool*d/D once. Zero pool may bypass division with absence evidence; unknown positive pools cannot normalize. Rent/price is not an automatic physical allocator. | ghg-product-2011 |
| al_capital | assets and obligations | Use cr_capital with original native N0, conserved residual fraction and remaining capacity frozen as one phase. Every beneficiary/idle share sums to the phase residual. Lifetime changes use a versioned full restatement or preserved remainder with all earlier/current postings; no retrospective dilution without reconciliation, no negative residual and no unallocated loss at retirement. A future treatment obligation uses its own positive compatible original native quantity, matching beneficiary capacity and scenario replacement. | ghg-product-2011 |
| al_reuse | reuse and recovered outputs | Reuse, repair or a recovered material does not automatically earn displaced-new-product credit. Paired internal transfers preserve lot burdens and do not create new supply or emissions. Declare recycling method and downstream product boundary before any separate scenario credit; baseline does not subtract unverified substitution. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | use | fulfilled reference duty | Contract duty and condition ledger | promise_id; object_id; stratum; configuration; promised capacity and performance; start and end timestamps; timezone; outage/suspension intervals; substitutions; quantity; tested hygiene/safety; actual-use exposure | Link each promised item slot to actual capable assets and customer acceptance; clip intervals to the observation window, union overlapping duplicates of the same promise, remove unavailable periods and check simultaneous incompatible commitments. A substitute continues the same promise, never a second output. | s; h; Item(s) | each interval and event | actual start/end and observation window; UTC elapsed seconds | all promised objects and substitutes across provider/lessee locations | cr_service; complete duty population, separate strata Q | contracts; acceptance; condition tests; event linkage; overlap audit |
| cp_assets | assets | manufacture and original asset stock | Asset phase, packaging and obligation ledger | asset_id; exact configuration/BOM boundary; original N0 and unit; supplier R; initial quantity; acquisition and prior-posting state; phase_id; f; prior and current postings; remaining capacity C; start/end; every beneficiary driver d including idle; loss/retirement and successor | Reconcile physical register with invoice/supplier original reference. Freeze phase residual and matching remaining capacity together, collect actual time/cycles and nonnegative finite drivers; check all postings before changing life. Reusable crates use original kg and cycle records. Mandatory derivation and reconciliation before delivery: cr_capital and cr_obligations; no twice applied share; original-asset and current-phase conservation Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg; item h; cycles; dimensionless f | acquisition, phase revision and retirement; interval postings | whole asset history plus observed and prospective phases separately | all owned and reused objects; complete beneficiaries | per reference flow | supplier manufacture cut; measured original count/mass; service-life evidence; complete historical postings and capacity schedule |
| cp_subrent | assets | purchased rental duty | External rental invoice and coverage register | supplier; contract; configuration; promise_id; purchased item h; R and unit; supplied interval; supplier included stages; exclusions; duplicate owned-asset slices | Match invoice quantity to actually supplied compatible interval and reference; verify whether manufacture, use, repair, delivery and treatment are included. Do not convert purchased hours through own asset manufacture. Mandatory derivation and reconciliation before delivery: direct attributed B then cr_supplier; each promise slice has one supply owner Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | item h | per supplier duty | actual duty interval | all subcontracted suppliers and their duty slices | per reference flow | invoice; received duty; supplier boundary and positive compatible R |
| cp_logistics | logistics | loaded and empty travel | Consignment, weighbridge and routing record | trip_id; leg_id; object/dispatch_id; cargo gross kg; km; vehicle/mode; loaded/empty; all cargo shares; supplier empty-return and treatment coverage; receiving event | Use measured shipped mass and route distance; identify loading state for every leg and all beneficiaries, including failed deliveries. Confirm supplier reference units and excluded empty legs. Mandatory derivation and reconciliation before delivery: cr_freight; attribution once then cr_supplier separately by unit Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; t; km; t km; vehicle km | each leg | actual delivery and return events | all routes and cargo beneficiaries | per reference flow | weights; itinerary; invoice; empty-leg boundary |
| cp_preparation | preparation | cleaning, repair and disposable inputs | Meter, chemical lot and repair-job register | job_id; asset/promise_id; meter opening/closing kWh; water kg or volume/density; exact chemical/part; lot opening/new/return/transfer/use/loss/closing kg; posted state; packaging; all beneficiaries; supplier cut; wastewater sample/custody | Read separate meters, weigh actual lots and replaced parts, retain formulation and hygiene records. Distinguish internal return/recovery from new supply and pair old part/waste IDs. Missing actual chemicals/components require new atomic cards. Mandatory derivation and reconciliation before delivery: cr_lots; cr_shared; cr_supplier; future jobs use cr_obligations; no water/solute double counting Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kWh; MJ; kg; m3 with evidenced density | each job, lot and meter period | observed work plus separately evidenced future service obligations | all cleaning/repair sites and beneficiaries | per reference flow | calibration; lot custody and prior postings; supplier cut; hygiene test; waste linkage |
| cp_refrigerant | preparation | chemical-specific refrigerant mass and releases | Four-boundary cylinder, staging, installed and recovery event ledger | chemical/purity; lot_id; event_id; owner; unused opening/purchase/issue/unused-return/external-return/closing; staging opening/gross-issue/return/actual-charge/closing; installed opening/external-charge/stock-charge/recovered-reuse/commissioned-equipment-in/equipment-out/recovery/closing; recovered opening/recovery/reuse/product-export/waste-dispatch/closing; each boundary measured air and non-air losses; posted/unposted child masses; actual waste responsibility | Weigh each chemical event with paired transfer IDs; link equipment serials, invoices and recovery/treatment manifests. Independently evidence air releases and non-emitted loss; installed use leaks cross-reference the one release owner. Do not equate gross issue with installed charge. Mandatory derivation and reconciliation before delivery: cr_refrigerant; residuals unresolved; cr_lots for virgin supply; cr_shared attribution once; elementary air B/Q only Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg for each chemical and boundary | every charge, handling, recovery, transfer and release | full lot history plus observation events | provider, user-site installed equipment, cylinders and recovery handlers | per reference flow | calibrated scales; event pairing; charge serials; prior postings; independent release and non-air dispatch evidence |
| cp_use | use | functional use and direct combustion | Use meters, duty logs and fuel/carbon ledger | promise_id; stratum/configuration; duty; kWh; water kg or volume/density; propane lot mass and postings; burned mass; fuel carbon; CH4/CO/other carbon/residual/captured carbon; measured gross/net exhaust; included supplier cut; all users Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. | Meter actual function-specific energy/water, distinguish standby and other household uses. Reconcile fuel supply, stock, burn and carbon speciation; missing non-CO2 emissions are evidence gaps requiring separate atomic cards, not zero. Mandatory derivation and reconciliation before delivery: cr_lots; cr_shared; cr_carbon; supplier products cr_supplier, direct emissions B/Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. Reconcile source-specific releases with the net total on the same boundary. | kWh; MJ; kg; kgC; kgCO2 | each duty and meter/fuel event | observed use; future use separately scenario-tagged | all supplied functions and responsible user sites | per reference flow | meters; tested performance; carbon/combustion analysis; gross/net/capture distinction |
| cp_waste | retirement | waste generation custody and dispatch | Waste custody and dispatch manifest | waste_id; chemical/material and configuration; origin job/asset; responsibility; opening stock; generation; receipts; direct non-waste transfers; measured dispatch; closing stock; route/custodian; moisture; sample composition | Weigh actual dispatch at the custody cut; reconcile generation and stored mass independently; distinguish wastewater wet kg and constituent kg, installed residual charge and recovered waste. Treatment completion is not required to prove dispatch. Mandatory derivation and reconciliation before delivery: cr_waste; no expansion of ledger output; no stock correction to measured dispatch Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; wet/dry and constituent basis explicit | each generation/storage/dispatch event | observed and inherited opening waste separately | all waste custodians and owners | per reference flow | scale/manifest; stock check; composition; paired transfer IDs and responsibility |
| cp_treatment | retirement | actual owned treatment and future obligations | Treatment acceptance and completion record | dispatch_id; treatment_event_id; generating_job_id and generating_period; dispatch/receipt/actual-treatment dates; historical responsible beneficiary and Q; current-operation versus durable-obligation classification; owner; actual route/technology; accepted and actually treated kg; feed composition/moisture/removal cut; supplier R/unit/vector; included residues/effluents/air; uncovered fates; prior actual/scenario posting and covered quantity; opening stored waste and treatment-pending state; beneficiary capacity | Obtain completed treatment evidence independently of dispatch; trace opening stored waste to its generating job/period, responsible beneficiary/Q and prior actual/scenario coverage. Classify current operational job treatment separately from durable-lifetime obligations before attribution. Check actual technology/chemistry compatibility and all residues. Unknown downstream fate is a gap, not landfill; candidate rows establish no route. Separately evidence future obligations and replace earlier scenarios when actual treatment is available. Mandatory derivation and reconciliation before delivery: cr_treatment_responsibility: direct current-job B unchanged, shared current-job pool cr_shared once; stored history settles its generating responsibility and prior postings; only durable-lifetime obligations use cr_obligations; then cr_supplier once, no second lifetime share; actual replaces corresponding prior scenario Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg treated matching supplier feed; dimensionless phase shares | each treatment and scenario revision | actual period, completed life or prospective life distinguished | all responsible beneficiaries and treatment operators | per reference flow | treatment certificate; supplier feed/reference and residue cut; responsibility; versioned scenario replacement |
| cp_support | support | support electricity and premises capital | Depot meter, duty-driver and construction ledger | period; meter kWh; original building mass N0 and supplier R/cut; f; phase C; floor-area and elapsed h; complete beneficiaries/idle; direct attribution; inherited vector basis | Meter support separately; collect actual floor plans, construction reference and all occupied/idle area-time. Direct attribution bypasses second share. Purchased office/ICT/heat/transport services require new specific atomic cards with compatible supplier cuts when present. Mandatory derivation and reconciliation before delivery: cr_shared for period electricity; cr_capital for building; cr_supplier; inherited vectors cr_inventory Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kWh; MJ; kg; m2 h | meter interval and phase event | whole phase/history and observed support period | all premises and supported business/idle beneficiaries | per reference flow | calibration; complete driver reconciliation; original construction reference and history |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| cr_service | reference output and all B denominators | For each functional/configuration stratum define one promised object with fixed performance/capacity. Union verified available half-open intervals [start,end) for each unique promise and independent supplied quantity n, clip to [T0,T1), exclude outages/suspension; enforce physical asset concurrency. Q=sum(n*elapsed_seconds)/(3600 s per rental-hour package). Actual usage is a separate driver, not the availability denominator. Use UTC elapsed seconds (including actual leap/calendar length); a calendar day/month is never assumed fixed hours. Q must be finite >0 for normalization; Q=0 retains all burdens in a zero-output pool, unknown Q blocks. | qualified interval seconds; promise quantity; stratum; outages; substitutions | Q Item(s), one item = one qualified promised-object hour | ghg-product-2011 |
| cr_shared | period input and direct elementary pools | After native unit conversion use direct attributable B unchanged; otherwise B=B_pool*d/D, D=sum all beneficiary/idle/failed drivers. Finite B_pool>=0 and 0<=d<=D, D>0 for positive pool; zero pool explicitly evidenced may bypass. Do not apply another asset/trip share to B. | native pool; direct status; complete drivers | attributable native B with original unit | ghg-product-2011 |
| cr_capital | original assets, crate and premises | Require finite N0>0 and finite supplier R>0; N0 is original native manufacture quantity compatible with R. At phase opening f=1-sum(all earlier original-equivalent postings)/N0, 0<=f<=1. Freeze f and complete remaining capacity C>0 together; all finite nonnegative mutually exclusive current-phase drivers sum to C and target d<=C. B=N0*f*d/C. Current remainder=N0*f-sum(current-phase B); retirement/loss includes current-phase postings before allocating this remainder to complete responsible beneficiaries/idle. Whole history sums to N0; new life revisions conserve current remainder and matching remaining capacity or restate every affected beneficiary in a new version. Never invert supplier environmental vector to native N0; original building size and original crate kg remain fixed. | N0; R; previous postings; phase f; C; all d; current postings; retirement | original-equivalent native B, no Q yet | ghg-product-2011 |
| cr_obligations | maintenance replacement and retirement obligations | Apply only to an evidenced durable-lifetime obligation, never merely because waste is stored or treatment happens later. Current operational waste follows cr_treatment_responsibility. A lifetime obligation has its own evidenced native total L0, units, supplier cut, prior postings/scenario and complete responsible lifetime capacity. Assign native L0 with cr_capital-style conserved phase remainder to matching beneficiaries before Q, including past beneficiaries by versioned restatement when necessary. Period actual treatment settles/replaces the attributable scenario or posts a versioned delta; never add actual plus scenario or assign the entire lifetime obligation to current output. Missing L0, duty population or future route remains a gap/scenario, not zero. | L0; original/remaining capacity; beneficiary history; actual and scenario treatment IDs | attributable native obligation B matching Q population | ghg-product-2011 |
| cr_lots | new consumables fuel and virgin refrigerant | For each chemical/material and posted/unposted lot: opening+new receipts+paired internal receipts=use+irreversible loss/discard+external unused returns+paired internal issue+closing. Preserve each child mass and prior upstream posting on splitting/transfers. New upstream supply posts previously unposted consumed/charged mass plus unposted irreversible loss/discard; prior-posted consumption/recovery is no new manufacture. Net supply deducting unused external returns cannot also credit them as output. Stock mass balance alone does not establish prior burden. | chemical lot masses; paired IDs; posted flags; used/lost/returned quantities | new upstream native B and separately reconciled stock/loss | ghg-product-2011 |
| cr_refrigerant | each R134a and R32 boundary | For each exact chemical use four distinct kg balances. Unused: U0+purchase+unused_return=U1+gross_issue+external_return+air_U+nonair_U. Staging: S0+gross_issue=S1+unused_return+actual_stock_charge+air_S+nonair_S. Installed: E0+actual_stock_charge+direct_external_charge+recovered_reuse+charged_equipment_in=E1+charged_equipment_out+to_recovery+air_E+nonair_E. Recovered: H0+to_recovery+recovered_receipts=H1+recovered_reuse+recovered_product_out+recovered_waste_dispatch+air_H+nonair_H. Each air term independently evidenced; nonair includes independently measured non-emitted spills/disposal to a waste custodian. Paired event IDs make internal transfers equal across ledgers; gross issue differs from installed charge. No term occurs twice; unexplained residual remains gap. Recovered product export and recovered waste dispatch have separate custody records: product export carries its existing burden, needs its own exact product-output card if present and receives no automatic credit. All air events post once to the chemical-specific preparation release card; waste dispatch to chemical-specific waste card with one responsible treatment owner. Apply cr_lots to all direct external and stock charges and unposted losses; initial charged equipment contained in manufacture and prior-posted recovery do not repeat upstream supply. | U0; U1; S0; S1; E0; E1; H0; H1; paired charge/transfer events; independent air and nonair; lot prior postings | closed chemical-specific ledgers, upstream B, direct-air B and waste B separately | ghg-product-2011 |
| cr_freight | road travel quantities | Loaded native B=sum(allocated cargo kg/1000 kg per t * actual loaded km). Empty native B=sum(actual uncovered vehicle km * causal leg share). Preserve t km and vehicle km separately, each share once and complete route beneficiaries; no own fuel if supplier covers it. | cargo kg; loaded km; uncovered empty vehicle km; shares and coverage | separate native freight and empty-travel B | ghg-product-2011 |
| cr_carbon | direct propane CO2 | Define C_air as carbon actually emitted as CO2 and C_cap as independently captured carbon; kgC_in=C_air+kgC_in_CH4+kgC_in_CO+kgC_other_exhaust+kgC_residual+C_cap with disjoint destinations. Direct fossil CO2=C_air*44/12. If instead using separately measured pre-capture gross CO2, subtract C_cap*44/12 once; never subtract captured kgC directly from kgCO2. Measured net exhaust is posted directly without a second capture subtraction. Additional actual CH4/CO/other emissions need separate cards and identity evidence. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | fuel carbon kgC; disjoint carbon destinations; gross/net and capture evidence | native direct fossil CO2 B in kg; unlisted emission gaps explicit | ghg-product-2011 |
| cr_waste | waste custody and actual treatment | Waste opening+generation+receipts=closing+measured dispatch+other documented custody exits; measure dispatch first, balance only reconciles. Treatment opening pending+accepted feed=actual treated+closing pending+documented rejects/transfers; link different event dates and masses, moisture and recovered-product separation. Do not equate generated, dispatched, accepted and treated. Wet wastewater and contained solute kg are disjoint representations, not additive treated masses. Actual dispatch stays unchanged when stock reconciliation changes. | generation; stocks; actual dispatch; accepted and actual treated; custody IDs | ledger dispatch B and disjoint owned actual-treatment B | ghg-product-2011 |
| cr_treatment_responsibility | actual treatment and stored waste | Separate three branches before expansion. (1) Current operational waste belongs to its generating job/period: direct already-attributed treated B bypasses lifetime allocation; a shared operational pool uses complete causal beneficiaries under cr_shared once. (2) Opening stored waste or treatment-pending feed retains original generating job/period, responsibility and matching Q, custody quantities and prior actual/scenario postings. Later actual treatment replaces/settles that prior scenario or posts a versioned difference on the same historical responsibility; prior actual coverage is never reposted and historical B is never divided by unrelated current Q. Dispatch date does not change generating ownership. (3) Only an independently evidenced durable-asset lifetime obligation uses its own L0, conserved remainder and complete matched capacity under cr_obligations before expansion. For every branch, actual treated quantity is disjoint from dispatch, pending and scenarios; then cr_supplier once. | actual treated kg; generating job and period; responsible historical Q; opening storage and pending; prior actual/scenario postings; operational causal drivers; independent durable L0 and capacity | attributable native treatment B and matching current/historical Q, with scenario settlement | ghg-product-2011 |
| cr_supplier | purchased products and owned actual-treatment inputs | Choose pre-Q expansion: I_j=(B_j/R_j)*V_j, where B_j is attributable native exchange, R_j is positive finite supplier reference in compatible unit and same feed/configuration, V_j is an environmental vector per R_j. Convert B and R once into same unit, expand once, then I_j/Q. Already-attributed B bypasses any new share. Never feed I back as native B or divide by Q before and after expansion. | attributable native B; compatible positive R; included-stage V; Q | expanded vector I then contribution I/Q | ghg-product-2011 |
| cr_inventory | typed final inventory | Construct one result for one matched responsible beneficiary/period Q; historical treatment belonging to another Q is settled in that historical result/version and never mixed into the current sum. I_perQ=[sum disjoint purchased-product expansions I_p + sum disjoint owned-treatment expansions I_t + attributable unnormalized inherited expanded vector I_h]/Q + sum directly collected attributable elementary B_e/Q. An already-normalized compatible inherited vector J_h is added as J_h without another division or expansion. I_p/I_t retain actual versus prospective-obligation tags: prospective supply/maintenance/treatment may enter only as explicitly evidenced native obligations assigned before expansion, mutually exclusive with actual coverage of the same slice and replaced/reconciled when actual arrives. Reference output and waste-dispatch ledgers are excluded. Unknown inherited reference/allocation/normalization basis blocks use. Actual treatment evidence replaces/settles the corresponding earlier pending scenario, or posts a versioned difference on the same responsibility basis; a forecast never replaces actual evidence and is never added to it; disclose unmodelled routes/chemicals and incomplete full-life obligations. | I_p; I_t; I_h or J_h with explicit basis; B_e; Q; boundary ledger | typed environmental vector per qualified rental-hour package, with gaps | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all selected exchanges | Verify exact configuration, chemistry, supplier cut and official flow/property/unit chain; a count UUID verifies count only. Keep unverified identities blank and named in manifest; no generic substitute. | official object read and receipt; product specification; compatible supplier R |
| dq_complete | all functions and conditional occurrences | Maintain full functional and material occurrence matrix including mattress hygiene, non-electric appliances, kitchen/tableware and ornaments. Absence needs proof; actual missing chemical/part/fate becomes a named atomic card/gap. Data lacking for one stratum cannot silently narrow the category. | contract/configuration matrix; inspection; chemical specification; waste routes and gap register |
| dq_temporal | all phases and scenarios | Reconcile period Q, physical duties, life-capacity and same beneficiary shares. Preserve original acquisition and prior postings; future obligations use evidence/scenarios with uncertainty, never JRC historical default life. | versioned full-history and phase ledgers; scenario replacement and duty reconciliation |
| dq_measure | all quantities | Require calibrated finite nonnegative raw quantities, compatible units and complete stock/custody balances. Unexplained refrigerant residual is not air; unconfirmed treatment route is not performed treatment. State sampling, detection limits and uncertainty. | meter/scale calibration; samples; event IDs; conservation examples and supplier references |

### Dimensional and conservation examples (synthetic, not empirical defaults)

One promise covers [0 h,5 h). Asset A is available on [0 h,2.5 h), and substitute B on [2 h,5 h): raw durations are 2.5 h and 3 h, overlap [2 h,2.5 h) is 0.5 h, so union=2.5+3-0.5=5 h and Q=5 packages. This is one replacement promise, not 5.5 or 10 packages. Two genuinely independent chairs each promised on [0 h,5 h) give Q=10 in the same seating stratum. An unavailable interval [3 h,4 h) removes 1 h from the first promise union, giving Q=4; failed preparation burden remains in the complete pool.

An original refrigerator N0=1 item has already posted 0.30 item-equivalent. Revised phase f=0.70 and C=(2 independent future 6 h slots)+8 idle h=20 item h freeze together. Target raw duty d=3 h gives B=1*0.70*(3/20)=0.105 item. Other responsible duty and idle shares sum to 0.595 item. If it retires after current-phase postings of 0.105+0.175=0.280 item, residual is 0.70-0.280=0.420 item, not 0.70 and not 1-0.280; allocate it by a documented complete responsible history or restatement. Original total=0.30+0.280+0.420=1. A 12 kg reusable crate with prior postings 3 kg-equivalent has f=0.75; phase capacity 30 cycles with target 6 cycles gives 12*0.75*6/30=1.8 kg-equivalent manufacture, not 12 kg lost every rental.

A lifetime retirement obligation L0=30 kg treatment has 10 kg already posted. Remaining 20 kg and capacity 40 item h are frozen; target 6 item h receives 3 kg native obligation. At actual retirement 28 kg replaces the earlier 30 kg scenario by versioned beneficiary restatement or a -2 kg total delta allocated to the same history, never +28 kg on top or 28 kg solely/current Q.

A new unposted R134a lot of 5 kg is gross-issued 2 kg. Staging returns 0.3 kg unused, charges 1.5 kg, emits independently measured 0.1 kg and dispatches 0.1 kg non-emitted waste: 2=0.3+1.5+0.1+0.1. Unused closes at 3.3 kg, retaining unposted state; new upstream posts 1.7 kg, not gross issue 2. Installed equipment has opening 4 kg previously posted, receives stock charge 1.5, direct external unposted 0.4 and previously posted recovered reuse 0.2, then independently emits 0.05, recovers 0.6, transfers 0.15 nonair to waste and closes 5.3 kg: 4+1.5+0.4+0.2=5.3+0.05+0.6+0.15. Recovered opens 0.5, receives 0.6, reuses 0.2, dispatches 0.3, emits 0.02, dispatches independently measured nonair loss 0.03 and closes 0.55: 1.1=0.2+0.3+0.02+0.03+0.55. Total new supply=1.7+0.4=2.1 kg; direct air=0.1+0.05+0.02=0.17 kg posted once. Nonair dispatch=0.1+0.15+0.3+0.03=0.58 kg with event IDs and responsible treatment evidence; dispatch does not prove completed treatment. Remaining old/new gas retains its actual lot state.

For operational sodium-carbonate wastewater, job A in October generates 6 kg: 4 kg is dispatched on 10 October, of which 3 kg is actually treated on 12 October, 1 kg remains pending at the operator and 2 kg remains stored at the rental site. Job A has historical Q_A=4 packages; its remaining 3 kg scenario is tagged to that same responsibility. In November job B generates 10 kg. On 3 November measured dispatch is 9 kg (2 kg old A storage plus 7 kg B), leaving 3 kg B at the site: opening2+generation10=dispatch9+closing3. On 5 November the operator actually treats 8 kg (A:2 old-storage+1 old-pending; B:5), leaving 2 kg B pending: opening-pending1+receipts9=actual8+closing-pending2. A's new actual 3 kg settles its prior 3 kg scenario on Q_A, without reposting the already actual 3 kg or applying lifetime capacity. B's direct actual B=5 kg bypasses lifetime allocation; with Q_B=8 packages and supplier vector V per 2 kg, it contributes (5/2)V/8=0.3125V/package. A's replacement actual vector is (3/2)V/4=0.375V/package on historical Q_A, replacing the equal prior scenario rather than adding to it. Do not divide all November-treated 8 kg by Q_B. B's 2 kg operator-pending plus 3 kg site stock remain explicit pending gaps/scenarios, not completed treatment. A shared operational pool would instead use its complete causal job drivers once. Dates illustrate separate events, not empirical rates.

A period meter gives 25 kWh. Target driver 6 of complete 15 h gives native B=25*3.6*6/15=36 MJ. Supplier R=3.6 MJ and vector V per R gives I=10V, then Q=4 packages gives 2.5V/package. An already-normalized inherited vector 0.8V/package is added once to give 3.3V/package, not divided again. Loaded 180 kg carried 40 km gives 7.2 t km; uncovered actual empty 12 vehicle km remains 12 vehicle km (a 1/3 causal target share would give 4 vehicle km), never 19.2 mixed units. Waste opens 3 kg, generates 14 and dispatches measured 11, closes 6; dispatch remains 11. If only 8 of that dispatch is actually treated, 3 kg remains pending, no extra 11 kg treatment.

For a combustion example, input 6 kgC splits into 5 kgC actually to emitted CO2, 0.3 kgC in CO, 0.2 kgC in CH4 and 0.5 kgC retained residue; total 6. Direct CO2=5*44/12=18.333 kg. CO and CH4 need their own measured atomic emissions and no complete-oxidation assumption. A net measured exhaust already excluding capture is never reduced again. These figures only test dimensions/conservation.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| va_reference | reference output | Reject missing required qualifiers, nonpositive/unknown normalization Q, incompatible pooled functions, duplicate promised duty, capacity overbooking or unavailable hours counted as delivered. Zero-output burdens remain visible. | ghg-product-2011 |
| va_inventory | every card and protocol | Require specific atomic exchanges, correct process-owned cp references, chemical/functional occurrence evidence and exact identity gaps. Verify no duplicated supplier stages, owned/subrental slice overlap, double share, double Q division, waste-output supplier expansion or inherited-vector expansion. | ghg-product-2011 |
| va_conservation | stocks capital refrigerant and treatment | Reject negative/nonfinite phase residuals, incomplete beneficiary capacity or unmatched frozen remainder/capacity; check original and current-phase postings independently. Require all four chemical ledgers with paired events, independent air/nonair destinations and one release owner. Measured dispatch is unchanged by reconciliation; pending/actual treatment and future obligations reconcile without duplication. | ghg-product-2011 |
| va_completeness | study claim and output | Report performed, skipped, errors, warnings and unresolved identities/routes/future burden. Missing alternate strata data, actual non-CO2 combustion emissions, battery/chemical chains or downstream residues makes relevant full-life scope incomplete. Manual algebra review is not scientific approval, semantic validation or publication. | ghg-product-2011 |
| verify_fossil_origin | co2_air | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | A compatible specific household-item rental input in a downstream study with same function, quality, duration package and included lifecycle stages, after applicability review |
| excluded_use | Universal furniture/appliance proxy; cross-function ranking; product manufacture/sale alone; operator/finance service; scientific approval or complete scope where identities/future burden remain unresolved |
| required_metadata | All required qualifiers; category/configuration; Q; observation/mode; supplier references/cuts; asset/lot histories; actual and scenario obligations; boundary responsibility |
| required_quality_disclosure | Identity/support gaps; skipped chemistry/routes/elementary emissions; uncertainty and source vintage; prior-posting/capacity checks; actual treatment coverage; finite algebra review scope |
| update_trigger | New configuration/chemistry/function; change of supplier cut/use profile; measured service-life/retirement; actual treatment replaces scenario; official identity resolution; new primary method evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | PDF396-397 and400-402: division73, group732, full73230 and adjacent scopes; classification only |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | PDF29-33,38,64-65: functional/reference/service unit, lifecycle and allocation principles; GHG-only. Detailed rental stock/phase equations are authored rules, not source-prescribed formulas |
| jrc-furniture-2017 | official_guidance | Donatello S., Gama Caldas M., Wolf O., Revision of EU GPP criteria for Furniture, Technical Report, Final version (August 2017), JRC107824, EUR28729EN, doi:10.2760/14246. https://susproc.jrc.ec.europa.eu/product-bureau/sites/default/files/contentype/product_group_documents/1581683289/TR_Furniture_Final_05_09_2017.pdf | PDF1-2,18-21,23-26,113-116: furniture/mattress scope, material/manufacture/packaging/distribution/use/end of life, refurbishment and condition-specific collection. Narrower procurement criteria; no current-law claim, empirical quantities, reuse rate, credit or universal negligible-use assumption adopted |
| jrc-appliances-2019 | official_guidance | Reale F. et al., Consumer Footprint - Basket of Products indicators on Household appliances (2019), JRC116704, EUR29758EN, doi:10.2760/964701. https://eplca.jrc.ec.europa.eu/uploads/Consumer_BoP_appliances.pdf | PDF1-2,5-9,19-26: research context/limitations, material/component production, packaging, distribution, functional energy/water/detergent, repair and separate end-of-life systems. Historical EU research not full EF compliance or full UN subclass. No BOM, 1% replacement, geography/transport/use/life/collection/recycling default, landfill assumption or automatic credit adopted; actual route cards are authored conditional candidates |
