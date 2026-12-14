---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-railroad-vehicles-without-operator
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Commercial railroad vehicle rental without operator

## 1. Scope and Applicability

This category covers rental and non-financial leasing of commercial railroad vehicles without an operator across brands: locomotives, passenger and freight rolling stock, subway cars, light rail equipment and streetcars, powered and unpowered. Bundled maintenance, repair, insurance, damage waivers and warranties are included when actually part of the contract. Financing leases, transport sold with equipment and operator, and separately sold repair are excluded from the reference output. They may still supply attributable lifecycle inputs. Rental duration does not determine classification. Source: `un-cpc3-2025`.

Build a separate stratum for each functionally compatible vehicle/configuration and lease duty. Declare vehicle versus fixed trainset, number of vehicles, passenger/freight duty, traction technology, gauge, capacity, operating geography and condition. Locomotives, wagons and motor/trailer cars are not interchangeable output items. An inseparable trainset is disaggregated by its evidenced vehicle roster; reporting a trainset-hour requires the explicit vehicle count and composition. No universal mass, occupancy, useful life, mileage, energy intensity, recovery rate or zero-emission factor is prescribed. Hydrogen, battery, dual-mode and other real configurations remain covered; obtain their exact additional atomic cards and supplier evidence before completeness can be claimed.

Declare one horizon: observed-period lifecycle share, completed full life, or prospective full lifecycle. A period inventory retains allocated manufacture and responsible future maintenance/refurbishment/end-of-life obligations; it is not a claim that all future work has occurred. For prospective work document configuration, geography, remaining life/capacity, frequency and route evidence with uncertainty. Completed-life claims reconcile the full original stock and every period. Missing future evidence blocks a complete lifecycle claim; keep a bounded scenario/gap instead of assigning zero. Actual later treatment replaces its scenario or posts a versioned reconciliation delta, never adds a second full burden.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-railroad-vehicles-without-operator |
| classification_refs | CPC 3.0:73113 |
| covered_products | Commercial locomotive/rolling-stock/subway/light-rail/streetcar rental, powered/unpowered, passenger/freight, all providers. |
| excluded_products | Financial leasing; rail transport with operator; separately sold repair as reference output. |
| representative_product | One declared compatible rail vehicle availability-hour; no branded train represents the category. |
| production_route | Acquire/manufacture stock → deliver availability → maintain and actually use → return/refurbish → evidenced end of life. |
| market_state | Contractually usable commercial rail vehicle with recorded condition and responsibility split. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Maintained contractual availability of a specified compatible railroad vehicle without an operator. |
| How much | 1 service item, defined as one vehicle for one elapsed hour; Q is the collected count of those service items. |
| How well | Contract duty, gauge/traction and capacity compatible; delivered acceptance and suspension records verify maintained usability. |
| How long or cycle | 3600 elapsed seconds per item; UTC half-open [start,end) intervals clipped to declared observation window. Calendar/leap days use actual elapsed seconds; no assumed 365-day or month conversion. |
| reference_flow_link | reference_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Rail vehicle rental availability service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | vehicle configuration and roster; passenger or freight duty; powered or unpowered traction; gauge and capacity; contract quality and acceptance; bundled responsibilities; actual use and infrastructure ownership; geography and observation window; lifecycle horizon and capacity evidence; supplier boundary and recycling method |

