---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-agricultural-machinery-and-equipment-without-operator
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Leasing or rental services concerning agricultural machinery and equipment without operator

## 1. Scope and Applicability

This PCR covers operating rental/hire of agricultural machinery and equipment without an operator, across providers, brands and models. Tractors and implements, seed and seedling planting, harvesting, cropping and sorting machinery remain in the category. Distinct functions and capacities require separate declared strata; seven candidate asset cards illustrate physical configurations and do not narrow the class to those seven objects. Newly observed configurations require specific cards, compatible suppliers and evidence, not exclusion. Financial leasing, lawnmower rental and machinery supplied with an agricultural operator are excluded [un-cpc3-2025].

The reference is maintained rental availability, not field work, crop yield or an operator service. Asset production and attributed service activity remain physical burdens. The equations below are authored collection/accounting rules; external sources support classification, general functional-unit/lifecycle/allocation principles and tractor record decomposition, not these particular algebraic formulas or numerical defaults.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-agricultural-machinery-and-equipment-without-operator |
| classification_refs | CPC 3.0:73121 |
| covered_products | Cross-provider agricultural machinery/equipment rental without operator; powered, self-propelled, mounted, towed and stationary agricultural configurations within the class |
| excluded_products | Financial leasing (71152); lawnmower rental (73270); operated agricultural service (86119); construction-purpose machinery rental; sale of machinery; crop output |
| representative_product | One qualified machinery-duty rental availability unit in an explicitly selected functional stratum; no universal representative tractor |
| production_route | Original asset supply → preparation/delivery → maintained duty availability and attributed use → return/maintenance → retirement/treatment responsibility |
| market_state | Operational hire/lease without operator; maintained actual configuration with explicit customer energy and towing responsibility |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply a declared agricultural machinery function/configuration without operator, ready for the promised duty |
| How much | One counted service quantum: one independent promised machinery duty available for 3600 elapsed seconds; aggregate fractional quanta in Q |
| How well | Contract-specific rated capability, crop/task compatibility, attachments, mechanical readiness, safety and accepted condition; functionally distinct strata are not interchangeable |
| How long or cycle | Actual half-open contractual duty intervals within [T0,T1), measured in elapsed seconds; downtime/suspension excluded from Q with burdens retained |
| reference_flow_link | rental_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | One-hour agricultural machinery rental availability unit |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | machinery functional stratum; actual original asset/configuration and coupling; rated capacity and quality; duty-slot and substitution policy; contract and observation UTC start/end boundaries; power/traction and customer-use responsibility; measured original mass when converting kg/item; supplier scope and native reference; lifetime/capacity phase and allocation policy; observed/completed/prospective horizon; maintenance and retirement obligation cohort; operating load and actual fuel/chemistry; geography and data period |

Every qualifier must be declared in the foreground package. Count support is valid only for the named service quantum; it does not verify the unresolved reference-product flow, establish a universal item/hour equivalence, or permit kg/hectare/yield substitution.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| mu_reference | reference service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | One item is the explicitly defined one-hour availability service quantum, not one machine or one hour as a universal item/time identity. Q=sum accepted duty seconds/3600 s per quantum; retain fractional quanta, finite Q>0. Unknown or zero Q prevents normalized results. |
| mu_time | duty intervals | elapsed duration; support UUID unresolved | s; h | Use UTC instants with original zone and half-open [start,end) endpoints; clip to [T0,T1). Actual Gregorian leap days and daylight-saving transitions are represented by elapsed seconds; no assumed 30-day month or 365-day year. Billable days, engine hours, field hectares and tonnes of crop do not automatically convert to Q. |
| mu_energy | electricity and native conversions | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Convert measured kWh to MJ using 3.6; no energy-content factor is inferred for fuel. Volume-to-mass conversions require actual fluid density, temperature and composition; original machinery kg/item requires measured complete configuration M. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original machinery manufacture, original installed components and original depot construction with documented supplier boundary; history retained for reused assets |
| starting_condition_role | Auditable upstream starting condition, not burden-free ownership or zero-burden opening stock |
| product_classification_scope | Entire agricultural equipment rental class without operator, with explicit functional strata and classification exclusions |
| recursive_input_rule | A purchased same-category rental is an inherited service with exact reference/scope and one owner; prevent cycles and overlap with own original asset fractions, use or maintenance |
| upstream_dataset_requirement | Original compatible V,R with native dimensions/configuration and coverage matrix; unknown source basis remains unresolved |
| disclosure | Declare service versus use modules, actual horizon, capital/idle phases, supplier-contained scope, future obligations, exclusions and every missing stratum-specific input/emission/treatment |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_category | rental boundary | Include all agricultural-machine functions in the category across providers and brands, stratified by tractor/implement, planting/transplanting, harvesting, cropping and sorting duties, powered/towed configuration, rated function/capacity and service quality. Exclude financial leasing, lawnmower rental and operator-supplied agricultural services; rental duration does not change classification. | un-cpc3-2025 |
| sb_lifecycle | asset and service lifecycle | Include original machinery manufacture, necessary infrastructure, transport/repositioning, preparation/washing, attributed operation/towing power, maintenance, replacement and end-of-life obligations. This authored rental accounting includes core machinery capital even though the GHG method permits some capital exclusions; its permissive exclusions and generic minimum horizon are not adopted. Complete supplier vectors replace, not duplicate, covered component/energy/treatment cards. | ghg-product-2011; inrae-tractor-lci-2024 |
| sb_use | customer and agricultural activity | Declare core rental-service and attributable machinery-use modules separately with one event owner. Customer-provided fuel or towing electricity is not automatically zero: either include measured use under the declared responsibility or expose it as unmodelled downstream activity and prohibit a complete-use claim. Crop seeds, fertiliser, pesticide application, crop growth, soil carbon and general farming land use are crop-production functions, not assigned wholesale to rental; machine-caused spills/dust/consumables remain assessed. No crop-yield or soil-sequestration credit is inferred. | un-cpc3-2025 |
| sb_scope_time | time and evidence scope | Label observed period, completed full life and prospective full lifecycle distinctly. Observed records alone do not establish future maintenance/replacement/retirement; collect original forecasts and uncertainty or retain a gap. The tractor source is one configuration and scenario LCI, not rental evidence for the whole class. Retain other configurations in scope and add specific cards/evidence before claiming completeness. | inrae-tractor-lci-2024 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| rental | Rental duty and substitution | required | All category datasets; specific exchanges conditional on actual occurrence | Foreground process; supplier-contained activities excluded once | Q |
| assets | Original machinery and capital supply | required | All category datasets; specific exchanges conditional on actual occurrence | Foreground process; supplier-contained activities excluded once | native attributable B for matching Q |
| logistics | Delivery and return logistics | conditional | All category datasets; specific exchanges conditional on actual occurrence | Foreground process; supplier-contained activities excluded once | native attributable B for matching Q |
| operation | Attributed machinery energy and operation | conditional | All category datasets; specific exchanges conditional on actual occurrence | Foreground process; supplier-contained activities excluded once | native attributable B for matching Q |
| maintenance | Cleaning, maintenance and replacement | conditional | All category datasets; specific exchanges conditional on actual occurrence | Foreground process; supplier-contained activities excluded once | native attributable B for matching Q |
| refrigerant | Conditional cabin refrigerant management | conditional | All category datasets; specific exchanges conditional on actual occurrence | Foreground process; supplier-contained activities excluded once | native attributable B for matching Q |
| endoflife | Retirement and actual waste treatment | conditional | All category datasets; specific exchanges conditional on actual occurrence | Foreground process; supplier-contained activities excluded once | native attributable B for matching Q |
| admin | Rental support infrastructure and administration | conditional | All category datasets; specific exchanges conditional on actual occurrence | Foreground process; supplier-contained activities excluded once | native attributable B for matching Q |

Cards are conditional specific candidates, not a closed inventory. Required actual processes remain assessed even where their data are unavailable. For every row document occurrence or evidenced absence, supplier containment, and identity status. Add one specific new row for every other actual asset, material, emission or route. All cp_* references below are owned by the card’s process.

