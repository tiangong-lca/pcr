---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.time-share-property-management-services-on-a-fee-or-contract-basis
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Time-share property management services on a fee or contract basis

## 1. Scope and Applicability

This PCR covers the complete cross-provider class of fee/contract management concerning buildings or properties used on a timeshare basis. Property function is not restricted to resort lodging. Separate property/interval administration, actual maintenance and common-facility management by the responsibility matrix; retain seasonal closures, empty intervals, failed work and shared capacity. The reference object is management delivery, not purchase of timeshare rights, accommodation nights or a monetary account. Independent ownership, rental and user activity remain separate delivered functions.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.real-estate-services.time-share-property-management-services-on-a-fee-or-contract-basis |
| classification_refs | CPC 3.0 72213; exact scope correspondence. Mapping acceptance is governed separately by the canonical classification mapping and its recorded decision; it is not methodology approval. |
| covered_products | Fee/contract management of any building or property used on a timeshare basis, across providers, brands, property types and fixed-interval, floating-interval or pooled/points regimes. Administrative, physical-management and combined contracts are distinct strata. |
| excluded_products | Sale of timeshare property/right; own-account rental or lodging output; property appraisal, brokerage, construction as an independent output, financial leasing and pure membership/exchange marketing without management of a timeshare property. Contracted physical work remains an input when included in management delivery. |
| representative_product | One declared timeshare property management object with a documented duty matrix, maintained for one elapsed 24-hour service period; not a representative brand or resort. |
| production_route | Scope and responsibility verification → owner/interval/booking and assessment administration → coordination and actual responsibility-assigned maintenance/common-facility work → reconciliation and handover. |
| market_state | Delivered management service under an identified fee/contract arrangement; the underlying property and timeshare entitlement remain separate objects. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Maintain the specified timeshare property management obligations in the declared scope stratum, including vacant-interval duties and contracted administration/physical work. |
| How much | 1 management service item: one declared management object for 86,400 elapsed seconds of accepted duty coverage; Q is the sum of accepted nonoverlapping object-seconds divided by 86,400. |
| How well | Declare object boundary, usable area and accommodation/facility capacity, timeshare regime, service-level and response obligations, administrative-only/physical/combined stratum, and accepted scope. These qualifiers must match before comparison or pooling. |
| How long or cycle | One elapsed 24-hour equivalent within the stated observation window [t0,t1), using timestamped UTC elapsed seconds and disclosed local timezone. Calendar dates, daylight saving and leap years are recorded; no fixed 365-day year is assumed. |
| reference_flow_link | management_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Time-share property management service, one declared object-day |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | management-object identifiers and nonoverlapping property boundary; building/property use and capacity/area; fixed/floating/pooled regime and interval rights; duty/component responsibility matrix; scope stratum and service quality; observation timestamps/timezone; accepted/partial/failed periods; occupancy and idle duties; supplier boundaries and capital phases; geography and data year |

