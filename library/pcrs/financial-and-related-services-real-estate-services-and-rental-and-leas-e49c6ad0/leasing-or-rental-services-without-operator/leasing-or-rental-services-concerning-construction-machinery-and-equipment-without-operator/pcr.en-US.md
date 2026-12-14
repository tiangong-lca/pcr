---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-construction-machinery-and-equipment-without-operator
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Leasing or rental services concerning construction machinery and equipment without operator

## 1. Scope and Applicability

This cross-brand category provides operational rental or hire of construction and civil-engineering equipment without operator, independent of rental duration. It covers the full UN subclass: construction/earthmoving tractors, graders, rollers, bulldozers, excavators, front-end loaders, scaffolding without erection/dismantling, site huts and functionally equivalent construction equipment. Separate qualified strata retain incompatible duties; one pooled equipment-hour cannot establish functional equivalence. Construction work with operator and purely financial leasing are outside this service. Separately sold erection/dismantling is a distinct construction service; do not erase attributable preparation, manufacture or transport of the rented kit. [un-cpc3-2025]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-construction-machinery-and-equipment-without-operator |
| classification_refs | CPC:3.0:73122 |
| covered_products | Full construction equipment rental class, including passive scaffolding kits and site huts; powered and unpowered strata qualified separately. |
| excluded_products | Construction with operator; financial leasing; separately sold scaffold erection/dismantling; generic accommodation/office containers assigned73129, with ambiguous site-hut/container cases requiring semantic review. |
| representative_product | One capacity-qualified construction rental duty delivered without operator; no brand/model defines the category. |
| production_route | Original manufacture or inherited/sub-rented supply; preparation and deployment; maintained availability and actual use; repair/refurbishment; responsible retirement. |
| market_state | Operational rental, new and secondhand equipment, all evidenced duty configurations. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Maintained contractual availability of one specified construction-equipment duty without operator. |
| How much | 1 Item(s) declared service package: one qualified duty for1 elapsed hour; kit/hut original dimensions and rated duty retained. Q counts eligible fixed-hour package equivalents, never mass, revenue, events or engine-hours. |
| How well | Meet declared safe functional capacity, size, configuration and acceptance; sustained reserved availability counts even without active energy use, failed/suspended supply does not. |
| How long or cycle | One elapsed hour (3600s); actual clipped intervals in W with all endpoints and timezone declared. |
| reference_flow_link | rental_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | One-hour qualified construction-equipment rental availability package without operator |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum; rated capacity and geometry; original kit or hut size; energy technology and chemistry; duty quality and safety acceptance; duty and asset substitution IDs; promised availability schedule; observation window and endpoints; lifecycle boundary and future obligations; supplier reference and scope; residual responsibility |

Every required qualifier must be declared in the dataset. The reference service flow remains unresolved. Number of items counts the explicitly defined fixed3600-second service package; it does not verify rental service identity or establish a universal item/time equivalence. No official time-property chain is claimed.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| duty_time | reference product |  | h | Use elapsed seconds/3600 for h; half-open intervals [start,end), UTC timestamps retain local timezone and offset. Clip to declared window W, include actual leap days, no 365-day year substitution. Q is an Item(s) count of declared3600-second packages, computed from elapsed duration divided by3600s/package, not an official item-to-time unit conversion; Q>0 finite before normalization. |
| asset_units | asset supply cards |  | Item(s); kg; m2; h | Whole-asset native N0 is count, never kg environmental vector. Record actual complete configuration, net mass M if mass-based supplier R and original kit area/volume if size-based. After the count-based phase share B_count, supplier native B_kg=B_count*M or B_m2=B_count*S_original using measured original complete-asset M or size S_original; count suppliers use B_count. Corresponding R uses the same original count/mass/size, never target area. No default weight, life or original size. |
| electricity_units | depot_power; use_power; repair_power |  | MJ | Measured kWh times3.6 gives MJ under the verified Net calorific value support chain. This conversion proves neither grid mix nor time service identity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Traceable original or inherited equipment, actual opening lots/postings, remaining manufacture responsibility, maintained duty and supplier scope. |
| starting_condition_role | Physical lifecycle/responsibility starting ledger, never a free upstream cut. |
| product_classification_scope | UN parent73/731/7312 and full73122; each construction function retained as a qualified stratum. |
| recursive_input_rule | Record purchased same-category rental as native service B with verified supplier R and expanded vector; trace supplier scope and stop recursion only at its complete compatible lifecycle dataset. Add uncovered own activities once. |
| upstream_dataset_requirement | Original manufacture/materials and matched configuration, geography, technology and reference; all contained processes disclosed. Missing positive supply is a gap. |
| disclosure | Selected stratum, ownership/lives, W/Q, residual phases, future obligations, allocation drivers, scope exclusions, unresolved identity and pending treatment. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| physical_lifecycle | all processes | Include attributable physical manufacture, original transport, storage/preparation, actual incremental equipment use whoever buys fuel, maintenance, parts replacement, refurbishment, transfers and terminal obligations. No rent/asset-value allocation. Production of the customer building, moved soil or processed material is outside only insofar as it is an independent customer product; equipment-caused fuel, wear, emissions and waste remain included. | era-construction-2019; ghg-product-2011 |
| scope_strata | category and reference product | Maintain earthmoving/traction, grading, compaction, excavation/loading, construction access/power/tools, scaffolding kits without erection/dismantling and site huts as separately qualified strata. Declare rated capacity/geometry, energy technology, size, duty quality and availability schedule. A 2019 ten-machine carbon study supports decomposition only; maintenance and later lives remain included. Generic accommodation/office containers require independent73129 scope review; a construction site hut remains included. | un-cpc3-2025; era-construction-2019 |
| supplier_coverage | all inventory rows | Choose owned whole-asset manufacture or purchased rental-service supply for each asset/duty slice. Require supplier scope matrix, positive unit-compatible R and upstream materials/manufacture/transport scope. Add uncovered actual activities once; do not duplicate contained parts, energy, batteries, refrigerant, infrastructure, waste treatment or residues. Inherited assets retain traced manufacture and remaining responsibility; secondhand price never establishes zero manufacture. |  |
| temporal_obligations | assets; maintenance; retirement | State observed-period, completed-life or prospective-full-life basis. Period observations alone are partial. Full lifecycle requires evidence-based future maintenance, batteries, hut/scaffold replacement and terminal quantities/routes or explicit uncertainty/gap. Allocate each native obligation across all responsible beneficiaries before matching Q; never charge all retirement only to the final reporting window. Actual treatment replaces the tagged scenario or posts a versioned delta; never adds both totals. |  |
| conditional_routes | maintenance; retirement | Cards are specific candidates, never empirical bill-of-material defaults. Establish occurrence or evidenced absence per configuration; real additional material, chemistry, construction-equipment type, steel/alloy, coating, glass, concrete-base, treatment or directly collected emission needs a separate atomic card and support gap. Uncovered scaffolding/hut durability, coatings, electrical fitout and terminal routes remain evidence gaps, not exclusions. Unresolved positive flows block complete claims. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assets | Asset manufacture and acquired supply | required | When attributable physical activity occurs; absence evidenced | One typed native stage owner | Q Item(s);3600s/package |
| logistics | Deployment, storage and preparation | conditional | When attributable physical activity occurs; absence evidenced | One typed native stage owner | Q Item(s);3600s/package |
| operation | Physical equipment use | conditional | When attributable physical activity occurs; absence evidenced | One typed native stage owner | Q Item(s);3600s/package |
| maintenance | Maintenance and refurbishment | conditional | When attributable physical activity occurs; absence evidenced | One typed native stage owner | Q Item(s);3600s/package |
| retirement | Waste custody and terminal treatment | conditional | When attributable physical activity occurs; absence evidenced | One typed native stage owner | Q Item(s);3600s/package |
| rental | Qualified rental availability | required | When attributable physical activity occurs; absence evidenced | One typed native stage owner | Q Item(s);3600s/package |