The verified count support does not establish the service identity or a universal time conversion. One Item(s) is this expressly defined service output only. Declare every qualifier in the foreground package. Neither passenger-km nor tonne-km nor rent is Q. Zero current use may deliver positive availability. Unknown or nonpositive Q prevents normalization; zero-current-output pools remain in the ledger and are not zero-burden datasets.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| availability_count | reference output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q=sum unioned accepted vehicle seconds/3600 per service item. Trainset count and vehicle count must reconcile; no passenger-distance conversion. |
| electricity_conversion | electricity cards | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | MJ=3.6*kWh; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`. Import/export and supplier loss boundary explicit, no grid factor inferred. |
| typed_native | all inventory | matching native quantity | card unit | Convert raw data to native units, attribute once, then B/Q once. Capital and service counts are never obtained by inverting an environmental vector. Volume-to-mass requires measured density/configuration; no inferred machine mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original vehicle configuration, asset ownership and prior posting state; neither a free used vehicle nor zero-burden depot is assumed. |
| starting_condition_role | Lifecycle attribution starting condition for rental availability, including asset stock and future obligations. |
| product_classification_scope | CPC 3.0:73113 |
| recursive_input_rule | A same-category sublease is one purchased availability service with verified scope and reference; expand once and exclude overlapping owned vehicle stock/use. |
| upstream_dataset_requirement | Supplier vectors must specify original configuration, reference R, geography, life stages and cutoffs. Manufacture-only stock, use and treatment are disjoint; a complete supplier lifecycle vector replaces its covered components. |
| disclosure | Report horizon, lease/user/maintainer responsibility matrix, infrastructure allocation, supplier inclusions, data gaps and scenarios. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_lifecycle | Declare one horizon: observed-period lifecycle share, completed full life, or prospective full lifecycle. A period inventory retains allocated manufacture and responsible future maintenance/refurbishment/end-of-life obligations; it is not a claim that all future work has occurred. For prospective work document configuration, geography, remaining life/capacity, frequency and route evidence with uncertainty. Completed-life claims reconcile the full original stock and every period. Missing future evidence blocks a complete lifecycle claim; keep a bounded scenario/gap instead of assigning zero. Actual later treatment replaces its scenario or posts a versioned reconciliation delta, never adds a second full burden. | `ghg-product-2011` |
| boundary_use | Include manufacture/refurbishment capital, depot and attributable administration, delivery/repositioning, traction and auxiliaries used by lessee, actual maintenance and end-of-life. Missing operator data is a gap, not an exemption. Freight wagon traction, powered passenger climate loads and depot idle burdens remain attributable. Rail track/station/electrification allocations use actual use and evidenced infrastructure datasets; absent evidence is an explicit gap. Independent passenger/cargo production, unrelated travel and financial principal are outside this service; document required incremental participant activity. | `ghg-product-2011`; `unife-rolling-stock-eol-2025` |
| boundary_atomic | These cards are explicit conditional candidates, not an exhaustive universal recipe. Reconcile every actual BOM, purchase, waste and emission; add concrete exact cards for any real omitted chemistry/configuration, including hydrogen/battery auxiliaries, coatings, brake wear fractions and non-listed retirement vehicles. No conditional absence without evidence, no bundle, no implicit zero. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| asset | Vehicle and enabling capital | required | Attributable actual or responsible lifecycle share; route-specific rows conditional. | Native inventory owner | Q |
| rental | Rental delivery and administration | required | Attributable actual or responsible lifecycle share; route-specific rows conditional. | Native inventory owner | Q |
| use | Actual assigned vehicle use | required | Attributable actual or responsible lifecycle share; route-specific rows conditional. | Native inventory owner | Q |
| maint | Maintenance and refurbishment | required | Attributable actual or responsible lifecycle share; route-specific rows conditional. | Native inventory owner | Q |
| eol | End-of-life and waste treatment | required | Attributable actual or responsible lifecycle share; route-specific rows conditional. | Native inventory owner | Q |

### Process: Vehicle and enabling capital (`asset`)

#### Inputs

##### Product flows

###### Electric locomotive (`electric_loco`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Electric locomotive
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f*d/C in original asset Item(s), with finite N0>0, 0<=f<=1, C>0 and 0<=d<=C. Original configuration supplier vector V has R>0 Item(s); expand I=B*V/(Q*R) once. Original asset size, not leased fraction, defines V/R. No second trip/availability share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Diesel locomotive (`diesel_loco`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Diesel locomotive
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f*d/C in original asset Item(s), with finite N0>0, 0<=f<=1, C>0 and 0<=d<=C. Original configuration supplier vector V has R>0 Item(s); expand I=B*V/(Q*R) once. Original asset size, not leased fraction, defines V/R. No second trip/availability share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_loco)
  - Upper: max(H_diesel_loco)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_loco
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel passenger railcar (`diesel_railcar`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Diesel passenger railcar
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f*d/C in original asset Item(s), with finite N0>0, 0<=f<=1, C>0 and 0<=d<=C. Original configuration supplier vector V has R>0 Item(s); expand I=B*V/(Q*R) once. Original asset size, not leased fraction, defines V/R. No second trip/availability share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_railcar)
  - Upper: max(H_diesel_railcar)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_railcar
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Electric passenger railcar (`electric_railcar`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Electric passenger railcar
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f*d/C in original asset Item(s), with finite N0>0, 0<=f<=1, C>0 and 0<=d<=C. Original configuration supplier vector V has R>0 Item(s); expand I=B*V/(Q*R) once. Original asset size, not leased fraction, defines V/R. No second trip/availability share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Unpowered railway passenger coach (`passenger_coach`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Unpowered railway passenger coach
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f*d/C in original asset Item(s), with finite N0>0, 0<=f<=1, C>0 and 0<=d<=C. Original configuration supplier vector V has R>0 Item(s); expand I=B*V/(Q*R) once. Original asset size, not leased fraction, defines V/R. No second trip/availability share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Unpowered railway freight wagon (`freight_wagon`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Unpowered railway freight wagon
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f*d/C in original asset Item(s), with finite N0>0, 0<=f<=1, C>0 and 0<=d<=C. Original configuration supplier vector V has R>0 Item(s); expand I=B*V/(Q*R) once. Original asset size, not leased fraction, defines V/R. No second trip/availability share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Subway motor car (`subway_car`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Subway motor car
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f*d/C in original asset Item(s), with finite N0>0, 0<=f<=1, C>0 and 0<=d<=C. Original configuration supplier vector V has R>0 Item(s); expand I=B*V/(Q*R) once. Original asset size, not leased fraction, defines V/R. No second trip/availability share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Light rail motor car (`light_rail_car`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Light rail motor car
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f*d/C in original asset Item(s), with finite N0>0, 0<=f<=1, C>0 and 0<=d<=C. Original configuration supplier vector V has R>0 Item(s); expand I=B*V/(Q*R) once. Original asset size, not leased fraction, defines V/R. No second trip/availability share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Streetcar motor car (`streetcar`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Streetcar motor car
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f*d/C in original asset Item(s), with finite N0>0, 0<=f<=1, C>0 and 0<=d<=C. Original configuration supplier vector V has R>0 Item(s); expand I=B*V/(Q*R) once. Original asset size, not leased fraction, defines V/R. No second trip/availability share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Railway maintenance depot building (`depot`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Railway maintenance depot building
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native B=N0*f*d/C in original asset Item(s), with finite N0>0, 0<=f<=1, C>0 and 0<=d<=C. Original configuration supplier vector V has R>0 Item(s); expand I=B*V/(Q*R) once. Original asset size, not leased fraction, defines V/R. No second trip/availability share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Rental delivery and administration (`rental`)

#### Inputs

##### Product flows

###### Alternating current (`office_electricity`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Convert raw record to native MJ; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_electricity)
  - Upper: max(H_office_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for office_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cloud virtual machine compute service (`cloud_compute`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Cloud virtual machine compute service
- Flow property / unit: Time / h
- Amount rule: Convert raw record to native h; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ghg-product-2011`

###### Rail vehicle insurance policy servicing (`insurance_servicing`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Rail vehicle insurance policy servicing
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Convert raw record to native Item(s); B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ghg-product-2011`

###### Railway vehicle positioning by locomotive (`positioning`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Railway vehicle positioning by locomotive
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Convert raw record to native vehicle-km; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Rail vehicle rental availability service (`reference_service`)

One evidenced compatible vehicle for one elapsed hour of maintained contractual availability. Q is counted under calc_q; normalized output=1 Item(s). The reference output is excluded from inventory expansion.

- Selected flow: Rail vehicle rental availability service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

### Process: Actual assigned vehicle use (`use`)

#### Inputs

##### Product flows

###### Alternating current (`traction_electricity`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Convert raw record to native MJ; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_traction_electricity)
  - Upper: max(H_traction_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for traction_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Diesel fuel (`diesel_fuel`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Convert raw record to native kg; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_fuel)
  - Upper: max(H_diesel_fuel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_fuel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Compressed gaseous hydrogen (`hydrogen_fuel`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Compressed gaseous hydrogen
- Flow property / unit: Mass / kg
- Amount rule: Convert raw record to native kg; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ghg-product-2011`

###### Rail freight wagon haulage service (`haulage`)

Unpowered freight stock when traction is supplied as this service; never duplicate its contained traction energy, locomotive capital or emissions. Passenger stock and other haulage require exact matching added cards.