Declare every required qualifier in dataset metadata. The count property validates an item dimension only; it does not establish service identity or a generic time/points conversion.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_quantity | management_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_output. Q = sum accepted object-seconds / 86400, within one comparable scope stratum. This defines a service item, not a database time-unit conversion. A whole property and one accommodation unit are never counted as the same object. |
| partial_and_idle | all inventory rows | Duty coverage and native flow quantity | s; native unit | Vacancy does not reduce accepted coverage when contractual duties continue. Split at starts, terminations, scope changes and verified service failures. Missing or zero Q blocks normalization; keep failed, cancelled, mobilization, rework and idle resources in the burden ledger with their actual owner. |
| dimension_control | all inventory rows | Native physical or service dimension | MJ; kg; item; h; m2; passenger-km | Area, object count, obligation time, occupied nights, points, money and completed task count are not interchangeable. Require an explicit evidenced quantity bridge and supplier reference R > 0 in the same native dimension. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared timeshare management contract, property/interval register, baseline condition, responsibility/component map and observation window, with opening stocks and prior capital postings. |
| starting_condition_role | Management service boundary, not transfer of property ownership, sale or accommodation consumption. |
| product_classification_scope | All UN CPC 72213 buildings/properties used on a timeshare basis; contract stratum and property function are mandatory applicability qualifiers. |
| recursive_input_rule | Subcontracted timeshare management is one nonoverlapping purchased management service input with declared property-time and duty boundary. Use its supplier inventory once; remove overlap with own rows and other managers. |
| upstream_dataset_requirement | Cradle-to-delivery supplier inventories for electricity, premises, equipment, hosting, travel, cleaning and actual replacement/construction work; waste treatment and capital end-of-life responsibility are explicit. Supplier references must preserve original scope and quantities. |
| disclosure | Disclose contract duties, property physical scale, omitted responsibilities, uncertain inherited burden, partial lifecycle, supplier completeness and future scenarios separately. No service title establishes zero physical impact. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | management contract and managed property | Keep the whole classification function while stratifying administrative-only, physical-management and combined services. Verify who supplies each component, who procures it and which output owns its burden. Assignment follows delivered function and responsibility evidence, not ownership label, fee amount or customer occupancy. | un-cpc-2025; ghg-product-2011; dbpr-timeshare-faq |
| b_physical | physical work and property capital | Include management-provider premises construction/use/end-of-life, ICT manufacture/use/end-of-life, travel and actual commissioned physical work, supplies, utilities, maintenance, replacements and waste. Include responsibility-assigned capital improvements to the managed property. The pre-existing managed building/land is the object being managed, not automatically a consumed management input; where management delivery uses or supplies a component, assign its evidenced share and life-cycle boundary. Exclude independently delivered ownership/accommodation service and independent occupant activity; justify each separation and test disputed physical scopes as separately tagged scenarios. Missing component evidence is a gap, not zero. | ghg-product-2011; rics-wlca-2024 |
| b_completeness | all processes and suppliers | Each inventory card is one specific exchange. Confirm occurrence or documented absence for each card; add separate cards and protocols for every real unlisted input, fuel, refrigerant, material, waste and emission before claiming completeness. Supplier-contained electricity, materials, equipment, travel or treatment cannot also be own inputs. Provider transport/necessary incremental participant travel is included; unrelated holidays, residence and independent tourism are outside management delivery. | ghg-product-2011; rics-wlca-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_admin | Contract administration and management support | required | Every management service | Foreground management delivery | Q accepted object-day service items |
| p_physical | Responsibility-assigned property work | conditional | Actual physical services, utilities, materials or improvements supplied within management duties | Physical management delivery | Native work quantities assigned to Q |
| p_waste | Management-owned downstream waste handling | conditional | Management-owned waste treatment not contained in another supplier inventory | Downstream treatment | Actual treated kg distinct from dispatched kg |

### Process: Contract administration and management support (`p_admin`)

#### Inputs

##### Product flows

###### Alternating current (`admin_electricity`)

Mandatory quantity derivation: Metered own-support kWh × 3.6 → native MJ, then disjoint share → B_electricity; apply calc_normalize once. Exclude electricity contained in premises/hosting services.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_admin`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_admin_electricity)
  - Upper: max(H_admin_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for admin_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Office accommodation service, declared exclusive support area (`office_service`)

Mandatory quantity derivation: Measured support m2 × elapsed h, attributable once to B_office; supplier scope includes its assigned construction, maintenance and end-of-life, with utilities explicitly included or excluded. Never multiply a whole-building supplier vector by an attributed-area reference denominator.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Office accommodation service, declared exclusive support area
- Flow property / unit: Area-time / m2 h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

###### Laptop computer, declared configuration (`laptop`)

Mandatory quantity derivation: Conserved capital-phase fraction of each original computer → B_laptop item equivalent using calc_capital, then calc_normalize; manufacturing, maintenance and end-of-life supplier scope documented.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Laptop computer, declared configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

###### Virtual machine hosting service, declared reserved vCPU configuration (`hosting`)

Mandatory quantity derivation: Reserved configuration integral vCPU × dt_seconds/3600 → native vCPU h; split occupied and idle reserved capacity without adding them again; share once → B_hosting. Record supplier electricity/assets boundary.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Virtual machine hosting service, declared reserved vCPU configuration
- Flow property / unit: Reserved compute-time / vCPU h
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_admin`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hosting)
  - Upper: max(H_hosting)
  - Unit: vCPU h
  - Basis: Per reference flow, independently screened by qa_matched_records for hosting
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger transport service by intercity rail (`rail_travel`)

Mandatory quantity derivation: Recorded passenger-km of management trips × evidenced purpose share once → B_rail; do not divide already passenger-attributed distance by occupancy.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Passenger transport service by intercity rail
- Flow property / unit: Passenger-distance / passenger-km
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_admin`
- Sources: `ghg-product-2011`

###### Subcontracted timeshare property management service, declared duty scope (`submanagement`)

Mandatory quantity derivation: Supplier accepted object-day service items converted only from the same defined object/time/scope reference; positive R and disjoint responsibility map required → B_submanagement.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Subcontracted timeshare property management service, declared duty scope
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_admin`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_submanagement)
  - Upper: max(H_submanagement)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for submanagement
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated office copy paper (`copy_paper`)