### Process: Asset manufacture and acquired supply (`assets`)

#### Inputs

##### Product flows

###### Diesel construction tractor (`tractor`)

Mandatory quantity derivation: cp_assets and capital_phases yield native attributable B in Item(s); divide by Q once, then supplier_expansion once using original compatible R. Complete asset supplied parts are not separate new purchases.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Owned diesel construction tractor acquired or inherited for the declared construction duty; exact configuration, original size and supply scope required.

- Selected flow: Diesel construction tractor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tractor)
  - Upper: max(H_tractor)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for tractor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel road grader (`grader`)

Mandatory quantity derivation: cp_assets and capital_phases yield native attributable B in Item(s); divide by Q once, then supplier_expansion once using original compatible R. Complete asset supplied parts are not separate new purchases.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Owned diesel road grader acquired or inherited for the declared construction duty; exact configuration, original size and supply scope required.

- Selected flow: Diesel road grader
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_grader)
  - Upper: max(H_grader)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for grader
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel road roller (`roller`)

Mandatory quantity derivation: cp_assets and capital_phases yield native attributable B in Item(s); divide by Q once, then supplier_expansion once using original compatible R. Complete asset supplied parts are not separate new purchases.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Owned diesel road roller acquired or inherited for the declared construction duty; exact configuration, original size and supply scope required.

- Selected flow: Diesel road roller
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_roller)
  - Upper: max(H_roller)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for roller
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel crawler bulldozer (`dozer`)

Mandatory quantity derivation: cp_assets and capital_phases yield native attributable B in Item(s); divide by Q once, then supplier_expansion once using original compatible R. Complete asset supplied parts are not separate new purchases.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Owned diesel crawler bulldozer acquired or inherited for the declared construction duty; exact configuration, original size and supply scope required.

- Selected flow: Diesel crawler bulldozer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_dozer)
  - Upper: max(H_dozer)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for dozer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel hydraulic excavator (`excavator`)

Mandatory quantity derivation: cp_assets and capital_phases yield native attributable B in Item(s); divide by Q once, then supplier_expansion once using original compatible R. Complete asset supplied parts are not separate new purchases.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Owned diesel hydraulic excavator acquired or inherited for the declared construction duty; exact configuration, original size and supply scope required.

- Selected flow: Diesel hydraulic excavator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_excavator)
  - Upper: max(H_excavator)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for excavator
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel front-end wheel loader (`loader`)

Mandatory quantity derivation: cp_assets and capital_phases yield native attributable B in Item(s); divide by Q once, then supplier_expansion once using original compatible R. Complete asset supplied parts are not separate new purchases.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Owned diesel front-end wheel loader acquired or inherited for the declared construction duty; exact configuration, original size and supply scope required.

- Selected flow: Diesel front-end wheel loader
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_loader)
  - Upper: max(H_loader)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for loader
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Complete galvanized-steel scaffolding kit (`scaffold`)

Mandatory quantity derivation: cp_assets and capital_phases yield native attributable B in Item(s); divide by Q once, then supplier_expansion once using original compatible R. Complete asset supplied parts are not separate new purchases.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Owned complete galvanized-steel scaffolding kit acquired or inherited for the declared construction duty; exact configuration, original size and supply scope required.

- Selected flow: Complete galvanized-steel scaffolding kit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_scaffold)
  - Upper: max(H_scaffold)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for scaffold
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Steel-framed insulated site hut (`hut`)

Mandatory quantity derivation: cp_assets and capital_phases yield native attributable B in Item(s); divide by Q once, then supplier_expansion once using original compatible R. Complete asset supplied parts are not separate new purchases.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Owned steel-framed insulated site hut acquired or inherited for the declared construction duty; exact configuration, original size and supply scope required.

- Selected flow: Steel-framed insulated site hut
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hut)
  - Upper: max(H_hut)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for hut
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Timber-framed site hut (`timber_hut`)

Mandatory quantity derivation: cp_assets and capital_phases yield native attributable B in Item(s); divide by Q once, then supplier_expansion once using original compatible R. Complete asset supplied parts are not separate new purchases.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Owned timber-framed site hut acquired or inherited for the declared construction duty; exact configuration, original size and supply scope required.

- Selected flow: Timber-framed site hut
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_timber_hut)
  - Upper: max(H_timber_hut)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for timber_hut
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electric articulated construction boom lift (`lift`)

Mandatory quantity derivation: cp_assets and capital_phases yield native attributable B in Item(s); divide by Q once, then supplier_expansion once using original compatible R. Complete asset supplied parts are not separate new purchases.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Owned electric articulated construction boom lift acquired or inherited for the declared construction duty; exact configuration, original size and supply scope required.

- Selected flow: Electric articulated construction boom lift
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lift)
  - Upper: max(H_lift)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for lift
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel construction generator set (`generator`)

Mandatory quantity derivation: cp_assets and capital_phases yield native attributable B in Item(s); divide by Q once, then supplier_expansion once using original compatible R. Complete asset supplied parts are not separate new purchases.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Owned diesel construction generator set acquired or inherited for the declared construction duty; exact configuration, original size and supply scope required.

- Selected flow: Diesel construction generator set
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_generator)
  - Upper: max(H_generator)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for generator
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electric construction breaker (`breaker`)

Mandatory quantity derivation: cp_assets and capital_phases yield native attributable B in Item(s); divide by Q once, then supplier_expansion once using original compatible R. Complete asset supplied parts are not separate new purchases.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Owned electric construction breaker acquired or inherited for the declared construction duty; exact configuration, original size and supply scope required.

- Selected flow: Electric construction breaker
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_breaker)
  - Upper: max(H_breaker)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for breaker
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cordless construction drill without battery (`drill`)

Mandatory quantity derivation: cp_assets and capital_phases yield native attributable B in Item(s); divide by Q once, then supplier_expansion once using original compatible R. Complete asset supplied parts are not separate new purchases.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Owned cordless construction drill without battery acquired or inherited for the declared construction duty; exact configuration, original size and supply scope required.

- Selected flow: Cordless construction drill without battery
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_drill)
  - Upper: max(H_drill)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for drill
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hydraulic excavator rental without operator (`subrent`)

Mandatory quantity derivation: Use cp_subrent for actual purchased service h in its supplier window, positive original supplier R and lifecycle scope. Directly attributed service bypasses another share; shared service uses complete compatible beneficiary drivers once. B_service/Q once then supplier_expansion once. Do not apply capital_phases or duplicate owned manufacture for the same asset/duty slice.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Purchased excavator sub-rental with supplier lifecycle scope and reference R. Other outsourced strata need separate named cards.