- Selected flow: Rail freight wagon haulage service
- Flow property / unit: Freight wagon distance / wagon-km
- Amount rule: Convert raw record to native wagon-km; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_haulage)
  - Upper: max(H_haulage)
  - Unit: wagon-km
  - Basis: Per reference flow, independently screened by qa_matched_records for haulage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

###### Carbon dioxide, fossil, to air (`co2`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: B is directly measured or evidence-calculated assigned emission mass, never upstream purchased fuel mass. Report E=B/Q once; no supplier expansion. Exclude supplier-contained exhaust. For CO2 use carbon actually oxidized to CO2 times44/12, or measured net exhaust, with no second capture subtraction.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2)
  - Upper: max(H_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Methane, fossil, to air (`ch4`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Methane, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: B is directly measured or evidence-calculated assigned emission mass, never upstream purchased fuel mass. Report E=B/Q once; no supplier expansion. Exclude supplier-contained exhaust. For CO2 use carbon actually oxidized to CO2 times44/12, or measured net exhaust, with no second capture subtraction.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ch4)
  - Upper: max(H_ch4)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ch4
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Dinitrogen monoxide, to air (`n2o`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Dinitrogen monoxide, to air
- Flow property / unit: Mass / kg
- Amount rule: B is directly measured or evidence-calculated assigned emission mass, never upstream purchased fuel mass. Report E=B/Q once; no supplier expansion. Exclude supplier-contained exhaust. For CO2 use carbon actually oxidized to CO2 times44/12, or measured net exhaust, with no second capture subtraction.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_n2o)
  - Upper: max(H_n2o)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for n2o
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen oxides, to air (`nox`)

When this exact configuration occurs; otherwise document absence. Use one reporting path in kg NO2 equivalent for this row.

- Selected flow: Nitrogen oxides, to air
- Flow property / unit: Mass / kg
- Amount rule: B is directly measured or evidence-calculated assigned emission mass, never upstream purchased fuel mass. Report E=B/Q once; no supplier expansion. Exclude supplier-contained exhaust. For CO2 use carbon actually oxidized to CO2 times44/12, or measured net exhaust, with no second capture subtraction.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_nox)
  - Upper: max(H_nox)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for nox
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon monoxide, fossil, to air (`co`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Carbon monoxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: B is directly measured or evidence-calculated assigned emission mass, never upstream purchased fuel mass. Report E=B/Q once; no supplier expansion. Exclude supplier-contained exhaust. For CO2 use carbon actually oxidized to CO2 times44/12, or measured net exhaust, with no second capture subtraction.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co)
  - Upper: max(H_co)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Particulates, less than 2.5 um, to air (`pm25`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Particulates, less than 2.5 um, to air
- Flow property / unit: Mass / kg
- Amount rule: B is directly measured or evidence-calculated assigned emission mass, never upstream purchased fuel mass. Report E=B/Q once; no supplier expansion. Exclude supplier-contained exhaust. For CO2 use carbon actually oxidized to CO2 times44/12, or measured net exhaust, with no second capture subtraction.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_use`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pm25)
  - Upper: max(H_pm25)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pm25
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Maintenance and refurbishment (`maint`)

#### Inputs

##### Product flows

###### Railway steel wheelset (`wheelset`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Railway steel wheelset
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Convert raw record to native Item(s); B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`

###### Railway friction brake pad (`brakepad`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Railway friction brake pad
- Flow property / unit: Mass / kg
- Amount rule: Convert raw record to native kg; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`

###### Lubricating oil (`lube`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Convert raw record to native kg; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`

###### Tap water (`water`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Convert raw record to native kg; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sodium hydroxide (`detergent`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Sodium hydroxide
- Flow property / unit: Mass / kg
- Amount rule: Convert raw record to native kg; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`

###### 1,1,1,2-Tetrafluoroethane (`r134a_supply`)

When this exact configuration occurs; otherwise document absence. For R134a only, follow calc_refrigerant and cp_maint: P_U, P_R and bypass-stock P_I are disjoint external receipt routes. Attribute first-posting supply only to consumed unposted child quantities and unposted irreversible loss/discard; partial unused stock retains its tags/burden. Paired internal recovery/recharge and asset-covered charged-equipment transfers are not additional gas manufacture; external reclaimed gas still requires its actual supplier-processing data.

- Selected flow: 1,1,1,2-Tetrafluoroethane
- Flow property / unit: Mass / kg
- Amount rule: Convert raw record to native kg; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`

###### Lead-acid battery (`lead_battery`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Convert raw record to native kg; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`

###### Lithium iron phosphate traction battery (`lithium_battery`)

Only a LiFePO4 cathode/graphite-anode traction battery in the evidenced pack configuration uses this card. Supplier manufacture, replacement and retirement boundaries must match the actual complete pack and chemistry. Other lithium chemistries remain covered but require separate chemistry-specific product/waste/treatment cards and identity gaps before use.

- Selected flow:Lithium iron phosphate traction battery
- Flow property / unit: Mass / kg
- Amount rule: Convert raw record to native kg; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lithium_battery)
  - Upper: max(H_lithium_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for lithium_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Railway wheelset reprofiling service (`reprofiling`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Railway wheelset reprofiling service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Convert raw record to native Item(s); B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`

###### Alternating current (`maint_electricity`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Convert raw record to native MJ; B=direct assigned quantity or pool*target/complete_all_beneficiary_driver once. Previously attributed quantity bypasses sharing. Expand I=B*V/(Q*R) once with compatible finite supplier R>0; never normalize I again. Supply posting covers consumed child quantities and unposted irreversible losses; no duplicate supplier-contained components.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_maint_electricity)
  - Upper: max(H_maint_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for maint_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Waste steel wheelset (`steel_scrap`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Waste steel wheelset
- Flow property / unit: Mass / kg
- Amount rule: Measured native mass dispatched is a ledger only, optionally reported B/Q; no supplier expansion or emission here. Stock reconciliation does not adjust weighed dispatch again. Treatment owner uses actual treated mass separately; pending treatment is scenario/gap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_scrap)
  - Upper: max(H_steel_scrap)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_scrap
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lubricating oil (`used_oil`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Waste lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Measured native mass dispatched is a ledger only, optionally reported B/Q; no supplier expansion or emission here. Stock reconciliation does not adjust weighed dispatch again. Treatment owner uses actual treated mass separately; pending treatment is scenario/gap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_used_oil)
  - Upper: max(H_used_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for used_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lead-acid battery (`waste_battery`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Waste lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Measured native mass dispatched is a ledger only, optionally reported B/Q; no supplier expansion or emission here. Stock reconciliation does not adjust weighed dispatch again. Treatment owner uses actual treated mass separately; pending treatment is scenario/gap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_battery)
  - Upper: max(H_waste_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lithium iron phosphate traction battery (`waste_lithium`)

Measured discarded LiFePO4 cathode/graphite-anode traction battery pack only, matching lithium_battery configuration and prior supplier coverage. Dispatch does not establish recycling or a treatment route; other chemistries require their own cards.

- Selected flow:Waste lithium iron phosphate traction battery
- Flow property / unit: Mass / kg
- Amount rule: Measured native mass dispatched is a ledger only, optionally reported B/Q; no supplier expansion or emission here. Stock reconciliation does not adjust weighed dispatch again. Treatment owner uses actual treated mass separately; pending treatment is scenario/gap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_lithium)
  - Upper: max(H_waste_lithium)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_lithium
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste 1,1,1,2-tetrafluoroethane (`spent_r134a`)

When this exact configuration occurs; otherwise document absence. D_U, D_I and D_R are separate weighed nonair dispatches of waste R134a, not air or internal recovered stock. Preserve child origin/prior-posting and dispatch IDs. Dispatch needs custody/weight evidence; actual treatment and pending scenario are tracked separately.

- Selected flow: Waste 1,1,1,2-tetrafluoroethane
- Flow property / unit: Mass / kg
- Amount rule: Measured native mass dispatched is a ledger only, optionally reported B/Q; no supplier expansion or emission here. Stock reconciliation does not adjust weighed dispatch again. Treatment owner uses actual treated mass separately; pending treatment is scenario/gap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_r134a)
  - Upper: max(H_spent_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alkaline vehicle wash wastewater (`washwater`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Alkaline vehicle wash wastewater
- Flow property / unit: Mass / kg
- Amount rule: Measured native mass dispatched is a ledger only, optionally reported B/Q; no supplier expansion or emission here. Stock reconciliation does not adjust weighed dispatch again. Treatment owner uses actual treated mass separately; pending treatment is scenario/gap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_washwater)
  - Upper: max(H_washwater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for washwater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### 1,1,1,2-Tetrafluoroethane, to air (`r134a_air`)

When this exact configuration occurs; otherwise document absence. Record separately evidenced A_U+A_I+A_R from the three mass boundaries, with no supplier expansion. Each measured air term is subtracted in its own balance before epsilon; unexplained residual remains unresolved and cannot be called an emission.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: B is directly measured or evidence-calculated assigned emission mass, never upstream purchased fuel mass. Report E=B/Q once; no supplier expansion. Exclude supplier-contained exhaust. For CO2 use carbon actually oxidized to CO2 times44/12, or measured net exhaust, with no second capture subtraction.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maint`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_air)
  - Upper: max(H_r134a_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: End-of-life and waste treatment (`eol`)

#### Inputs

##### Product flows

###### Electric arc furnace remelting service for waste steel railway wheelset (`steel_recycling`)

Conditional actual route: identified steel railway wheelset scrap, after documented removal of oils/coatings and incompatible attachments, is sorted and remelted in an electric arc furnace. Supplier grade/alloy, scrap composition and original treated kg reference must match; another furnace or mechanical-only preparation requires a separate exact card/gap. This is a candidate route definition, not evidence of its occurrence or prevalence.

- Selected flow:Electric arc furnace remelting service for waste steel railway wheelset
- Flow property / unit: Mass / kg
- Amount rule: Native B is actual treated mass of this exact matching waste/route, disjoint from dispatch and other routes. Allocate lifetime obligation to responsible beneficiaries first when relevant; expand I=B*V/(Q*R) once with finite matching R>0. One owner includes downstream residues in supplier scope; uncovered residues need own exact card/gap. Scenario replacement prevents double posting.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_eol`
- Sources: `ghg-product-2011`; `unife-rolling-stock-eol-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_steel_recycling)
  - Upper: max(H_steel_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for steel_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lubricating oil rerefining service (`oil_rerefining`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Waste lubricating oil rerefining service
- Flow property / unit: Mass / kg
- Amount rule: Native B is actual treated mass of this exact matching waste/route, disjoint from dispatch and other routes. Allocate lifetime obligation to responsible beneficiaries first when relevant; expand I=B*V/(Q*R) once with finite matching R>0. One owner includes downstream residues in supplier scope; uncovered residues need own exact card/gap. Scenario replacement prevents double posting.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_eol`
- Sources: `ghg-product-2011`; `unife-rolling-stock-eol-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_oil_rerefining)
  - Upper: max(H_oil_rerefining)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for oil_rerefining
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste lubricating oil hazardous incineration service (`oil_incineration`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Waste lubricating oil hazardous incineration service
- Flow property / unit: Mass / kg
- Amount rule: Native B is actual treated mass of this exact matching waste/route, disjoint from dispatch and other routes. Allocate lifetime obligation to responsible beneficiaries first when relevant; expand I=B*V/(Q*R) once with finite matching R>0. One owner includes downstream residues in supplier scope; uncovered residues need own exact card/gap. Scenario replacement prevents double posting.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_eol`
- Sources: `ghg-product-2011`; `unife-rolling-stock-eol-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_oil_incineration)
  - Upper: max(H_oil_incineration)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for oil_incineration
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical breaking, desulfurization and rotary-furnace secondary-lead smelting service for waste lead-acid battery (`lead_recycling`)

Conditional actual route: a documented lead-acid rail auxiliary battery is mechanically broken, electrolyte/paste are separated and desulfurized, and the lead-bearing fraction undergoes rotary-furnace secondary smelting. Match flooded/AGM/gel battery construction, electrolyte/lead mass and supplier whole-battery versus lead-fraction reference; no silent kg equivalence. Other furnace or paste-processing routes need exact separate cards/gaps.

- Selected flow:Mechanical breaking, desulfurization and rotary-furnace secondary-lead smelting service for waste lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Native B is actual treated mass of this exact matching waste/route, disjoint from dispatch and other routes. Allocate lifetime obligation to responsible beneficiaries first when relevant; expand I=B*V/(Q*R) once with finite matching R>0. One owner includes downstream residues in supplier scope; uncovered residues need own exact card/gap. Scenario replacement prevents double posting.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_eol`
- Sources: `ghg-product-2011`; `unife-rolling-stock-eol-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lead_recycling)
  - Upper: max(H_lead_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for lead_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aqueous acid-leaching and lithium-salt precipitation recycling service for waste lithium iron phosphate traction battery (`lithium_recycling`)

Conditional actual route: the matching LiFePO4/graphite traction pack is safely discharged/dismantled, mechanically prepared, then aqueous acid-leached and lithium-salt precipitated. Verify actual chemistry, pretreatment, reagent route, pack-to-treated-fraction mass conversion and supplier R; a supplier for another cathode chemistry or pyrometallurgy is incompatible and requires its own exact card/gap.

- Selected flow:Aqueous acid-leaching and lithium-salt precipitation recycling service for waste lithium iron phosphate traction battery
- Flow property / unit: Mass / kg
- Amount rule: Native B is actual treated mass of this exact matching waste/route, disjoint from dispatch and other routes. Allocate lifetime obligation to responsible beneficiaries first when relevant; expand I=B*V/(Q*R) once with finite matching R>0. One owner includes downstream residues in supplier scope; uncovered residues need own exact card/gap. Scenario replacement prevents double posting.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_eol`
- Sources: `ghg-product-2011`; `unife-rolling-stock-eol-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lithium_recycling)
  - Upper: max(H_lithium_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for lithium_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste 1,1,1,2-tetrafluoroethane reclamation service (`r134a_reclaim`)

When this exact configuration occurs; otherwise document absence. Only actual R134a reclamation matching the waste purity/contamination and measured treated mass; match dispatch IDs without equating dispatch to treatment. Prior-posted gas is not manufactured again; reclamation processing is expanded once. Pending mass remains a distinct scenario/gap, and treatment residues need supplier closure or specific gaps.

- Selected flow: Waste 1,1,1,2-tetrafluoroethane reclamation service
- Flow property / unit: Mass / kg
- Amount rule: Native B is actual treated mass of this exact matching waste/route, disjoint from dispatch and other routes. Allocate lifetime obligation to responsible beneficiaries first when relevant; expand I=B*V/(Q*R) once with finite matching R>0. One owner includes downstream residues in supplier scope; uncovered residues need own exact card/gap. Scenario replacement prevents double posting.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_eol`
- Sources: `ghg-product-2011`; `unife-rolling-stock-eol-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_reclaim)
  - Upper: max(H_r134a_reclaim)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_reclaim
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste 1,1,1,2-tetrafluoroethane thermal destruction service (`r134a_destroy`)

When this exact configuration occurs; otherwise document absence. Only actual thermal destruction of the matching waste R134a; measured treated mass is distinct from D_U/D_I/D_R dispatch. Do not treat unexplained refrigerant residual as dispatched waste. Actual destruction replaces its pending scenario; supplier destruction exhaust and residues have one owner and are not duplicated as direct refrigerant-air emission.

- Selected flow: Waste 1,1,1,2-tetrafluoroethane thermal destruction service
- Flow property / unit: Mass / kg
- Amount rule: Native B is actual treated mass of this exact matching waste/route, disjoint from dispatch and other routes. Allocate lifetime obligation to responsible beneficiaries first when relevant; expand I=B*V/(Q*R) once with finite matching R>0. One owner includes downstream residues in supplier scope; uncovered residues need own exact card/gap. Scenario replacement prevents double posting.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_eol`
- Sources: `ghg-product-2011`; `unife-rolling-stock-eol-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_destroy)
  - Upper: max(H_r134a_destroy)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_destroy
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Physicochemical neutralization and precipitation treatment service for sodium-hydroxide rail-vehicle wash wastewater (`wash_treatment`)