Mandatory quantity derivation: For each paper lot reconcile opening + receipts + transfers_in = document_use + irreversible_unused_damage + unused_returns + transfers_out + closing, in kg with disjoint child quantities. Split posted/unposted status before arithmetic. New upstream native quantity U_new = unposted document_use + unposted irreversible_unused_damage; attribute once into pre-normalization B; only calc_normalize divides by Q, once. Previously posted used/damaged child mass carries only its conserved original expanded vector H, with explicit origin/owner and removal from its previous stock/ownership account; never expand manufacture again. Unused closing/returns/transfers retain their posting state and remaining vector; no extra return credit. Directly measured use is not reduced again by unused returns and does not replace the separate damage quantity. Waste dispatch and actual treatment have their own quantities and owner; neither substitutes for paper manufacture. Unknown history, negative quantities or unexplained residual block completeness. Use calc_share, a_once and calc_normalize; expand U_new before Q and include inherited H in a_once only.

Original collection and normalization context: per reference flow; collected per full declared observation window


Actual administration paper, including failed/reprinted work and unused damage. A paperless route needs absence evidence.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_admin`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_copy_paper)
  - Upper: max(H_copy_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for copy_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


#### Outputs

##### Product flows

###### Time-share property management service, one declared object-day (`management_output`)

Mandatory quantity derivation: Q Item(s) in the collected window; normalized output 1 Item(s), one declared 24-hour object-day; use cp_output and calc_output.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Time-share property management service, one declared object-day
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_output`
- Sources: `ghg-product-2011`

##### Waste flows

###### Used uncoated office copy paper (`copy_paper_waste`)

Mandatory quantity derivation: Measured dispatch mass assigned to B_paper; retain separate generation, storage and dispatch balances; apply calc_normalize, with treatment owned only by p_waste if not supplier-contained.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Used uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_admin`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_copy_paper_waste)
  - Upper: max(H_copy_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for copy_paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Responsibility-assigned property work (`p_physical`)

#### Inputs

##### Product flows

###### Alternating current (`physical_electricity`)

Mandatory quantity derivation: Actual management-duty meter kWh × 3.6, removing independently supplied accommodation/user load and supplier-contained work → native MJ → B_physical_electricity; no occupancy shortcut.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_physical_electricity)
  - Upper: max(H_physical_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for physical_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Contracted interior floor-cleaning service, declared method (`cleaning`)

Mandatory quantity derivation: Measured nonduplicated cleaned m2 summed by intervention → B_cleaning; distinguish repeated cleaning from area-time; service includes/excludes chemicals, water, equipment and travel explicitly.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Contracted interior floor-cleaning service, declared method
- Flow property / unit: Area cleaned per intervention / m2
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cleaning)
  - Upper: max(H_cleaning)
  - Unit: m2
  - Basis: Per reference flow, independently screened by qa_matched_records for cleaning
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Potable tap water (`water`)

Mandatory quantity derivation: Management-owned measured kg, or metered m3 with measured applicable density kg/m3, net unused external returns → B_water; exclude supplier-contained water.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Potable tap water
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium hypochlorite aqueous solution, declared concentration (`hypochlorite`)

Mandatory quantity derivation: Child-lot solution kg actually used plus attributable unrecoverable unused waste → B_hypochlorite; keep use and waste subledgers. Concentration and safety sheet retained; not kg active chlorine. Opening lots carry prior-posting state; unused returns and unposted transfers retain their remaining burden without extra credit.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Sodium hypochlorite aqueous solution, declared concentration
- Flow property / unit: Solution mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hypochlorite)
  - Upper: max(H_hypochlorite)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hypochlorite
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waterborne acrylic interior wall paint (`paint`)

Mandatory quantity derivation: Actual used paint plus attributable unrecoverable unused paint waste kg assigned to the management work component → B_paint; keep distinct use/waste subledgers, prior-posting state, unused return and supplier-contained paint. No automatic entire-building retrofit burden.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Waterborne acrylic interior wall paint
- Flow property / unit: Wet product mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paint)
  - Upper: max(H_paint)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paint
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electric refrigerator, declared configuration (`refrigerator`)

Mandatory quantity derivation: Management-supplied replacement units with measured model-specific supplier reference and conserved phased service share → B_refrigerator; no additional components already contained in the supplier dataset.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Electric refrigerator, declared configuration
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

###### 1,1,1,2-Tetrafluoroethane, refrigerant supply (`r134a_supply`)

Mandatory quantity derivation: For each source lot, post new externally acquired unposted gas actually charged (from cylinder stock or directly) plus attributable unrecoverable unposted cylinder-stock loss and non-emitted discard → B_r134a_supply. Charge, loss and discard are disjoint dispositions. Leave unused unposted closing/transferred stock with its conserved remaining burden. Previously posted gas, installed-equipment transfers and internal recovery do not create new manufacture burden; preserve their prior-posting state.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: 1,1,1,2-Tetrafluoroethane, refrigerant supply
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

#### Outputs

##### Waste flows

###### Wastewater from floor washing (`wastewater`)

Mandatory quantity derivation: Measured management-owned wastewater dispatched kg → B_wastewater; water balance reconciles measurement without adding measured dispatch again; treatment owner p_waste unless already supplier-contained.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Wastewater from floor washing
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater)
  - Upper: max(H_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded 1,1,1,2-tetrafluoroethane, non-emitted refrigerant (`r134a_waste`)

Mandatory quantity derivation: Measured non-emitted gas discarded from installed equipment, unused cylinders or recovered stock → B_r134a_waste, disjoint from air loss and internal recovery. Preserve lot prior-posting state and dispatch cohort; any unposted new-stock discard also receives its supply posting once in r134a_supply. Treatment only through r134a_treatment when actually treated.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record when this specific exchange occurs; otherwise retain documented absence.

- Selected flow: Discarded 1,1,1,2-tetrafluoroethane, non-emitted refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_waste)
  - Upper: max(H_r134a_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### 1,1,1,2-Tetrafluoroethane, to air (`r134a_air`)

Mandatory quantity derivation: E_r134a is the sum of evidenced air losses from three disjoint boundaries: installed equipment, unused cylinder stock and recovered-gas stock, assigned once to management. Use measured releases or fully reconciled boundary-specific balances in calc_refrigerant; internal transfers cancel between boundaries and are not releases. Non-emitted discarded gas is r134a_waste, not air. Unknown balance residual remains uncertainty, not verified leakage. Normalize E_r134a/Q directly without supplier expansion.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg to air
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_physical`
- Sources: `ghg-product-2011`; `rics-wlca-2024`