- Selected flow: Hydraulic excavator rental without operator
- Flow property / unit: Time / h
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_subrent`
- Sources: `era-construction-2019`

### Process: Deployment, storage and preparation (`logistics`)

#### Inputs

##### Product flows

###### Heavy-goods road freight transport (`haul`)

Mandatory quantity derivation: Collect the actually purchased native quantity via cp_logistics; apply native_owner only if not already attributed. B/Q once then supplier_expansion once using exact positive supplier R and disjoint scope.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Actual externally purchased loaded heavy-goods delivery/retrieval/waste-haul service in t*km. Require supplier written scope stating whether its loaded t*km vector already includes attributable empty positioning/return legs. Record those legs for completeness; if included, never buy/expand the same empty service again. If excluded, use empty_haul with vehicle*km and matching R, or a separately evidenced owned-vehicle fuel path; unknown empty coverage remains a gap.

- Selected flow: Heavy-goods road freight transport
- Flow property / unit: Transport work / t*km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_haul)
  - Upper: max(H_haul)
  - Unit: t*km
  - Basis: Per reference flow, independently screened by qa_matched_records for haul
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Empty heavy-goods vehicle return transport (`empty_haul`)

Mandatory quantity derivation: cp_logistics records actual positive empty-vehicle distance, matching vehicle/configuration and supplier positive R in vehicle*km. Apply native_owner once only when shared; B/Q then supplier_expansion once. Do not add vehicle*km to loaded t*km or duplicate supplier-contained empty legs. Unknown supplier unit or coverage is an explicit gap.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Conditional only when a loaded-haul supplier explicitly excludes attributable empty positioning/return travel, and the actual matching empty-vehicle transport service is acquired. Native B is actual attributable empty vehicle*km; zero load does not make empty travel zero. Actual owned-vehicle fuel is an alternative separately evidenced path, never added to the same purchased service.

- Selected flow: Empty heavy-goods vehicle return transport
- Flow property / unit: Vehicle distance / vehicle*km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_empty_haul)
  - Upper: max(H_empty_haul)
  - Unit: vehicle*km
  - Basis: Per reference flow, independently screened by qa_matched_records for empty_haul
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alternating current (`depot_power`)

Mandatory quantity derivation: Collect native quantity using cp_logistics; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Attributable depot preparation, cleaning, storage, booking/scheduling administration electricity; exclude supplier-contained use.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_depot_power)
  - Upper: max(H_depot_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for depot_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger-car transport service (`participant_trip`)

Mandatory quantity derivation: Collect the actually purchased native quantity via cp_logistics; apply native_owner only if not already attributed. B/Q once then supplier_expansion once using exact positive supplier R and disjoint scope.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Only necessary incremental delivery/collection/support participant travel; actual vehicle distance and purpose share once. Passenger-distance suppliers need evidenced occupancy conversion; do not repeat shares.

- Selected flow: Passenger-car transport service
- Flow property / unit: Transport work / vehicle*km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources: `era-construction-2019`

###### Tap water (`water`)

Mandatory quantity derivation: Collect native quantity using cp_logistics; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Measured cleaning water crossing supply boundary.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_logistics`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Physical equipment use (`operation`)

#### Inputs

##### Product flows

###### Alternating current (`use_power`)

Mandatory quantity derivation: Collect native quantity using cp_operation; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Actual powered construction use or site-hut conditioning; separately recorded consumed quantities and irreversible unused losses; absence requires configuration/records.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_use_power)
  - Upper: max(H_use_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for use_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel fuel (`diesel`)

Mandatory quantity derivation: Collect native quantity using cp_operation; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Actual powered construction use or site-hut conditioning; separately recorded consumed quantities and irreversible unused losses; absence requires configuration/records.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mineral lubricating oil (`lube`)

Mandatory quantity derivation: Collect native quantity using cp_operation; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Actual powered construction use or site-hut conditioning; separately recorded consumed quantities and irreversible unused losses; absence requires configuration/records.

- Selected flow: Mineral lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lube)
  - Upper: max(H_lube)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for lube
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mineral hydraulic oil (`hydraulic`)

Mandatory quantity derivation: Collect native quantity using cp_operation; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Actual powered construction use or site-hut conditioning; separately recorded consumed quantities and irreversible unused losses; absence requires configuration/records.

- Selected flow: Mineral hydraulic oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hydraulic)
  - Upper: max(H_hydraulic)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hydraulic
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lithium-soap lubricating grease (`grease`)

Mandatory quantity derivation: Collect native quantity using cp_operation; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Actual powered construction use or site-hut conditioning; separately recorded consumed quantities and irreversible unused losses; absence requires configuration/records.

- Selected flow: Lithium-soap lubricating grease
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_grease)
  - Upper: max(H_grease)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for grease
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### Carbon dioxide, fossil, to air (`co2`)

Mandatory quantity derivation: Collect native direct elementary quantity under cp_operation and carbon_balance; attribute once to B then divide by Q once. No supplier expansion and no duplicate supplier-contained release.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Combustion exhaust or equipment-attributable dust actually occurs; measured or engine/load-specific validated calculation, not a generic emission factor.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2)
  - Upper: max(H_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Methane to air (`ch4`)

Mandatory quantity derivation: Collect native direct elementary quantity under cp_operation and carbon_balance; attribute once to B then divide by Q once. No supplier expansion and no duplicate supplier-contained release.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Combustion exhaust or equipment-attributable dust actually occurs; measured or engine/load-specific validated calculation, not a generic emission factor.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ch4)
  - Upper: max(H_ch4)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ch4
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon monoxide to air (`co`)

Mandatory quantity derivation: Collect native direct elementary quantity under cp_operation and carbon_balance; attribute once to B then divide by Q once. No supplier expansion and no duplicate supplier-contained release.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Combustion exhaust or equipment-attributable dust actually occurs; measured or engine/load-specific validated calculation, not a generic emission factor.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co)
  - Upper: max(H_co)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dinitrogen monoxide to air (`n2o`)

Mandatory quantity derivation: Collect native direct elementary quantity under cp_operation using independent species-specific measured/validated data; attribute once to B then divide by Q once. No supplier expansion and no duplicate supplier-contained release.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Combustion exhaust or equipment-attributable dust actually occurs; measured or engine/load-specific validated calculation, not a generic emission factor.

- Selected flow: Dinitrogen monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Collect native direct elementary quantity under cp_operation using independent species-specific measured/validated data; attribute once to B then divide by Q once. No supplier expansion and no duplicate supplier-contained release.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_n2o)
  - Upper: max(H_n2o)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for n2o
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen oxides to air (`nox`)

Mandatory quantity derivation: Collect native direct elementary quantity under cp_operation using independent species-specific measured/validated data; attribute once to B then divide by Q once. No supplier expansion and no duplicate supplier-contained release. Use one reporting path in kg NO2 equivalent for this row.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Combustion exhaust or equipment-attributable dust actually occurs; measured or engine/load-specific validated calculation, not a generic emission factor.

- Selected flow: Nitrogen oxides to air
- Flow property / unit: Mass / kg
- Amount rule: Collect native direct elementary quantity under cp_operation using independent species-specific measured/validated data; attribute once to B then divide by Q once. No supplier expansion and no duplicate supplier-contained release.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_nox)
  - Upper: max(H_nox)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for nox
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Particulates less than 2.5 micrometres to air (`pm`)

Mandatory quantity derivation: Collect native direct elementary quantity under cp_operation using independent species-specific measured/validated data; attribute once to B then divide by Q once. No supplier expansion and no duplicate supplier-contained release.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Combustion exhaust or equipment-attributable dust actually occurs; measured or engine/load-specific validated calculation, not a generic emission factor.