Conditional actual route: measured sodium-hydroxide rail-vehicle wash wastewater undergoes physicochemical pH neutralization and metal/hydroxide precipitation with solid-liquid separation. Match measured pH, alkalinity, dissolved metals, oil/COD and wet treated kg basis to supplier acceptance and coverage; biological-only treatment or another wash chemistry needs its own exact card/gap. Effluent and precipitation sludge/residues must be included by the one treatment owner or remain explicit uncovered specific streams/gaps.

- Selected flow:Physicochemical neutralization and precipitation treatment service for sodium-hydroxide rail-vehicle wash wastewater
- Flow property / unit: Mass / kg
- Amount rule: Native B is actual treated mass of this exact matching waste/route, disjoint from dispatch and other routes. Allocate lifetime obligation to responsible beneficiaries first when relevant; expand I=B*V/(Q*R) once with finite matching R>0. One owner includes downstream residues in supplier scope; uncovered residues need own exact card/gap. Scenario replacement prevents double posting.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_eol`
- Sources: `ghg-product-2011`; `unife-rolling-stock-eol-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wash_treatment)
  - Upper: max(H_wash_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wash_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired steel railway freight wagon dismantling service (`wagon_dismantling`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Retired steel railway freight wagon dismantling service
- Flow property / unit: Mass / kg
- Amount rule: Native B is actual treated mass of this exact matching waste/route, disjoint from dispatch and other routes. Allocate lifetime obligation to responsible beneficiaries first when relevant; expand I=B*V/(Q*R) once with finite matching R>0. One owner includes downstream residues in supplier scope; uncovered residues need own exact card/gap. Scenario replacement prevents double posting.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_eol`
- Sources: `ghg-product-2011`; `unife-rolling-stock-eol-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wagon_dismantling)
  - Upper: max(H_wagon_dismantling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wagon_dismantling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rail vehicle shredder residue landfill service (`residue_landfill`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Rail vehicle shredder residue landfill service
- Flow property / unit: Mass / kg
- Amount rule: Native B is actual treated mass of this exact matching waste/route, disjoint from dispatch and other routes. Allocate lifetime obligation to responsible beneficiaries first when relevant; expand I=B*V/(Q*R) once with finite matching R>0. One owner includes downstream residues in supplier scope; uncovered residues need own exact card/gap. Scenario replacement prevents double posting.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_eol`
- Sources: `ghg-product-2011`; `unife-rolling-stock-eol-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_residue_landfill)
  - Upper: max(H_residue_landfill)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for residue_landfill
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Retired steel railway freight wagon (`retired_wagon`)

When this exact configuration occurs; otherwise document absence.

- Selected flow: Retired steel railway freight wagon
- Flow property / unit: Mass / kg
- Amount rule: Measured native mass dispatched is a ledger only, optionally reported B/Q; no supplier expansion or emission here. Stock reconciliation does not adjust weighed dispatch again. Treatment owner uses actual treated mass separately; pending treatment is scenario/gap.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_eol`
- Sources: `ghg-product-2011`; `unife-rolling-stock-eol-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_retired_wagon)
  - Upper: max(H_retired_wagon)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for retired_wagon
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocate_disjoint | Subdivide before sharing. Direct and already-attributed quantities bypass shares. A positive common pool requires finite nonnegative drivers for every beneficiary including failed work, non-rental activity and idle capacity, positive sum and target bounded by sum. Zero pool bypasses division; unknown positive pool stays unresolved. Money, rent and asset price are not default physical drivers. Consist traction uses evidenced resistance/energy/capacity relations, never duplicates vehicle-distance and passenger-distance. | `ghg-product-2011` |
| capital_conserve | Phase opening residual f and remaining capacity C are jointly frozen. Current allocations sum N0*f*d/C across disjoint beneficiaries; unallocated phase residual=N0*f-sum(current-phase postings). Life revision starts a new phase from that residual and revised remaining raw capacity, or restates all history consistently. Do not subtract previous-phase history from an already residual phase again. Retirement subtracts every current-phase posting before residual closure; whole-history reconciliation independently sums original native N0. | `ghg-product-2011` |
| recovery_no_credit | Keep reusable products, recyclable dispatch, recovery potential and actual treatment distinct. No default avoided-production credit or UNIFE recovery factor. Declare one recycled-content/closed-loop method with explicit ownership and actual secondary-output quality/function. Supplier-contained treatment and components are excluded from duplicate foreground cards. | `ghg-product-2011`; `unife-rolling-stock-eol-2025` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_asset | asset | capital | Asset original configuration and phase-capacity ledger | asset_id; configuration; original_quantity_N0; original_size; original_burden_basis; phase_id; residual_fraction_f; phase_capacity_C; all_beneficiary_capacity_time_d; idle; prior_and_current_postings; retirement; supplier_R; supplier_scope | Inspect original BOM, commissioning, depot drawings, capacity/life evidence, previous postings and supplier dataset; freeze residual and remaining-capacity denominator together. Mandatory derivation and reconciliation before delivery: N0*f*d/C is native B; direct original assets use appropriate full-life capacity; sum all beneficiaries, failed work and idle <= C; retirement closes current residual after all current-phase postings. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); h; dimensionless | Per event plus period reconciliation | Observed window plus explicit full-life scenarios | Every attributable vehicle, depot and supplier | per reference flow | Original signed/metered records, scope matrix, uncertainty and independent stock/route reconciliation. |
| cp_rental | rental | delivery | Vehicle roster, rental handover and service-procurement records | vehicle_id; stratum; contract_id; duty_slot_id; substitution_id; actual_start_end_UTC; suspension; overlap; quality_acceptance; observation_window; meter_quantity; procurement_amount; supplier_R; shared_pool; all_driver; prior_inclusion | Union accepted intervals within each compatible contractual duty slot, clip to window, exclude failed/suspended availability; map every interval to the actual vehicle. Substitute/spare overlap cannot create a second output for one slot, and one vehicle cannot satisfy overlapping incompatible slots. Join procurement invoices, cloud billing and meter records. Mandatory derivation and reconciliation before delivery: Q=sum accepted elapsed seconds/3600 divided by one hour per service item; zero-use available stock counts. Purchases convert to native units, attribute once and expand B/(Q*R). Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | s; h; MJ; vehicle-km; Item(s) | Per event plus period reconciliation | Observed window plus explicit full-life scenarios | Every attributable vehicle, depot and supplier | per reference flow | Original signed/metered records, scope matrix, uncertainty and independent stock/route reconciliation. |
| cp_use | use | operation | Vehicle meters, consist, fuel-lot and exhaust records | vehicle_id; consist_id; trip_id; duty; meter_import_export; fuel_open_receipt_close_return; lot_prior_posted; burned_mass; spill_mass; carbon_oxidized_to_CO2; carbon_in_CH4_CO_residue_capture; measured_exhaust; all_beneficiary_driver; supplier_scope Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. Separate NO and NO2 masses or aggregate NOx, original reporting basis, units, covered interval and conversion evidence. | Read traction/auxiliary meters and fuel stocks; separate storage losses from burned fuel, electric braking export and regenerated energy; reconcile consist allocation and laboratory exhaust evidence. Mandatory derivation and reconciliation before delivery: B is direct assigned quantity or one measured pool times target/complete driver sum. Unpowered stock retains assigned external traction. Net supply=burned+irreversible unused loss after stock and paired transfers; opening lot posting state governs upstream supply. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. Reconcile source-specific releases with the net total on the same boundary. Report NOx as kg NO2 equivalent. For separate NO and NO2 on the same boundary use kg NO × 46/30 + kg NO2. Alternatively multiply NOx reported as kg N by 46/14. Ratios use nominal molar masses. Use amounts already expressed as NO2 equivalents directly. Exclude N2O. | kWh; MJ; kg; vehicle-km | Per event plus period reconciliation | Observed window plus explicit full-life scenarios | Every attributable vehicle, depot and supplier | per reference flow | Original signed/metered records, scope matrix, uncertainty and independent stock/route reconciliation. |
| cp_maint | maint | maintenance | Component replacement, unused stock and refrigerant mass records | vehicle_id; job_id; component_chemistry; lot_id; child_consumed; unposted_loss; prior_posting; unused_stock_open_receipt_close_return; installed_charge_open_close; charged_equipment_in_out; recovered_open_close; internal_transfers; direct_charge; measured_air_loss; dispatch_mass; treatment_owner; projected_life_obligation; U0; U1; I0; I1; R0; R1; P_U; P_R; P_I; T_UI; T_IR; T_RI; T_UR; E_in; E_out; Ret_U; Ret_R; D_U; D_I; D_R; A_U; A_I; A_R; epsilon_U; epsilon_I; epsilon_R; partial_child_prior_posting; cathode_anode_chemistry; pack_to_fraction_mass; furnace_route; wastewater_pH_alkalinity_metals_oil_COD | Reconcile BOM with work orders, weighed deliveries and stock; segregate unused refrigerant, charged equipment and recovered gas; record each internal transfer in both ledgers. Weigh the three boundaries, external bypass-stock charge and paired internal transfers under calc_refrigerant; establish air independently before residual calculation. Verify actual supplier treatment technology and chemistry rather than infer a route from a name. Mandatory derivation and reconciliation before delivery: B supply includes consumed child quantity and previously unposted irreversible loss/discard; retain unused unposted child burden. Paired prior-posted recovery is no virgin purchase. Dispatch primary, stock balance reconciles without changing measured dispatch. Compute separate U/I/R epsilons with matched event pairs; stock charge T_UI and recovered recharge T_RI both enter I, measured air is subtracted first and epsilon stays unresolved. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; Item(s); MJ | Per event plus period reconciliation | Observed window plus explicit full-life scenarios | Every attributable vehicle, depot and supplier | per reference flow | Original signed/metered records, scope matrix, uncertainty and independent stock/route reconciliation. Child prior-posting state, both transfer-side masses, independent air evidence and actual furnace/chemistry/wastewater acceptance parameters. |
| cp_eol | eol | treatment | Waste custody, actual route and supplier-boundary records | vehicle_id; waste_id; chemistry; dispatch_id; measured_dispatch; storage; actual_treated_mass; treatment_date; route; operator; residue_destination; scenario_version; supplier_R; supplier_scope; treatment_owner; lifetime_driver; steel_grade_alloy; battery_construction; cathode_anode_chemistry; original_pack_mass; treated_fraction_mass; furnace_type; wastewater_pH_alkalinity_metals_oil_COD; sludge_effluent_scope | Read weight tickets, transfer notes and actual treatment certificates independently; dispatch does not require a completed treatment certificate. Obtain configuration-specific dismantling evidence including batteries, oils, refrigerants, electronics and residues. Match each card to EAF steel grade, lead-acid breaking/desulfurization/rotary furnace, LiFePO4-graphite aqueous acid-leaching/lithium-salt precipitation, and NaOH washwater physicochemical neutralization/precipitation acceptance conditions. Mandatory derivation and reconciliation before delivery: Keep generation, storage, dispatch and actual treatment separate. Route-owned B actual treated once; pending treatment remains a tagged scenario/gap. Allocate full-life obligations to all responsible beneficiaries before each Q. Original whole-pack/wheelset kg and actually treated fraction kg require measured conversion; identical kg labels do not establish the same object. One route owner closes downstream effluent, sludge and slag, otherwise retain exact streams/gaps. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; Item(s) | Per event plus period reconciliation | Observed window plus explicit full-life scenarios | Every attributable vehicle, depot and supplier | per reference flow | Original signed/metered records, scope matrix, uncertainty and independent stock/route reconciliation. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_q | reference_service | Q=sum_i duration(union accepted non-suspended compatible duty-slot intervals_i intersect window)/3600. Q>0 finite; each term is seconds, Q is counted one-hour vehicle service items. | Vehicle roster, accepted interval endpoints, window | Q | ghg-product-2011 |
| calc_capital | asset cards | B=N0*f*d/C; native asset units only. Supplier expansion I=B*V/(Q*R). f and C frozen together; N0,R,C>0 finite, d in[0,C], f in[0,1], complete nonnegative capacity ledger. | N0; f; d; C; Q; R; V | B; I | ghg-product-2011 |
| calc_supply | purchased products | B=converted_direct OR converted_pool*d/sum(all_d); no additional share for direct/already attributed B. I=B*V/(Q*R), supplier reference units identical to B; expanded I never becomes native B. Lifetime obligation B is first attributed to all responsible beneficiaries and then paired with their matching Q. | raw; native conversion; all_d; R; V; Q | B; I | ghg-product-2011 |
| calc_carbon | direct fossil CO2 | E_CO2=measured net CO2 OR C_oxidized_to_CO2*44/12; reconcile fuel carbon separately to CH4, CO, other carbon, residuals and capture. Complete oxidation needs evidence; measured net exhaust is not reduced again. Upstream supply mass and burned mass are distinct. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | measured exhaust; oxidized carbon; full carbon ledger | E_CO2 kg | ghg-product-2011 |
| calc_refrigerant | R134a cards | Unused U, installed I and recovered R are mutually exclusive measured kg boundaries. Every paired transfer has one event ID, same mass, opposite signs and the same child prior-posting state. T_UI is unused-stock charge into installed equipment, T_IR installed extraction to recovered stock, T_RI recovered recharge, T_UR unused stock sent to recovery. External P_U enters unused stock, P_R enters recovered stock, P_I is external direct charge bypassing both stocks; these purchase terms are disjoint. E_in/E_out are refrigerant contained in imported/exported charged equipment and are not gas purchases again. Ret_U/Ret_R are external stock returns, D_U/D_I/D_R measured nonair waste dispatch, A_U/A_I/A_R independently evidenced air emissions, and epsilon terms unexplained residuals. All opening/closing terms are measured stock/charge: epsilon_U=U0+P_U-U1-T_UI-T_UR-Ret_U-D_U-A_U; epsilon_I=I0+P_I+T_UI+T_RI+E_in-I1-T_IR-E_out-D_I-A_I; epsilon_R=R0+P_R+T_IR+T_UR-R1-T_RI-Ret_R-D_R-A_R. Subtract measured air before calculating each epsilon; never relabel epsilon as air. Cross-boundary transfers beyond these terms need explicitly paired additional terms. Preserve consumed-child, unposted-loss/discard and partial closing-stock state: transfer alone is not new manufacture, first consumption or irreversible loss/discard posts only the previously unposted child quantity; posted recovered reuse never posts virgin supply again. External reclaimed supply still requires its actual supplier-processing boundary. Dispatch is not actual treatment; route-owned actual treatment is separate and pending mass is scenario/gap. | U0; U1; I0; I1; R0; R1; P_U; P_R; P_I; T_UI; T_IR; T_RI; T_UR; E_in; E_out; Ret_U; Ret_R; D_U; D_I; D_R; A_U; A_I; A_R; child_prior_posting | separate native ledgers; direct emission | ghg-product-2011 |
| calc_final | all lifecycle vectors | I_total=sum_disjoint_purchases B_j*V_j/(Q*R_j)+sum_owned_actual_treatment T_k*W_k/(Q*S_k)+E_direct/Q+H_expanded_perQ. Purchased and treatment sets exclude each other and inherited H; E has no supplier expansion; H is already expanded and normalized on this Q and is not divided again. Reference output and dispatch ledger excluded. Missing coverage is explicit; actual treatment replaces pending scenario/version delta. | disjoint B,T; matching R,S>0; V,W; direct E; inherited H; Q | I_total per service item | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

