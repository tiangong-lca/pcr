---
status: candidate
content_maturity: authored_methodology
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-other-land-transport-equipment-without-operator
language: en-US
sync_with: pcr.zh-CN.md
---

# Leasing or rental services concerning other land transport equipment without operator


## 1. Scope and Applicability

This cross-provider category covers non-financial rental, leasing and hiring without a driver/operator of motorcycles, caravans and campers, buses and other public-transport-type passenger vehicles, other land transport equipment, and man- or animal-drawn passenger vehicles. Classify by the actual supplied equipment and function, not a brand, one bus model, or the lessee’s industry. Motorized, unpowered/towed and accommodation-function strata remain inside the category but cannot be pooled as functionally identical units. [un-cpc-2025]

Exclude operated passenger transport, financial leasing, bicycles and skis (CPC73240), cars/light vans, goods vehicles, rail vehicles, vessels and aircraft assigned to adjacent classes. An equipment rental is availability, not an operated transport or accommodation-night service. Maintenance sold as a separate product is not the rental output, but maintenance required for this rental belongs in its lifecycle inventory. Physical use does not disappear because the lessor employs no driver. [un-cpc-2025]

The EC vehicle source supports lifecycle-stage screening and utility/size stratification for its selected road vehicles, including buses/coaches. It does not validate motorcycle, camper accommodation, human or animal traction factors. Those functions remain eligible with configuration-specific primary inventory, separately documented towing/traction and accommodation auxiliaries. Missing animal rearing/feed/manure, camper cooking/heating/sanitation or other-equipment evidence is an explicit completeness gap, not zero and not an automatic exclusion. No category mass, lifetime, utilization, emission or recycling default is prescribed. [ec-vehicle-2020]


## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-other-land-transport-equipment-without-operator |
| classification_refs | CPC 3.0 73114; exact semantic scope proposed; acceptance separate |
| covered_products | All equipment/function strata stated in section1 across suppliers |
| excluded_products | Operated transport; financial leasing; bicycles/skis; adjacent equipment classes |
| representative_product | One specified equipment configuration supplied without operator for qualified availability |
| production_route | Acquire or lease equipment; prepare; hand over availability; collect actual use; maintain; return/reposition; refurbish; retire |
| market_state | Reusable operational equipment rental, with disclosed bundled duties and auxiliary functions |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide a specified compliant land transport equipment configuration without operator |
| How much | One availability service item =24 elapsed vehicle-hours; split fractional items exactly |
| How well | Contractually usable equipment; declared passenger/seating/accessibility, range/payload where relevant, propulsion and accommodation facilities; no equivalence across strata without evidence |
| How long or cycle | 24 elapsed hours per reference item; actual clipped interval ledger defines Q |
| reference_flow_link | rental_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Other land transport equipment rental availability, without operator, 24 elapsed vehicle-hours |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | equipment/function stratum; configuration and capacity; propulsion/towing/traction; accommodation facilities; supplier geography and technology; observation window and time zone; availability and outage evidence; actual distance and use profile; capital life and capacity phases; lifecycle horizon and future obligations; bundled maintenance and downstream ownership |

The verified count property does not verify the service flow or equate an arbitrary vehicle with24 hours. The24-hour service definition and collected Q establish that conversion; the reference service UUID remains unresolved. Preserve qualifiers in dataset metadata. A seat-hour, passenger-km, booking, payment, calendar day or overnight stay cannot replace Q.


## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| availability_basis | reference service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q=sum qualified promised duty-slot hours/24, linked to actual physical assets. One duty-slot promises one independently usable configured vehicle; split a multi-vehicle promise into identified slots. Union overlap within the same slot across original, substitute and spare assets: simultaneous handover/backup for one promise creates no second output. At each instant one physical asset can qualify at most one such slot; simultaneous incompatible commitments or double-booking block the affected Q until actual handover/availability evidence resolves them. Genuinely separate slots count separately only with independently supplied physical assets and qualified availability evidence. Clip to [window_start,window_end), count actual seconds/3600. Preserve time zone and daylight transitions; leap-day actual seconds count. Paid unused reserved availability counts if usable; suspended, failed, cancelled unperformed intervals do not. Q must be finite and positive; retain all associated original/substitute/spare/failed burdens when Q=0 and block normalization. |
| native_units | capital and purchased quantities | Configuration-specific property | Item(s); kg; MJ; h | Keep native counts, measured masses and service reference amounts distinct. No assumed equipment mass or useful life; density/moisture/energy conversions require measured original basis. kWh*3.6=MJ only for electricity energy. Vehicle-km and passenger-km require separate actual trip/occupancy denominators; do not convert Q through them. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Reusable equipment with full original manufacturing or inherited lifecycle evidence and prior-allocation state |
| starting_condition_role | foreground_collection_start |
| product_classification_scope | CPC 3.0 73114 |
| recursive_input_rule | A sub-rental of the same category is a purchased qualified availability service with its own original Q and supplier coverage; stop recursion at verified supplier inventory, never add its already included equipment/operation again |
| upstream_dataset_requirement | Exact equipment/material/energy/service configuration, original positive reference amount R, technology/geography/time and stage coverage; expand once after native attribution |
| disclosure | Report original assets, acquired-used history, boundaries of lessor/lessee/supplier, use/maintenance/EOL responsibilities, evidence gaps, exclusions and selected horizon |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_full | all equipment and auxiliary functions | Include extraction/manufacture of equipment and replacement components, depot/charging/support infrastructure, preparation/cleaning, booking administration, delivery/repositioning/return, actual lessee use including energy/non-fuel emissions, towing/animal traction where causally required, camper living auxiliaries, maintenance/refurbishment and final treatment. Third-party operation and customer-paid energy remain assigned once to the rental function with evidence. Ordinary personal diet and unrelated tourism purchases are not automatic rental inputs; necessary incremental activities need causal collection and specific cards. Do not inherit study-specific road/infrastructure omissions from EC. | `ec-vehicle-2020`; `ghg-product-2011` |
| boundary_horizon | all lifecycle horizons | Declare observed-period inventory, completed-full-life inventory or prospective-full-lifecycle inventory. Observed periods alone do not establish full lifecycle completeness. Allocate lifetime maintenance/replacement/retirement obligations over all responsible beneficiaries before matching their Q; do not dump retirement into the year it occurs. Future obligations require evidenced configuration-specific scenarios and uncertainty; unavailable obligations remain gaps. Actual treatment replaces prior scenario or reconciles one versioned delta. | `ec-vehicle-2020`; `ghg-product-2011` |
| boundary_atomic | all actual configurations | Cards below are concrete conditional candidates, not a universal complete bill. Evidence occurrence/absence per configuration. Any actual other fuel, refrigerant, cleaning chemical, tyre/brake/road wear compartment, camper greywater, motorcycle/caravan/cart retirement route, animal feed/manure/rearing or supplier residue outside covered vectors requires its own atomic card/protocol and unresolved identity/gap before claiming complete inventory. An unpowered cart can evidence absent fuel, never zero all burdens. | `ec-vehicle-2020`; `ghg-product-2011` |
## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assets | Fleet and supporting capital | required | Evidence actual scope/absence of each conditional flow | foreground | Native B; Q only at final normalization |
| operation | Actual equipment use and repositioning | required | Evidence actual scope/absence of each conditional flow | foreground | Native B; Q only at final normalization |
| maintenance | Preparation, maintenance and accommodation auxiliaries | required | Evidence actual scope/absence of each conditional flow | foreground | Native B; Q only at final normalization |
| endoflife | Waste dispatch and actual treatment | required | Evidence actual scope/absence of each conditional flow | foreground | Native B; Q only at final normalization |
| rental | Qualified rental availability | required | Evidence actual scope/absence of each conditional flow | foreground | Q |

### Process: Fleet and supporting capital (`assets`)

#### Inputs

##### Product flows

