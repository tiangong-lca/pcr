---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-cars-and-light-vans-without-operator
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Leasing or rental services concerning cars and light vans without operator

## 1. Scope and Applicability

Across brands, providers, models and powertrains, this covers short- and long-term leasing, rental and hiring of cars and light vans without driver on an operational basis. UN classification is independent of rental duration. Exclude transport with driver, purely financial leasing, consumer loans for car purchases, other land transport equipment and rental of vehicles principally designed for goods transport. Where light-van and freight-van descriptions overlap, classify each stratum using original intended design, configuration and contract fulfilment evidence; invent no mass/tonnage threshold, retain ambiguous cases for review and prevent duplicate mapping.

The service supplies physical vehicle availability and includes its associated actual operating lifecycle. Availability is the output; vehicle-km, passenger-km and tonne-km cannot replace it. Combustion, hybrid, plug-in hybrid, battery electric, gas and fuel-cell routes require separate collection. One hour across incompatible configurations/use is not equivalent environmental performance. The vehicle technical-comparison source supports lifecycle and comparability checks, not a rental-hour reference or the authored allocation equations below.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-cars-and-light-vans-without-operator |
| classification_refs | CPC 3.0 73111; exact proposed semantic scope |
| covered_products | Cars and light vans without driver under operational rental/leasing across providers and durations |
| excluded_products | With-driver transport; financial leasing; purchase loans; principally goods-designed vehicles; other land transport equipment |
| representative_product | One vehicle-hour of availability within a declared configuration/use stratum |
| production_route | Asset provision, availability fulfilment, actual driving, maintenance and retirement |
| market_state | Usable vehicle at agreed location, interval and configuration |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Usable access to one qualifying car or light van without driver |
| How much | One vehicle for one elapsed hour, calculated from actual intervals rather than contract count |
| How well | Declared vehicle class, purpose, seats/volume, powertrain, geography, safety/usability and included services |
| How long or cycle | 3600 elapsed seconds; explicit observation window and UTC endpoints |
| reference_flow_link | rental_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | One-vehicle-hour car or light-van rental availability service without operator |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | vehicle design/function stratum; configuration and capacity; powertrain/fuel; service availability and suspension criteria; provider/customer responsibility; actual use and repositioning; observation window and timezone; asset phase and life basis; supplier vector boundaries; pending treatment and exclusions |

Count support establishes only the count dimension, not service identity or time equivalence. The reference product UUID remains unresolved. Each reference object explicitly contains 3600 seconds of availability of one vehicle: Q = A_s / 3600, where A_s sums qualifying elapsed seconds with disjoint vehicle/contract responsibility. Q may be fractional; unknown or nonpositive Q blocks normalization. Declare every qualifier in the foreground package.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| availability_time | rental_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q = A_s / 3600; one hour is 3600 elapsed seconds. Use UTC elapsed differences, not local clock labels, calendar days or minimum billed duration; retain actual leap-day elapsed duration. |
| native_conversion | all inventory rows | Property compatible with each exchange | Native row unit | Convert raw data to native row units, then disjointly attribute B, then B/Q exactly once; electricity kWh times 3.6 gives MJ. Mass, distance and time need evidenced conversions. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original asset manufacture or traceable residual burden of existing assets, opening prior-posting states and physical stocks |
| starting_condition_role | Foreground collection boundary, not an upstream exemption |
| product_classification_scope | Operational rental of cars/light vans without driver |
| recursive_input_rule | Purchased same-category subhire uses verified supplier reference quantity and complete boundary; do not re-expand included vehicles, operation, maintenance or treatment |
| upstream_dataset_requirement | Match geography, technology, time and original asset size; R positive and unit-compatible; missing data is a gap |
| disclosure | Responsibility matrix, fleet/supporting infrastructure, actual customer driving, idle fleet, repositioning, asset phases, supplier containment and justified exclusions |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_lifecycle | all processes | Include original vehicle/battery manufacture, replacements, fuel/electricity supply, actual operation, maintenance/cleaning, delivery/collection/repositioning, non-fuel emissions and retirement treatment. Assess depots, charging and road infrastructure for applicability; never copy the technical study exclusions. Quantify significance or disclose an unquantified gap for each exclusion. | ec-vehicle-lca-2020 |
| b_responsibility | operation | Tag provider/customer/outsourced responsibility by vehicle, interval, activity and boundary. Availability is the output; associated actual user driving is always assessed and included in the service lifecycle vector. Customer fuel purchase does not remove it. It may be a separately disclosed downstream module only when the total lifecycle includes it exactly once; unrelated passenger activities are not arbitrarily assigned. | ec-vehicle-lca-2020 |
| b_presence | all inventory rows | Cards are known specific candidates rather than a closed universal list. Verify occurrence/absence for each route; add specific cards/protocols for actual other fuels, materials, emissions, infrastructure and services. Missing measurements are not zero. | ec-vehicle-lca-2020 |
| b_horizon | all processes | Declare observed-period inventory separately from completed-lifetime or prospective service-lifecycle results. A period result retains manufacturing residual, stocks and future retirement obligations; it is not labelled a completed lifecycle. A lifecycle result requires completed-life evidence or separately tagged evidenced future maintenance/retirement scenarios allocated to all lifetime availability beneficiaries. When actual treatment arrives replace its prospective scenario and version/reconcile prior allocations, never add both. Do not assign all end-of-life burden only to retirement-period users without a justified conserved lifetime responsibility rule. | ec-vehicle-lca-2020 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| asset | Fleet and supporting asset provision | required | Actual applicable route | foreground | Q |
| operation | Rental availability and actual operation | required | Actual applicable route | foreground | Q |
| maintenance | Maintenance, cleaning and refrigerant handling | required | Actual applicable route | foreground | Q |
| treatment | Actual waste treatment and vehicle retirement | required | Actual applicable route | foreground | Q |

### Process: Fleet and supporting asset provision (`asset`)

#### Inputs

##### Product flows

###### Passenger car (`car_asset`)

Mandatory quantity derivation: Native original-asset-equivalent path from cp_asset: B_car_asset=N_a*f_k*d_j/C_k in Item(s). This is already-attributed native asset quantity; native_attribution adds no share. n=B_car_asset/Q; expand only as (n/R_a)*L_a using positive supplier R_a for the same original complete asset scope. This card never enters H.

Original collection and normalization context: per reference flow


Car stratum; whole original vehicle manufacture only; includes original battery when supplier contains it.