### Process: Management-owned downstream waste handling (`p_waste`)

#### Inputs

##### Product flows

###### Waste office paper recycling treatment service (`paper_recycling`)

Mandatory quantity derivation: Actual accepted-and-treated kg from the dispatch cohort, not merely dispatched kg → B_paper_treatment; upstream service vector includes treatment transport only when declared; exclude overlap.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Waste office paper recycling treatment service
- Flow property / unit: Actual paper treated / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_recycling)
  - Upper: max(H_paper_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Floor-washing wastewater treatment service (`wastewater_treatment`)

Mandatory quantity derivation: Actual treated kg and measured quality class → B_wastewater_treatment; pending stored/dispatched-not-treated quantities remain a gap or separately tagged scenario replaced when actual treatment arrives.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record only when this specific exchange occurs within the declared responsibility boundary; document absence otherwise.

- Selected flow: Floor-washing wastewater treatment service
- Flow property / unit: Actual wastewater treated / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater_treatment)
  - Upper: max(H_wastewater_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded 1,1,1,2-tetrafluoroethane destruction treatment service (`r134a_treatment`)

Mandatory quantity derivation: Actual accepted-and-destroyed refrigerant kg from r134a_waste → B_r134a_treatment; do not use merely dispatched kg. Supplier treatment and transport boundaries must be explicit; pending quantity is a gap/scenario replaced by actual treatment, with no additional air release unless evidenced and not already contained in treatment inventory.

Original collection and normalization context: per reference flow; collected per full declared observation window


Record when this specific exchange occurs; otherwise retain documented absence.

- Selected flow: Discarded 1,1,1,2-tetrafluoroethane destruction treatment service
- Flow property / unit: Mass / kg
- Amount rule: Derived exchange quantity per reference flow
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`; `rics-wlca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_treatment)
  - Upper: max(H_r134a_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_share | all shared resources | Subdivide and use direct quantities first. Convert raw records to native units, then assign one disjoint physical driver share s=d_target/sum(d_all). Include all beneficiaries, failed work and idle/reserved capacity in d_all; require finite nonnegative drivers within evidenced capacity. Direct or already attributed B bypasses another share. Fees, property value, points and occupied nights are not universal physical allocators. A justified nonphysical sensitivity is separately disclosed. | ghg-product-2011 |
| a_capital | capital and service-life revisions | For original asset native quantity A, freeze phase opening remaining fraction f_p and remaining capacity D_p together. Current target phase posting is A*f_p*d_target/D_p. All phase postings including idle sum to at most A*f_p. At revision, remaining original fraction = 1 − (all prior and current-phase postings)/A; freeze this remaining fraction and the revised remaining D together. Use versioned full restatement or conserved remaining fraction; do not reset a depreciated asset to full burden, invent useful life/mass or use attributed area as the whole-original-asset supplier reference. | ghg-product-2011; rics-wlca-2024 |
| a_once | supplier expansions and final inventory | Choose pre-normalization supplier expansion: I = sum purchased products B_i*V_i/R_i + sum disjoint owned-treatment services B_j*V_j/R_j + E + H, then I_ref=I/Q. V is an already expanded inventory vector per positive native reference R; B is native quantity, E is directly collected elementary inventory and H is inherited already-expanded inventory. Never feed I or H back as native B, expand elementary emissions or reference output, duplicate treatment, or divide by Q twice. Waste dispatch is a mass transfer ledger, not itself a second treatment expansion. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final exchange quantity at the declared reference flow. The mandatory quantity derivation on each flow card and each protocol collection method remain normative, including every condition, calculation-rule link, raw quantity, stock balance and Q normalization. Aggregation rule identifies the delivered result basis, not the raw observation basis. Measurement-basis checks do not verify the arithmetic, empirical inputs, applicability or scientific approval of these derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_output | p_admin | Accepted service output | Contract duty-coverage and acceptance register | object_id; boundary; stratum; t_start; t_end; duty_state; acceptance; interruption; local timezone; observation endpoints | Join contracts, property register, scope versions and acceptance/failure logs. Clip each accepted duty interval to [t0,t1); split on changes and remove duplicate coverage. Record rejected and partial segments separately. | s; Item(s) | Event and daily close | Complete observation window including vacancy and closure duties | One declared property/object and one duty stratum | calc_output: sum disjoint accepted object-seconds/86400 = Q; no occupancy or payment fraction. | Contracts, service-level evidence, timestamp reconciliation, property map and acceptance signatures |
| cp_admin | p_admin | Support electricity, hosting, travel, subcontracting and paper waste | Meter readings, hosting capacity logs, rail tickets, subcontract service acceptance and waste weigh tickets | record_id; row_id; start/end; quantity; unit; supplier_boundary; raw/attributed status; beneficiary drivers; idle; generation; opening/closing stock; dispatch_id; dispatch kg residual account ID/native unit or vector; complete beneficiary pool IDs; reserved-capacity/causal w; transfer posting IDs; unallocated remainder copy-paper lot/child IDs; receipts; use; unused damage; returns; transfers; opening/closing; posting state; original vector/owner; H | Collect original meters, supplier configurations and bills, travel purpose and dispatch measurements. Resolve hosting reservation intervals separately from traffic; check subcontract object/time/quality matches. Mandatory derivation and reconciliation before delivery: Raw → native conversion → one calc_share → B; measured waste dispatch checked against opening + generation − closing − other transfers, not added to that balance again. calc_normalize once. For each paper lot reconcile opening + receipts + transfers_in = document_use + irreversible_unused_damage + unused_returns + transfers_out + closing, in kg with disjoint child quantities. Split posted/unposted status before arithmetic. New upstream native quantity U_new = unposted document_use + unposted irreversible_unused_damage; attribute once into pre-normalization B; only calc_normalize divides by Q, once. Previously posted used/damaged child mass carries only its conserved original expanded vector H, with explicit origin/owner and removal from its previous stock/ownership account; never expand manufacture again. Unused closing/returns/transfers retain their posting state and remaining vector; no extra return credit. Directly measured use is not reduced again by unused returns and does not replace the separate damage quantity. Waste dispatch and actual treatment have their own quantities and owner; neither substitutes for paper manufacture. Unknown history, negative quantities or unexplained residual block completeness. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kWh; MJ; vCPU h; passenger-km; Item(s); kg | Meter/bill interval, trip, event | Same clipped period, actual billing calendars | Provider support sites and all competing outputs | per reference flow | Meters, capacity manifests, supplier scope, complete beneficiary ledger, tickets and waste balance |
| cp_capital | p_admin | Office service and computer capital | Area survey, asset register and conserved capital-phase ledger | asset_id; original quantity A; original size; R; prior postings; phase opening f; phase remaining D; raw capacity/time; target/other/idle drivers; retirement; life-version | Measure exclusive support floor area and elapsed time. Trace original asset/supplier reference; reconstruct all postings before a revision. Evidence remaining capacity and service life without default years. Mandatory derivation and reconciliation before delivery: calc_capital with frozen f and D; whole-asset vector uses whole original R. Office purchased service uses its actual m2 h reference. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | m2 h; Item(s); capacity h | Acquisition, period close and life revision | Original asset service life linked to period inventory | Whole original asset plus all uses/idle | per reference flow | Survey, supplier life-cycle scope, original reference, revision history and sum-of-postings proof |
| cp_physical | p_physical | Actual assigned maintenance and physical operations | Work-order, meter, material lot, replacement and refrigerant logs | component_id; duty_owner; supplier_inclusions; work_id; cleaning area/event; kWh; water volume/density; lot opening/receipts/return/closing/consumed/waste; prior-posting state; separate I/U/S opening/closing kg; paired gas transfer_id and source/destination; direct new charge kg; charged-equipment in/out kg; recovered charge kg; evidenced air loss and non-emitted discard kg per boundary; dispatch kg; beneficiaries; revised capital f,D | Link responsibility matrix to measured work orders. Verify occurrence/absence per atomic row, meter actual work, weigh child-lot consumption and waste dispatch. Reconcile installed equipment, unused cylinders and recovered-gas stock separately, pairing every internal transfer by ID and excluding it from air loss. Verify measured release or explain the complete balance and uncertainty; distinguish non-emitted discard from emission. Mandatory derivation and reconciliation before delivery: Raw → native → disjoint B once; direct B bypasses share. Use consumed child amounts and attributable unrecoverable unused waste with the prior-posting ledger; separate unused return from waste. Apply calc_refrigerant to all three gas boundaries: post new unposted charge plus attributable unrecoverable unposted stock loss/discard once, sum evidenced air losses once, retain unposted remaining stock and separate non-emitted waste. Apply calc_capital to replacement units and calc_normalize once. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | MJ; kg; m2; Item(s) | Work event, meter interval, charge or transfer | Observed management period; future work separately tagged | Actually assigned property components and all shared beneficiaries | per reference flow | Signed responsibility matrix, work acceptance, meters/scales, safety sheets, lot and equipment ledgers, supplier overlap audit |
| cp_waste | p_waste | Actual downstream treatment | Waste cohort dispatch, treatment acceptance and refrigerant destruction certificate ledger | cohort_id; waste row; dispatched kg; received kg; treated kg; stored pending kg; treatment date/type; supplier transport boundary; scenario version; refrigerant capture/destruction kg; gas treatment certificate; supplier emission boundary | Match dispatch manifests to actual treatment confirmations and quality class. Trace stocks and losses. Identify whether treatment is already contained upstream; owned treatment requires separately specified elementary and input records. Mandatory derivation and reconciliation before delivery: B_treatment = actual treated kg attributable to this cohort; no duplicate dispatch-based expansion. Pending scenario is replaced, not added, by actual treatment. Deliver only the derived row-specific exchange quantity per declared reference flow after the mandatory quantity derivation on that row, with complete scope qualifiers and a trace from raw records through attribution and normalization. Q is the actual compatible delivered output defined by this PCR, not receipts, attempts or a new denominator. Raw/native batch quantities and already-normalized results remain distinct; never divide an already-normalized result again. Unknown inputs or Q<=0 cannot produce a complete normalized result; retain the burden and unresolved state. Supplier expansion and carried vectors retain their separate typed paths; this output contract does not authorize another expansion. | kg | Dispatch and treatment event | Dispatch cohort traced beyond window until closure | Identified management waste and actual treatment site | per reference flow | Weigh tickets, treatment confirmation, quality test, gas capture/destruction certificates, supplier emission boundary and cohort closure reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_output | management_output | For each fixed object and scope stratum, intersect accepted coverage with [t0,t1); Q=sum(duration_seconds)/86400. Fractional item is delivered coverage only, not partial-duty discount. If the promised duty bundle fails, reject that segment or declare a separate quality stratum; do not invent a percent-quality weight. | cp_output; accepted interval seconds | Q | ghg-product-2011 |
| calc_share | all shared inventory rows | B=U*d_target/sum(d_all), only for unallocated native U and compatible nonnegative finite drivers; sum(d_all)>0 and includes other services, failed work and idle. For direct or already attributed records B=U. Retain separate stratum numerators. | cp_admin; cp_capital; cp_physical; U; driver ledger | B native units | ghg-product-2011 |
| residual_assignment | failed, idle and retirement residual accounts | After the first all-beneficiary split, retain failed/idle/retirement residual accounts separately from final delivered-service numerators. For each residual native quantity or inherited vector A, identify the benefiting compatible service pools with evidenced reserved capacity or causal workload w_s. If A is nonzero require complete finite nonnegative w_s and positive sum(w_all); transfer A*w_s/sum(w_all) once into those pools and remove the same amount from the residual account, conserving the original total. Do not exclude other products or incompatible strata, allocate an entire facility to one management output, or allocate by successful output count alone. Zero residual bypasses division. If no justified assignment exists, retain unallocated A and block a complete normalized result. Q=0 pools retain absolute burdens for a documented later cohort or remain unresolved; no zero intensity. Already assigned B or H bypasses this transfer. Asset original fractions are not reposted by residual reassignment. | residual A; complete causal w; service pool and posting IDs; Q | Conserved final B/H and explicit unallocated remainder | ghg-product-2011 |
| calc_capital | laptop; office_service; refrigerator | For original quantity A, phase posting B=A*f_p*d_target/D_p. Freeze opening remaining fraction f_p and total remaining capacity D_p together. A new phase uses f_next=f_p−sum(all current-phase posted B)/A and a newly evidenced remaining D_next; historical phases remain posted. Retirement residual subtracts prior plus all current-phase postings. Direct purchased office-service time already in B is not allocated again. | cp_capital; cp_physical; A; f_p; D_p; driver ledger; prior postings | B asset-equivalent; conserved residual | ghg-product-2011; rics-wlca-2024 |
| calc_refrigerant | r134a_supply; r134a_air; r134a_waste; r134a_treatment | Maintain installed equipment I, unused cylinder stock U and recovered stock S separately, each with lot prior-posting state. Installed: opening_I + new charges + recovered charges + charged-equipment-in = closing_I + recovery-to-S + charged-equipment-out + evidenced air_I + non-emitted waste_I. Cylinder: opening_U + external receipts + stock-in = closing_U + charges-to-I + unused external returns + stock-out + evidenced air_U + non-emitted waste_U. Recovered: opening_S + recovery-from-I + stock-in = closing_S + recovered charges-to-I + stock-out + evidenced air_S + non-emitted waste_S. Internal transfer IDs pair once across source/destination ledgers; external direct charges enter I once and bypass U. B_r134a_supply = new unposted charge + attributable unrecoverable unposted stock loss/discard; gas already posted never receives new supply burden. E_r134a = evidenced air_I + air_U + air_S, attributed once; waste is not air and actual treatment expands once in p_waste. Unexplained residuals stay unverified. Keep remaining unposted stock burden conserved. | cp_physical; cp_waste; installed/cylinder/recovered ledgers; gas waste cohort | B_r134a_supply; E_r134a; B_r134a_waste; B_r134a_treatment | rics-wlca-2024 |
| calc_normalize | all non-reference inventory rows | Keep native B_i and supplier-expanded inventory I distinct. After disjoint supplier expansions and direct E/inherited H are summed by a_once, divide once by the same positive Q: I_ref=I/Q. Card quantity q_i=B_i/Q for inspection is not an additional normalization of I. Direct elementary q_e=E_e/Q. Missing Q or incompatible R blocks output. Run residual_assignment before normalization; include assigned failed/idle shares once. Unallocated nonzero residual blocks a complete result even if Q is positive. | cp_output; cp_admin; cp_capital; cp_physical; cp_waste; B; V; R; E; H; Q | I_ref and typed normalized exchange quantities | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | every selected exchange | Confirm actual Tiangong UUID/type/name/property/unit chain before an approved dataset. Unresolved reference product and other selected rows remain explicit; count support is not management service identity. | Official direct response and receipt; exact identity-gap register |
| dq_scope | all property and contract strata | Provide complete responsibility/component matrix and physical property scale, including shared/common facilities, seasonal closures and interval/pool rules. Administrative-only data cannot represent a full physical-management contract. | Contract annexes, plans, service levels, supplier scope and acceptance |
| dq_measurement | all quantities and periods | Require traceable meters, calibration where relevant, timestamps, units, native/attributed state, complete driver denominators and capital residual conservation. Preserve uncertainties and unknown data separately from observed zero. | Raw records, stock/driver balances, phase ledger, sensitivity cases |
| dq_completeness | inventory and supplier datasets | No empirical default quantities, masses, lives or universal points/night conversions are provided. All actual routes need occurrence evidence and specific additions. Disclose partial life-cycle and impact-category coverage; climate methods cited here do not establish full all-impact LCA qualification. | Completeness matrix, supplier lifecycle declarations, uncertainty and exclusion justifications |

### Dimensional and conservation examples

Synthetic checks (not empirical defaults): In one stratum, 3 identical objects each have 48 accepted hours inside the window, including 12 vacant hours per object: Q=3*48/24=6 items, not occupancy nights. A shared 50 kWh support meter has target/other/failed/idle drivers 30/40/10/20 h: native U=180 MJ and B=54 MJ; per-service quantity=54/6=9 MJ/item. A complete property and its accommodation units cannot both enter Q. For one original laptop A=1 item, previous postings=0.25; revised phase opens f=0.75 and D=2000 remaining capacity-h, based on 2 h/day over 1000 evidenced remaining days. Target work 2 h/day*180 days=360 h, other work=840 h and idle=800 h exhaust D; target B=0.135 item. If revised after all three postings for 1000 h (target360,other440,idle200), current postings total0.375; f_next=0.375. New remaining evidence 2 h/day*750 days gives D_next=1500 h; future target 2 h/day*120 days=240 h gives B_next=0.06. Historical0.25 + current0.375 + new phase eventual0.375=1. A 10 kg paper dispatch cohort with 7 kg actually treated and 3 kg pending expands only 7 kg treatment, with pending gap/scenario separate. For supplier vector V per 2 native units and B=5 units, expansion=2.5V; divide total once by Q=6, not by six again after native card reporting.

Refrigerant synthetic stock check (kg, not empirical defaults): A new unposted cylinder lot receives 10, charges 3, has evidenced air loss 0.5 and non-emitted discard 1, leaving 5.5 unposted. Installed equipment opens with 2 previously posted, receives the new 3 and recovered 0.4, recovers 0.5 to S, loses evidenced air 0.3 and closes 4.6. Recovered stock opens with 1 previously posted, receives 0.5, charges 0.4, loses evidenced air 0.1 and closes 1. Thus new supply B=3+0.5+1=4.5; remaining unposted 5.5 conserves the 10 kg lot, internal recovered transfers have no new supply burden, and E_air=0.5+0.3+0.1=0.9. Discard 1 is waste rather than emission; if actual treatment is 0.6, only 0.6 expands treatment and 0.4 remains pending. The three boundaries all balance without treating transfers as losses.

Residual-assignment example (synthetic): in the 50 kWh example above the initial target/other/failed/idle split is15/20/5/10 kWh. If documented residual support drivers are30/40, the failed-plus-idle15 transfers as45/7 and60/7 kWh. Final target150/7 kWh, at Q6, gives90/7 MJ/item; the original9 MJ/item is only a pre-residual component. Final target plus other remains50 kWh. Actual paper10kg=use6+unused damage2+closing2 gives fresh supply8kg only if those children are unposted; inherited posted mass carries H instead.

All numerical shared-resource examples above first show the allocation before residual_assignment. Those partial target values are not complete service intensities: finish evidenced residual transfers, or retain an incomplete result. An already final-attributed share must not be transferred again.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | reference output and quality | Require one unique management_output, same Q/time/object/stratum in both languages, positive known Q, explicit accepted periods and matching quality. Reject aggregation across incompatible object scales, scope or timeshare regimes without disjoint strata and disclosed weights. | ghg-product-2011; un-cpc-2025 |
| v_conservation | allocation and capital | Check native conversion, share denominator completeness, direct bypass, bounded phase capacity, frozen f/D, all phase/prior postings and retirement residual. Reconcile stored, dispatched and treated waste separately; supplier-contained components have exactly one owner. Check residual_assignment: all failed/idle/retirement transfers remove the original residual posting and enter final compatible service B/H once; unresolved nonzero remainder blocks completeness. | ghg-product-2011; rics-wlca-2024 |
| v_inventory | complete typed inventory | Verify every cp_* resolves to its process-owned protocol, every actual exchange has a specific card and source/collection path, and all R values are positive/unit-compatible. Validate I = purchased expansions + disjoint treatment expansions + E + H before dividing once by Q; exclude reference output from impact expansion. Missing identities or boundary evidence remain review gaps; tool inspection is not methodology approval. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributed management-service inventory for the declared property-duty stratum. |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Use as management-service input when object/time/scope/quality and supplier responsibility boundaries match; disclose incomplete coverage. |
| excluded_use | Whole accommodation holiday, real-estate sale/rental, asset valuation, universal resort average, or comparison across incompatible management contracts. |
| required_metadata | All reference qualifiers; Q and acceptance ledger; component ownership; native B and supplier R/V; capital phases; waste cohorts; observation calendar; source geography/year. |
| required_quality_disclosure | Identity gaps, missing physical components, supplier coverage, estimates/scenarios, uncertainty, performed/skipped checks and impact coverage. |
| update_trigger | Contract/scope/property-capacity changes, revised interval/pool rules, supplier/technology changes, new actual treatment, capital life revision or corrected acceptance/measurement. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC Ver.3.0 Explanatory Notes, 30 June 2025, PDF395–396. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification scope only; no inventory factors or denominator. |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), PDF30,33,38,44,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional service, boundary disclosure and allocation principles. PCR equations and object-day denominator are authored accounting rules, not quoted standard formulas. GHG scope only. |
| rics-wlca-2024 | standard | RICS, Whole life carbon assessment for the built environment, 2nd edition, version3 August2024, PDF27–28,35–40,44–45. https://www.rics.org/content/dam/ricsglobal/documents/standards/Whole_life_carbon_assessment_PS_Sept23.pdf | Built-asset lifecycle and physical component screening. Does not prescribe attribution of all managed-building burdens to a management service or universal service life. |
| dbpr-timeshare-faq | official_guidance | Florida Department of Business and Professional Regulation, Timeshares FAQs, official web snapshot December2026, Financial/Managing Entity/Owner sections. https://www2.myfloridalicense.com/timeshares/faqs/ | Bounded Florida examples: management combines common-facility care and administration; fixed/floating access differs. Used to screen contract duties; not universal legal requirements, quantities or allocation rates. |