- Selected flow: Particulates less than 2.5 micrometres to air
- Flow property / unit: Mass / kg
- Amount rule: Collect native direct elementary quantity under cp_operation using independent species-specific measured/validated data; attribute once to B then divide by Q once. No supplier expansion and no duplicate supplier-contained release.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_operation`
- Sources: `era-construction-2019`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pm)
  - Upper: max(H_pm)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pm
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Maintenance and refurbishment (`maintenance`)

#### Inputs

##### Product flows

###### Construction-vehicle pneumatic tyre (`tyre`)

Mandatory quantity derivation: Collect native quantity using cp_maintenance; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Actual rubber-tyred configuration replacement.

- Selected flow: Construction-vehicle pneumatic tyre
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tyre)
  - Upper: max(H_tyre)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tyre
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Steel crawler track link (`track`)

Mandatory quantity derivation: Collect native quantity using cp_maintenance; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Actual steel-track repair.

- Selected flow: Steel crawler track link
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_track)
  - Upper: max(H_track)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for track
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Galvanized-steel scaffold tube (`tube`)

Mandatory quantity derivation: Collect native quantity using cp_maintenance; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Actual scaffold tube replacement; not original kit contents counted again.

- Selected flow: Galvanized-steel scaffold tube
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tube)
  - Upper: max(H_tube)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tube
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Plywood scaffold deck (`deck`)

Mandatory quantity derivation: Collect native quantity using cp_maintenance; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Actual platform deck replacement.

- Selected flow: Plywood scaffold deck
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_deck)
  - Upper: max(H_deck)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for deck
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Flat-glass site-hut window pane (`glass`)

Mandatory quantity derivation: Collect native quantity using cp_maintenance; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Actual site-hut glazing replacement.

- Selected flow: Flat-glass site-hut window pane
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_glass)
  - Upper: max(H_glass)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for glass
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mineral-wool site-hut insulation (`insulation`)

Mandatory quantity derivation: Collect native quantity using cp_maintenance; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Actual insulation replacement; original hut supplier coverage checked.

- Selected flow: Mineral-wool site-hut insulation
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_insulation)
  - Upper: max(H_insulation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for insulation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lithium iron phosphate battery pack (`lfp`)

Mandatory quantity derivation: Collect native quantity using cp_maintenance; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Verified LFP chemistry and exact complete-pack boundary; cells, casing and BMS included once.

- Selected flow: Lithium iron phosphate battery pack
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lfp)
  - Upper: max(H_lfp)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for lfp
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lead-acid starter battery (`lead`)

Mandatory quantity derivation: Collect native quantity using cp_maintenance; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Verified lead-acid starter configuration.

- Selected flow: Lead-acid starter battery
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lead)
  - Upper: max(H_lead)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for lead
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Refrigerant R134a (`r134a`)

Mandatory quantity derivation: Collect native quantity using cp_maintenance; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Actual R134a cab/site-hut equipment; unused stock, installed charge and recovered gas ledgers apply. Other refrigerants require distinct cards.

- Selected flow: Refrigerant R134a
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a)
  - Upper: max(H_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alternating current (`repair_power`)

Mandatory quantity derivation: Collect native quantity using cp_maintenance; stock_posting for consumed/lost materials or electricity_units for electricity; native_owner yields B. B/Q once, then supplier_expansion once; no second share.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Own refurbishment/repair electricity only. Supplier repairs must have a specific service card and disjoint scope before use.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_repair_power)
  - Upper: max(H_repair_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for repair_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### 1,1,1,2-Tetrafluoroethane to air (`r134a_air`)

Mandatory quantity derivation: Collect native direct elementary quantity under cp_maintenance and refrigerant_ledgers; attribute once to B then divide by Q once. No supplier expansion and no duplicate supplier-contained release.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Independently evidenced R134a release from unused, installed or recovered boundary; assign one event owner.

- Selected flow: 1,1,1,2-Tetrafluoroethane to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintenance`
- Sources:

### Process: Waste custody and terminal treatment (`retirement`)

#### Inputs

##### Product flows

###### Steel sorting and electric-arc-furnace remelting service (`t_steel`)

Mandatory quantity derivation: cp_retirement records actually treated compatible T, attributed across responsible beneficiaries before Q; T/Q once then supplier_expansion once using route-specific positive R. Supplier-covered residues are not added again; uncovered residues require new atomic cards/gaps.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Only actually treated matching waste; Actual compatible steel scrap route with slag/dust closure.

- Selected flow: Steel sorting and electric-arc-furnace remelting service
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_t_steel)
  - Upper: max(H_t_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for t_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hazardous treated-timber incineration service (`t_wood`)

Mandatory quantity derivation: cp_retirement records actually treated compatible T, attributed across responsible beneficiaries before Q; T/Q once then supplier_expansion once using route-specific positive R. Supplier-covered residues are not added again; uncovered residues require new atomic cards/gaps.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Only actually treated matching waste; Actual preservative-specific permitted incineration; ash/fume treatment coverage.

- Selected flow: Hazardous treated-timber incineration service
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_t_wood)
  - Upper: max(H_t_wood)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for t_wood
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lithium iron phosphate pack dismantling and hydrometallurgical treatment service (`t_lfp`)

Mandatory quantity derivation: cp_retirement records actually treated compatible T, attributed across responsible beneficiaries before Q; T/Q once then supplier_expansion once using route-specific positive R. Supplier-covered residues are not added again; uncovered residues require new atomic cards/gaps.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Only actually treated matching waste; Actual matching LFP pack route; electrolyte, electronics, casing and residuals closure.

- Selected flow: Lithium iron phosphate pack dismantling and hydrometallurgical treatment service
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_t_lfp)
  - Upper: max(H_t_lfp)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for t_lfp
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lead-acid battery secondary-lead smelting service (`t_lead`)

Mandatory quantity derivation: cp_retirement records actually treated compatible T, attributed across responsible beneficiaries before Q; T/Q once then supplier_expansion once using route-specific positive R. Supplier-covered residues are not added again; uncovered residues require new atomic cards/gaps.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Only actually treated matching waste; Actual lead-acid route; acid/plastic/residue fate coverage.

- Selected flow: Lead-acid battery secondary-lead smelting service
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_t_lead)
  - Upper: max(H_t_lead)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for t_lead
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste mineral hydraulic oil vacuum-distillation and hydrotreating service (`t_oil`)

Mandatory quantity derivation: cp_retirement records actually treated compatible T, attributed across responsible beneficiaries before Q; T/Q once then supplier_expansion once using route-specific positive R. Supplier-covered residues are not added again; uncovered residues require new atomic cards/gaps.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Only actual mineral hydraulic-oil feed accepted for vacuum dehydration, vacuum distillation and hydrotreating. Collect received wet kg, water fraction, free water, emulsification, additives, metals and halogen/PCB analysis against this supplier acceptance specification; never assume a numeric acceptance limit. Supplier R is received wet feed kg at the same gate; dry-oil R requires measured water/solids conversion and disjoint removed-water fate. Supplier scope must close separated oily water, light condensate/noncondensable-gas handling, metal/additive-rich still bottoms, spent hydrotreating catalyst and off-spec product. Name the actual downstream owner for each residue; supplier-contained residues are not added again, uncovered actual residues need atomic cards/gaps. Recovered base oil carries the declared recycling allocation, never an automatic virgin-oil credit. Other oil treatment, incineration or emulsion routes require separate evidenced cards and identities.