- Selected flow: Passenger car
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: `ec-vehicle-lca-2020`

###### Light van (`van_asset`)

Mandatory quantity derivation: Native original-asset-equivalent path from cp_asset: B_van_asset=N_a*f_k*d_j/C_k in Item(s). This is already-attributed native asset quantity; native_attribution adds no share. n=B_van_asset/Q; expand only as (n/R_a)*L_a using positive supplier R_a for the same original complete asset scope. This card never enters H.

Original collection and normalization context: per reference flow


Light-van stratum; classification/design evidence required; original manufacture only.

- Selected flow: Light van
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: `ec-vehicle-lca-2020`

###### Rental depot building (`depot_asset`)

Mandatory quantity derivation: Native original-asset-equivalent path from cp_asset: B_depot_asset=N_a*f_k*d_j/C_k in Item(s). This is already-attributed native asset quantity; native_attribution adds no share. n=B_depot_asset/Q; expand only as (n/R_a)*L_a using positive supplier R_a for the same original complete asset scope. This card never enters H.

Original collection and normalization context: per reference flow


Owned or separately modelled depot; original whole-building vector and original size, not leased floor area as supplier reference.

- Selected flow: Rental depot building
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: `ec-vehicle-lca-2020`

###### Vehicle charging station (`charger_asset`)

Mandatory quantity derivation: Native original-asset-equivalent path from cp_asset: B_charger_asset=N_a*f_k*d_j/C_k in Item(s). This is already-attributed native asset quantity; native_attribution adds no share. n=B_charger_asset/Q; expand only as (n/R_a)*L_a using positive supplier R_a for the same original complete asset scope. This card never enters H.

Original collection and normalization context: per reference flow


Separately owned/modelled charging equipment not in a supplier service.

- Selected flow: Vehicle charging station
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: `ec-vehicle-lca-2020`

###### Desktop computer (`computer_asset`)

Mandatory quantity derivation: Native original-asset-equivalent path from cp_asset: B_computer_asset=N_a*f_k*d_j/C_k in Item(s). This is already-attributed native asset quantity; native_attribution adds no share. n=B_computer_asset/Q; expand only as (n/R_a)*L_a using positive supplier R_a for the same original complete asset scope. This card never enters H.

Original collection and normalization context: per reference flow


Rental administration equipment not contained in another supplier vector.

- Selected flow: Desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_asset`
- Sources: `ec-vehicle-lca-2020`

#### Outputs

### Process: Rental availability and actual operation (`operation`)

#### Inputs

##### Product flows

###### Alternating current (`electricity`)

Mandatory quantity derivation: cp_operation collects, converts natively and attributes purchased-product B_electricity once; already-attributed quantity bypasses a shared share. n=B_electricity/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


Metered depot, vehicle charging, maintenance or administration electricity; tag disjoint use and meter boundaries.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity)
  - Upper: max(H_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Motor gasoline (`gasoline`)

Mandatory quantity derivation: cp_operation collects, converts natively and attributes purchased-product B_gasoline once; already-attributed quantity bypasses a shared share. n=B_gasoline/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


Gasoline vehicle route and actual supply; fuel purchase is not burned quantity.

- Selected flow: Motor gasoline
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gasoline)
  - Upper: max(H_gasoline)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for gasoline
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel fuel (`diesel`)

Mandatory quantity derivation: cp_operation collects, converts natively and attributes purchased-product B_diesel once; already-attributed quantity bypasses a shared share. n=B_diesel/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


Diesel vehicle route and actual supply.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Compressed natural gas (`cng`)

Mandatory quantity derivation: cp_operation collects, converts natively and attributes purchased-product B_cng once; already-attributed quantity bypasses a shared share. n=B_cng/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


CNG vehicle route and actual supply.

- Selected flow: Compressed natural gas
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cng)
  - Upper: max(H_cng)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cng
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Liquefied petroleum gas (`lpg`)

Mandatory quantity derivation: cp_operation collects, converts natively and attributes purchased-product B_lpg once; already-attributed quantity bypasses a shared share. n=B_lpg/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


LPG vehicle route and actual supply.

- Selected flow: Liquefied petroleum gas
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`

###### Compressed hydrogen (`hydrogen`)

Mandatory quantity derivation: cp_operation collects, converts natively and attributes purchased-product B_hydrogen once; already-attributed quantity bypasses a shared share. n=B_hydrogen/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


Fuel-cell vehicle route and actual supply.

- Selected flow: Compressed hydrogen
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hydrogen)
  - Upper: max(H_hydrogen)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hydrogen
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger rail transport service (`customer_rail`)

Mandatory quantity derivation: cp_operation collects, converts natively and attributes purchased-product B_customer_rail once; already-attributed quantity bypasses a shared share. n=B_customer_rail/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


Only evidenced incremental customer pickup/return travel caused by this rental and within declared assessment boundary.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`

#### Outputs

##### Product flows

###### One-vehicle-hour car or light-van rental availability service without operator (`rental_output`)

Reference output; exactly one usable vehicle made available for one elapsed hour, not a transport service.

- Selected flow: One-vehicle-hour car or light-van rental availability service without operator
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`

##### Elementary flows

###### Carbon dioxide, fossil (`co2`)

Tailpipe-only for the tailpipe rows; tyre/brake rows are disjoint non-tailpipe mass, never a second subset of a total PM estimate. Actual measured or evidence-modelled emissions with specified compartment and route; absent only with evidence; never add supplier-contained exhaust.

- Selected flow: Carbon dioxide, fossil
- Flow property / unit: Mass / kg
- Amount rule: cp_operation collects or evidence-calculates this direct elementary quantity; native conversion and one disjoint attribution yield E_co2. Inventory is E_co2/Q only, without supplier expansion or another posting to P, T or H.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2)
  - Upper: max(H_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Methane (`ch4`)

Tailpipe-only for the tailpipe rows; tyre/brake rows are disjoint non-tailpipe mass, never a second subset of a total PM estimate. Actual measured or evidence-modelled emissions with specified compartment and route; absent only with evidence; never add supplier-contained exhaust.

- Selected flow: Methane
- Flow property / unit: Mass / kg
- Amount rule: cp_operation collects or evidence-calculates this direct elementary quantity; native conversion and one disjoint attribution yield E_ch4. Inventory is E_ch4/Q only, without supplier expansion or another posting to P, T or H.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ch4)
  - Upper: max(H_ch4)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ch4
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dinitrogen monoxide (`n2o`)