### Process: Rental duty and substitution (`rental`)

#### Outputs

##### Product flows

###### One-hour agricultural machinery rental availability unit (`rental_output`)

Record only this actual exchange in the named process and boundary. The sole reference output is 1 Item(s), explicitly defined as a service unit after q_output=Q/Q. It represents one qualified promised duty for 3600 elapsed seconds, including a valid substitution but no duplicated duty. It is not an unspecified machine count.

- Selected flow: One-hour agricultural machinery rental availability unit
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rental`
- Sources: `un-cpc3-2025`

### Process: Original machinery and capital supply (`assets`)

#### Inputs

##### Product flows

###### Agricultural wheeled tractor (`tractor`)

Mandatory quantity derivation: Conditional on this actual configuration. Native B=N0*f*d/C under cr_capital; N0 is the measured original asset count, never an environmental vector. Match supplier reference R to the whole original configuration; a kg supplier requires its actual original mass M, not an allocated mass or a sample tractor weight. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Agricultural wheeled tractor
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `inrae-tractor-lci-2024`

###### Mouldboard plough (`plough`)

Mandatory quantity derivation: Conditional on this actual configuration. Native B=N0*f*d/C under cr_capital; N0 is the measured original asset count, never an environmental vector. Match supplier reference R to the whole original configuration; a kg supplier requires its actual original mass M, not an allocated mass or a sample tractor weight. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Mouldboard plough
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `inrae-tractor-lci-2024`

###### Agricultural seed drill (`seed_drill`)

Mandatory quantity derivation: Conditional on this actual configuration. Native B=N0*f*d/C under cr_capital; N0 is the measured original asset count, never an environmental vector. Match supplier reference R to the whole original configuration; a kg supplier requires its actual original mass M, not an allocated mass or a sample tractor weight. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Agricultural seed drill
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `inrae-tractor-lci-2024`

###### Seedling transplanter (`transplanter`)

Mandatory quantity derivation: Conditional on this actual configuration. Native B=N0*f*d/C under cr_capital; N0 is the measured original asset count, never an environmental vector. Match supplier reference R to the whole original configuration; a kg supplier requires its actual original mass M, not an allocated mass or a sample tractor weight. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Seedling transplanter
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `inrae-tractor-lci-2024`

###### Combine harvester (`harvester`)

Mandatory quantity derivation: Conditional on this actual configuration. Native B=N0*f*d/C under cr_capital; N0 is the measured original asset count, never an environmental vector. Match supplier reference R to the whole original configuration; a kg supplier requires its actual original mass M, not an allocated mass or a sample tractor weight. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Combine harvester
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `inrae-tractor-lci-2024`

###### Inter-row crop cultivator (`cultivator`)

Mandatory quantity derivation: Conditional on this actual configuration. Native B=N0*f*d/C under cr_capital; N0 is the measured original asset count, never an environmental vector. Match supplier reference R to the whole original configuration; a kg supplier requires its actual original mass M, not an allocated mass or a sample tractor weight. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Inter-row crop cultivator
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `inrae-tractor-lci-2024`

###### Optical crop sorting machine (`sorter`)

Mandatory quantity derivation: Conditional on this actual configuration. Native B=N0*f*d/C under cr_capital; N0 is the measured original asset count, never an environmental vector. Match supplier reference R to the whole original configuration; a kg supplier requires its actual original mass M, not an allocated mass or a sample tractor weight. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Optical crop sorting machine
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `inrae-tractor-lci-2024`

### Process: Delivery and return logistics (`logistics`)

#### Inputs

##### Product flows

###### Road freight transport of agricultural machinery (`road_freight`)

Mandatory quantity derivation: Collect actual carried machinery mass and each leg distance; B=sum(m_t*km) for attributable loaded legs. Add empty repositioning only through the chosen supplier reference and documented trip allocation, never a second load share. Self-propelled travel uses operation energy/emissions instead of this freight vector for that same movement. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Road freight transport of agricultural machinery
- Flow property / unit: Goods transport (mass*distance) / t*km
- Amount rule: Collect actual carried machinery mass and each leg distance; B=sum(m_t*km) for attributable loaded legs. Add empty repositioning only through the chosen supplier reference and documented trip allocation, never a second load share. Self-propelled travel uses operation energy/emissions instead of this freight vector for that same movement. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_logistics`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_road_freight)
  - Upper: max(H_road_freight)
  - Unit: t*km
  - Basis: Per reference flow, independently screened by qa_matched_records for road_freight
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Attributed machinery energy and operation (`operation`)

#### Inputs

##### Product flows

###### Fossil diesel fuel (`diesel`)

Mandatory quantity derivation: Use lot-specific cr_stock for native purchased supply B; burned fuel is a separate quantity and excludes spills, recovered fuel and unburned residual. Actual blends require separate composition-specific supply cards. An unpowered implement does not have fictitious direct fuel; record its attributable towing energy by measured coupling/load/time with one owner. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Fossil diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alternating current (`operation_electricity`)

Mandatory quantity derivation: Meter the specific process and actual charging/standby losses at the declared point; convert kWh*3.6=MJ before disjoint attribution to B. Exclude electricity already in the selected asset, freight, maintenance or treatment supplier vector. Electricity identity specifies neither voltage nor regional generation factor. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Meter the specific process and actual charging/standby losses at the declared point; convert kWh*3.6=MJ before disjoint attribution to B. Exclude electricity already in the selected asset, freight, maintenance or treatment supplier vector. Electricity identity specifies neither voltage nor regional generation factor. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_operation_electricity)
  - Upper: max(H_operation_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for operation_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aqueous urea solution, 32.5% by mass (`urea_solution`)

Mandatory quantity derivation: Conditional SCR reagent: collect actual composition and cr_stock; no dataset sample percentage of diesel is a default. Urea-derived exhaust carbon has its own carbon input and cannot disappear in the diesel balance. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Aqueous urea solution, 32.5% by mass
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_urea_solution)
  - Upper: max(H_urea_solution)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for urea_solution
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Elementary flows

###### Carbon dioxide, fossil, to air (`fossil_co2`)

Mandatory quantity derivation: Collect attributable measured exhaust/non-exhaust amounts with actual configuration, operating load, hours, air compartment and method. Where modelled, obtain an applicable original species-specific factor; no factor is supplied here. For fossil CO2 apply cr_carbon. Keep size fractions disjoint; field dust and other observed pollutants need specific additional cards or explicit gaps. Direct elementary q=B/Q once; never supplier-expand.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_fossil_co2)
  - Upper: max(H_fossil_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for fossil_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Methane, fossil, to air (`methane`)

Mandatory quantity derivation: Collect attributable measured exhaust/non-exhaust amounts with actual configuration, operating load, hours, air compartment and method. Where modelled, obtain an applicable original species-specific factor; no factor is supplied here. For fossil CO2 apply cr_carbon. Keep size fractions disjoint; field dust and other observed pollutants need specific additional cards or explicit gaps. Direct elementary q=B/Q once; never supplier-expand.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Methane, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_methane)
  - Upper: max(H_methane)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for methane
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dinitrogen monoxide to air (`nitrous_oxide`)

Mandatory quantity derivation: Collect attributable measured exhaust/non-exhaust amounts with actual configuration, operating load, hours, air compartment and method. Where modelled, obtain an applicable original species-specific factor; no factor is supplied here. For fossil CO2 apply cr_carbon. Keep size fractions disjoint; field dust and other observed pollutants need specific additional cards or explicit gaps. Direct elementary q=B/Q once; never supplier-expand.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Dinitrogen monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_nitrous_oxide)
  - Upper: max(H_nitrous_oxide)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for nitrous_oxide
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon monoxide, fossil, to air (`carbon_monoxide`)