- Selected flow: Waste mineral hydraulic oil vacuum-distillation and hydrotreating service
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_t_oil)
  - Upper: max(H_t_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for t_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste mineral lubricating oil vacuum-distillation and hydrotreating service (`t_lube`)

Mandatory quantity derivation: cp_retirement records actually treated compatible T, attributed across responsible beneficiaries before Q; T/Q once then supplier_expansion once using route-specific positive R. Supplier-covered residues are not added again; uncovered residues require new atomic cards/gaps.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Only actual mineral lubricating-oil feed accepted for vacuum dehydration, vacuum distillation and hydrotreating; segregate its lot from hydraulic-oil feed unless a measured compatible common batch is subdivided once. Collect received wet kg, water/free-water/emulsion content, additive package, metals and halogen/PCB tests and actual supplier acceptance evidence. R is received wet feed kg; a dry-oil supplier needs original measured water/solids conversion without adding removed mass twice. Close separated oily water, light condensate/noncondensable gas, additive/metal-rich still bottoms, spent catalyst and off-spec oil through named actual downstream owners. Supplier-contained treatment/residues are counted once; uncovered residues require specific atomic cards or gaps. Recovered base oil gets no automatic avoided-product credit. Other lubricating-oil routes stay as separate evidenced candidates, not zero.

- Selected flow: Waste mineral lubricating oil vacuum-distillation and hydrotreating service
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_t_lube)
  - Upper: max(H_t_lube)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for t_lube
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste construction tyre mechanical granulation service (`t_rubber`)

Mandatory quantity derivation: cp_retirement records actually treated compatible T, attributed across responsible beneficiaries before Q; T/Q once then supplier_expansion once using route-specific positive R. Supplier-covered residues are not added again; uncovered residues require new atomic cards/gaps.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Only actually treated matching waste; Actual tyre route, with steel/textile/contaminant-residue closure.

- Selected flow: Waste construction tyre mechanical granulation service
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_t_rubber)
  - Upper: max(H_t_rubber)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for t_rubber
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Oily wash wastewater coagulation, dissolved-air-flotation, filter-press and activated-sludge treatment service (`t_water`)

Mandatory quantity derivation: cp_retirement records actually treated compatible T, attributed across responsible beneficiaries before Q; T/Q once then supplier_expansion once using route-specific positive R. Supplier-covered residues are not added again; uncovered residues require new atomic cards/gaps.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Conditional actual route comprises coagulation/flocculation, dissolved-air flotation, sludge filter pressing and aerobic activated-sludge liquid polishing, with actual receipt confirming this complete scope. Collect wet feed kg, measured density for any m3 reference, oil/free/emulsified fraction, suspended solids, dissolved organic load, metals and actual feed acceptance tests. R is wet incoming wastewater kg, not contained oil or dry solids; match original supplier reference and never add contained pollutants to wet feed mass. Specify custody and downstream ownership of recovered free oil, flotation/filter cake, biological excess sludge, spent conditioning media and final effluent. Supplier scope must close cake/sludge disposal, oil fate and effluent treatment/discharge; uncovered actual residues or direct discharge require new specific cards/elementary flows or explicit gaps. A DAF-only receipt does not establish downstream liquid polishing or final disposal. Alternative separation/biological/incineration routes require separate actual evidence and cards; no blanket treatment or recycling credit.

- Selected flow: Oily wash wastewater coagulation, dissolved-air-flotation, filter-press and activated-sludge treatment service
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_t_water)
  - Upper: max(H_t_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for t_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a refrigerant thermal destruction service (`t_r134a`)

Mandatory quantity derivation: cp_retirement records actually treated compatible T, attributed across responsible beneficiaries before Q; T/Q once then supplier_expansion once using route-specific positive R. Supplier-covered residues are not added again; uncovered residues require new atomic cards/gaps.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Only actually treated matching waste; Actual R134a sent for destruction; recovery for reuse is a paired transfer, not this dispatch.

- Selected flow: R134a refrigerant thermal destruction service
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_t_r134a)
  - Upper: max(H_t_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for t_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste mineral-wool controlled landfill service (`t_mineral`)

Mandatory quantity derivation: cp_retirement records actually treated compatible T, attributed across responsible beneficiaries before Q; T/Q once then supplier_expansion once using route-specific positive R. Supplier-covered residues are not added again; uncovered residues require new atomic cards/gaps.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Only actually treated matching waste; Actual permitted mineral-wool landfill, containment/leachate scope disclosed.

- Selected flow: Waste mineral-wool controlled landfill service
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_t_mineral)
  - Upper: max(H_t_mineral)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for t_mineral
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Scrap carbon steel (`w_steel`)

Mandatory quantity derivation: cp_retirement measures native waste dispatch D; waste_ledger reconciles custody only. D/Q may disclose waste per reference but never enters supplier_expansion or the elementary sum. Treatment has a separate actual T card.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Measured actual dispatch from maintenance or final retirement; Actual compatible steel scrap route with slag/dust closure.

- Selected flow: Scrap carbon steel
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_w_steel)
  - Upper: max(H_w_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for w_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Preservative-treated waste timber (`w_wood`)

Mandatory quantity derivation: cp_retirement measures native waste dispatch D; waste_ledger reconciles custody only. D/Q may disclose waste per reference but never enters supplier_expansion or the elementary sum. Treatment has a separate actual T card.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Measured actual dispatch from maintenance or final retirement; Actual preservative-specific permitted incineration; ash/fume treatment coverage.

- Selected flow: Preservative-treated waste timber
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_w_wood)
  - Upper: max(H_w_wood)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for w_wood
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lithium iron phosphate battery pack (`w_lfp`)

Mandatory quantity derivation: cp_retirement measures native waste dispatch D; waste_ledger reconciles custody only. D/Q may disclose waste per reference but never enters supplier_expansion or the elementary sum. Treatment has a separate actual T card.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Measured actual dispatch from maintenance or final retirement; Actual matching LFP pack route; electrolyte, electronics, casing and residuals closure.

- Selected flow: Waste lithium iron phosphate battery pack
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_w_lfp)
  - Upper: max(H_w_lfp)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for w_lfp
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lead-acid starter battery (`w_lead`)

Mandatory quantity derivation: cp_retirement measures native waste dispatch D; waste_ledger reconciles custody only. D/Q may disclose waste per reference but never enters supplier_expansion or the elementary sum. Treatment has a separate actual T card.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Measured actual dispatch from maintenance or final retirement; Actual lead-acid route; acid/plastic/residue fate coverage.

- Selected flow: Waste lead-acid starter battery
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_w_lead)
  - Upper: max(H_w_lead)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for w_lead
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste mineral hydraulic oil (`w_oil`)

Mandatory quantity derivation: cp_retirement measures native waste dispatch D; waste_ledger reconciles custody only. D/Q may disclose waste per reference but never enters supplier_expansion or the elementary sum. Treatment has a separate actual T card.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Measured actual dispatch from maintenance or final retirement; Actual collected hydraulic-oil route matching contamination and water content.