These are authored accounting equations constrained by source principles and collected records, not source-mandated empirical rail formulae. Synthetic dimensional checks (not defaults): 2 vehicles each provide 36 accepted hours after union/clipping, Q=72 service items; 144 kWh becomes 518.4 MJ and 7.2 MJ/item before one matching supplier expansion. For an original N0=2 vehicles, phase1 f=1, C=8000 vehicle-hours, target d=1200 gives B=0.3 vehicles; other beneficiaries/idle consume 2800 hours (B=0.7), residual=1 vehicle. Revision freezes f=0.5 and raw remaining capacity C=2 vehicles*1500 h=3000 vehicle-hours; target 2*300=600 hours gives B=0.2 vehicle, other 2400 gives0.8. If retired after target600 and other900, current postings0.2+0.3 leave0.5 vehicle residual; original-history total0.3+0.7+0.2+0.3+0.5=2. At Q=72 and R=2 original vehicles, capital vector coefficient0.2/(72*2)=1/720. No inversion of V or second share. Fuel example: opening10 kg already posted, receipts35, closing8, return2, burned33, irreversible loss2: total consumption/loss35; retain prior-posting tags so the opening10 is not manufactured again. If lot records show consumption of posted opening10 then new25, closing8 remains unposted and return2 is unused, new upstream posting is25 kg. Waste example: generation14, opening3, closing5, dispatch12; actual treatment9, pending3; treating later3 replaces its scenario, never adds full dispatch12 treatment again.