Mandatory quantity derivation: Collect attributable measured exhaust/non-exhaust amounts with actual configuration, operating load, hours, air compartment and method. Where modelled, obtain an applicable original species-specific factor; no factor is supplied here. For fossil CO2 apply cr_carbon. Keep size fractions disjoint; field dust and other observed pollutants need specific additional cards or explicit gaps. Direct elementary q=B/Q once; never supplier-expand.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Carbon monoxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_carbon_monoxide)
  - Upper: max(H_carbon_monoxide)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for carbon_monoxide
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen oxides to air (`nitrogen_oxides`)

Mandatory quantity derivation: Collect attributable measured exhaust/non-exhaust amounts with actual configuration, operating load, hours, air compartment and method. Where modelled, obtain an applicable original species-specific factor; no factor is supplied here. For fossil CO2 apply cr_carbon. Keep size fractions disjoint; field dust and other observed pollutants need specific additional cards or explicit gaps. Direct elementary q=B/Q once; never supplier-expand. Use one reporting path in kg NO2 equivalent for this row.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Nitrogen oxides to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_nitrogen_oxides)
  - Upper: max(H_nitrogen_oxides)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for nitrogen_oxides
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Particulate matter below 2.5 micrometres to air (`pm25`)

Mandatory quantity derivation: Collect attributable measured exhaust/non-exhaust amounts with actual configuration, operating load, hours, air compartment and method. Where modelled, obtain an applicable original species-specific factor; no factor is supplied here. For fossil CO2 apply cr_carbon. Keep size fractions disjoint; field dust and other observed pollutants need specific additional cards or explicit gaps. Direct elementary q=B/Q once; never supplier-expand.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Particulate matter below 2.5 micrometres to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pm25)
  - Upper: max(H_pm25)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pm25
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Particulate matter from 2.5 to 10 micrometres to air (`pm_coarse`)

Mandatory quantity derivation: Collect attributable measured exhaust/non-exhaust amounts with actual configuration, operating load, hours, air compartment and method. Where modelled, obtain an applicable original species-specific factor; no factor is supplied here. For fossil CO2 apply cr_carbon. Keep size fractions disjoint; field dust and other observed pollutants need specific additional cards or explicit gaps. Direct elementary q=B/Q once; never supplier-expand.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Particulate matter from 2.5 to 10 micrometres to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_operation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pm_coarse)
  - Upper: max(H_pm_coarse)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pm_coarse
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Cleaning, maintenance and replacement (`maintenance`)

#### Inputs

##### Product flows

###### Alternating current (`workshop_electricity`)

Mandatory quantity derivation: Meter the specific process and actual charging/standby losses at the declared point; convert kWh*3.6=MJ before disjoint attribution to B. Exclude electricity already in the selected asset, freight, maintenance or treatment supplier vector. Electricity identity specifies neither voltage nor regional generation factor. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Meter the specific process and actual charging/standby losses at the declared point; convert kWh*3.6=MJ before disjoint attribution to B. Exclude electricity already in the selected asset, freight, maintenance or treatment supplier vector. Electricity identity specifies neither voltage nor regional generation factor. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_workshop_electricity)
  - Upper: max(H_workshop_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for workshop_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Process water (`water`)

Mandatory quantity derivation: Conditional actual consumption/replacement: collect model, chemistry, dimensions, quantities, event and prior posting state under cp_maintenance and cr_stock. Initial installed components already inside the original machinery vector are not new replacements. Do not copy sample replacement intervals or lifetime counts. Battery pack/cell/casing/electronics scope must match supplier and downstream treatment; alternative chemistry remains a separate candidate/gap. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Process water
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lubricating oil for diesel engine (`engine_oil`)

Mandatory quantity derivation: Conditional actual consumption/replacement: collect model, chemistry, dimensions, quantities, event and prior posting state under cp_maintenance and cr_stock. Initial installed components already inside the original machinery vector are not new replacements. Do not copy sample replacement intervals or lifetime counts. Battery pack/cell/casing/electronics scope must match supplier and downstream treatment; alternative chemistry remains a separate candidate/gap. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Lubricating oil for diesel engine
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_engine_oil)
  - Upper: max(H_engine_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for engine_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mineral hydraulic oil (`hydraulic_oil`)

Mandatory quantity derivation: Conditional actual consumption/replacement: collect model, chemistry, dimensions, quantities, event and prior posting state under cp_maintenance and cr_stock. Initial installed components already inside the original machinery vector are not new replacements. Do not copy sample replacement intervals or lifetime counts. Battery pack/cell/casing/electronics scope must match supplier and downstream treatment; alternative chemistry remains a separate candidate/gap. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Mineral hydraulic oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`

###### Diesel engine oil filter (`engine_filter`)

Mandatory quantity derivation: Conditional actual consumption/replacement: collect model, chemistry, dimensions, quantities, event and prior posting state under cp_maintenance and cr_stock. Initial installed components already inside the original machinery vector are not new replacements. Do not copy sample replacement intervals or lifetime counts. Battery pack/cell/casing/electronics scope must match supplier and downstream treatment; alternative chemistry remains a separate candidate/gap. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Diesel engine oil filter
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_engine_filter)
  - Upper: max(H_engine_filter)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for engine_filter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Radial agricultural tyre (`tyre`)

Mandatory quantity derivation: Conditional actual consumption/replacement: collect model, chemistry, dimensions, quantities, event and prior posting state under cp_maintenance and cr_stock. Initial installed components already inside the original machinery vector are not new replacements. Do not copy sample replacement intervals or lifetime counts. Battery pack/cell/casing/electronics scope must match supplier and downstream treatment; alternative chemistry remains a separate candidate/gap. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Radial agricultural tyre
- Flow property / unit: Number of items / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`

###### Hardened steel cultivator tine (`tine`)

Mandatory quantity derivation: Conditional actual consumption/replacement: collect model, chemistry, dimensions, quantities, event and prior posting state under cp_maintenance and cr_stock. Initial installed components already inside the original machinery vector are not new replacements. Do not copy sample replacement intervals or lifetime counts. Battery pack/cell/casing/electronics scope must match supplier and downstream treatment; alternative chemistry remains a separate candidate/gap. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Hardened steel cultivator tine
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`

###### Lead-acid starter battery (`lead_battery`)

Mandatory quantity derivation: Conditional actual consumption/replacement: collect model, chemistry, dimensions, quantities, event and prior posting state under cp_maintenance and cr_stock. Initial installed components already inside the original machinery vector are not new replacements. Do not copy sample replacement intervals or lifetime counts. Battery pack/cell/casing/electronics scope must match supplier and downstream treatment; alternative chemistry remains a separate candidate/gap. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Lead-acid starter battery
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`

###### Lithium iron phosphate traction battery pack (`lfp_battery`)

Mandatory quantity derivation: Conditional actual consumption/replacement: collect model, chemistry, dimensions, quantities, event and prior posting state under cp_maintenance and cr_stock. Initial installed components already inside the original machinery vector are not new replacements. Do not copy sample replacement intervals or lifetime counts. Battery pack/cell/casing/electronics scope must match supplier and downstream treatment; alternative chemistry remains a separate candidate/gap. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Lithium iron phosphate traction battery pack
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`

#### Outputs

##### Waste flows

###### Spent engine lubricating oil (`spent_engine_oil`)

Mandatory quantity derivation: Use measured dispatch by this specific waste stream as the primary B ledger. Keep generation, on-site opening/closing storage, dispatch and actually treated quantities separate; the stock reconciliation never readjusts measured dispatch. This card is a transfer ledger and not an elementary release or automatic treatment. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Spent engine lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Use measured dispatch by this specific waste stream as the primary B ledger. Keep generation, on-site opening/closing storage, dispatch and actually treated quantities separate; the stock reconciliation never readjusts measured dispatch. This card is a transfer ledger and not an elementary release or automatic treatment. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_engine_oil)
  - Upper: max(H_spent_engine_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_engine_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent mineral hydraulic oil (`spent_hydraulic_oil`)

Mandatory quantity derivation: Use measured dispatch by this specific waste stream as the primary B ledger. Keep generation, on-site opening/closing storage, dispatch and actually treated quantities separate; the stock reconciliation never readjusts measured dispatch. This card is a transfer ledger and not an elementary release or automatic treatment. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Spent mineral hydraulic oil
- Flow property / unit: Mass / kg
- Amount rule: Use measured dispatch by this specific waste stream as the primary B ledger. Keep generation, on-site opening/closing storage, dispatch and actually treated quantities separate; the stock reconciliation never readjusts measured dispatch. This card is a transfer ledger and not an elementary release or automatic treatment. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_hydraulic_oil)
  - Upper: max(H_spent_hydraulic_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_hydraulic_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent diesel engine oil filter (`spent_filter`)

Mandatory quantity derivation: Use measured dispatch by this specific waste stream as the primary B ledger. Keep generation, on-site opening/closing storage, dispatch and actually treated quantities separate; the stock reconciliation never readjusts measured dispatch. This card is a transfer ledger and not an elementary release or automatic treatment. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Spent diesel engine oil filter
- Flow property / unit: Mass / kg
- Amount rule: Use measured dispatch by this specific waste stream as the primary B ledger. Keep generation, on-site opening/closing storage, dispatch and actually treated quantities separate; the stock reconciliation never readjusts measured dispatch. This card is a transfer ledger and not an elementary release or automatic treatment. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_filter)
  - Upper: max(H_spent_filter)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_filter
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent radial agricultural tyre (`spent_tyre`)

Mandatory quantity derivation: Use measured dispatch by this specific waste stream as the primary B ledger. Keep generation, on-site opening/closing storage, dispatch and actually treated quantities separate; the stock reconciliation never readjusts measured dispatch. This card is a transfer ledger and not an elementary release or automatic treatment. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Spent radial agricultural tyre
- Flow property / unit: Mass / kg
- Amount rule: Use measured dispatch by this specific waste stream as the primary B ledger. Keep generation, on-site opening/closing storage, dispatch and actually treated quantities separate; the stock reconciliation never readjusts measured dispatch. This card is a transfer ledger and not an elementary release or automatic treatment. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_tyre)
  - Upper: max(H_spent_tyre)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_tyre
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent lead-acid starter battery (`spent_lead_battery`)

Mandatory quantity derivation: Use measured dispatch by this specific waste stream as the primary B ledger. Keep generation, on-site opening/closing storage, dispatch and actually treated quantities separate; the stock reconciliation never readjusts measured dispatch. This card is a transfer ledger and not an elementary release or automatic treatment. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Spent lead-acid starter battery
- Flow property / unit: Mass / kg
- Amount rule: Use measured dispatch by this specific waste stream as the primary B ledger. Keep generation, on-site opening/closing storage, dispatch and actually treated quantities separate; the stock reconciliation never readjusts measured dispatch. This card is a transfer ledger and not an elementary release or automatic treatment. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_lead_battery)
  - Upper: max(H_spent_lead_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_lead_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Spent lithium iron phosphate traction battery pack (`spent_lfp_battery`)

Mandatory quantity derivation: Use measured dispatch by this specific waste stream as the primary B ledger. Keep generation, on-site opening/closing storage, dispatch and actually treated quantities separate; the stock reconciliation never readjusts measured dispatch. This card is a transfer ledger and not an elementary release or automatic treatment. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Spent lithium iron phosphate traction battery pack
- Flow property / unit: Mass / kg
- Amount rule: Use measured dispatch by this specific waste stream as the primary B ledger. Keep generation, on-site opening/closing storage, dispatch and actually treated quantities separate; the stock reconciliation never readjusts measured dispatch. This card is a transfer ledger and not an elementary release or automatic treatment. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_lfp_battery)
  - Upper: max(H_spent_lfp_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_lfp_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Machinery washing wastewater (`wash_water`)

Mandatory quantity derivation: Use measured dispatch by this specific waste stream as the primary B ledger. Keep generation, on-site opening/closing storage, dispatch and actually treated quantities separate; the stock reconciliation never readjusts measured dispatch. This card is a transfer ledger and not an elementary release or automatic treatment. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Machinery washing wastewater
- Flow property / unit: Mass / kg
- Amount rule: Use measured dispatch by this specific waste stream as the primary B ledger. Keep generation, on-site opening/closing storage, dispatch and actually treated quantities separate; the stock reconciliation never readjusts measured dispatch. This card is a transfer ledger and not an elementary release or automatic treatment. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wash_water)
  - Upper: max(H_wash_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wash_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Mineral oil to soil (`hydraulic_spill`)

Mandatory quantity derivation: Conditional directly evidenced escaped mineral hydraulic oil crossing to soil. Captured oil and oily absorbent remain specific waste; unexplained stock residual is not assumed soil release. Other lubricant chemistry or water compartment needs a distinct card. Direct elementary q=B/Q once; never supplier-expand.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Mineral oil to soil
- Flow property / unit: Mass / kg
- Amount rule: Conditional directly evidenced escaped mineral hydraulic oil crossing to soil. Captured oil and oily absorbent remain specific waste; unexplained stock residual is not assumed soil release. Other lubricant chemistry or water compartment needs a distinct card. Direct elementary q=B/Q once; never supplier-expand.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_maintenance`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hydraulic_spill)
  - Upper: max(H_hydraulic_spill)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hydraulic_spill
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Conditional cabin refrigerant management (`refrigerant`)