Tailpipe-only for the tailpipe rows; tyre/brake rows are disjoint non-tailpipe mass, never a second subset of a total PM estimate. Actual measured or evidence-modelled emissions with specified compartment and route; absent only with evidence; never add supplier-contained exhaust.

- Selected flow: Dinitrogen monoxide
- Flow property / unit: Mass / kg
- Amount rule: cp_operation collects or evidence-calculates this direct elementary quantity; native conversion and one disjoint attribution yield E_n2o. Inventory is E_n2o/Q only, without supplier expansion or another posting to P, T or H.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_n2o)
  - Upper: max(H_n2o)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for n2o
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon monoxide (`co`)

Tailpipe-only for the tailpipe rows; tyre/brake rows are disjoint non-tailpipe mass, never a second subset of a total PM estimate. Actual measured or evidence-modelled emissions with specified compartment and route; absent only with evidence; never add supplier-contained exhaust.

- Selected flow: Carbon monoxide
- Flow property / unit: Mass / kg
- Amount rule: cp_operation collects or evidence-calculates this direct elementary quantity; native conversion and one disjoint attribution yield E_co. Inventory is E_co/Q only, without supplier expansion or another posting to P, T or H.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co)
  - Upper: max(H_co)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen oxides (`nox`)

Tailpipe-only for the tailpipe rows; tyre/brake rows are disjoint non-tailpipe mass, never a second subset of a total PM estimate. Actual measured or evidence-modelled emissions with specified compartment and route; absent only with evidence; never add supplier-contained exhaust. Use one reporting path in kg NO2 equivalent for this row.

- Selected flow: Nitrogen oxides
- Flow property / unit: Mass / kg
- Amount rule: cp_operation collects or evidence-calculates this direct elementary quantity; native conversion and one disjoint attribution yield E_nox. Inventory is E_nox/Q only, without supplier expansion or another posting to P, T or H.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_nox)
  - Upper: max(H_nox)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for nox
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tailpipe particulate matter, < 2.5 um to air (`pm25`)

Tailpipe-only for the tailpipe rows; tyre/brake rows are disjoint non-tailpipe mass, never a second subset of a total PM estimate. Actual measured or evidence-modelled emissions with specified compartment and route; absent only with evidence; never add supplier-contained exhaust.

- Selected flow: Tailpipe particulate matter, < 2.5 um to air
- Flow property / unit: Mass / kg
- Amount rule: cp_operation collects or evidence-calculates this direct elementary quantity; native conversion and one disjoint attribution yield E_pm25. Inventory is E_pm25/Q only, without supplier expansion or another posting to P, T or H.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pm25)
  - Upper: max(H_pm25)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pm25
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Tyre wear particulate matter to air (`tyre_air`)

Tailpipe-only for the tailpipe rows; tyre/brake rows are disjoint non-tailpipe mass, never a second subset of a total PM estimate. Actual measured or evidence-modelled emissions with specified compartment and route; absent only with evidence; never add supplier-contained exhaust.