Refrigerant synthetic conservation example, all kg and not defaults: U0=7 comprises posted3 and unposted4; P_U=13 unposted; U1=9 remains unposted partial stock; T_UI=6 comprises posted3 and unposted3; T_UR=0, Ret_U=2 unused unposted returns, D_U=2 unposted discarded liquid and A_U=1 measured air give epsilon_U=7+13-9-6-0-2-2-1=0. New stock-origin upstream posting=3 consumed unposted+2 discarded unposted+1 emitted unposted=6; do not repost the posted3 or the closing9, and do not give a second credit for returns already deducted. I0=18, P_I=2 unposted external direct charge, T_UI=6, T_RI=4, E_in=5 contained in asset-covered charged equipment, I1=26, T_IR=5, E_out=1, D_I=1 and independently measured A_I=2 give epsilon_I=18+2+6+4+5-26-5-1-1-2=0. R0=5 already posted, P_R=0, T_IR=5 already posted, T_UR=0, R1=3, T_RI=4, Ret_R=0, D_R=2 and measured A_R=1 give epsilon_R=5+0+5+0-3-4-0-2-1=0. Total original gas supply posting in this period is6+2=8; internal extraction/recharge and E_in are not additional gas manufacture. Total direct air=1+2+1=4, dispatched nonair waste=2+1+2=5. A compatible destruction service actually treats3 of that dispatch and2 remain pending; do not require treatment certificates to record dispatch. Overall opening7+18+5 plus external13+2 and charged-equipment import5=50; closing9+26+3 plus unused return2, charged-equipment export1, nonair dispatch5 and air4=50. Processing of recovered gas is separately recorded once under its actual treatment owner.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all exact cards | Reference product and unverified cards remain unresolved; verified electricity/count support establishes only named identity, not supplier performance or rail technology. | Official original flow/property/unit chain and supplier scope. |
| dq_complete | all strata and horizon | Every actual component/route and future obligation must have occurrence/absence evidence, exact flow and uncertainty; unknown future treatment is not zero. | BOM; responsibility matrix; event and lifecycle-capacity ledgers. |
| dq_eol | all treatment | Design recoverability is not actual recovery; route/residue owner and scenario replacement independently checked. | Weighing, custody and route certificates; supply boundary. |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_reference | Require complete qualifiers, finite Q>0, no duplicated same-duty/substitute availability or double-booked vehicle, accepted function/quality and correct original trainset conversion. | `ghg-product-2011` |
| validate_typed | Check raw/native/attribution/B/Q/R/vector stage units, finite bounded all-beneficiary shares, phase residual conservation and no duplicate supplier coverage. Check direct emissions, inherited vectors and waste ledgers separately. | `ghg-product-2011` |
| validate_evidence | Unresolved identity, missing actual-use/infrastructure/future route evidence or unsupported measurement relationships remain findings/manual review and block complete-use claims. Structural check does not establish scientific approval, translation review or all-impact LCA conformity. | `ghg-product-2011` |
| verify_fossil_origin | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | `ghg-product-2011` |
| verify_nox_basis | Reject combining NOx totals with their components. Keep unresolved any amount whose species or mass basis prevents conversion. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground railroad-vehicle rental availability lifecycle inventory. |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only declared compatible vehicle strata and documented lifecycle boundary/horizon. |
| excluded_use | Transport passenger/freight efficiency comparison without additional functional modelling; financing; universal train model; complete-life claims with unresolved evidence. |
| required_metadata | All required qualifiers, Q interval evidence, ownership/phase ledger, supplier R and stage inclusion, geographic/temporal scope. |
| required_quality_disclosure | Identity gaps, source limits, actual versus scenario shares, omissions and uncertainty, performed/skipped checks and completeness. |
| update_trigger | Configuration/duty/contract changes, new measured usage or future evidence, life revision/retirement, supplier-scope or treatment-route change. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Ver.3.0 Explanatory Notes, 30 June2025, PDF396–398. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Division73/parent731/7311 and full73113 inclusion/exclusion. Parent financial-leasing cross-reference71140 differs from leaf71152; no inferred identity substitution. |
| ghg-product-2011 | standard | GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), PDF29–32,37–40,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Function/reference, lifecycle transparency, physical allocation and44/12 conversion context only. Product GHG source; capital inclusion and phase accounting are authored category rules, not source requirement. No default horizon or all-impact authority adopted. |
| unife-rolling-stock-eol-2025 | handbook | UNIFE guidelines for ISO21106:2019 railway applications: recyclability and recoverability calculation method for rolling stock, version2025-04-07, PDF1,2,5,8–13. https://www.unife.org/wp-content/uploads/2026/01/2025-04-UNIFE-Guidelines-for-Train-Recycling.pdf | As-delivered rolling-stock end-of-life route/BOM and pretreatment/dismantling/shredding/residue checks. Not ISO full text, actual recovery evidence or full lifecycle authority. Maintenance exclusions not imported; no lifespan/recovery factors/credits adopted. |