#### Inputs

##### Product flows

###### 1,1,1,2-Tetrafluoroethane (R134a) (`r134a`)

Mandatory quantity derivation: Only a confirmed R134a cabin circuit. cp_refrigerant/cr_refrigerant separate gross stock issue, actual installed charge, unused return, source-tagged staging, independently measured handling loss and discard, and installed/recovered transfers. Gross issue is not consumption. Post previously unposted child quantities only at actual charge or irreversible loss/discard; preserve posting states in returned/staged gas. A different actual refrigerant needs distinct supply/waste/air/treatment cards. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a)
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a)
  - Upper: max(H_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Waste R134a refrigerant (`r134a_waste`)

Mandatory quantity derivation: Measure dispatch of non-emitted R134a to external destruction or reclamation; retain actual route and prior supply posting state. No negative upstream supply credit for recovered prior-posted gas. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Waste R134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Measure dispatch of non-emitted R134a to external destruction or reclamation; retain actual route and prior supply posting state. No negative upstream supply credit for recovered prior-posted gas. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_waste)
  - Upper: max(H_r134a_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### 1,1,1,2-Tetrafluoroethane to air (`r134a_air`)

Mandatory quantity derivation: Sum independently evidenced air losses assigned uniquely to U, H_U, E, G and H_G under cr_refrigerant into B. A handling-loss event is not also stock/circuit leakage. Gross issue, actual charge, unused return, staging, recovery and charged-equipment transfers are not themselves emissions; every unexplained residual remains unresolved. Direct elementary q=B/Q once; never supplier-expand.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: 1,1,1,2-Tetrafluoroethane to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `inrae-tractor-lci-2024`

### Process: Retirement and actual waste treatment (`endoflife`)

#### Inputs

##### Product flows

###### Electric-arc-furnace recycling of sorted unalloyed steel machinery scrap (`steel_recycling`)

Mandatory quantity derivation: Conditional only where the actual recipient documents electric-arc-furnace remelting of sorted unalloyed steel scrap. Native treated feed T is accepted dry scrap mass with documented moisture correction and excluded oil/nonferrous attachments; supplier R must use that same feed boundary, not finished steel mass. Weigh removed contaminants separately. The treatment supplier owns covered furnace energy/emissions plus slag, dust and refractory-residue treatment; require its closure statement. Each uncovered actual residue needs a specific measured waste/treatment card and owner or an explicit gap. No automatic recovered-steel credit; other technologies require separate cards. On the same native feed basis measure actually processed quantity T separately from accepted/dispatch receipts; apply cr_obligations to T to obtain cohort-attributed B before Q. Acceptance alone does not prove completed treatment. q=B/Q once, then actual treatment supplier expansion q*V/R once; exclude supplier-contained exchanges and covered obligations.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Electric-arc-furnace recycling of sorted unalloyed steel machinery scrap
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endoflife`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_recycling)
  - Upper: max(H_steel_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Vacuum-distillation and hydrotreating re-refining of spent mineral lubricating oil (`oil_rerefining`)

Mandatory quantity derivation: Conditional only for an actual segregated mineral-oil feed accepted for vacuum distillation followed by hydrotreating. Native treatment feed T is as-received spent oil mass including measured water/solids under a supplier R covering that exact pretreatment boundary; engine and hydraulic oil dispatch lots stay separate until evidenced compatible acceptance. Do not substitute recovered base-oil mass. The supplier owns covered dewatering effluent, sludge, still bottoms and offgas treatment; prove downstream coverage. Uncovered actual outputs need separate specific cards/owners or gaps. Other oil chemistry or routes require separate candidates; no assumed recovery yield or virgin-oil credit. On the same native feed basis measure actually processed quantity T separately from accepted/dispatch receipts; apply cr_obligations to T to obtain cohort-attributed B before Q. Acceptance alone does not prove completed treatment. q=B/Q once, then actual treatment supplier expansion q*V/R once; exclude supplier-contained exchanges and covered obligations.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Vacuum-distillation and hydrotreating re-refining of spent mineral lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endoflife`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_oil_rerefining)
  - Upper: max(H_oil_rerefining)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for oil_rerefining
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hazardous-waste incineration of spent oil filters (`filter_incineration`)