- Selected flow: Tyre wear particulate matter to air
- Flow property / unit: Mass / kg
- Amount rule: cp_operation collects or evidence-calculates this direct elementary quantity; native conversion and one disjoint attribution yield E_tyre_air. Inventory is E_tyre_air/Q only, without supplier expansion or another posting to P, T or H.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tyre_air)
  - Upper: max(H_tyre_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tyre_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Brake wear particulate matter to air (`brake_air`)

Tailpipe-only for the tailpipe rows; tyre/brake rows are disjoint non-tailpipe mass, never a second subset of a total PM estimate. Actual measured or evidence-modelled emissions with specified compartment and route; absent only with evidence; never add supplier-contained exhaust.

- Selected flow: Brake wear particulate matter to air
- Flow property / unit: Mass / kg
- Amount rule: cp_operation collects or evidence-calculates this direct elementary quantity; native conversion and one disjoint attribution yield E_brake_air. Inventory is E_brake_air/Q only, without supplier expansion or another posting to P, T or H.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_brake_air)
  - Upper: max(H_brake_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for brake_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Maintenance, cleaning and refrigerant handling (`maintenance`)

#### Inputs

##### Product flows

###### Tap water (`water`)

Mandatory quantity derivation: cp_maintenance collects, converts natively and attributes purchased-product B_water once; already-attributed quantity bypasses a shared share. n=B_water/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


Actual vehicle/depot cleaning water.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium alkylbenzene sulfonate detergent (`detergent`)

Mandatory quantity derivation: cp_maintenance collects, converts natively and attributes purchased-product B_detergent once; already-attributed quantity bypasses a shared share. n=B_detergent/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


Only when actual formulation matches; other chemicals need new specific cards.

- Selected flow: Sodium alkylbenzene sulfonate detergent
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`

###### Passenger-car pneumatic tyre (`tyre`)

Mandatory quantity derivation: cp_maintenance collects, converts natively and attributes purchased-product B_tyre once; already-attributed quantity bypasses a shared share. n=B_tyre/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


Actual replacement tyre matched to vehicle; do not reuse for incompatible van tyres.

- Selected flow: Passenger-car pneumatic tyre
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`

###### Light-van pneumatic tyre (`van_tyre`)

Mandatory quantity derivation: cp_maintenance collects, converts natively and attributes purchased-product B_van_tyre once; already-attributed quantity bypasses a shared share. n=B_van_tyre/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


Actual compatible replacement van tyre.

- Selected flow: Light-van pneumatic tyre
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`

###### Engine lubricating oil (`lubricant`)

Mandatory quantity derivation: cp_maintenance collects, converts natively and attributes purchased-product B_lubricant once; already-attributed quantity bypasses a shared share. n=B_lubricant/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


Actual replacement oil for applicable engine.

- Selected flow: Engine lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`

###### Lithium-ion traction battery (`battery`)

Mandatory quantity derivation: cp_maintenance collects, converts natively and attributes purchased-product B_battery once; already-attributed quantity bypasses a shared share. n=B_battery/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


Replacement only, identified chemistry/capacity; no repeat of original vehicle battery.

- Selected flow: Lithium-ion traction battery
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`

###### 1,1,1,2-Tetrafluoroethane (`r134a`)

Mandatory quantity derivation: cp_maintenance collects, converts natively and attributes purchased-product B_r134a once; already-attributed quantity bypasses a shared share. n=B_r134a/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


Actual external R134a gas supply; stock and installed equipment separate.

- Selected flow: 1,1,1,2-Tetrafluoroethane
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`

###### 2,3,3,3-Tetrafluoropropene (`r1234yf`)

Mandatory quantity derivation: cp_maintenance collects, converts natively and attributes purchased-product B_r1234yf once; already-attributed quantity bypasses a shared share. n=B_r1234yf/Q; only the exclusive P set expands once as (n/R_p)*L_p under supplier_expansion, without extra postings for supplier-contained scope.

Original collection and normalization context: per reference flow


Actual external R1234yf gas supply.

- Selected flow: 2,3,3,3-Tetrafluoropropene
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`

#### Outputs

##### Waste flows

###### Waste pneumatic tyre (`waste_tyre`)

Actual dispatch of identified waste stream; generation/storage/dispatch/treatment separate.

- Selected flow: Waste pneumatic tyre
- Flow property / unit: Mass / kg
- Amount rule: cp_maintenance uses measured dispatch, native conversion and one disjoint attribution to yield D_waste_tyre. Inventory is D_waste_tyre/Q as a waste handover ledger only; no supplier expansion. D is not treated quantity; actual treatment is posted only by the exclusive T card.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_tyre)
  - Upper: max(H_waste_tyre)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_tyre
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste engine lubricating oil (`waste_oil`)

Actual dispatch of identified waste stream; generation/storage/dispatch/treatment separate.

- Selected flow: Waste engine lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: cp_maintenance uses measured dispatch, native conversion and one disjoint attribution to yield D_waste_oil. Inventory is D_waste_oil/Q as a waste handover ledger only; no supplier expansion. D is not treated quantity; actual treatment is posted only by the exclusive T card.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_oil)
  - Upper: max(H_waste_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lithium-ion traction battery (`waste_battery`)

Actual dispatch of identified waste stream; generation/storage/dispatch/treatment separate.

- Selected flow: Waste lithium-ion traction battery
- Flow property / unit: Mass / kg
- Amount rule: cp_maintenance uses measured dispatch, native conversion and one disjoint attribution to yield D_waste_battery. Inventory is D_waste_battery/Q as a waste handover ledger only; no supplier expansion. D is not treated quantity; actual treatment is posted only by the exclusive T card.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_battery)
  - Upper: max(H_waste_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Vehicle-washing wastewater (`wastewater`)

Actual dispatch of identified waste stream; generation/storage/dispatch/treatment separate.

- Selected flow: Vehicle-washing wastewater
- Flow property / unit: Mass / kg
- Amount rule: cp_maintenance uses measured dispatch, native conversion and one disjoint attribution to yield D_wastewater. Inventory is D_wastewater/Q as a waste handover ledger only; no supplier expansion. D is not treated quantity; actual treatment is posted only by the exclusive T card.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater)
  - Upper: max(H_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R134a for external treatment (`waste_r134a`)

Actual dispatch of identified waste stream; generation/storage/dispatch/treatment separate.

- Selected flow: Recovered R134a for external treatment
- Flow property / unit: Mass / kg
- Amount rule: cp_maintenance uses measured dispatch, native conversion and one disjoint attribution to yield D_waste_r134a. Inventory is D_waste_r134a/Q as a waste handover ledger only; no supplier expansion. D is not treated quantity; actual treatment is posted only by the exclusive T card.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_r134a)
  - Upper: max(H_waste_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R1234yf for external treatment (`waste_r1234yf`)

Actual dispatch of identified waste stream; generation/storage/dispatch/treatment separate.

- Selected flow: Recovered R1234yf for external treatment
- Flow property / unit: Mass / kg
- Amount rule: cp_maintenance uses measured dispatch, native conversion and one disjoint attribution to yield D_waste_r1234yf. Inventory is D_waste_r1234yf/Q as a waste handover ledger only; no supplier expansion. D is not treated quantity; actual treatment is posted only by the exclusive T card.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_r1234yf)
  - Upper: max(H_waste_r1234yf)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_r1234yf
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### 1,1,1,2-Tetrafluoroethane to air (`leak134a`)

Actual evidenced species-specific air release across the installed-equipment, unused-stock or recovered-stock boundary under refrigerant_balance; recovery, paired transfer, non-air fate and unexplained residual are not air emissions.

- Selected flow: 1,1,1,2-Tetrafluoroethane to air
- Flow property / unit: Mass / kg
- Amount rule: cp_maintenance collects or evidence-calculates this direct elementary quantity; native conversion and one disjoint attribution yield E_leak134a. Inventory is E_leak134a/Q only, without supplier expansion or another posting to P, T or H.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_leak134a)
  - Upper: max(H_leak134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for leak134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 2,3,3,3-Tetrafluoropropene to air (`leak1234yf`)

Actual evidenced species-specific air release across the installed-equipment, unused-stock or recovered-stock boundary under refrigerant_balance; recovery, paired transfer, non-air fate and unexplained residual are not air emissions.

- Selected flow: 2,3,3,3-Tetrafluoropropene to air
- Flow property / unit: Mass / kg
- Amount rule: cp_maintenance collects or evidence-calculates this direct elementary quantity; native conversion and one disjoint attribution yield E_leak1234yf. Inventory is E_leak1234yf/Q only, without supplier expansion or another posting to P, T or H.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_leak1234yf)
  - Upper: max(H_leak1234yf)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for leak1234yf
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Actual waste treatment and vehicle retirement (`treatment`)

#### Inputs

##### Product flows

###### Waste pneumatic tyre mechanical granulation service (`treat_tyre`)

Only actual treatment by identified route; supplier-contained treatment is excluded from this row; pending treatment is a separate replaceable scenario.

This is a conditional candidate for this concrete technology only. Actual treatment contract, completion certificate, technology description and matching supplier vector must prove the same waste identity, route, boundary and native measurement. Alternative routes require separate specific cards; unknown routes are gaps rather than category exclusions. No automatic substitution or recycling credit. Supplier scope must evidence each downstream residue identity, quantity, destination and actual treatment coverage; dismantling, granulation or recovery alone does not prove residue completion. Add specific dispatch/treatment cards for uncovered downstream residues with disjoint stage ownership. Missing evidence remains a gap or separately tagged scenario replaced, never added, when actual evidence arrives.

- Selected flow: Waste pneumatic tyre mechanical granulation service
- Flow property / unit: Mass / kg
- Amount rule: cp_treatment collects route-matched actually treated native quantity T_treat_tyre, with one disjoint attribution. n=T_treat_tyre/Q; expand (n/R_t)*L_t once with positive compatible R_t. This card exclusively owns this treatment stage; dispatch, upstream suppliers and another treatment card cannot also expand it.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_tyre)
  - Upper: max(H_treat_tyre)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_tyre
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lubricating oil re-refining service (`treat_oil`)

Only actual treatment by identified route; supplier-contained treatment is excluded from this row; pending treatment is a separate replaceable scenario.

This is a conditional candidate for this concrete technology only. Actual treatment contract, completion certificate, technology description and matching supplier vector must prove the same waste identity, route, boundary and native measurement. Alternative routes require separate specific cards; unknown routes are gaps rather than category exclusions. No automatic substitution or recycling credit. Supplier scope must evidence each downstream residue identity, quantity, destination and actual treatment coverage; dismantling, granulation or recovery alone does not prove residue completion. Add specific dispatch/treatment cards for uncovered downstream residues with disjoint stage ownership. Missing evidence remains a gap or separately tagged scenario replaced, never added, when actual evidence arrives.

- Selected flow: Waste lubricating oil re-refining service
- Flow property / unit: Mass / kg
- Amount rule: cp_treatment collects route-matched actually treated native quantity T_treat_oil, with one disjoint attribution. n=T_treat_oil/Q; expand (n/R_t)*L_t once with positive compatible R_t. This card exclusively owns this treatment stage; dispatch, upstream suppliers and another treatment card cannot also expand it.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_oil)
  - Upper: max(H_treat_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lithium-ion traction battery hydrometallurgical recycling service (`treat_battery`)

Only actual treatment by identified route; supplier-contained treatment is excluded from this row; pending treatment is a separate replaceable scenario.

This is a conditional candidate for this concrete technology only. Actual treatment contract, completion certificate, technology description and matching supplier vector must prove the same waste identity, route, boundary and native measurement. Alternative routes require separate specific cards; unknown routes are gaps rather than category exclusions. No automatic substitution or recycling credit. Supplier scope must evidence each downstream residue identity, quantity, destination and actual treatment coverage; dismantling, granulation or recovery alone does not prove residue completion. Add specific dispatch/treatment cards for uncovered downstream residues with disjoint stage ownership. Missing evidence remains a gap or separately tagged scenario replaced, never added, when actual evidence arrives.

- Selected flow: Waste lithium-ion traction battery hydrometallurgical recycling service
- Flow property / unit: Mass / kg
- Amount rule: cp_treatment collects route-matched actually treated native quantity T_treat_battery, with one disjoint attribution. n=T_treat_battery/Q; expand (n/R_t)*L_t once with positive compatible R_t. This card exclusively owns this treatment stage; dispatch, upstream suppliers and another treatment card cannot also expand it.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_battery)
  - Upper: max(H_treat_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Vehicle-washing wastewater aerobic biological treatment service (`treat_water`)

Only actual treatment by identified route; supplier-contained treatment is excluded from this row; pending treatment is a separate replaceable scenario.

This is a conditional candidate for this concrete technology only. Actual treatment contract, completion certificate, technology description and matching supplier vector must prove the same waste identity, route, boundary and native measurement. Alternative routes require separate specific cards; unknown routes are gaps rather than category exclusions. No automatic substitution or recycling credit. Supplier scope must evidence each downstream residue identity, quantity, destination and actual treatment coverage; dismantling, granulation or recovery alone does not prove residue completion. Add specific dispatch/treatment cards for uncovered downstream residues with disjoint stage ownership. Missing evidence remains a gap or separately tagged scenario replaced, never added, when actual evidence arrives.

- Selected flow: Vehicle-washing wastewater aerobic biological treatment service
- Flow property / unit: Mass / kg
- Amount rule: cp_treatment collects route-matched actually treated native quantity T_treat_water, with one disjoint attribution. n=T_treat_water/Q; expand (n/R_t)*L_t once with positive compatible R_t. This card exclusively owns this treatment stage; dispatch, upstream suppliers and another treatment card cannot also expand it.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_water)
  - Upper: max(H_treat_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R134a destruction service (`treat_r134a`)

Only actual treatment by identified route; supplier-contained treatment is excluded from this row; pending treatment is a separate replaceable scenario.

This is a conditional candidate for this concrete technology only. Actual treatment contract, completion certificate, technology description and matching supplier vector must prove the same waste identity, route, boundary and native measurement. Alternative routes require separate specific cards; unknown routes are gaps rather than category exclusions. No automatic substitution or recycling credit. Supplier scope must evidence each downstream residue identity, quantity, destination and actual treatment coverage; dismantling, granulation or recovery alone does not prove residue completion. Add specific dispatch/treatment cards for uncovered downstream residues with disjoint stage ownership. Missing evidence remains a gap or separately tagged scenario replaced, never added, when actual evidence arrives.

- Selected flow: Recovered R134a destruction service
- Flow property / unit: Mass / kg
- Amount rule: cp_treatment collects route-matched actually treated native quantity T_treat_r134a, with one disjoint attribution. n=T_treat_r134a/Q; expand (n/R_t)*L_t once with positive compatible R_t. This card exclusively owns this treatment stage; dispatch, upstream suppliers and another treatment card cannot also expand it.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_r134a)
  - Upper: max(H_treat_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R1234yf destruction service (`treat_r1234yf`)

Only actual treatment by identified route; supplier-contained treatment is excluded from this row; pending treatment is a separate replaceable scenario.

This is a conditional candidate for this concrete technology only. Actual treatment contract, completion certificate, technology description and matching supplier vector must prove the same waste identity, route, boundary and native measurement. Alternative routes require separate specific cards; unknown routes are gaps rather than category exclusions. No automatic substitution or recycling credit. Supplier scope must evidence each downstream residue identity, quantity, destination and actual treatment coverage; dismantling, granulation or recovery alone does not prove residue completion. Add specific dispatch/treatment cards for uncovered downstream residues with disjoint stage ownership. Missing evidence remains a gap or separately tagged scenario replaced, never added, when actual evidence arrives.

- Selected flow: Recovered R1234yf destruction service
- Flow property / unit: Mass / kg
- Amount rule: cp_treatment collects route-matched actually treated native quantity T_treat_r1234yf, with one disjoint attribution. n=T_treat_r1234yf/Q; expand (n/R_t)*L_t once with positive compatible R_t. This card exclusively owns this treatment stage; dispatch, upstream suppliers and another treatment card cannot also expand it.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_r1234yf)
  - Upper: max(H_treat_r1234yf)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_r1234yf
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### End-of-life passenger car dismantling service (`treat_car`)

Only actual treatment by identified route; supplier-contained treatment is excluded from this row; pending treatment is a separate replaceable scenario.

This is a conditional candidate for this concrete technology only. Actual treatment contract, completion certificate, technology description and matching supplier vector must prove the same waste identity, route, boundary and native measurement. Alternative routes require separate specific cards; unknown routes are gaps rather than category exclusions. No automatic substitution or recycling credit. Supplier scope must evidence each downstream residue identity, quantity, destination and actual treatment coverage; dismantling, granulation or recovery alone does not prove residue completion. Add specific dispatch/treatment cards for uncovered downstream residues with disjoint stage ownership. Missing evidence remains a gap or separately tagged scenario replaced, never added, when actual evidence arrives.

- Selected flow: End-of-life passenger car dismantling service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: cp_treatment collects route-matched actually treated native quantity T_treat_car, with one disjoint attribution. n=T_treat_car/Q; expand (n/R_t)*L_t once with positive compatible R_t. This card exclusively owns this treatment stage; dispatch, upstream suppliers and another treatment card cannot also expand it.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_car)
  - Upper: max(H_treat_car)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_car
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### End-of-life light-van dismantling service (`treat_van`)

Only actual treatment by identified route; supplier-contained treatment is excluded from this row; pending treatment is a separate replaceable scenario.

This is a conditional candidate for this concrete technology only. Actual treatment contract, completion certificate, technology description and matching supplier vector must prove the same waste identity, route, boundary and native measurement. Alternative routes require separate specific cards; unknown routes are gaps rather than category exclusions. No automatic substitution or recycling credit. Supplier scope must evidence each downstream residue identity, quantity, destination and actual treatment coverage; dismantling, granulation or recovery alone does not prove residue completion. Add specific dispatch/treatment cards for uncovered downstream residues with disjoint stage ownership. Missing evidence remains a gap or separately tagged scenario replaced, never added, when actual evidence arrives.

- Selected flow: End-of-life light-van dismantling service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: cp_treatment collects route-matched actually treated native quantity T_treat_van, with one disjoint attribution. n=T_treat_van/Q; expand (n/R_t)*L_t once with positive compatible R_t. This card exclusively owns this treatment stage; dispatch, upstream suppliers and another treatment card cannot also expand it.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_van)
  - Upper: max(H_treat_van)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_van
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### End-of-life passenger car (`retired_car`)

Actual vehicle retirement dispatch; resale for continued use is not waste or avoided-production credit.

Record actual vehicle waste dispatch using the identified vehicle, retirement decision, measured item count, handover date and receiving-party manifest. Dispatch D does not require proof of completed treatment and is not actual treated T. Subsequent treatment completion, route and residue closure are checked only on their exclusive treatment cards; pending downstream treatment remains a gap or separately tagged replaceable scenario.

- Selected flow: End-of-life passenger car
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: cp_treatment uses measured dispatch, native conversion and one disjoint attribution to yield D_retired_car. Inventory is D_retired_car/Q as a waste handover ledger only; no supplier expansion. D is not treated quantity; actual treatment is posted only by the exclusive T card.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_car)
  - Upper: max(H_retired_car)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_car
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### End-of-life light van (`retired_van`)

Actual vehicle retirement dispatch; resale for continued use is not waste or avoided-production credit.

Record actual vehicle waste dispatch using the identified vehicle, retirement decision, measured item count, handover date and receiving-party manifest. Dispatch D does not require proof of completed treatment and is not actual treated T. Subsequent treatment completion, route and residue closure are checked only on their exclusive treatment cards; pending downstream treatment remains a gap or separately tagged replaceable scenario.

- Selected flow: End-of-life light van
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: cp_treatment uses measured dispatch, native conversion and one disjoint attribution to yield D_retired_van. Inventory is D_retired_van/Q as a waste handover ledger only; no supplier expansion. D is not treated quantity; actual treatment is posted only by the exclusive T card.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_treatment`
- Sources: `ec-vehicle-lca-2020`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_van)
  - Upper: max(H_retired_van)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_van
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_drivers | all processes | Shared pool p must be known, finite and nonnegative. If p=0, B_j=0 bypasses division even when D is unknown. If p>0, complete known finite nonnegative drivers include all beneficiaries, failed work and idle; D=sum(d_all) must be positive finite and 0<=d_j<=D before B_j=p*d_j/D. A positive pool with D=0, missing drivers, negatives or nonfinite inputs blocks allocation and remains a gap, never zero. Direct/already-attributed quantities bypass another share. Price, rent and insurance value are not default physical drivers. |  |
| a_assets | asset | All five asset cards use only the native original-asset-equivalent path. N_a is the original complete asset quantity (Item(s)) covered by the supplier vector; L_a is manufacture vector per positive finite compatible R_a original items. Opening phase residual fraction f_k lies in [0,1], reconciled from original quantity minus historical posted equivalents. C_k is positive finite remaining deliverable capacity frozen together with residual. Raw records derive all beneficiary/idle nonnegative finite d_j with sum(d_j)<=C_k. B_aj=N_a*f_k*d_j/C_k is already-attributed native Item(s), never another shared share; only (B_aj/Q)/R_a*L_a is an expanded vector. Closing f_close=f_k-sum_j(B_aj)/N_a subtracts current-phase postings only. Separately reconcile original N_a minus all history and current postings; never subtract history again from f_k. Life revision conserves residual with jointly frozen new C, or uses versioned full restatement. Early-retirement nonnegative residual enters final beneficiaries under a conserved responsibility rule. | ec-vehicle-lca-2020 |
| a_idle | operation | Q counts maintained contractual availability; no customer driving does not remove usable rights. Unrented fleet idle is not Q. Retain its burden as a separate idle stratum and assign under a complete fleet-period causal rule to reported service, or retain unallocated only in a supplemental whole-fleet reconciliation, which is not a complete normalized service result; do not delete it. A complete normalized service result assigns the applicable idle pool with an evidenced complete causal driver. Cancellation, failure and suspension produce no Q but retain consumed resources. |  |
| a_resale | treatment | Resale transfers residual burden and future-use responsibility; sale price is not output and manufacture is not restarted as a new vehicle. No avoided-new-vehicle/recycling credit without evidence. Declare recycling method and supplier containment once. | ec-vehicle-lca-2020 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_asset | asset | asset provision | Original asset-equivalent and phase ledger | asset ID/original complete configuration; N_a; supplier R_a/L_a scope; historical posted native equivalents; phase f_k/C_k; raw beneficiary/idle seconds and capacity | Verify procurement/manufacture and historical posting state; derive d_j from raw time/capacity; freeze residual/capacity together and reconcile phase separately from whole history Mandatory derivation and reconciliation before delivery: Yield only already-attributed native B_aj=N_a*f_k*d_j/C_k items, never H; f_close=f_k-sum(B_aj)/N_a without subtracting history again; supplier_expansion occurs once Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); s; h | Each change and close | Identify whole history, current phase and window separately | All fleet/supporting assets | per reference flow | Original supplier size, positive finite N/R/C, residual [0,1], raw drivers and history reconciliation |
| cp_operation | operation | availability, energy and emissions | Vehicle contract intervals and metered activity ledger | vehicle/contract ID; UTC endpoints; usable/suspended state; replacement links; mileage; trip purpose; fuel opening/closing and posting states; purchases/transfers/loss; charging energy; emissions/carbon species Separate NO and NO2 masses or aggregate NOx, original reporting basis, units, covered interval and conversion evidence. | Reconcile contract, handover and failure records by vehicle; meter energy/tanks; separate customer/provider activities; invoice is not combustion Mandatory derivation and reconciliation before delivery: Union overlapping same-vehicle/same-right intervals, do not double-count rights for replacements; A_s sums disjoint qualifying seconds, Q=A_s/3600; convert then attribute native B; trip-attributed distance receives no second occupancy share Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. Report NOx as kg NO2 equivalent. For separate NO and NO2 on the same boundary use kg NO × 46/30 + kg NO2. Alternatively multiply NOx reported as kg N by 46/14. Ratios use nominal molar masses. Use amounts already expressed as NO2 equivalents directly. Exclude N2O. | s; km; kg; kWh; MJ; passenger-km | Each event, meter interval and close | Window clipped with cross-window stocks | Rental fleet, depots and associated customer activities | per reference flow | Contract fulfilment; mileage/energy balance; customer responsibility and missing-record evidence |
| cp_maintenance | maintenance | materials, waste and leakage | Maintenance/cleaning and refrigerant mass ledger | vehicle ID; part/chemical identity; measured mass; lot prior-posting state; stock/installed opening/closing; purchase, transfer, recovery, dispatch, leakage; waste generation/storage/dispatch species-specific non-air exits/transformation; charged-equipment gas in/out; independent air-release evidence for each boundary; unexplained residual and uncertainty | Reconcile specific work orders, invoices, weighing, charging and recovery records; balance stock, installed and recovered gas separately Apply refrigerant_balance; investigate discrepancies rather than post them as air release. Retain paired-transfer IDs and independently supported disjoint fates. Mandatory derivation and reconciliation before delivery: Post new supply for consumption and irreversible unused loss; already-posted recovered/internal transfers are not new manufacture; unused returns deducted from net supply receive no extra credit; measured dispatch primary, stock balance reconciles only Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; Item(s) | Each work order and close | Window and cross-window stocks | Actual vehicles and maintenance contractors | per reference flow | Work orders; lot posting states; three mass boundaries and waste manifests |
| cp_treatment | treatment | actual downstream treatment | Concrete-route completion and residue ledger | waste/vehicle ID; dispatch D and actual T quantities/dates; concrete technology; supplier R_t/L_t and contained stages; each residue identity/mass/destination/completed quantity; pending/scenario ID; resale residual responsibility | Reconcile completion certificate, technology and supplier scope per lot; measure actual T in native kg or whole-vehicle items, never substitute dispatch D; trace downstream treatment for each residue Mandatory derivation and reconciliation before delivery: Attribute T to exclusive concrete stages; expand only matched technology/supplier R, never contained stages again; uncovered residues need specific cards, unknowns are gaps; actual replaces pending scenario, no automatic credits Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; Item(s) | Each lot and close | Identify treatment dates, window and lifecycle scenarios separately | Treatment suppliers, downstream residue recipients and retiring fleet | per reference flow | Completion/route proof, native quantity, positive compatible R, residue mass/destination closure and double-count checks |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| availability_denominator | rental_output | Q=A_s/3600; cp_operation supplies disjoint qualifying availability seconds; normalization requires finite Q>0. | A_s; cp_operation | Q |  |
| native_attribution | all inventory rows | Convert raw values to evidenced native units then attribute once under a_drivers, separately yielding product B, treatment T, elementary E or dispatch D. Direct/already-attributed quantities bypass a shared share; asset B_aj already includes d/C and gets no second share. Shared pool is known finite nonnegative; zero bypasses D, positive requires complete finite nonnegative drivers and positive finite D. Inherited H is already expanded, never native B or re-expanded. | cp_asset; cp_operation; cp_maintenance; cp_treatment | B; T; E; D; H |  |
| supplier_expansion | all inventory rows | Expand only after normalization: n_p=B_p/Q and n_t=T_t/Q. I=Σ_P(n_p/R_p)L_p+Σ_T(n_t/R_t)L_t+E/Q+H/Q; P and T are exclusive product/actual-treatment stages and supplier R is positive finite compatible. All five assets enter P only as native equivalent B_aj; H cannot duplicate those assets. E is direct elementary quantity, not supplied product. D is dispatch ledger only, excluded from vector sum and never expanded. H is inherited expanded vector, divided by Q only. Exclude reference output; never return I to B or divide again. L_a contains original manufacture only with complete original size matched to R_a. | B; T; Q; R; L; E; H | I |  |
| fuel_carbon | co2 | For each fuel separately, opening+purchases+external transfers in = closing+burned+unused returns+transfers out+irreversible loss. Native upstream B is attributable previously-unposted consumed fuel plus previously-unposted irreversible loss, not all purchases; already-posted opening/transfer lots are not manufactured again. Separate net supply, combustion, loss and residual; retain opening lot prior-posting state. If carbon balance used, CO2=(C_oxidized_to_CO2-C_captured_from_that_CO2)*44/12; reconcile CH4, CO and residual carbon separately, never assume complete oxidation. Measured net exhaust gets no capture subtraction; biogenic carbon requires distinct cards/evidence. | cp_operation | kg CO2 |  |
| refrigerant_balance | leak134a; leak1234yf | For each species and fixed observation interval, reconcile unused stock, installed equipment and recovered stock separately. For each boundary: opening + external/paired inputs = closing + external/paired outputs + evidenced air release + other evidenced non-air exits or transformation + unexplained residual. Pair charging, recovery and reuse transfers once; charged-equipment entries/exits carry their measured gas and are not air emissions. For the installed boundary, the candidate difference is opening charge + actual charge + charged-equipment in - closing charge - recovery - charged-equipment out - other evidenced non-air exits/transformation. It is not automatically leakage: use it as an air estimate only with a complete matched boundary, independently supported species-specific leak evidence, all competing fates accounted for or evidenced absent, and reconciled measurement uncertainty. Otherwise retain the unexplained residual as manual_review, not air or zero. Sum only disjoint evidenced air releases from the three boundaries once into leak134a/leak1234yf. Post new supply only for previously unposted consumed/lost child-lot quantities; unused remainder retains burden state. Purchase and paired internal transfer are neither leakage nor new manufacture of already-posted gas. | cp_maintenance | leakage_kg |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