###### Motorcycle (`motorcycle`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Motorcycle
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase under capital_phase; no environmental vector inversion. Use original whole configuration reference, exclude replacement parts already inside its vector. Expand S*(B/R)/Q once; no further trip or passenger share.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Bus (`bus`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Bus
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase under capital_phase; no environmental vector inversion. Use original whole configuration reference, exclude replacement parts already inside its vector. Expand S*(B/R)/Q once; no further trip or passenger share.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Motorhome (`motorhome`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Motorhome
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase under capital_phase; no environmental vector inversion. Use original whole configuration reference, exclude replacement parts already inside its vector. Expand S*(B/R)/Q once; no further trip or passenger share.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Caravan trailer (`caravan`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Caravan trailer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase under capital_phase; no environmental vector inversion. Use original whole configuration reference, exclude replacement parts already inside its vector. Expand S*(B/R)/Q once; no further trip or passenger share.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Man-drawn passenger carriage (`handcart`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Man-drawn passenger carriage
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase under capital_phase; no environmental vector inversion. Use original whole configuration reference, exclude replacement parts already inside its vector. Expand S*(B/R)/Q once; no further trip or passenger share.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Horse-drawn passenger carriage (`horsecarriage`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Horse-drawn passenger carriage
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase under capital_phase; no environmental vector inversion. Use original whole configuration reference, exclude replacement parts already inside its vector. Expand S*(B/R)/Q once; no further trip or passenger share.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Rental depot building (`depot`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Rental depot building
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase under capital_phase; no environmental vector inversion. Use original whole configuration reference, exclude replacement parts already inside its vector. Expand S*(B/R)/Q once; no further trip or passenger share.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Electric vehicle charging station (`charger`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Electric vehicle charging station
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f_phase*d_target/C_phase under capital_phase; no environmental vector inversion. Use original whole configuration reference, exclude replacement parts already inside its vector. Expand S*(B/R)/Q once; no further trip or passenger share.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Actual equipment use and repositioning (`operation`)

#### Inputs

##### Product flows

###### Automotive diesel fuel (`diesel`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Automotive diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Motor gasoline (`gasoline`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Motor gasoline
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_gasoline)
  - Upper: max(H_gasoline)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for gasoline
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Propane (`propane`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Propane
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Compressed natural gas (`methane_fuel`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Compressed natural gas
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_methane_fuel)
  - Upper: max(H_methane_fuel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for methane_fuel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hydrogen (`hydrogen`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Hydrogen
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Alternating current (`electricity_use`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity_use)
  - Upper: max(H_electricity_use)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity_use
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Horse traction service (`horse_traction`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Horse traction service
- Flow property / unit: Configuration-specific service quantity / h
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Road towing service for a caravan trailer (`tow_service`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Road towing service for a caravan trailer
- Flow property / unit: Configuration-specific service quantity / vehicle-km
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### Carbon dioxide, fossil, to air (`co2_fossil`)

Mandatory quantity derivation: Direct attributable measured elementary B, or species-specific validated calculation from actual use, under emissions_balance; B/Q once without supplier expansion. Air releases exclude non-emitted recovered/dispatched mass and supplier-contained emissions.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2_fossil)
  - Upper: max(H_co2_fossil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2_fossil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Methane, to air (`ch4_air`)

Mandatory quantity derivation: Direct attributable measured elementary B, or species-specific validated calculation from actual use, under emissions_balance; B/Q once without supplier expansion. Air releases exclude non-emitted recovered/dispatched mass and supplier-contained emissions.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Methane, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ch4_air)
  - Upper: max(H_ch4_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ch4_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dinitrogen monoxide, to air (`n2o_air`)

Mandatory quantity derivation: Direct attributable measured elementary B, or species-specific validated calculation from actual use, under emissions_balance; B/Q once without supplier expansion. Air releases exclude non-emitted recovered/dispatched mass and supplier-contained emissions.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Dinitrogen monoxide, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Nitrogen oxides, to air (`nox_air`)

Mandatory quantity derivation: Direct attributable measured elementary B, or species-specific validated calculation from actual use, under emissions_balance; B/Q once without supplier expansion. Air releases exclude non-emitted recovered/dispatched mass and supplier-contained emissions. Use one reporting path in kg NO2 equivalent for this row.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Nitrogen oxides, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Particulate matter below 2.5 micrometres, to air (`pm25_air`)

Mandatory quantity derivation: Direct attributable measured elementary B, or species-specific validated calculation from actual use, under emissions_balance; B/Q once without supplier expansion. Air releases exclude non-emitted recovered/dispatched mass and supplier-contained emissions.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Particulate matter below 2.5 micrometres, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_operation`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pm25_air)
  - Upper: max(H_pm25_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pm25_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Preparation, maintenance and accommodation auxiliaries (`maintenance`)

#### Inputs

##### Product flows

###### Potable water (`water`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Potable water
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alternating current (`electricity_depot`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity_depot)
  - Upper: max(H_electricity_depot)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity_depot
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium alkylbenzene sulfonate detergent solution (`detergent`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Sodium alkylbenzene sulfonate detergent solution
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Lubricating oil (`lube`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Pneumatic rubber tyre (`tyre`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Pneumatic rubber tyre
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### NMC622/graphite lithium-ion traction battery pack (`li_battery`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Conditional candidate only for an evidenced NMC622 cathode (LiNi0.6Mn0.2Co0.2O2) with graphite anode and the exact complete traction-pack configuration. Native kg and supplier R must both describe that complete pack including cells/modules, casing, battery-management electronics and installed pack cooling hardware; document any supplier exclusions and supply those components through separately matched atomic cards. A kg-cell or kg-active-material dataset cannot substitute for kg-pack without evidenced component quantities and separately closed boundaries. No chemistry, prevalence or recycling factor is assumed. Other chemistries/configurations remain in the category through separately identified exact cards or disclosed gaps. Exclude any replacement already inside the original vehicle or repair supplier vector.

- Selected flow: NMC622/graphite lithium-ion traction battery pack
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Lead-acid starter battery (`lead_battery`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Lead-acid starter battery
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### 1,1,1,2-Tetrafluoroethane refrigerant (`r134a_supply`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

###### Bus mechanical repair service (`repair`)

Mandatory quantity derivation: Collect native quantity, stock/prior-posting conversion and causal disjoint attribution to B under purchase_balance. Already attributed quantities bypass shares. Use positive unit-compatible original supplier R; expand S*(B/R)/Q once; never feed expanded I back as native B.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Bus mechanical repair service
- Flow property / unit: Configuration-specific service quantity / h
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### 1,1,1,2-Tetrafluoroethane, to air (`r134a_air`)

Mandatory quantity derivation: Direct attributable measured R134a air release B under refrigerant_balance; B/Q once without supplier expansion. Air releases exclude non-emitted recovered/dispatched mass and supplier-contained emissions.

Original collection and normalization context: per reference flow


Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Derived native exchange quantity per reference flow
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_maintenance`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

### Process: Waste dispatch and actual treatment (`endoflife`)

#### Inputs

##### Product flows

###### Mechanical recycling service for discarded pneumatic rubber tyres (`treat_tyre`)

Only if this exact actual receiving route and compatible waste are evidenced; this is a conditional candidate, never a default for another route or pending dispatch.

- Selected flow: Mechanical recycling service for discarded pneumatic rubber tyres
- Flow property / unit: Mass / kg
- Amount rule: Native B=actually treated compatible waste mass, allocated to responsible service beneficiaries under horizon rule, not dispatch D or assumed recovery. Require positive original supplier R in kg waste treated; expand S*(B/R)/Q once; exclude treatment already in other supplier vectors.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endoflife`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_tyre)
  - Upper: max(H_treat_tyre)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_tyre
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Re-refining service for used lubricating oil (`treat_oil`)

Only if this exact actual receiving route and compatible waste are evidenced; this is a conditional candidate, never a default for another route or pending dispatch.

- Selected flow: Re-refining service for used lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Native B=actually treated compatible waste mass, allocated to responsible service beneficiaries under horizon rule, not dispatch D or assumed recovery. Require positive original supplier R in kg waste treated; expand S*(B/R)/Q once; exclude treatment already in other supplier vectors.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endoflife`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_oil)
  - Upper: max(H_treat_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Disassembly and hydrometallurgical recycling service for discarded NMC622/graphite traction battery packs (`treat_li`)

Only if the actual receiver accepts the evidenced NMC622/graphite complete-pack configuration and the supplier R is kg of that same pack in its actual received state. The declared service boundary covers safe deactivation, pack disassembly/pretreatment, hydrometallurgy and downstream treatment of its actual residues, including excluded casing/electronics/cooling or electrolyte fractions as applicable. Supplier exclusions require separately evidenced atomic treatment cards or explicit gaps. A supplier vector for another chemistry or kg-cell/kg-black-mass feed cannot replace kg-pack treatment: explicitly weigh and split pretreatment outputs, use matched additional cards/references and close all residues first. No pending dispatch is assumed treated and no automatic recycling credit is given.

- Selected flow: Disassembly and hydrometallurgical recycling service for discarded NMC622/graphite traction battery packs
- Flow property / unit: Mass / kg
- Amount rule: Native B=actually treated compatible waste mass, allocated to responsible service beneficiaries under horizon rule, not dispatch D or assumed recovery. Require positive original supplier R in kg waste treated; expand S*(B/R)/Q once; exclude treatment already in other supplier vectors.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endoflife`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_li)
  - Upper: max(H_treat_li)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_li
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lead smelting recycling service for discarded lead-acid batteries (`treat_lead`)

Only if this exact actual receiving route and compatible waste are evidenced; this is a conditional candidate, never a default for another route or pending dispatch.

- Selected flow: Lead smelting recycling service for discarded lead-acid batteries
- Flow property / unit: Mass / kg
- Amount rule: Native B=actually treated compatible waste mass, allocated to responsible service beneficiaries under horizon rule, not dispatch D or assumed recovery. Require positive original supplier R in kg waste treated; expand S*(B/R)/Q once; exclude treatment already in other supplier vectors.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endoflife`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_lead)
  - Upper: max(H_treat_lead)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_lead
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aerobic wastewater treatment service for motorhome toilet sewage (`treat_sewage`)

Only if this exact actual receiving route and compatible waste are evidenced; this is a conditional candidate, never a default for another route or pending dispatch.

- Selected flow: Aerobic wastewater treatment service for motorhome toilet sewage
- Flow property / unit: Mass / kg
- Amount rule: Native B=actually treated compatible waste mass, allocated to responsible service beneficiaries under horizon rule, not dispatch D or assumed recovery. Require positive original supplier R in kg waste treated; expand S*(B/R)/Q once; exclude treatment already in other supplier vectors.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endoflife`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_sewage)
  - Upper: max(H_treat_sewage)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_sewage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Thermal destruction service for recovered 1,1,1,2-tetrafluoroethane (`treat_r134a`)

Only if this exact actual receiving route and compatible waste are evidenced; this is a conditional candidate, never a default for another route or pending dispatch.

- Selected flow: Thermal destruction service for recovered 1,1,1,2-tetrafluoroethane
- Flow property / unit: Mass / kg
- Amount rule: Native B=actually treated compatible waste mass, allocated to responsible service beneficiaries under horizon rule, not dispatch D or assumed recovery. Require positive original supplier R in kg waste treated; expand S*(B/R)/Q once; exclude treatment already in other supplier vectors.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endoflife`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_r134a)
  - Upper: max(H_treat_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Metal shredding and separation service for depolluted bus bodies (`treat_bus`)

Only if this exact actual receiving route and compatible waste are evidenced; this is a conditional candidate, never a default for another route or pending dispatch.

- Selected flow: Metal shredding and separation service for depolluted bus bodies
- Flow property / unit: Mass / kg
- Amount rule: Native B=actually treated compatible waste mass, allocated to responsible service beneficiaries under horizon rule, not dispatch D or assumed recovery. Require positive original supplier R in kg waste treated; expand S*(B/R)/Q once; exclude treatment already in other supplier vectors.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endoflife`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_treat_bus)
  - Upper: max(H_treat_bus)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for treat_bus
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Discarded pneumatic rubber tyre (`waste_tyre`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Discarded pneumatic rubber tyre
- Flow property / unit: Mass / kg
- Amount rule: Measured disjoint dispatch mass D for this exact waste; reconcile generation and temporary stock separately. D/Q is a dispatch ledger only, no supplier expansion or inferred treatment. Retain transfer evidence even if treatment is pending.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endoflife`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_tyre)
  - Upper: max(H_waste_tyre)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_tyre
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Used lubricating oil (`waste_oil`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Used lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Measured disjoint dispatch mass D for this exact waste; reconcile generation and temporary stock separately. D/Q is a dispatch ledger only, no supplier expansion or inferred treatment. Retain transfer evidence even if treatment is pending.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endoflife`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_oil)
  - Upper: max(H_waste_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded NMC622/graphite lithium-ion traction battery pack (`waste_li`)

Only for the same evidenced NMC622/graphite pack chemistry/configuration, with measured actual dispatched pack mass and a declared state of discharge, depollution and disassembly. State which cells/modules, casing, electronics, cooling hardware and electrolyte remain in that dispatched mass. Removed components or electrolyte are separate actual waste streams/cards, never part of the pack mass again. Do not map another chemistry or a cell/black-mass fraction to this complete-pack waste identity; retain the unmatched boundary as a gap.

- Selected flow: Discarded NMC622/graphite lithium-ion traction battery pack
- Flow property / unit: Mass / kg
- Amount rule: Measured disjoint dispatch mass D for this exact waste; reconcile generation and temporary stock separately. D/Q is a dispatch ledger only, no supplier expansion or inferred treatment. Retain transfer evidence even if treatment is pending.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endoflife`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_li)
  - Upper: max(H_waste_li)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_li
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded lead-acid starter battery (`waste_lead`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Discarded lead-acid starter battery
- Flow property / unit: Mass / kg
- Amount rule: Measured disjoint dispatch mass D for this exact waste; reconcile generation and temporary stock separately. D/Q is a dispatch ledger only, no supplier expansion or inferred treatment. Retain transfer evidence even if treatment is pending.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endoflife`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_lead)
  - Upper: max(H_waste_lead)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_lead
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Motorhome toilet sewage (`waste_sewage`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Motorhome toilet sewage
- Flow property / unit: Mass / kg
- Amount rule: Measured disjoint dispatch mass D for this exact waste; reconcile generation and temporary stock separately. D/Q is a dispatch ledger only, no supplier expansion or inferred treatment. Retain transfer evidence even if treatment is pending.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endoflife`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_sewage)
  - Upper: max(H_waste_sewage)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_sewage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered 1,1,1,2-tetrafluoroethane for external treatment (`waste_r134a`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Recovered 1,1,1,2-tetrafluoroethane for external treatment
- Flow property / unit: Mass / kg
- Amount rule: Measured disjoint dispatch mass D for this exact waste; reconcile generation and temporary stock separately. D/Q is a dispatch ledger only, no supplier expansion or inferred treatment. Retain transfer evidence even if treatment is pending.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endoflife`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_r134a)
  - Upper: max(H_waste_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Depolluted end-of-life bus body (`waste_bus`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Depolluted end-of-life bus body
- Flow property / unit: Mass / kg
- Amount rule: Measured disjoint dispatch mass D for this exact waste; reconcile generation and temporary stock separately. D/Q is a dispatch ledger only, no supplier expansion or inferred treatment. Retain transfer evidence even if treatment is pending.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_endoflife`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_bus)
  - Upper: max(H_waste_bus)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_bus
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Qualified rental availability (`rental`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Other land transport equipment rental availability, without operator, 24 elapsed vehicle-hours (`rental_output`)

Only when this exact configuration/flow occurs; retain occurrence or absence evidence.

- Selected flow: Other land transport equipment rental availability, without operator, 24 elapsed vehicle-hours
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_rental`
- Sources: `ec-vehicle-2020`; `ghg-product-2011`

##### Waste flows

##### Elementary flows


## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_native | shared native quantities | Subdivide direct quantities before shared attribution. Shared pool B_pool has complete finite nonnegative drivers for every beneficiary including idle, failed preparation and other services; target<=sum drivers. If pool=0 bypass division and retain absence proof; positive pool needs positive complete denominator. Apply target/sum once; direct/already attributed B bypass it. Rent, asset price and deposit are not universal physical drivers. | `ghg-product-2011` |
| capital_phase | capital stock phases | For one original asset quantity N0>0 and supplier reference R>0, freeze phase-opening remaining burden fraction f in[0,1] and remaining evidenced capacity C>0 together. Native B_target=N0*f*d_target/C. All current-phase target/other/idle drivers are finite nonnegative and disjoint with sum<=C; freeze original N0/configuration. Residual fraction at retirement=f-sum_current_phase(B/N0), not f minus whole-history postings. Reconcile previous phases separately so prior+current+residual=N0. A revised life either restates all versions consistently or opens a conserved residual phase with both f and C reset together. At retirement post the conserved residual once to an idle/retirement responsibility pool and allocate it to all responsible lifecycle beneficiaries using complete evidenced drivers before their Q; missing drivers leave a gap, never discard the residual or buy the original asset again. Do not divide a supplier environmental vector by footprint or equipment count to invent N0. | `ghg-product-2011` |
| allocation_functions | joint rental functions | Keep motorized/unpowered and transport/accommodation functions qualified. For combined camper rental report a joint defined availability bundle; if separate results are required, subdivide metered cooking/heating/propulsion and only then justify physical shared drivers, preserving full burden. Purchased traction/repair/sub-rental vectors are mutually exclusive with owned activity components they cover. No automatic avoided-production, recycling or resale credit; separately disclose any independently evidenced alternative method. | `ghg-product-2011` |
## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_assets | assets | capital | Original asset and capacity phase ledger | asset/configuration_id; N0; original size/reference R; phase_id; prior postings; f; C; start/end; all beneficiary/idle driver records | Obtain supplier manufacture/build dataset and original quantity; inspect used-asset history; freeze phase residual and capacity together; meter/record asset occupancy or relevant capacity by disjoint duty Mandatory derivation and reconciliation before delivery: N0*f*d/C once; current-phase residual separate from historic reconciliation Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); configuration capacity-h | At acquisition, phase revision and retirement | All historic/current phases and remaining obligations | Fleet, depot and charging infrastructure | per reference flow | Original supplier references; capacity proof; phased conservation ledger |
| cp_operation | operation | actual_use | Trip, energy, traction and species record | asset/trip/contract_id; route; km; energy meters; fuel lot opening/receipt/closing/return/loss; prior-posting state; towing/traction scope; exhaust species and carbon fate Separate NO and NO2 masses or aggregate NOx, original reporting basis, units, covered interval and conversion evidence. | Reconcile handover/return and telematics with lessee invoices/meters; separate propulsion/hotel/repositioning; inspect supplier-contained traction inventory; collect actual exhaust data or applicable validated species method Mandatory derivation and reconciliation before delivery: purchase_balance and emissions_balance; vehicle distance is not passenger distance; direct B bypasses sharing Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. Report NOx as kg NO2 equivalent. For separate NO and NO2 on the same boundary use kg NO × 46/30 + kg NO2. Alternatively multiply NOx reported as kg N by 46/14. Ratios use nominal molar masses. Use amounts already expressed as NO2 equivalents directly. Exclude N2O. | kg; MJ; km; h; kgC | Per trip and lot; reconcile observation window | Actual period plus explicitly tagged prospective use | Lessor/lessee/subcontractor actual activity | per reference flow | Meters, logs, supplier scope, fuel composition and carbon/species balance; absence proof for unpowered routes |
| cp_maintenance | maintenance | consumables | Work order and three-boundary refrigerant ledger | work_id; exact component/chemical; consumed child quantity; lot prior-posting; stock movements; equipment opening/closing charge; recovery; direct external charge; air release; facility pool/all drivers ; battery cathode/anode chemistry; complete-pack/cell/active-material basis; pack mass; casing/modules/BMS/cooling inclusion; supplier original R and exclusions | Measure consumed parts/chemicals/water/electricity; reconcile supplier repair scope; separately inspect unused cylinder stock, installed charge and recovered gas; collect future maintenance obligations ; match NMC622/graphite complete-pack supplier basis and scope before li_battery selection; separately card other chemistries or missing pack components Mandatory derivation and reconciliation before delivery: Post unposted consumption/irreversible loss once; paired transfers cancel; direct B or complete disjoint shared drivers Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; MJ; h | Per job/charge; period stock reconciliation | Actual maintenance and labelled future replacement scenarios | Equipment and depot; camper auxiliary equipment | per reference flow | Purchase/stock/work orders; chemistry/configuration; leak and recovery certificates; supplier exclusions ; manufacturer chemistry/configuration evidence and pack mass/component boundary reconciliation |
| cp_endoflife | endoflife | waste_treatment | Dispatch, storage, receiving-treatment and lifecycle obligation ledger | waste/lot_id; generated G; opening/closing storage; measured dispatch D; receiving event; actual treated T; process configuration; residues; responsible beneficiaries; prior scenario version ; battery cathode/anode chemistry; pack/cell/black-mass basis; discharged/depolluted/disassembled state; included casing/electronics/cooling/electrolyte; actual supplier feed R | Weigh dispatch independently of storage balance; retain transfer proof without requiring completed treatment; request actual receiving/treatment records and downstream residue coverage; identify horizon allocation and scenario replacement ; match waste_li and treat_li NMC622/graphite chemistry and actual complete-pack boundaries; weigh split components and separately close pretreatment/residue routes before using cell/black-mass suppliers Mandatory derivation and reconciliation before delivery: Storage_open+G+in=D+storage_close+out_other; T separate; scenario replaces, never adds to actual; allocate lifetime obligation before /Q Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg | Each dispatch and later treatment event | Generation/storage/dispatch/treatment dates independently | All waste holders and actual receivers | per reference flow | Weighbridge/transfer/receiving certificates; pending gaps; treatment supplier scope/residues and no duplicate treatment ; receiving chemistry/configuration acceptance, matching pack/cell feed-unit evidence and complete casing/electronics/electrolyte/residue coverage |
| cp_rental | rental | reference | Contractual availability interval ledger | physical_asset_id; contract_id; promised_duty_slot_id; promised vehicle quantity split into slots; original/substitute/spare linkage; actual handover/return and usable start/end UTC/local offset; outages; cancellations; double-booking conflicts; window boundaries; Q | Verify one independently usable vehicle per promised slot; link every interval to actual assets and substitutions; union qualified intervals by duty-slot across substitute/spare assets, clip half-open window; reconcile physical asset exclusivity across all slots; resolve conflicting bookings from actual handover/availability evidence before computing Q | s; h; Item(s) | Per contract and outage; period close | Exact observed window; no assumed365-day year | All supplied assets including no-use availability | Q=sum(duty-slot union qualified seconds)/(3600*24); each slot counts at most once at an instant and each physical asset qualifies at most one slot at an instant; genuinely separate supplied assets/slots count separately; unresolved incompatible booking blocks affected Q; all substitute/spare/failed/idle burdens retained; positive finite Q required | Signed contract slot/quantity and handover/return links; substitute/spare chronology; usable-condition and outage evidence; cross-slot physical-capacity/exclusivity reconciliation; resolved conflicts |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_typed | all inventory | I_Q=sum_p S_p*(B_p/R_p)/Q +sum_t S_t*(B_t/R_t)/Q +E_direct/Q +I_inherited/Q. Purchased products p and actual owned-treatment suppliers t are disjoint; E_direct is a directly collected elementary vector without supplier expansion; I_inherited is an already-expanded unnormalised vector with declared basis and no second supplier expansion. If inherited per-Q, retain without /Q. Reference output is excluded; waste dispatch D/Q is a separate ledger. B is never the environmental vector I. | Native B; original supplier S and R>0; positive Q; direct E; inherited basis | Typed normalized inventory I_Q and separate waste ledger | ghg-product-2011; ec-vehicle-2020 |
| purchase_balance | fuels and consumables | For each lot separate opening/receipts/closing/unused returns, actual consumption and irreversible unused loss/discard. Upstream newly posted B covers previously unposted consumed child quantity plus previously unposted irreversible loss, not the whole receipt or already-posted opening lots. Retain unposted unused remainder through transfers. A net supply deducting unused returns cannot also credit those returns. Burned mass excludes non-burned waste/loss; supplier-contained components are not posted again. | Lot masses; prior-posting flags; conversion and all beneficiary drivers | Unexpanded attributable native B; separate burned and waste masses | ghg-product-2011; ec-vehicle-2020 |
| emissions_balance | actual operation | Use actual species-specific exhaust/wear records or an applicable validated method, never generic zero. Carbon CO2=(C_oxidized_to_CO2-C_captured_as_C)*44/12 only with kgC-compatible fate ledger; CH4, CO, other carbon and residuals are separately reconciled and excluded from C_oxidized_to_CO2. Complete oxidation needs evidence and cannot coexist with extra carbon-bearing exhaust without reconciliation. Measured net exhaust has no second capture subtraction. Report fossil/biogenic separately. | Fuel burned; species/carbon fate; actual exhaust or method applicability | Direct elementary B; not supplier-expanded | ghg-product-2011; ec-vehicle-2020 |
| refrigerant_balance | R134a | Keep unused cylinder stock, installed equipment charge and recovered gas in separate mass balances with paired commissioning/retirement/internal transfers. Direct external charge enters equipment without a false cylinder receipt. Partial lot consumption retains prior-posting state; recovered prior-posted transfer is not new virgin supply. Equipment opening+new charge+recovered recharge+charged-equipment in=closing+recovery+charged-equipment out+measured air loss+other evidenced non-air exit. Unexplained residual stays a gap, not air. Upstream unposted irreversible stock discard is included; recovered waste and air are disjoint. | Three ledgers; chemistry; transfers; lot posting; measured air loss | Newly posted supply B, direct air B and non-air waste D separately | ghg-product-2011; ec-vehicle-2020 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

Synthetic dimensional/conservation checks, not empirical defaults: (1) two same-asset usable intervals [0h,30h) and [20h,50h), clipped at48h, yield union48h, Q=2 items, not60/24; a separate failed6h job adds burden but no Q. (2) Original2 buses with prior allocation0.8 bus-equivalents leave f=0.6. Revised remaining two-bus usable phase200h each gives C=400 bus-h. Target3 days*2 buses*24h=144 bus-h yields B=2*0.6*144/400=0.432 buses; other136 bus-h yields0.408, current idle20 bus-h yields0.06. Current-phase postings0.9, residual at retirement1.2-0.9=0.3 bus-equivalents;0.8+0.9+0.3=2. Keep f/C fixed for this phase; S referenced to original2 buses is multiplied by B/2, not by attributed vehicle-hours again. (3) Native attributable18MJ with supplier R=6MJ and vector S=12kg CO2, Q=3 produces12kg CO2 per item:12*(18/6)/3. A separate direct0.9kg CH4 becomes0.3kg/item without supplier expansion. Dispatch8kg, actual treatment5kg leaves3kg pending, not13kg treatment. Substitution/dual-booking check: one promised slot S over[0h,30h) has original A over[0h,18h) and substitute B over[12h,30h). The overlapping6h handover/spare period is one slot; assign A to S over[0h,12h) and B over[12h,30h), giving Q_S=30/24=1.25, not36/24. A claim that A simultaneously supplies slot T over[0h,12h) is incompatible and blocks affected Q pending resolution. If a separately supplied compliant asset C actually supplies T for12h, Q_T=12/24=0.5 and total Q=1.75; retain the full actual A/B/C and spare burdens without creating extra output for the substitution overlap.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | every selected row and reference | UUID unresolved does not permit substitution; inspect actual official object, bilingual names, type/state and full property/unit chain before selection | Direct source object and integrity receipt; unresolved manifest list |
| dq_complete | all function strata and horizons | Every actual exchange is atomic with owning protocol; conditional absence is evidenced; unknown future treatment or uncovered animal/camper activity is a gap with sensitivity, never0 | Configuration records; supplier scope; horizon ledger; pending register |
| dq_consistency | all native B and vectors | Native quantity, driver, original reference, supplier expansion and normalization are distinct; original whole-asset reference and phase conservation checked; same scope/language fields | Typed calculation ledger, dimensional examples, independent source applicability and uncertainty |


## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_q | reference output and Q | Require finite Q>0 from qualified duty-slot availability linked to actual assets. Enforce one count per promised slot through substitute/spare overlap and at most one independently usable promised slot per physical asset at an instant; resolve incompatible double-booking before Q. Count genuinely independent supplied slots separately. Retain substitution/spare/zero-output burdens and avoid implied passenger service. |  |
| validate_ownership | all protocols and suppliers | Check every cp_* exists under its owning process; supplier coverage versus own components is disjoint; waste dispatch proof does not require treatment proof; actual treatment needs its own proof. |  |
| validate_typed | all quantity paths | Check capital N0/f/C/d/R domains and current-phase conservation, positive supplier references, only one attribution and /Q, elementary/inherited exceptions, lot prior-posting and three refrigerant boundaries. |  |
| validate_evidence | all data packages | Check actual function strata, actual-use and full-lifecycle horizon completeness; unresolved service/row UUIDs and animal/camper or alternative-route gaps prohibit a complete validated dataset claim. Unsupported finite algebra remains manual review. Candidate authorship is not scientific approval, publication or verified translation review. |  |
| verify_nox_basis | nox_air | Reject combining NOx totals with their components. Keep unresolved any amount whose species or mass basis prevents conversion. |  |
## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Qualified equipment rental availability by configuration and horizon |
| allowed_use | Attributional rental inventory with explicitly qualified actual-use/lifecycle coverage and uncertainty |
| excluded_use | Unqualified cross-stratum ranking; transport/occupancy outcome; claim of publication/approval; complete result with unresolved material gaps |
| required_metadata | Reference qualifiers; exact Q and interval basis; scope/horizon; original asset and supplier references; identity status; phase/lot/scenario versions; direct versus expanded ownership |
| required_quality_disclosure | Measured/estimated/prospective shares; uncertainty; missing routes/function strata; unresolved UUIDs; manual-review relationships; exclusions |
| update_trigger | Configuration/propulsion/accommodation change, life revision, source/identity repair, actual treatment replacing scenario or materially changed use |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD. CPC Version3.0 Explanatory Notes,30June2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | PDF397–398; parent7311 and73114 inclusions/exclusions with adjacent-class context. Classification only; no quantities. |
| ghg-product-2011 | standard | WRI/WBCSD. Product Life Cycle Accounting and Reporting Standard,2011. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | PDF29–31,33,38,44,64–65: function/reference unit, services, lifecycle profile/disclosure and physical allocation principles. GHG-only method support; not all-impact LCA certification, no category default. Detailed accounting equations are authored collection rules. |
| ec-vehicle-2020 | official_guidance | European Commission/Ricardo. Determining the environmental impacts of conventional and alternatively fuelled vehicles through LCA,Final report Issue3,13July2020. https://climate.ec.europa.eu/document/download/799b37ba-7d91-484a-97e2-f0cb36dd57f0_en?filename=2020_study_main_report_en.pdf | PDF69–72,302–305: selected road-vehicle scope, utility, manufacture/use/maintenance/EOL and source-specific infrastructure omissions. Supports bounded screening, not rental Q, motorcycle/camper/animal factors or default masses/lifetimes/credits. |