Mandatory quantity derivation: Conditional on evidenced actual route and waste/chemistry/configuration match, B is the actually treated input mass assigned under cr_obligations. cp_endoflife reconciles dispatch-to-treatment delay and supplier-contained downstream residues. Supplier treatment expands once; it must not duplicate own treatment emissions or upstream supplier coverage. An alternative actual route requires a separate concrete service card, never presumed recycling. q=B/Q once, then actual treatment supplier expansion q*V/R once; exclude supplier-contained exchanges and covered obligations.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Hazardous-waste incineration of spent oil filters
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endoflife`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_filter_incineration)
  - Upper: max(H_filter_incineration)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for filter_incineration
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Ambient mechanical granulation of spent agricultural tyres (`tyre_recycling`)

Mandatory quantity derivation: Conditional only for documented ambient shredding/granulation with steel and textile separation. Native treatment feed T is the accepted mass of whole spent agricultural tyres excluding separately removed rims and documented foreign material; supplier R must match whole-tyre feed, not rubber-granulate output. The supplier owns covered separation, dust capture and treatment of rejects/textile residues; steel and granulate outputs follow the declared allocation convention without automatic credit. Any uncovered residue or onward treatment needs a specific card/owner or gap. Pyrolysis, cement-kiln co-processing and other actual routes are separate candidates, not silently interchangeable. On the same native feed basis measure actually processed quantity T separately from accepted/dispatch receipts; apply cr_obligations to T to obtain cohort-attributed B before Q. Acceptance alone does not prove completed treatment. q=B/Q once, then actual treatment supplier expansion q*V/R once; exclude supplier-contained exchanges and covered obligations.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Ambient mechanical granulation of spent agricultural tyres
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endoflife`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tyre_recycling)
  - Upper: max(H_tyre_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tyre_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Battery breaking and secondary-lead smelting of spent lead-acid starter batteries (`lead_recovery`)

Mandatory quantity derivation: Conditional only for actual battery breaking/separation followed by secondary-lead smelting/refining. Native treatment feed T is accepted whole spent lead-acid starter battery mass including electrolyte and casing, under a supplier R explicitly covering those components; it is not lead-content mass. If predrained, retain separate electrolyte mass and a matching feed dataset. The supplier owns covered acid neutralisation, casing recovery, slag and baghouse-dust downstream treatment; each uncovered actual residue needs a specific card/owner or gap. This route is not suitable evidence for lithium batteries; no assumed lead yield or recovery credit. On the same native feed basis measure actually processed quantity T separately from accepted/dispatch receipts; apply cr_obligations to T to obtain cohort-attributed B before Q. Acceptance alone does not prove completed treatment. q=B/Q once, then actual treatment supplier expansion q*V/R once; exclude supplier-contained exchanges and covered obligations.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Battery breaking and secondary-lead smelting of spent lead-acid starter batteries
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endoflife`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lead_recovery)
  - Upper: max(H_lead_recovery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for lead_recovery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hydrometallurgical recycling of spent lithium iron phosphate battery packs (`lfp_recovery`)

Mandatory quantity derivation: Conditional on evidenced actual route and waste/chemistry/configuration match, B is the actually treated input mass assigned under cr_obligations. cp_endoflife reconciles dispatch-to-treatment delay and supplier-contained downstream residues. Supplier treatment expands once; it must not duplicate own treatment emissions or upstream supplier coverage. An alternative actual route requires a separate concrete service card, never presumed recycling. q=B/Q once, then actual treatment supplier expansion q*V/R once; exclude supplier-contained exchanges and covered obligations.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Hydrometallurgical recycling of spent lithium iron phosphate battery packs
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endoflife`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lfp_recovery)
  - Upper: max(H_lfp_recovery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for lfp_recovery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Oil-water separation and coagulation-flotation treatment of machinery washing wastewater (`wash_treatment`)

Mandatory quantity derivation: Conditional only where actual oily wash water is treated by oil-water separation and coagulation/flotation. Native treatment feed T is accepted as-received wastewater mass; convert volume only using actual density and retain oil/solids/chemical loading and supplier acceptance limits. Supplier R must be influent on the same wet-mass/load boundary, not treated-water output. The supplier owns covered oil separation, chemicals, effluent emissions and actual sludge/separated-oil treatment; no assumed complete pollutant removal. Uncovered discharge loads, separated oil, sludge or onward treatment require specific cards/owners or gaps. Biological treatment or sewer routes require separate matching candidates. On the same native feed basis measure actually processed quantity T separately from accepted/dispatch receipts; apply cr_obligations to T to obtain cohort-attributed B before Q. Acceptance alone does not prove completed treatment. q=B/Q once, then actual treatment supplier expansion q*V/R once; exclude supplier-contained exchanges and covered obligations.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Oil-water separation and coagulation-flotation treatment of machinery washing wastewater
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endoflife`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wash_treatment)
  - Upper: max(H_wash_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wash_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### High-temperature hazardous-waste incineration and acid-gas scrubbing of waste R134a (`r134a_destruction`)

Mandatory quantity derivation: Conditional only for documented high-temperature hazardous-waste incineration with fluorine-bearing acid-gas scrubbing, accepting the actual R134a feed. Native treatment feed T is treated R134a mass excluding cylinder tare and other gas; measure composition to convert mixed-gas feed to this basis, or obtain a supplier dataset referenced to the actual mixture. Supplier R must match the declared feed basis and include actual ancillary fuel/energy, air releases and scrubber-liquor/solid-residue treatment. Require downstream closure; any uncovered liquor/salt/residue needs a specific card/owner or gap. No default destruction efficiency; reclamation or other actual technologies require separate candidates. On the same native feed basis measure actually processed quantity T separately from accepted/dispatch receipts; apply cr_obligations to T to obtain cohort-attributed B before Q. Acceptance alone does not prove completed treatment. q=B/Q once, then actual treatment supplier expansion q*V/R once; exclude supplier-contained exchanges and covered obligations.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: High-temperature hazardous-waste incineration and acid-gas scrubbing of waste R134a
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endoflife`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_destruction)
  - Upper: max(H_r134a_destruction)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_destruction
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Unalloyed steel machinery scrap (`steel_scrap`)