Synthetic nonunit examples test dimensions/conservation only, not empirical defaults: A_s=5400s gives Q=1.5. Already-attributed 7.2MJ product becomes 4.8MJ/reference; R=2MJ and L per that 2MJ give 2.4L. Original asset N_a=2 items, supplier R_a=2 items and L_a=100 vector units; historical native postings 0.4 items correspond to20 vector units, opening f_k=0.8. Raw remaining capacity is2 assets times5h, C_k=10 asset-hours. Current target3, others2 and idle1 asset-hours yield B=0.48,0.32,0.16 items and24,16,8 vector units. Closing f_close=0.8-(0.48+0.32+0.16)/2=0.32 leaves0.64 items,32 vector units and4 asset-hours. Whole-history reconciliation2-0.4-0.96=0.64 items does not subtract0.4 again from f_k. Target normalized expansion is(0.48/1.5)/2*100=16 vector units/reference. A revised phase freezes residual0.32 with its revised remaining capacity. Direct emission E=0.6kg gives E/Q=0.4kg only. Waste tyre dispatch D=12kg posts8kg/reference to dispatch ledger only; actual mechanical granulation T=9kg with R_t=3kg gives(9/1.5)/3=2L_t in the vector. Pending3kg is not expanded again; actual evidence replaces its scenario. Shared p=0 with unknown D yields B=0 without division; p=6 with all drivers0 and thus D=0 blocks rather than yields zero. Installed refrigerant opening2kg, charge0.4kg, closing1.9kg and recovery0.3kg with no equipment transfers leave a0.2kg candidate difference. Only independently evidenced air release of0.2kg with other fates evidenced absent closes this as leakage; recovery is not emission. If instead0.2kg has a documented non-air fate, air release is0kg. If that fate is unknown, retain0.2kg unexplained; do not infer air release.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all inventory rows | Specific identity/compatible unit per row; disclose unresolved UUID/support chains rather than claim publishability | Direct identity originals and actual material evidence |
| dq_complete | all processes | Complete actual-route inventory; zero-output activity/pending treatment traceable; supplier containment disjoint | Activity, boundary and mass balances |
| dq_fit | rental_output | Complete function, configuration, responsibility and time/place; compare compatible strata or explicit scenarios | Contract, design, geography and time records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_q | rental_output | Block unknown, nonpositive or nonfinite Q; 1 Item(s) must correspond to the declared one-vehicle 3600s object. Missing fault records alone do not prove availability. |  |
| v_inventory | all inventory rows | Check each flow type: P purchased-product B/Q expands once; T actual-treatment T/Q expands once with exclusive stages; E direct elementary E/Q never expands; D waste-dispatch D/Q is a handover ledger and never expands; H inherited already-expanded vector H/Q never expands again; reference output is excluded from the sum. Check protocol, unit, occurrence evidence, raw quantity and one attribution. Conserve asset equivalents, fuel carbon, refrigerants, supplier containment and residue treatment without double count. |  |
| v_scope | all processes | Report unresolved identity, classification, actual customer driving, unassessed assets/infrastructure, treatment-route and residue-coverage gaps. Shared pool must be known finite nonnegative; a positive pool requires complete finite nonnegative drivers and finite D>0 with d_j<=D; otherwise block, while zero pool bypasses D. Assets require finite N_a>0, R_a>0, C_k>0, f_k in [0,1] and sum of all drivers<=C_k; unknown/invalid values block. Unsupported automated algebra requires manual review rather than a complete pass. | ec-vehicle-lca-2020 |
| verify_nox_basis | nox | Reject combining NOx totals with their components. Keep unresolved any amount whose species or mass basis prevents conversion. | ec-vehicle-lca-2020 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | One-vehicle-hour rental service lifecycle for declared stratum |
| allowed_use | Use with matching configuration/responsibility/use/supplier boundary; retain original reference quantity |
| excluded_use | Unqualified modal ranking; financial leasing; hour-as-vehicle-km conversion; scientific or translation approval claims |
| required_metadata | All qualifiers, Q, asset phases, original supplier R, actual use, idle, exclusions, versions and originals |
| required_quality_disclosure | Identity/measurement gaps, manual-review scope, user-operation module, pending treatment, containment and scenario uncertainty |
| update_trigger | Changed configuration, use, powertrain, responsibility, lifetime, supplier or treatment evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 explanatory notes, 30 June 2025, PDF pp.396–399. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification, parent scope and exclusions only; no environmental coefficients. |
| ec-vehicle-lca-2020 | literature | European Commission; Ricardo, ifeu, E4tech. Determining the environmental impacts of conventional and alternatively fuelled vehicles through LCA. Final report issue 3, 13 July 2020, PDF pp.69–72 and302–305 (printed26–29 and259–262). https://climate.ec.europa.eu/document/download/799b37ba-7d91-484a-97e2-f0cb36dd57f0_en?filename=2020_study_main_report_en.pdf | Vehicle manufacture, maintenance, use energy/emissions and retirement lifecycle logic, functional comparability and study limitations. No numerical defaults, blanket infrastructure exclusions, recycling credits or rental-duration equivalence adopted. Q, allocation, stock and vector equations are explicit authored foreground accounting rules. |