- Selected flow: Waste mineral hydraulic oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_w_oil)
  - Upper: max(H_w_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for w_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste mineral lubricating oil (`w_lube`)

Mandatory quantity derivation: cp_retirement measures native waste dispatch D; waste_ledger reconciles custody only. D/Q may disclose waste per reference but never enters supplier_expansion or the elementary sum. Treatment has a separate actual T card.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Measured actual dispatch from maintenance or final retirement; Actual collected mineral lubricating-oil route matching contamination.

- Selected flow: Waste mineral lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_w_lube)
  - Upper: max(H_w_lube)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for w_lube
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste pneumatic construction tyre (`w_rubber`)

Mandatory quantity derivation: cp_retirement measures native waste dispatch D; waste_ledger reconciles custody only. D/Q may disclose waste per reference but never enters supplier_expansion or the elementary sum. Treatment has a separate actual T card.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Measured actual dispatch from maintenance or final retirement; Actual tyre route, with steel/textile/contaminant-residue closure.

- Selected flow: Waste pneumatic construction tyre
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_w_rubber)
  - Upper: max(H_w_rubber)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for w_rubber
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Oily wash wastewater (`w_water`)

Mandatory quantity derivation: cp_retirement measures native waste dispatch D; waste_ledger reconciles custody only. D/Q may disclose waste per reference but never enters supplier_expansion or the elementary sum. Treatment has a separate actual T card.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Measured actual dispatch from maintenance or final retirement; Actual wet wastewater route; measured wet volume/mass differs from contained oil/solids; sludge fate required.