Mandatory quantity derivation: Conditional measured separated steel dispatch from actual retirement, excluding components already removed/reported. Whole-machine retired stock is not presumed all steel; cast iron, non-ferrous metal, electronics and other residuals require specific measured cards or explicit unresolved gaps. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Unalloyed steel machinery scrap
- Flow property / unit: Mass / kg
- Amount rule: Conditional measured separated steel dispatch from actual retirement, excluding components already removed/reported. Whole-machine retired stock is not presumed all steel; cast iron, non-ferrous metal, electronics and other residuals require specific measured cards or explicit unresolved gaps. Dispatch q_D=B/Q is a separate ledger only; no supplier expansion or elementary inventory addition.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endoflife`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_scrap)
  - Upper: max(H_steel_scrap)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_scrap
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Rental support infrastructure and administration (`admin`)

#### Inputs

##### Product flows

###### Alternating current (`support_electricity`)

Mandatory quantity derivation: Meter the specific process and actual charging/standby losses at the declared point; convert kWh*3.6=MJ before disjoint attribution to B. Exclude electricity already in the selected asset, freight, maintenance or treatment supplier vector. Electricity identity specifies neither voltage nor regional generation factor. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Meter the specific process and actual charging/standby losses at the declared point; convert kWh*3.6=MJ before disjoint attribution to B. Exclude electricity already in the selected asset, freight, maintenance or treatment supplier vector. Electricity identity specifies neither voltage nor regional generation factor. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_admin`
- Sources: `inrae-tractor-lci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_electricity)
  - Upper: max(H_support_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Agricultural machinery rental depot building (`rental_depot`)

Mandatory quantity derivation: Collect original building area N0 and original supplier reference R, plus phase residual, actual capacity and disjoint service responsibility under cr_capital. This is attributed native original building area B, never a rented-asset area or an inverted environmental vector; supplier expansion includes its stated construction scope only. q=B/Q once, then expand q*V/R once with compatible native units; no further share or Q.

Original collection and normalization context: Per one defined one-hour availability service quantum; matching Q from cp_rental


Record only this actual exchange in the named process and boundary.

- Selected flow: Agricultural machinery rental depot building
- Flow property / unit: Area / m2
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: Calculated from collection (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_admin`
- Sources: `ghg-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| al_disjoint | all shared pools | Subdivide first; every quantity has one owner from raw measurement to native conversion, disjoint attribution, native B, q=B/Q, and supplier expansion. Direct/already-attributed B bypasses another share. A zero shared pool bypasses division; a positive shared pool needs complete finite nonnegative drivers and a positive total including other services, failed work and idle capacity. No rent, price, machine value or crop sales proxy without separately justified causal allocation. | ghg-product-2011 |
| al_capacity | machinery and depot capital | Use cr_capital with original native quantity and conserved phase residual. Calendar-availability capacity or evidenced wear drivers are explicitly selected per pool, never mixed implicitly. Track every beneficiary and idle/failed slice in capacity. If idle burden is reassigned to the rental portfolio, use one documented causal reassignment before Q and remove it from the idle ledger; unassigned residual remains disclosed and prevents a fully allocated claim. A period with no output carries burden/gap, not a zero result. | ghg-product-2011 |
| al_eol | future and completed obligations | Allocate lifetime maintenance/retirement obligations to all responsible service beneficiaries before matching each Q. Actual treatment replaces a prior same-obligation scenario or posts a versioned reconciled delta; it is never simply added again nor dumped entirely into the retirement reporting period. No automatic avoided virgin material, recycling or avoided ownership credit. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_rental | rental | Rental duty and substitution | Rental contract, handover, availability and substitution log | duty ID; asset ID; class/function/configuration; promised/actual UTC start/end; timezone; observation bounds T0/T1; quality/failure/suspension/cancellation; substitution link; independent slot count | Reconcile contracts with physical asset location, handovers, readiness tests and replacement acceptance. Reject incompatible simultaneous promises using the same physical asset. Union overlapping replacement coverage for each promised duty. | s; h; Item(s) | Per event and reconciled reporting period | [T0,T1) plus linked original asset/obligation life and prior postings | Declared rental sites, actual assets and all responsible participants/suppliers | cr_Q; no output for failed duty; retain its burden owner | Signed handovers; condition/quality evidence; asset-conflict and substitution reconciliation |
| cp_assets | assets | Original machinery and capital supply | Original machinery register, supplier scope and phase ledger | asset serial/configuration; N0 native count; actual complete mass M and weigh date; manufacturer/component scope; supplier vector V and native reference R/unit; original commissioning; jointly frozen phase residual f and capacity C; raw capacity intervals; prior/current allocation postings; idle/failed beneficiaries | Verify original bill of materials and supplier system boundary; weigh the actual configuration where kg conversion is needed. Freeze phase residual and capacity jointly; reconcile all historic phases and every current-phase posting before life revision or retirement. Mandatory derivation and reconciliation before delivery: cr_capital; convert counted original asset to supplier kg once using M if required; never invert V into count Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); kg; h | Per event and reconciled reporting period | [T0,T1) plus linked original asset/obligation life and prior postings | Declared rental sites, actual assets and all responsible participants/suppliers | per reference flow | Original supplier scope/LCI; weigh records; life/capacity justification; conserved residual ledger |
| cp_logistics | logistics | Delivery and return logistics | Machinery transport trip and load manifest | trip/leg ID; loaded mass kg; measured km; vehicle/load state; all consignees; empty return/repositioning; supplier reference/coverage; self-propelled flag; causal beneficiary driver | Match dispatch/receipt and each movement to one transport owner; retain loaded and empty legs and actual equipment mass. Use supplier native reference without repeating the same vehicle fuel/emissions. Mandatory derivation and reconciliation before delivery: t=kg/1000; cr_shared on complete trip pool once; own-drive events go to cp_operation Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; t; km; t*km | Per event and reconciled reporting period | [T0,T1) plus linked original asset/obligation life and prior postings | Declared rental sites, actual assets and all responsible participants/suppliers | per reference flow | Weigh tickets; signed loads; distance/route logs; supplier boundary |
| cp_operation | operation | Attributed machinery energy and operation | Fuel lots, meters, towing and species-specific operation records | event/asset/duty ID; operating/idle/self-travel/towing hours; tractor-implement link; load; fuel lot O/receipts/closing/burn/spill/returns/prior posting; actual carbon composition; urea lot; electricity readings kWh; all shared drivers; direct emissions by species/compartment; model/factor original and coverage Separate NO and NO2 masses or aggregate NOx, original reporting basis, units, covered interval and conversion evidence. | Read meters and matched load/time records; separate supply from burn, and own-drive from purchased freight. Reconcile carbon and all direct pollutants, customer use and towing once. Obtain actual applicable factors when direct measurements are absent; missing exhaust/non-exhaust coverage stays a gap. Mandatory derivation and reconciliation before delivery: cr_stock; kWh*3.6; cr_shared; cr_carbon; direct species B remain elementary and never supplier-expand Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. Report NOx as kg NO2 equivalent. For separate NO and NO2 on the same boundary use kg NO × 46/30 + kg NO2. Alternatively multiply NOx reported as kg N by 46/14. Ratios use nominal molar masses. Use amounts already expressed as NO2 equivalents directly. Exclude N2O. | kg; kWh; MJ; h | Per event and reconciled reporting period | [T0,T1) plus linked original asset/obligation life and prior postings | Declared rental sites, actual assets and all responsible participants/suppliers | per reference flow | Meter calibration; fuel composition; load/towing coupling log; measured emissions or original applicable factor |
| cp_maintenance | maintenance | Cleaning, maintenance and replacement | Work order, lot, replacement, washing and waste record | asset/event/component ID; actual chemistry/model/pack scope; opening/receipts/consumed/closing/return/loss and child prior posting; original installed/covered components; water kg; meter kWh; maintenance obligation/cohort; waste stream generation/storage/dispatch kg; spill measured kg and compartment; all shared drivers | Reconcile service work orders and replaced components against original supplier coverage; preserve consumed child and unposted remaining lot state. Weigh waste dispatch; reconcile storage separately. Inventory actual wear parts/cleaners/coolant/other chemistry as new specific rows when present, never assume unlisted flows zero. Mandatory derivation and reconciliation before delivery: cr_stock; cr_shared; cr_obligations for lifetime responsibility; measured dispatch is primary, no second balance adjustment Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; Item(s); kWh; MJ | Per event and reconciled reporting period | [T0,T1) plus linked original asset/obligation life and prior postings | Declared rental sites, actual assets and all responsible participants/suppliers | per reference flow | Part invoices/specifications; signed work orders; water/electric meters; waste dispatch evidence without requiring completed treatment |
| cp_refrigerant | refrigerant | Conditional cabin refrigerant management | Unused-stock, installed-circuit and recovered-gas logs | refrigerant identity; unused stocks U0/U1; installed stocks E0/E1; recovered stocks G0/G1; staging stocks H_U0/H_U1 and H_G0/H_G1; source and child-batch IDs; gross issue_U and gross issue_G; actual charge_U and actual charge_G; paired unused return_U and unused return_G; fresh receipts and direct external actual charge; circuit recovery and charged-equipment commissioning/retirement transfers; independently measured air and nonemitted discard per U/H_U/E/G/H_G boundary; partial child prior-posting fractions; unexplained residual per boundary | Weigh each source-stock issue/return and staged remainder independently from actual installed charge. Keep source-tagged staging outside U/G closing stock until returned; pair batch IDs into U or G and E. Independently measure handling versus stock/circuit air/discard, with one event owner. Reconcile each batch and reporting-window H0/H1, then preserve child posting fractions through return/staging/reuse. Prove direct-external supplier loss coverage or retain a gap. Mandatory derivation and reconciliation before delivery: cr_refrigerant and cr_stock; gross issue partitions to actual charge/unused return/staging/measured handling air/discard/gap; all paired movements and air counted once Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Per event and reconciled reporting period | [T0,T1) plus linked original asset/obligation life and prior postings | Declared rental sites, actual assets and all responsible participants/suppliers | per reference flow | Refrigerant chemistry; calibrated stock/charge/return/staging weights; paired source/batch IDs; independent boundary-specific loss proof; child prior-posting ledger |
| cp_endoflife | endoflife | Retirement and actual waste treatment | Lifetime obligation, retirement, dispatch and treatment chain | obligation/cohort IDs; all past/current/future responsibility drivers; scenario versions/prior postings; retired original configuration; separated waste masses; D dispatch event/time; T actual treated mass/event/time/route; P pending; treatment V/R and chemistry/configuration; downstream residues and their owner; recovery/credits convention | Link measured dispatch to licensed/actual recipient records without treating dispatch as completed treatment. Read actual process boundary and account downstream residues once; uncovered cast iron/electronics/other residues require concrete cards/gaps. Maintain prospective obligation and actual replacement/delta history. Mandatory derivation and reconciliation before delivery: cr_obligations; D and T separate; R positive; actual treatment post-Q expansion once; no automatic recycling credit Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; Item(s); h | Per event and reconciled reporting period | [T0,T1) plus linked original asset/obligation life and prior postings | Declared rental sites, actual assets and all responsible participants/suppliers | per reference flow | Waste mass/chain records; actual treatment evidence and supplier closure; obligation/cohort reconciliation; scenario uncertainty |
| cp_admin | admin | Rental support infrastructure and administration | Rental depot and support meters/service records | original building area N0; supplier vector V and native reference R/unit/scope; jointly frozen phase residual f and capacity C; service/other/idle capacity-time; support electricity kWh; period occupancy and all beneficiaries; failed/cancelled administration; direct/shared flag; included supplier services | Verify original building construction scope and meters; subdivide support where possible; document actual rental-specific communications/IT/service procurement with specific new rows when occurring. No economic value is substituted for a physical building or service. Mandatory derivation and reconciliation before delivery: cr_capital for original building native area; cr_shared for support after conversion; preserve zero-output periods Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | m2; h; kWh; MJ | Per event and reconciled reporting period | [T0,T1) plus linked original asset/obligation life and prior postings | Declared rental sites, actual assets and all responsible participants/suppliers | per reference flow | Building original drawings/area; supplier scope; meter records; causal allocation and all-beneficiary evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| cr_Q | accepted rental output | For promised duty slot s, union actual qualified supply intervals after asset-conflict checks, valid substitution and [T0,T1) clipping. Q=sum_s seconds(union_s)/3600. Count overlapping replacement machines only once for the same slot; simultaneous independent promised multi-machine slots count separately. Failed/suspended/cancelled intervals have no output but retain attributable burden. | duty ID; asset ID; qualified intervals; observation bounds T0/T1; seconds per service unit | Q service quanta | un-cpc3-2025; ghg-product-2011 |
| cr_capital | native original asset allocation | For phase v freeze N0>0 in original native units, residual fraction f_v in [0,1] and total remaining evidenced capacity C_v>0 together. Native B_gv=N0*f_v*d_gv/C_v with finite nonnegative disjoint drivers; sum d including all beneficiaries, idle and failed <=C_v. New f_next=f_v-sum_current_phase(B_gv)/N0; freeze revised C_next and f_next together. Never subtract historic phases twice; if current phase estimate changes, restate every current-phase posting consistently. Retirement posts/reconciles the unallocated residual after all current-phase slices, never discards it. Whole history sum allocated plus residual=N0; no useful-life or mass default. | original native quantity N0; jointly frozen phase residual f and capacity C; raw disjoint capacity/time drivers; prior and current phase postings | native B per asset/pool and conserved residual | ghg-product-2011 |
| cr_stock | fuel and consumable supply | For each lot retain opening quantity and prior upstream-posted/unposted fractions. Reconcile O+receipts+paired_in=closing+consumed+unused_return+irreversible_loss_or_discard+paired_out. New upstream B includes only previously unposted consumed and irreversible loss/discard child quantities; unused unposted closing/transfer remains pending. Previously posted child use/internal recovery gets no new upstream charge. Gross- versus net-supply convention is explicit; unused returns deducted from supply cannot also be credited as extra output. Fuel burned is measured separately from supply/loss; original charged equipment coverage is preserved. | lot masses; native conversions; child prior-posting states; supply boundary | native new upstream B; separate burned fuel | inrae-tractor-lci-2024 |
| cr_carbon | fossil CO2 | If calculated by carbon balance, separately account carbon inputs from burned diesel, urea and other actual carbon sources. C_to_CO2=C_input-C_CH4-C_CO-C_other_carbon_exhaust-C_unburned_or_retained; m_CO2_before_capture=C_to_CO2*44/12. Capture recorded in kgC subtracts captured_C*44/12; capture in kgCO2 subtracts that mass. Independently measured net exhaust gets no second capture deduction. All terms share boundary/time and nonnegative finite evidence; complete oxidation requires proof and cannot coexist with extra unbalanced carbon-bearing exhaust. | actual oxidised carbon; all carbon-bearing species and retained residual; capture mass; capture carbon or CO2 basis | attributable direct CO2 mass B | ghg-product-2011 |
| cr_refrigerant | three separate R134a ledgers | Use separate central unused U, installed E and recovered G ledgers plus source-tagged issued-but-uninstalled staging H_U and H_G. For each source z=U or G and each issue batch: gross_issue_z=actual_charge_z+unused_return_z+ending_staged_z+independently_measured_handling_air_z+nonemitted_handling_discard_z+unexplained_z; batches opening with staging use H_z0+new_gross_issue_z on the left and H_z1 on the right. Pair each gross issue with its source stock outward transfer and each unused return with that same source stock inward transfer; only actual_charge_U and actual_charge_G enter E. U0+fresh_receipts+unused_return_U+other_paired_U_in=U1+gross_issue_U+unused_external_returns+measured_air_U+nonemitted_discard_U+unexplained_U. E0+actual_charge_U+direct_external_actual_charge+actual_charge_G+charged_equipment_in=E1+recovered_from_circuit+charged_equipment_out+measured_air_E+nonemitted_discard_E+unexplained_E. G0+recovered_from_circuit+recovered_external_in+unused_return_G=G1+gross_issue_G+external_transfer+measured_air_G+nonemitted_discard_G+unexplained_G. Record commissioning/retirement charged-equipment and source/batch/paired IDs. Direct external charge is actual installed mass; provider staging/loss coverage must be proved or remain a gap. Assign each independently measured air/discard event to U, H_U, E, G or H_G exactly once; no duplicate handling loss in source-stock or circuit air. All U/E/G/H unexplained residuals remain gaps, never assumed air. Apply cr_stock at child-lot level: gross issue/return/staging is not consumption; post upstream only previously unposted actual charge and irreversible loss/discard. Preserve already-posted/unposted fractions through partial returns/staging; prior-posted recovered reuse has no new virgin burden and unused return gives no additional credit. | unused stock U0/U1; source-tagged staging H_U/H_G gross issue and actual charge; installed circuit E0/E1; recovered stock G0/G1; paired unused returns and charged-equipment transfers; measured air and nonemitted discard per boundary; child prior-posting states and unexplained residuals | new supply B; measured air B; waste dispatch ledger | ghg-product-2011 |
| cr_obligations | maintenance and end-of-life obligations | Use a named obligation ID and allocation cohort. Attributed obligation B_g=T_obligation*d_g/sum_all_responsible d, with complete compatible drivers covering past/current/future users, idle and failures. Observed treatment actuals replace the same assigned prospective obligation or update all affected cohorts by a conserved delta. Keep measured dispatch D, actual treated T and pending P distinct with event/date/route links; D is not automatically T. Missing future treatment or downstream residue evidence stays an explicit incomplete scenario/gap. | obligation ID; complete responsibility drivers; forecast and actual treated quantity T; dispatch D and pending P; prior postings | native treatment/maintenance B per cohort | ghg-product-2011 |
| cr_shared | disjoint process attribution | After native unit conversion, direct target B passes unchanged. For positive shared native pool X, B=X*a_target/sum_all a with finite nonnegative complete causal drivers, positive sum_all a and target<=sum_all a; include all beneficiaries, failed work and idle. For X=0 bypass sharing without 0/0; unknown positive X or incomplete drivers remains unresolved. Do not multiply supplier vectors by another trip/occupancy/asset share already used in B. | native shared pool X; direct or already-attributed flag; complete causal beneficiary drivers a | native attributable B | ghg-product-2011 |
| cr_inventory | typed final inventory | Choose post-Q expansion: q_j=B_j/Q once. I=sum_disjoint_purchased(q_j*V_j/R_j)+sum_owned_actual_treatment(q_k*V_k/R_k)+sum_direct_elementary(B_e/Q)+sum_inherited_totals(I_z/Q)+sum_already_normalized_compatible(I_n). R>0 and native unit/configuration compatible; V is an environmental vector per R, never native B. An inherited total needs same cohort and no prior Q; already-normalized vectors need same service and basis, and get no second Q. Waste dispatch is a separate ledger, not supplier expansion. Exclude reference output and covered supplier-contained exchanges. Pending-treatment scenarios carry a tag and are replaced, never added when actuals arrive. Unknown inherited basis blocks combination. | typed native quantities B; matching denominator Q; disjoint purchased/treatment supplier vectors V and native references R; direct elementary quantities B; inherited vector normalization basis | I per one defined availability service unit | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

For a counted asset with a kg-referenced supplier, convert q_count to q_kg=q_count*M_original (kg/item) once before expansion by V/R_kg; M_original is the actual whole configuration, not B or a sample mass. These collection equations are authored here, not numerical formulas mandated by the cited sources.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | all strata | Declare actual class/function/capacity, power/traction coupling, configuration, quality, responsibility and service horizon. Do not compare an implement availability hour with a tractor, planter, harvester or sorter hour without additional functional-equivalence evidence. | Contract/specification and functional-stratum metadata |
| dq_supplier | all supplier expansions | Keep exact original reference R, unit, full configuration, geography, time, technology, uncertainty and upstream/maintenance/use/end-of-life coverage. A complete tractor scenario includes maintenance and waste assumptions: subtract neither arbitrary environmental fractions nor its covered components again; use a compatible decomposed dataset or declare a gap. | Original supplier dataset and coverage matrix per event/flow |
| dq_identity | all selected flows and supports | A semantic candidate without a verified official flow remains unresolved. The count support identity verifies count only; it does not verify the rental service identity or a generic count/time conversion. Exact reference output and unresolved support fields must be resolved before approved dataset use. | Official original objects, receipts and complete reference chains |
| dq_completeness | full inventory and future obligations | Retain an occurrence/absence matrix for every conditional card and all other actual inputs, emissions and residues. Missing quantities, customer use, future obligations, alternative chemistry/route or uncovered downstream residues are gaps, never zero. Source sample mass/lifetime/material proportions/replacement intervals/energy mixes/recycling rates are not defaults. | Measured records; original forecast/scenario; uncertainty; explicit omitted-scope register |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| vr_Q | reference output and intervals | Require finite positive Q, complete qualifiers and cp_rental reconciliation. Reject duplicate promised duties, incompatible overlapping use of one asset, missing boundaries or assumed day/month/year conversion. | un-cpc3-2025 |
| vr_native | native stages and capital | Verify raw/native/share/B/Q/expansion units and one owner per stage, positive compatible R, jointly frozen f,C, finite bounded complete drivers, whole-history and current-phase conservation. Unknown symbolic relationships require human review, not fabricated numeric defaults. | ghg-product-2011 |
| vr_inventory | flow and lifecycle completeness | Check every process-owned protocol/card, actual flow identity and coverage matrix, occurrence/absence proof, fuel and refrigerant postings, carbon species and particle fractions, dispatch versus treatment, downstream residues and prior-scenario replacement. Incomplete use/lifetime or identity remains explicit and blocks a complete/approved claim. | ghg-product-2011; inrae-tractor-lci-2024 |
| verify_nox_basis | nitrogen_oxides | Reject combining NOx totals with their components. Keep unresolved any amount whose species or mass basis prevents conversion. | ghg-product-2011; inrae-tractor-lci-2024 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Declared rental-service input to an agricultural study; separate machinery-use module only when matched and not already contained downstream |
| allowed_use | Stratum-specific qualified availability with explicit physical lifecycle, time, supplier and identity evidence; complete-use/full-lifecycle claims only after all declared gaps close |
| excluded_use | Universal tractor/implement equivalence; area or crop-yield conversion; operated agricultural service; financing; zero-burden capital or customer energy; automatic recycling/soil credit |
| required_metadata | machinery functional stratum; actual original asset/configuration and coupling; rated capacity and quality; duty-slot and substitution policy; contract and observation UTC start/end boundaries; power/traction and customer-use responsibility; measured original mass when converting kg/item; supplier scope and native reference; lifetime/capacity phase and allocation policy; observed/completed/prospective horizon; maintenance and retirement obligation cohort; operating load and actual fuel/chemistry; geography and data period |
| required_quality_disclosure | Q and intervals; physical stratum; asset/obligation phase and conservation; supplier V,R/coverage; selected/unresolved identities; occurrence matrix; period versus lifetime/scenario; all uncertainty/gaps and unassigned idle residual |
| update_trigger | Changed function/configuration/chemistry, contract duty or quality, supplier boundary, actual life/capacity, maintenance/treatment route or completion, identity verification, factor or reference basis |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, Central Product Classification Version 3.0, Explanatory Notes, 30 June 2025, PDF pp.396–399. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Original parent/leaf class and exclusions only; does not prescribe rental lifecycle quantities. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pp.29–32,37–40,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional-unit, lifecycle disclosure and allocation principles as bounded product-GHG guidance; not all-impact LCA authority. Permissive capital exclusions, minimum horizon and recycling defaults are not adopted. |
| inrae-tractor-lci-2024 | dataset | Pradel, M., Life Cycle Inventory of agricultural tractors, Recherche Data Gouv, released version12.1 (2024). https://doi.org/10.57745/JYXPHZ ; original files Technical_characteristics.tab, Composition.tab, Maintenance_hours.tab, Piece_replaced.tab, LCI_tractor_12000h_(1p).tab. | Independently read original metadata and five complete tabular files including headers/footnotes: configuration, component/maintenance and native reference/coverage distinctions. No sample masses, life scenarios, replacement counts/intervals, component percentages, energy conversions or recycling factors adopted. One tractor configuration, with proxy processes and model assumptions; does not cover all machinery, operational emissions or complete actual rental/EOL evidence. |