- Selected flow: Oily wash wastewater
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_w_water)
  - Upper: max(H_w_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for w_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R134a for destruction (`w_r134a`)

Mandatory quantity derivation: cp_retirement measures native waste dispatch D; waste_ledger reconciles custody only. D/Q may disclose waste per reference but never enters supplier_expansion or the elementary sum. Treatment has a separate actual T card.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Measured actual dispatch from maintenance or final retirement; Actual R134a sent for destruction; recovery for reuse is a paired transfer, not this dispatch.

- Selected flow: Recovered R134a for destruction
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_w_r134a)
  - Upper: max(H_w_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for w_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste mineral-wool insulation (`w_mineral`)

Mandatory quantity derivation: cp_retirement measures native waste dispatch D; waste_ledger reconciles custody only. D/Q may disclose waste per reference but never enters supplier_expansion or the elementary sum. Treatment has a separate actual T card.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Measured actual dispatch from maintenance or final retirement; Actual permitted mineral-wool landfill, containment/leachate scope disclosed.

- Selected flow: Waste mineral-wool insulation
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_retirement`
- Sources:
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_w_mineral)
  - Upper: max(H_w_mineral)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for w_mineral
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Qualified rental availability (`rental`)

#### Outputs

##### Product flows

###### One-hour qualified construction-equipment rental availability package without operator (`rental_output`)

Mandatory quantity derivation: 1 Item(s) reference output with fixed3600s duration; cp_rental forms Q using availability_q. The reference output is not an inventory burden or supplier-expansion term.

Original collection and normalization context: per reference flow; native records matched to Q fixed-hour service packages


Reference amount 1 Item(s): one declared qualified duty package of exactly3600 elapsed seconds; fractional packages measured against that fixed duration. Q from cp_rental.

- Selected flow: One-hour qualified construction-equipment rental availability package without operator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Unit group: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_rental`
- Sources:
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| duty_union | rental_output | For each promised duty d, union eligible maintained intervals supplied by original/substitute assets, then intersect W. Same duty overlapping spares yield one output. One physical asset cannot satisfy simultaneous incompatible commitments; reconcile asset-slot assignments and capacity. Independent simultaneous equipment duties count separately. Q=sum_d length_seconds(union eligible intervals intersect W)/(3600s per declared package), in Item(s). Rented/on-site/engine-on/active-work hours are distinct recorded variables; none silently substitutes Q. Failed, cancelled or suspended duties have no output, but their burdens and idle pools remain accounted. |  |
| native_owner | all inventory rows | Each event has one typed owner: raw quantity -> native unit conversion -> one disjoint attribution -> native B -> one B/Q. Direct or already-attributed records bypass another share. Shared positive pools use complete finite nonnegative drivers for all beneficiaries, failed work and idle capacity; zero pool bypasses division. Missing denominator on a positive pool is unresolved. Do not apply trip/occupancy/share again after attributed supplier quantity. | ghg-product-2011 |
| capital_phases | asset supply cards and future obligations | At phase opening freeze native original amount N0, remaining dimensionless fraction f_p and compatible remaining capacity C_p together. Native B_target=N0*f_p*d_target/C_p; require finite N0,R,C_p>0, 0<=f_p<=1 and disjoint complete finite nonnegative drivers sum<=C_p including idle/failure and target<=capacity. No conversion of supplier environmental vector to N0. Phase close residual f_next=f_p-sum(current-phase B)/N0; subtract all current-phase allocations, not prior history twice. Revised life uses versioned whole-history restatement or conserved residual with new frozen capacity; premature retirement assigns residual responsibility without disappearance or automatic recycling credit. |  |
| no_avoided_credit | all processes | Use attributional inventory with disclosed recycling boundary and actual custody transfers. Recovered product is not automatically a negative burden; no assumption every renter would buy a new machine. All returned/remaining burden ownership must reconcile across lifetimes and providers. Compare only compatible function, capacity, quality, use profile and lifecycle scope. | era-construction-2019; ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_assets | assets | asset acquisition and residual ledger | asset passport, supplier scope and phase ledger | serial; configuration; original N0; measured mass and size; manufacture records; supplier R/vector; prior postings; phase dates; f_p; C_p; beneficiary and idle d | Trace complete asset scope, weigh matching configuration if needed; inspect original manufacture and every phase; collect capacities from approved maintenance/condition records and actual availability schedules. Mandatory derivation and reconciliation before delivery: Owned/inherited physical assets only; purchased rental service uses cp_subrent and bypasses this protocol. Apply capital_phases once in native units; supplier vector expanded after B/Q; original whole asset R never reduced to target kit area. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg; m2; h | each acquisition, transfer and phase change | all lives and responsibility phases | owned and inherited assets and all users | per reference flow | original passport, scales, phase approvals, complete driver and conservation ledger |
| cp_subrent | assets | purchased excavator service | subrental contract, service acceptance and supplier reference ledger | supplier contract/event ID; excavator serial; eligible purchased service h; service unit; supplier window/endpoints; original R and V; lifecycle scope; included manufacture/use/empty transport; all beneficiaries and idle/failed drivers; already-attributed status; asset/duty slice ID | Reconcile contracted service with actual accepted eligible intervals, supplier reference and scope; distinguish purchased service from owned/inherited asset procurement before any allocation. Mandatory derivation and reconciliation before delivery: Direct service yields B_service directly. Shared service applies native_owner once with complete finite compatible drivers; positive pools require positive denominator. B_service/Q then supplier_expansion; never capital_phases, N0 or owned manufacture for this slice. Supplier h is not silently equated to the target package count. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | h; Item(s); s | each service event and supplier reference change | actual purchased service window and matching target W | purchased rental suppliers and all service beneficiaries | per reference flow | service acceptance, timestamps, supplier R/unit/scope, no-overlap asset slice ledger and complete drivers |
| cp_logistics | logistics | transport, electricity and water | weighbridge, leg log and utility meter | event ID; load kg; loaded leg km; empty vehicle leg km; loaded-supplier empty-coverage declaration; empty service R/unit/vehicle configuration; empty leg owner and overlapping supplier event ID; vehicle km; passenger km; occupancy; trip purpose share; empty return; all beneficiary loads; meter opening/closing; depot idle; water density if volumetric | Reconcile manifests, every leg and supplier transport scope; read meters, isolate directly metered uses before allocating residual depot pool. Mandatory derivation and reconciliation before delivery: Passenger-distance = vehicle-distance*actual occupancy only for matching transport reference; trip purpose attribution once. Native t*km=load_kg/1000*km; complete-load attribution once. Empty B is separately measured vehicle*km, not zero-load t*km. Expand empty_haul only if loaded-supplier scope excludes it; otherwise retain empty leg record with no second expansion. Never sum different native units; add their separately expanded vectors. Convert kWh3.6 once; use native_owner; supplier expands after B/Q. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | t*km; vehicle*km; passenger*km; kg; MJ; kWh | each leg and meter interval | window and linked lifecycle transport | all depot and vehicle beneficiaries | per reference flow | manifest, weighbridge, GPS, bills, meter calibration and scope matrix |
| cp_operation | operation | physical use, consumables and emissions | telematics, tank/lot ledger and exhaust record | asset/event; duty; active/on-site/on/idle seconds; meter kWh; fuel lot opening/receipt/return/closing; prior upstream posting; burned mass; spills; oxidized carbon; CH4/CO/residual carbon; captured CO2 or kgC; exhaust mass Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Separate NO and NO2 masses or aggregate NOx, original reporting basis, units, covered interval and conversion evidence. | Read actual equipment records regardless of fuel payer; separate activity states; reconcile stock lots and prior-posted children; use measured exhaust or source-identified engine/load factors with uncertainty. Mandatory derivation and reconciliation before delivery: Apply stock_posting and carbon_balance; direct native emissions B/Q without supplier expansion. Fuel supply, actual burn and waste losses remain distinct. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. Reconcile source-specific releases with the net total on the same boundary. Report NOx as kg NO2 equivalent. For separate NO and NO2 on the same boundary use kg NO × 46/30 + kg NO2. Alternatively multiply NOx reported as kg N by 46/14. Ratios use nominal molar masses. Use amounts already expressed as NO2 equivalents directly. Exclude N2O. | s; h; kg; kgC; kgCO2; kWh; MJ | each event, lot and meter period | observed window plus separately tagged future use | all assets and responsible user/provider pools | per reference flow | calibrations, tank tickets, custody, posting lineage, engine/factor source and carbon reconciliation |
| cp_maintenance | maintenance | repair, batteries and R134a | work order, part passport and three refrigerant ledgers | asset/event; part mass/chemistry; scope; prior posting; unused cylinder opening/external receipt/gross issue/unused return/closing/independently evidenced cylinder air/nonemitted cylinder dispatch; separate staged opening/gross issue receipt/actual charge/unused return/closing/independently evidenced handling air/nonemitted handling dispatch; installed opening/actual charge/direct external/recovered reuse/charged-equipment in-out/recovery/closing/independently evidenced air/independently evidenced nonemitted installed dispatch; recovered opening/receipts/reuse/dispatch/closing/independently evidenced air/independently evidenced other nonemitted recovered loss; each dispatch/loss independent measured kg, disjoint destination and event ID; paired cylinder/staged/installed/recovered transfer IDs and destination receipt IDs | Inspect parts and complete battery scope; collect raw independent scale/service readings for each unused/installed/recovered boundary and each loss; reconcile gross issue against returns and staged inventory before actual charge. Mandatory derivation and reconciliation before delivery: Apply refrigerant_ledgers and stock_posting; one direct release owner r134a_air. Conditional future replacement uses temporal_obligations; expand purchased parts once after B/Q. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; MJ; kWh | each repair and transfer | window, prior posting history and future obligations separately | all maintained strata and lifecycle beneficiaries | per reference flow | chemistry passport, calibrated scales, work orders, paired transfers, independent loss records and no unexplained residual assigned to air |
| cp_retirement | retirement | dispatch and actual treatment | waste custody, scale tickets and treatment receipt | waste ID; chemistry; generated G; opening S0; dispatch D; closing S1; treatment T; return; receiver; treatment route and unit operations; supplier feed acceptance and water/solids basis; oil chemistry/additives/metals/halogen tests; original wet/dry/m3 R and density; named residue quantities/destinations/downstream owner; supplier-contained residue closure; wet mass and contained oil; scenario version and prior posting | Measure actual dispatch and obtain route-specific treatment evidence independently. Track interim storage, wet wastewater and contained pollutant at one sampling/custody cut. Inspect actual unit operations and feed acceptance; verify named separated-water/condensate/still-bottom/catalyst and flotation-cake/biological-sludge/effluent scope and downstream owners. These are authored conditional candidates, not source-derived technology defaults; other actual routes need separate cards and gaps. Mandatory derivation and reconciliation before delivery: Use waste_ledger; D is primary, stock balances reconcile without adjusting D again. Actual T only drives treatment expansion; residual native obligations allocated before Q. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; m3 | each dispatch and treatment event | lifecycle responsibility matched to selected window | every actual named waste and downstream receiver | per reference flow | dispatch proof does not require completed treatment; separate actual T receipts and residual fate; pending gaps/scenarios labelled |
| cp_rental | rental | qualified rental output | contract duty roster, handover and substitute availability record | duty ID; promised function/capacity/size; quality acceptance; window; UTC/local endpoints; suspension/failure; asset serial and substitution IDs; actual eligible intervals; physical capacity conflicts | Collect promised slots, handovers, safety/quality acceptance and continuous maintained availability; reconcile one asset against all commitments. A hire invoice or engine hour alone is insufficient. | s; h | each interval and substitution | window W including actual calendar/leap days | all promised duties and physical asset assignments | duty_union yields Q in Item(s) as the explicitly defined3600-second package count; no event count conversion or asset-time double count. Keep failed/idle burdens in native owner pools. | contracts, acceptance, schedule/telematics and conflict-resolution evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| availability_q | rental_output | Q=sum_d elapsed_seconds(union eligible duty intervals intersect W)/(3600s per declared package), in Item(s); eligibility and physical conflict checks use duty_union. Q counts fixed-duration maintained-availability packages; actual active energy hours are separate. Missing/zero Q prevents normalization but preserves B. | cp_rental; W | Q |  |
| stock_posting | diesel; lube; hydraulic; grease; r134a; maintenance product rows | Reconcile opening+external receipts+internal receipts=actual use+unused returns+nonemitted dispatch+air loss+closing+internal issues for each lot. New upstream native B covers previously unposted child quantity actually consumed plus previously unposted irreversible unused loss/discard. Already-posted opening/recovered lots carry inherited burden and get no new manufacture. Partial use posts only consumed/lost child, with untouched unposted balance preserved through transfers. Deducted unused returns receive no second output credit; actual burn excludes spills/waste. | cp_operation; cp_maintenance | native B and inherited vector ledger |  |
| carbon_balance | co2; ch4; co | Fuel-carbon input=carbon oxidized to CO2+carbon in CH4+carbon in CO+other carbon exhaust+nonair residual carbon. For calculated gross CO2, multiply only carbon oxidized to CO2 by44/12; subtract separately measured capture as kgCO2 or kgC*44/12. Net measured exhaust receives no second capture subtraction. Complete oxidation requires evidence and cannot coexist with unexplained additional carbon exhaust. NOx/N2O/PM use specific independent measurements/factors. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | cp_operation | direct native air B |  |
| refrigerant_ledgers | r134a; r134a_air; w_r134a; t_r134a | Unused cylinder U0+external receipt+unused returns=gross issue+U1+independently evidenced cylinder air+nonemitted cylinder dispatch. Staged G0+gross issue=actual stock charge+unused returns+G1+independently evidenced handling air+nonemitted handling dispatch. Gross issue and unused returns are paired internal transfers between these disjoint unused subledgers; combined unused stock is U+G, without treating internal returns as new external receipt. One owner per event. Installed I0+actual stock charge+direct external charge+recovered reuse+charged-equipment in=I1+recovery+charged-equipment out+independent installed air+nonemitted installed dispatch. Recovered R0+recovery+external recovered receipt=R1+reuse+dispatch+independent recovered air+other independently evidenced nonemitted loss. Pair all internal transfers; dispatch terms partition destinations and cannot duplicate other loss. r134a_air owns all three ledgers direct release exactly once. Unexplained residual is a gap, not air. Prior-posted gas transfer is not new refrigerant manufacture; external direct charge has disjoint lot postings. | cp_maintenance; cp_retirement | paired gas ledgers and native B |  |
| waste_ledger | w_steel; w_wood; w_lfp; w_lead; w_oil; w_lube; w_rubber; w_water; w_r134a; w_mineral; t_steel; t_wood; t_lfp; t_lead; t_oil; t_lube; t_rubber; t_water; t_r134a; t_mineral | For each named waste S0+G+receipts=measured dispatch D+S1+separately evidenced other outputs/loss. Use D unchanged as custody ledger. Actual T may lag D; separate outstanding storage/receiver stock. T and supplier positive R select matching route vector once, with no D expansion. Wet wastewater includes contained oil/solids; do not add their mass again to wet treatment. Actual uncovered sludge/ash/acid/slag needs specific child cards or explicit gap. Scenario T remains separately tagged until actual replaces it. | cp_retirement | D ledger, T native treatment B and gaps |  |
| supplier_expansion | all purchased product and actual-treatment inputs | Use post-Q expansion only: I_supplier=sum_j ((B_j/Q)/R_j)*V_j for disjoint purchased-product j plus sum_k ((T_attributed_k/Q)/R_k)*V_k for actual owned-treatment k. B_j and T_attributed are native quantities after attribution; V is the supplier environmental vector for positive unit-compatible original reference R. Whole-asset R uses original asset size/count, not leased fraction. Never invert V to recover B or divide expanded I again. | B; Q; R; V; cp_assets; cp_subrent; cp_logistics; cp_operation; cp_maintenance; cp_retirement | I_supplier |  |
| typed_inventory_sum | all inventory rows | I=I_supplier+E_attributed/Q+H_total_attributed/Q+H_already_per_reference. E is directly collected elementary vector without supplier expansion. H_total is inherited already-expanded but unnormalized attributable total for this Q; H_already_per_reference is already normalized to exactly the compatible current reference, no further division. Unknown inherited basis is unresolved. Supplier-contained elementary flows/treatment are excluded from E and owned-treatment sums. Reference output and waste D ledger are not burden terms. Add prospective tagged obligations separately by disclosed scope, replacing/reconciling scenarios before a complete-life result. | I_supplier; E; H_total_attributed; H_already_per_reference; Q | I |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity | all rows | Blank UUIDs and unresolved support must remain disclosed. Recheck exact official identity, property/unit and supplier compatibility before constructing a usable dataset; a count UUID does not verify rental-hour identity. | cp_assets; cp_subrent; cp_logistics; cp_operation; cp_maintenance; cp_retirement; cp_rental records and scope reconciliation |
| no_defaults | all processes | Collect configuration-specific mass, dimensions, capacity, lifetime, maintenance, use and route data; no source sample/default values are prescribed. Check full stratum coverage including site huts and scaffolding; missing primary method or supplier data remain explicit. | cp_assets; cp_subrent; cp_logistics; cp_operation; cp_maintenance; cp_retirement; cp_rental records and scope reconciliation |
| scope_quality | all records | Every native event has one owner, timestamp, process, prior-posting state and source; quantify uncertainty and supplier cutoffs. Compare datasets only with matched functional strata and physical duty specification; report skipped conditions and pending treatment separately. | cp_assets; cp_subrent; cp_logistics; cp_operation; cp_maintenance; cp_retirement; cp_rental records and scope reconciliation |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| reference_complete | reference product and rental_output | Verify function, capacity/geometry, quality, start/end and W; Q>0 finite; duty unions and physical asset conflicts resolved. Missing reference identity or required qualifier means incomplete reference, never an approved usable dataset. |  |
| conservation_check | all inventory rows | Audit typed raw/native/B/Q/I stages, supplier R and full scope, capital residual/current-phase/idle conservation, stock prior postings, three refrigerant ledgers and carbon fate. Every cp_* link resolves to its process owner. All conditional absences need evidence; additional actual flows require cards. |  |
| coverage_disclosure | dataset results | Report accepted inputs, performed/skipped checks, errors/warnings and completeness. Manual review, missing future obligations, unknown Q, supplier route or residual responsibility prevents a complete full-life claim. Measurement checker cannot establish semantic approval. |  |
| verify_fossil_origin | co2 | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. |  |
| verify_nox_basis | nox | Reject combining NOx totals with their components. Keep unresolved any amount whose species or mass basis prevents conversion. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Qualified construction-equipment rental lifecycle inventory, stated stratum and time scope. |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Compatible duty-specific construction-equipment service modelling with disclosed inventory basis and quality. |
| excluded_use | Unqualified cross-equipment comparison; operator construction output; financial leasing; unsupported zero-burden second life or avoided manufacturing/recycling credit. |
| required_metadata | functional stratum; rated capacity and geometry; original kit or hut size; energy technology and chemistry; duty quality and safety acceptance; duty and asset substitution IDs; promised availability schedule; observation window and endpoints; lifecycle boundary and future obligations; supplier reference and scope; residual responsibility |
| required_quality_disclosure | Source roles, primary gaps including scaffolding/huts, identities, supplier scope, prospective obligations, residual ownership, uncertainty, performed/skipped checks and treatment status. |
| update_trigger | Changed equipment configuration/chemistry, duty/window, supplier R/scope, lifetime capacity, residual posting, repair or treatment evidence. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30 June2025, PDF396-399. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full parent/leaf inclusion and exclusion, including passive scaffold/site-hut and container distinction; no quantitative LCA authority. |
| era-construction-2019 | literature | Research report Carbon footprint of construction equipment. ERA/CNG/SGS Search/CE Delft,2019, PDF5-7 (printed8-13). https://cedelft.eu/wp-content/uploads/sites/2/2021/03/CE_Delft_2S35_Carbon-footprint-of-construction-equipment-report.pdf | Ten-machine carbon-only lifecycle decomposition and distinct interpretations of use. Maintenance/later-life exclusions, numerical masses/lives/use rates and avoidance/recycling credits are not adopted. No scaffold/site-hut-specific empirical method coverage claimed. |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard,2011, PDF29-32,37-40,64-65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional/reference and lifecycle/allocation principles for product GHG, not all-impact LCA evidence. Detailed PCR duty unions, phase/stock/treatment algebra are authored collection rules, not numerical formulas mandated by this source. |
