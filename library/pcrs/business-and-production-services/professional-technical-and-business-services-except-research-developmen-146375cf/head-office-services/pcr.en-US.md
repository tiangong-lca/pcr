---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.head-office-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Head office services

## 1. Scope and Applicability

Strategic management services delivered by a head office to other units of the same company or enterprise are covered across providers, corporate forms, sectors and countries. Same-enterprise status, recipient unit, mandate, delivery period and acceptance must be evidenced. A head-office address, transfer price or ownership stake alone does not establish service. Functional strata include group strategic direction and policy; organizational structuring and coordination; strategic planning and resource priorities; and strategic control, review and restructuring decisions. These are authored collection strata within the UN boundary, not extra UN definitions or a restriction to a selected brand. [un-cpc3]

Separate externally supplied strategic consulting, stand-alone outsourced business process operations, legal/accounting services and the recipient units’ own production. Include purchased services only insofar as they support the declared head-office delivery. Group revenue, capital transferred, profits and subsidiary emissions are not physical inputs. Corporate decisions do not justify automatic avoided-emission credits. Inventory examples below are conditional; screen every mandate for additional actual assets, chemicals, fuels, travel, events and supplier duties and add atomic cards and process-owned protocols before claiming coverage. Absence requires evidence; a missing measurement is not zero.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.head-office-services |
| classification_refs | CPC 3.0 83118 |
| covered_products | Intragroup strategic head-office services, all qualified functional strata |
| excluded_products | External consulting as output; subsidiary production; capital ownership alone; separately provided operational services |
| representative_product | One evidenced strategic service unit-period for a named recipient; illustrative, not a market limit |
| production_route | Mandate → evidence and analysis → strategic decision/coordination → recipient acceptance → finite follow-up; remote, hybrid or on-site |
| market_state | Internal enterprise service, with or without transfer charge |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Strategic head-office service to a named unit of the same company/enterprise |
| How much | One completed qualified unit-period of the declared homogeneous mandate and recipient scope |
| How well | Documented strategic scope, deliverables, review and recipient acceptance criteria; failure/rework burden retained |
| How long or cycle | Explicit start/end dates, frequency, covered units and finite follow-up deadline; no universal year or service life |
| reference_flow_link | service_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified head-office service unit-period |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | same-enterprise evidence; recipient units; mandate/strata; magnitude; dates; service quality/acceptance; Q and equivalence test; actual and finite pending duties; site/provider/geography; allocation; original stock/assets; treatment scenario versions; uncertainty and exclusions |

Q is the positive number of accepted equivalent unit-periods in one declared cohort; a unit-period may cover multiple recipient units only when that bundle is fixed in the reference definition. Do not pool different scope, quality, duration or recipient magnitude without an evidenced equivalence rule; split strata/cohorts instead. Count support confirms a counting dimension only, not a service flow identity. All required qualifiers must be supplied in the foreground dataset. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | service_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount = 1 Item(s); Q is collected by cp_service. Normalize attributable cohort inventory exactly once by Q. |
| energy_conversion | office_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1 kWh = 3.6 MJ; retain meter unit and supplier reference unit; never apply conversion twice. |
| unit_conversion | all inventory rows | Row-specific measured property | Declared row unit | Preserve numerator property and compatible supplier reference. g/1000 = kg; L/1000 = m3; passenger-km = passengers × route km; no currency-to-physical substitution without an independent quantity basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Mandated service cohort with dated opening stock, reusable asset phases and outstanding historical obligations |
| starting_condition_role | Collection start, not zero-burden inheritance |
| product_classification_scope | UN CPC 83118 intragroup strategic management, independent of provider and recipient sector |
| recursive_input_rule | Stop recursion at an independently bounded supplier head-office service; record quantity, provenance and non-overlap. Consolidated internal transfers cancel, external burdens occur once. |
| upstream_dataset_requirement | Compatible region/time/technology/reference/boundary supplier data or explicit gap; include attributable upstream supplies and assets |
| disclosure | Declare all service strata, group consolidation boundary, opening histories, supplier overlaps, duty deadlines, pending treatment and exclusions |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | all service strata | Include actual head-office service resources and causal support, not every subsidiary activity; preserve same-enterprise recipient proof. | un-cpc3 |
| b_lifecycle | all inventory rows | Screen upstream, delivery, finite post-delivery duties and treatment, including office, cloud, travel and reusable capital as authored coverage requirements. GHG guidance supports general boundary disclosure, not this entire authored inclusion prescription or a universal exemption. | ghg-product-2011 |
| b_representation | all supplier inputs | Keep native exchanges, environmental vectors and supplier references as distinct representations. For each burden component use either allocated native exchange expanded by a compatible supplier, or already expanded vector; never add both. Retain supplier boundary and exclude included electricity/hardware/network duplicates. | ghg-product-2011 |
| b_chemical | conditional routes | These specific cards do not license generic treatment. Screen actual refrigerant chemistry, fuel and waste composition; each additional actual exchange needs its own card, process, protocol and compatible identity. No default fuel, service technology, disposal route or numerical life is assumed. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_service | Strategic management delivery and finite support | required | Actual attributable activity or documented absence | Foreground delivery/support; reconcile supplier inclusion | per reference flow |
| p_office | Office operation and consumable stock | conditional | Actual attributable activity or documented absence | Foreground delivery/support; reconcile supplier inclusion | per reference flow |
| p_digital | Digital delivery | conditional | Actual attributable activity or documented absence | Foreground delivery/support; reconcile supplier inclusion | per reference flow |
| p_assets | Reusable assets and infrastructure | conditional | Actual attributable activity or documented absence | Foreground delivery/support; reconcile supplier inclusion | per reference flow |
| p_travel | Meetings, travel and accommodation | conditional | Actual attributable activity or documented absence | Foreground delivery/support; reconcile supplier inclusion | per reference flow |
| p_treatment | Waste generation, custody and treatment | conditional | Actual attributable activity or documented absence | Foreground delivery/support; reconcile supplier inclusion | per reference flow |

Apply only present atomic rows; record evidence for not_applicable rows. Extend the map for actual additional routes. The source supports general service/boundary/allocation principles; amounts, detailed ledgers and conditional exemplars are authored collection rules and use foreground evidence, not published defaults.

### Process: Strategic management delivery and finite support (`p_service`)

#### Inputs

##### Product flows

###### Remote technical support service session (`contract_support`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Unit-group identity: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`. This support does not establish the selected product-flow identity.

Mandatory quantity derivation and state restrictions: Only actually purchased, scope-compatible remote technical support sessions crossing the supplier boundary, evidenced by cp_support; assign to the original service cohort using calc_event and calc_reference. Internal strategic follow-up is a nonexchange duty in cp_duties, never an input support session; its actual performing resource events use their own rows and protocols.

- Selected flow: Remote technical support service session
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_support`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Qualified head-office service unit-period (`service_output`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Unit-group identity: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`. This support does not establish the selected product-flow identity.

Reference-output qualifications: 1 Item(s); cp_service counts accepted equivalent unit-periods Q, including all declared duties.

- Selected flow: Qualified head-office service unit-period
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_service`
- Sources: `un-cpc3`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Office operation and consumable stock (`p_office`)

#### Inputs

##### Product flows

###### Alternating current (`office_electricity`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Unit-group identity: Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`. This support does not establish the selected product-flow identity.

Mandatory quantity derivation and state restrictions: Attributable metered kWh × 3.6 MJ/kWh; calc_current then calc_reference; cp_office.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_electricity)
  - Upper: max(H_office_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for office_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased hot water heat (`office_heat`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Measured delivered heat MJ, only for actual hot-water supply; calc_current then calc_reference.

- Selected flow: Purchased hot water heat
- Flow property / unit: Energy / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_heat`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_heat)
  - Upper: max(H_office_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for office_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Potable tap water (`office_water`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Measured tap water m3; calc_current then calc_reference.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_water)
  - Upper: max(H_office_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for office_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated office printing paper (`office_paper`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Use only the unposted unexpanded paper-equivalent quantity n_release in kg eligible for the declared supplier/stage expansion under calc_stock, then calc_reference. Physical withdrawal/loss kg is a nonexpandable movement ledger. If manufacture is already posted (F), this row carries no new manufacture; if already expanded and carried (V), post its released vector coordinate in the separate stock-vector ledger, never expand this physical amount. New unposted native (N) and carried vector (V) are mutually exclusive for each burden coordinate.

- Selected flow: Uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`

###### HFC-134a refrigerant (`refrigerant_charge`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Only confirmed HFC-134a systems: newly unposted supply equivalent released from unused stock for consumption or irreversible loss, using cp_refrigerant, calc_refrigerant and calc_stock state N; then calc_current and calc_reference. Physical charging includes paired recovered/internal transfers in a nonexpandable ledger, not new manufacture. State F has no repeated upstream supply; state V releases its carried vector separately.

- Selected flow: HFC-134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `ghg-product-2011`

#### Outputs

##### Elementary flows

###### HFC-134a to air (`refrigerant_air`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Record species-specific evidenced HFC-134a release to air under cp_refrigerant and calc_refrigerant. A balance estimate is admissible only with matched unused/circuit/recovered boundaries, paired transfers, all non-air exits and transformation identified, and quantified uncertainty reconciled. Unexplained residual stays an unresolved gap, not an air emission or zero. No CO2 formula; calc_current and calc_reference.

- Selected flow: HFC-134a to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_refrigerant`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_refrigerant_air)
  - Upper: max(H_refrigerant_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for refrigerant_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Digital delivery (`p_digital`)

#### Inputs

##### Product flows

###### Virtual server computing service (`cloud_compute`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Metered configured server-hours with location and configuration, supplier scope; calc_current and calc_reference.

- Selected flow: Virtual server computing service
- Flow property / unit: Time / server-hour
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cloud`
- Sources: `ghg-product-2011`

###### Data network transmission service (`network_transfer`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Metered transferred GB with byte convention and supplier boundary; calc_current and calc_reference.

- Selected flow: Data network transmission service
- Flow property / unit: Information / GB
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_network`
- Sources: `ghg-product-2011`

### Process: Reusable assets and infrastructure (`p_assets`)

#### Inputs

##### Product flows

###### Laptop computer (`laptop_share`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Unit-group identity: Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159`. This support does not establish the selected product-flow identity.

Mandatory quantity derivation and state restrictions: Original quantity N0 and remaining native inventory R for each serialized laptop phase; calc_asset then calc_reference.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_laptop`
- Sources: `ghg-product-2011`

###### Lithium-ion laptop battery (`battery_share`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Measured original battery mass and replacement date; no assumed device mass; independent calc_asset phase and calc_reference.

- Selected flow: Lithium-ion laptop battery
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_battery`
- Sources: `ghg-product-2011`

###### Office building floor area provision (`building_share`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Measured attributable occupied m2-year from cp_building, expanded by a boundary-matched building-provision dataset, then calc_reference. Supplier provenance must disclose its asset history and bounded construction burden; this already bounded m2-year provision service is expanded directly once and never receives a second foreground native-asset draw. A native building model requires separate atomic material cards in place of this service, not in addition.

- Selected flow: Office building floor area provision
- Flow property / unit: Area-time / m2-year
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_building`
- Sources: `ghg-product-2011`

### Process: Meetings, travel and accommodation (`p_travel`)

#### Inputs

##### Product flows

###### Passenger rail transport service (`rail_travel`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Actual route distance × travellers; attributable trips; calc_current then calc_reference.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger-distance / passenger-km
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rail`
- Sources: `ghg-product-2011`

###### Passenger air transport service (`air_travel`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Actual flight route, cabin and passenger-km; itinerary evidence and factor compatibility; calc_current then calc_reference.

- Selected flow: Passenger air transport service
- Flow property / unit: Passenger-distance / passenger-km
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_air`
- Sources: `ghg-product-2011`

###### Hotel room accommodation service (`hotel_stay`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Actual occupied room-nights and location, no per-employee default; calc_current and calc_reference.

- Selected flow: Hotel room accommodation service
- Flow property / unit: Number of room-nights / room-night
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hotel`
- Sources: `ghg-product-2011`

### Process: Waste generation, custody and treatment (`p_treatment`)

#### Inputs

##### Product flows

###### Waste paper recycling treatment service (`paper_recycling`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Only operator-confirmed actual paper recycling completion kg; pending separately; calc_waste and calc_reference.

- Selected flow: Waste paper recycling treatment service
- Flow property / unit: Mass treated / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_recycling`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_recycling)
  - Upper: max(H_paper_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lithium-ion battery hydrometallurgical treatment service (`battery_recycling`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Only compatible chemistry and documented actual hydrometallurgical operator completion kg; other actual routes need separate atomic cards; calc_waste and calc_reference.

- Selected flow: Lithium-ion battery hydrometallurgical treatment service
- Flow property / unit: Mass treated / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_battery_treatment`
- Sources: `ghg-product-2011`

#### Outputs

##### Waste flows

###### Waste uncoated office paper (`paper_waste`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Generated paper kg by original cohort, stock and transfer event; calc_waste and calc_reference.

- Selected flow: Waste uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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

###### Waste lithium-ion laptop battery (`battery_waste`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Actual retired lithium-ion battery kg; identify chemistry, generating event and original Q; calc_waste and calc_reference.

- Selected flow: Waste lithium-ion laptop battery
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_battery_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_battery_waste)
  - Upper: max(H_battery_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for battery_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sanitary wastewater (`sanitary_water`)

Include this exchange only when its specific route is actually present and attributable to the declared service; retain quantity, units and evidence under its process-owned protocol.

Mandatory quantity derivation and state restrictions: Metered discharge or explicit water balance excluding evaporation/other outlet; actual sewer operator and treatment; calc_waste and calc_reference.

- Selected flow: Sanitary wastewater
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated foreground (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_wastewater`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sanitary_water)
  - Upper: max(H_sanitary_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for sanitary_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_current | current operations | Subdivide directly metered activities first. For each remaining shared event, record a complete finite nonnegative physical pool x_e and all beneficiary drivers d_ej, including other services, failure/rework, idle and overhead. Every driver must be finite, nonnegative and complete; if x_e>0 require sum_j d_ej>0, then a_ej=d_ej/sum_j d_ej with 0<=a_ej<=1 and sum_j a_ej=1. A known zero pool posts zero without division; unknown pool/driver is not zero, and a positive pool with zero/missing drivers blocks allocation until justified subdivision or drivers exist. Explicitly allocate failure/idle shares to responsible cohorts. Allocate before supplier expansion and normalize once; keep signed vector coordinates and units separate. Turnover/transfer prices are not automatic causality; fallback economics requires justified limitations and sensitivity. | ghg-product-2011 |
| a_assets | reusable native asset/component phases | For each original native asset/component phase retain finite N0>=0, cumulative native posting 0<=P<=N0, R=N0-P>=0, and a separate per-coordinate finite vector history/remainder. Capacity C and observed use u must be finite with C>=0 and 0<=u<=C; include all beneficiaries and idle/failed capacity. If C>0, f=u/C in [0,1], draw=R*f with 0<=draw<=R, R_close=R-draw and C_close=C-u; allocate draw with valid complete shares under a_current. Apply f separately to each vector remainder, preserving signs and coordinate units; native and vector are alternative representations for the same component, not additive burdens. If R=0, manufacturing draw is zero, while actual operations still count. If C=0, only u=0 is admissible and no ratio is evaluated; R>0 requires evidenced prospective capacity revision before a later draw or retirement residual settlement. Missing/nonfinite history or u>C blocks draw; never repair it by negative R or retrospective rewriting. Revisions preserve all prior postings and remaining burden; replacements start independent phases. Retirement posts residual once to evidenced responsible cohorts and original Q; native and every vector coordinate must independently close prior+draws+remaining+retirement to original. No second asset draw is applied to the already bounded building_share m2-year service. | ghg-product-2011 |
| a_stock | consumable stock coordinates | For each physical receipt cohort use the complete transfer balance in calc_stock with measured units and original responsibility/Q. Each burden stage/coordinate is partitioned into three disjoint states: F, finalized immutable prior posting; N, unposted unexpanded native-equivalent quantity with its own unit, stage and compatible supplier reference; V, unposted already-expanded vector coordinate with its own unit and provenance. Declare fractions and transition keys; a coordinate cannot be N and V simultaneously. Physical movements W/L/C are nonexpandable ledgers, not a second product input. Release only the N portion on withdrawal or irreversible loss for supplier expansion; record its exact n_release, unit, supplier/stage and original cohort before division. Release V only into the separate stock_vector_release entry keyed by cohort, event and coordinate; no supplier expansion of V. F never repeats. Once N is expanded/posted, preserve that immutable posting and remove it from remaining N; expansion to a still-carried V is a single keyed N-to-V transition, never two burdens. Closing stock retains remaining N and V independently; no summing kg with another native unit or vector units. Allocate unused irreversible loss to original responsible cohorts/Q and keep waste generation/treatment separate. Unknown history or coordinate partition remains a gap. | ghg-product-2011 |
| a_duties | finite support and treatment | Finite contractual follow-up, retention, support or treatment duties are event obligations bound to original cohort/Q with trigger, quantity, deadline, representation and version. Do not spread actual current operational treatment by asset lifetime or invent generic durable waste obligations. Scenario estimates are separately identified; actual completion replaces the same scenario or posts its versioned actual-minus-scenario delta once. Prior stored waste retains generating responsibility and historical Q even when paid/treated later. | ghg-product-2011 |
| a_credits | all outputs | No automatic credit for corporate growth, strategic efficiency, recycling or reputational benefit. Keep physical outputs and treatment residuals; any separately studied substitution needs explicit function, destination and separate scenario, not a negative default exchange. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | p_service | service_output | service register | recipient legal/unit id; same-enterprise proof; mandate; stratum; dates; magnitude; quality; accepted Q; rejected/rework hours; finite duties | Reconcile signed mandate, dated strategic decisions and recipient acceptance; count only equivalent completed unit-periods; retain partial and failed work costs. | Item(s); hour | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_support | p_service | contract_support | purchased support receipt | supplier contract; boundary-compatible session definition; actual accepted sessions; original cohort/Q; linked duty/event id; supplier inclusions; actual/scenario version; settlement key | Match an actual purchased support exchange to supplier acceptance and the original duty cohort. Never turn internal strategic follow-up into a purchased session; identify supplier-inclusive electric/cloud/travel portions and exclude duplicate resource expansion. Mandatory aggregation derivation: Sum only actual compatible purchased sessions; calc_event then calc_reference by original Q once | Item(s) | Each purchased exchange and close | Original delivery plus finite duty deadline | Named supplier/head office and original service cohort | per reference flow | Contract, supplier acceptance, compatible supplier reference and non-overlap evidence |
| cp_duties | p_service | nonexchange internal strategic follow-up obligation register | nonexchange duty/event ledger | mandate; original cohort/Q; event id; internal/purchased boundary; trigger/deadline; performers; actual/pending/scenario version; actual performing row/event/protocol links; native quantity/unit; supplier reference/boundary; included portions; per-coordinate vector and settlement key | Identify each finite internal strategic follow-up duty without an input exchange. Link actual electricity/cloud/travel or other performing events to their own process-owned row/protocol; reconcile every included and excluded supplier portion. A purchased support exchange uses cp_support instead; the duty register is a nonadditive link, not another burden. | event identifiers; linked native units; each vector coordinate unit separately | Each duty trigger, performance and close | Original delivery through finite deadline and later actual settlement | Original recipient/head-office cohort plus actual performing process/site | calc_event deduplicates row/event/posting keys; attributed native quantities expand once by compatible suppliers and normalize once by original Q; pending separately versioned | Mandate, duty proof, row-level measured resource records, supplier scopes and immutable settlement references |
| cp_office | p_office | office_electricity | meter and invoice | meter id; opening/closing kWh; period; site; provider; voltage; all service/idle shares | Read calibrated meter and reconcile bills and submeter boundaries; allocate before converting kWh to MJ. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow | kWh; MJ | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_heat | p_office | office_heat | heat meter | delivery meter; MJ or kWh; supply type; area-time drivers; all recipients | Read delivered-heat meter; convert kWh × 3.6, avoid boiler fuel duplication. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow | MJ | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_water | p_office | office_water | water meter | opening/closing m3; litres conversion; all occupants; discharge and evaporation | Read water meter, reconcile all outlets; litres / 1000 = m3. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow | m3 | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_paper | p_office | office_paper | stock and representation ledger | physical SKU/grammage/sheets/net kg; O/I/W/L/C per receipt; original responsible cohort/Q; immutable F posting ids; N quantity/unit/stage/supplier; V coordinate/unit/source; released and closing N/V; unique transition/posting keys; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Weigh paper or supplier g/m2 × measured m2/sheet × sheets /1000 = kg; reconcile physical cohorts. Independently audit F/N/V per burden coordinate against original receipts and past postings. Record physical movement as nonexpandable; n_release alone is eligible for supplier expansion, and carried V releases only to stock_vector_release. Mandatory aggregation derivation: calc_stock independently closes physical and N/V/F coordinates; apply calc_reference to released N or V once using original Q For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | physical kg; N kg-equivalent per declared stage; each V coordinate unit separately | Each receipt, withdrawal, loss and close | Original receipt/history through current close | Named paper stock location and original responsible cohorts | per reference flow | Weighing/supplier records, immutable prior postings, compatible supplier references and coordinate reconciliations |
| cp_refrigerant | p_office | refrigerant_charge; refrigerant_air | chemical stock and fate ledger | species and purity; dates; unused stock U opening/receipts/to-circuit/return/loss/closing; installed circuit C opening/from-U/from-recovered/recovery/other exits/transformation/closing; recovered stock H opening/from-circuit/recharge/export/non-air fate/closing; paired transfer ids; F/N/V supply history; evidenced air kg; non-air destinations/speciation; uncertainty/residual; served cohorts/Q; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Weigh species-specific cylinders and circuit records with matched temporal/spatial boundaries; keep U, installed C and recovered H ledgers separate and pair every internal transfer once. Verify actual air releases using species-specific leak/release measurements or a fully resolved balance under calc_refrigerant. Other fates/transformation require destination/speciation evidence and separate actual cards; unknown residual is a gap. Recovered recharge does not acquire new manufacture; expand only actually released unposted N or carry V per calc_stock. Mandatory aggregation derivation: calc_refrigerant closes each compartment and air/non-air/unknown separately; calc_stock tracks remaining supply burden; calc_current and calc_reference only on valid eligible quantities For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | kg HFC-134a for each physical compartment and N-equivalent; V coordinate units separately | Each transfer/maintenance/release and close | Full original supply/circuit/recovered histories through close | Named refrigerant storage/circuit/operator and all served cohorts | per reference flow | Calibrated cylinder records, circuit inventory, transfer matching, species-specific release and destination proof, quantified uncertainty |
| cp_cloud | p_digital | cloud_compute | supplier workload log | server configuration; hours; region; electricity/hardware/network included; job and idle allocation | Export supplier configured workload logs; reconcile billing units and supplier dataset boundary, retain failed workloads. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow | server-hour | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_network | p_digital | network_transfer | traffic counter | bytes sent/received; duplication policy; network region; scope; provider overlap | Export counters and deduplicate transfers; declare decimal GB = 10^9 bytes or convert other convention explicitly. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow | GB | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_laptop | p_assets | laptop_share | asset register | serial; original N0; phase dates; manufacturer inventory; previous posted; remaining R; actual/remaining capacity; failed/idle beneficiaries; retirement | Read serialized asset and usage history; manufacturer primary inventory or compatible secondary dataset; count N0 from receipt, never infer mass. Declare all measured component quantities or supplier coverage; no compound component flow labels. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow | Item(s); device-hour | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_battery | p_assets | battery_share | component register | component serial; chemistry; measured kg; installation/removal; parent overlap; N0/R; remaining capacity/history | Weigh documented battery configuration or supplier primary net-mass record; start independent replacement phase; remove included initial component overlap. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow | kg; device-hour | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_building | p_assets | building_share | building inventory and tenancy | site; measured m2; dates; building source inventory; original capacity; prior allocations; remaining R; supplier inclusions | Reconcile floor plan, lease and construction primary inventory or compatible dataset; m2 × actual days / declared days-per-year; no universal building lifetime. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow | m2-year | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_rail | p_travel | rail_travel | itinerary | trip id; purpose; origin/destination; passengers; actual route km; other beneficiaries; supplier scope | Reconcile tickets and traveller logs; passengers × actual km; disclose proxy distance and uncertainty. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow | passenger-km | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_air | p_travel | air_travel | flight itinerary | segments; cabin; route km; passengers; purpose; all beneficiaries; factor boundary; non-CO2 treatment | Reconcile boarding/booking and segment distance; passenger-km, no spend conversion; record aviation non-CO2 method separately if modelled. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow | passenger-km | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_hotel | p_travel | hotel_stay | accommodation receipt | rooms; occupied nights; location; sharing; included meals/energy; purpose | Reconcile actual room-nights and lodging supplier scope; remove duplicate utilities. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow | room-night | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_paper_waste | p_treatment | paper_waste | waste custody and operator ledger | batch; chemistry; generation date/process; original cohort/Q; opening/generated/dispatch/received/completed/closing; route/operator; prior scenario; completion evidence; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh or meter paper; verify custody transfers and operator completion separately; retain historical originating Q and chemistry-specific route evidence. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_battery_waste | p_treatment | battery_waste | waste custody and operator ledger | batch; chemistry; generation date/process; original cohort/Q; opening/generated/dispatch/received/completed/closing; route/operator; prior scenario; completion evidence; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh or meter lithium-ion battery; verify custody transfers and operator completion separately; retain historical originating Q and chemistry-specific route evidence. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_wastewater | p_treatment | sanitary_water | waste custody and operator ledger | batch; chemistry; generation date/process; original cohort/Q; opening/generated/dispatch/received/completed/closing; route/operator; prior scenario; completion evidence; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh or meter sanitary wastewater; verify custody transfers and operator completion separately; retain historical originating Q and chemistry-specific route evidence. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | m3 | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_recycling | p_treatment | paper_recycling | waste custody and operator ledger | batch; chemistry; generation date/process; original cohort/Q; opening/generated/dispatch/received/completed/closing; route/operator; prior scenario; completion evidence; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh or meter paper recycling; verify custody transfers and operator completion separately; retain historical originating Q and chemistry-specific route evidence. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |
| cp_battery_treatment | p_treatment | battery_recycling | waste custody and operator ledger | batch; chemistry; generation date/process; original cohort/Q; opening/generated/dispatch/received/completed/closing; route/operator; prior scenario; completion evidence; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh or meter hydrometallurgical battery treatment; verify custody transfers and operator completion separately; retain historical originating Q and chemistry-specific route evidence. Mandatory aggregation derivation: Use linked calculation at cohort scale; sum attributable events; divide by original Q once to per reference flow For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg | Each event and period close | Full cohort plus original opening history and finite future duties | Named head office, recipients, supplier/site and all beneficiaries | per reference flow | Dated originals, calibrated measurement or supplier evidence, reconciliation, uncertainty, reviewer trace |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_reference | all inventory rows | Require original Q_j finite and >0, established by cp_service equivalence evidence. v_j = attributed eligible native exchange / Q_j OR attributed already-expanded vector coordinate / Q_j, never both for the same component; reference output=1 Item(s). Physical nonexpandable stock movements and nonexchange duty links are disclosed but not supplier-expanded or added as burden. Never divide a supplier result already expressed per this reference again; keep each numerator coordinate unit separate. | eligible attributed N; separate V coordinate; positive finite Q_j; cp_service; original responsibility | per reference flow with representation and coordinate unit | ghg-product-2011 |
| calc_current | current operations | For direct submetered portions reconcile sum_j x_ej=x_e without an invented division. For a shared positive finite x_e, require all finite d_ej>=0 and D=sum_j d_ej>0; a_ej=d_ej/D and x_ej=x_e*a_ej, with complete beneficiary closure. For known x_e=0 post zero without division; missing/unknown is not zero. Reject nonfinite/negative pools or drivers; any signed outflow/removal needs its own explicit sign convention, not hidden cancellation. Convert units and expand eligible N only after allocation, never physical nonexpandable stock movements or already carried V. | x_e; complete d_ej; D; supplier boundary; N/V/F state | cohort inventory with finite share evidence | ghg-product-2011 |
| calc_asset | laptop_share; battery_share | Validate native N0,P,R and C,u under a_assets before arithmetic. If C>0 and 0<=u<=C, f=u/C; draw=R*f, 0<=draw<=R; R_close=R-draw, C_close=C-u; valid complete beneficiary draws sum to draw. If C=0 require u=0 and do not divide; any remaining R waits for evidenced prospective capacity revision or retirement. R=0 draws zero manufacture; actual operations remain. Apply f independently to each finite signed vector remainder; close native and per-coordinate histories independently and choose one burden representation. Exclude building_share service from foreground asset draw. | N0; P; R; C; u; prior postings; complete beneficiaries; vector-coordinate history | bounded native share or corresponding vector, never both | ghg-product-2011 |
| calc_stock | office_paper; refrigerant_charge |  For each separately unit-labelled N coordinate n_open+n_receipts+n_transfer_in=n_release+n_transfer_out+n_close; n_release is the unposted native-equivalent share of actual withdrawal/irreversible loss, with supplier and stage explicitly pinned. For each V coordinate V_open+V_receipts+V_transfer_in=V_release+V_transfer_out+V_close; post V_release solely to stock_vector_release. F prior postings are immutable and excluded from both new expansion and carried remainder. Any N-to-V conversion has one key: deduct N, create compatible carried V, never both released N and V. Preserve original responsible cohort/Q and never aggregate unlike native units or native with vector. Physical W+L is a nonexpandable ledger even when all original burden is F. Declare the stock control volume, covered stores/users/transit, lot and common interval, with one compatible physical unit. Usable material still held within that boundary is closing stock, not consumed. Use mutually exclusive gross categories: opening+purchase_receipts+unused_transfer_in=actual_consumption+irreversible_unused_loss+unused_transfer_out+closing. unused_transfer_in includes unused returns from outside; unused_transfer_out includes unused supplier returns and outward reallocations. Neither is consumption, irreversible loss, waste generation or a new manufacture call. Do not also include those same events in purchase_receipts or in netted issues. For work-area issue/return records derive actual consumption from traced use and all ending stock; internal movements cancel once, and gross withdrawals minus returns alone cannot count external unused transfers as consumption. Retain dated paired counterparty/event IDs and each portion's original manufacturing status, history, units and responsible cohort/Q. Transfer unposted native equivalents and carried-vector coordinates with the unused portion rather than releasing them to current service. For each unposted native or vector coordinate separately: opening+receipts+transfer_in=posted_for_consumption_or_loss+transfer_out+closing; posted history stays immutable. Original remaining balances include traced transferred balances as well as locally held balances. This does not authorize new supplier expansion, an automatic credit/refund, or silent loss of responsibility. Unknown transfer status or signed reconciliation residual is an explicit blocking gap, never an inferred consumption or loss. | physical O/I/W/L/C; F history; each N unit/stage/supplier; each V coordinate/unit; Q_origin; transition keys; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | eligible n_release or separate stock_vector_release plus closing N/V and physical balance | ghg-product-2011 |
| calc_refrigerant | refrigerant_charge; refrigerant_air | For species HFC-134a, close unused U, installed circuit C and recovered H separately: each opening+external/internal inputs=closing+paired internal outputs+identified air+identified non-air exits+identified transformation+unknown residual. Pair U-to-C, C-to-H and H-to-C transfers, cancel them only in the combined total, and retain chemistry/purity conversions. Air is the independently evidenced species release; balance-derived air is allowed only after other fates and matched boundaries are resolved and uncertainty supports that estimate. Otherwise residual stays gap. Positive/negative uncertainty is disclosed, never forced into zero or air. Apply calc_stock F/N/V to new unposted supply/irreversible loss; recovered/internal transfers retain previous burden state and receive no new manufacture. | U/C/H inventories; paired transfer ids; species release/non-air/transformation evidence; uncertainty; F/N/V history | separate physical closure, eligible new supply and evidenced air; unknown residual remains gap | ghg-product-2011 |
| calc_event | contract_support; cp_duties | Enumerate finite purchased/internal duty event ids and original positive finite Q. Internal duties are nonexchange register entries linked to actual performing row/event/protocol quantities; expand each attributed native resource once using compatible supplier references, excluding supplier-inclusive duplicate portions. Purchased support uses only actual cp_support exchanges, not a surrogate input for internal work. Pending scenarios remain separate. For each event/coordinate, actual replaces the same versioned scenario or posts actual-minus-scenario once with an immutable settlement key; the register is nonadditive and never charges the performing vector again. Normalize the chosen resource or vector representation once by original Q. | cp_duties; cp_support; performing row/event/protocol links; measured units; compatible suppliers; Q_origin; actual/scenario version; unique settlement keys | original-cohort obligation evidence and deduplicated resource inventory | ghg-product-2011 |
| calc_waste | paper_waste; battery_waste; sanitary_water; paper_recycling; battery_recycling | For each original waste lot keep its generating cohort and original finite positive Q, one common interval [t0,t1) and a declared compatible material/moisture/input basis. G_store, T_transit and O_pending are mutually exclusive generator, transit and operator-pending states. Reconcile G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G; T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T; O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O. Every direct transfer, rejection, return and pre-completion loss has dated event IDs and an explicit direction: an operator return via transit is O other_out/T other_in, then T return_received_G/G return_received_G. A direct operator-to-generator return uses O other_out/G other_in instead; direct generator-to-operator delivery uses G other_out/O other_in. A dedicated dispatch, receipt or return_received_G event is never repeated in other_in/other_out. Split other_out into paired internal transfers, actual boundary exits and independently evidenced pre-completion losses with specific fate and continuing responsibility. Cancel paired internal legs only once before summing: total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss. Gross repeated dispatch/receipt is not new generation or completion. Stocks and actual flows are finite nonnegative; retain signed unexplained residuals as blocking gaps, not inferred air, completed input or balancing quantities. completed_input is actual original input whose specifically named operation completed, not receipt, pretreatment loss or recovered-product yield. If partial processing changes physical composition, keep O_pending in evidenced original-input status equivalents including unfinished process portions, separately from measured physical stocks; an unresolved conversion blocks reconciliation. Separately reconcile the actual treatment process: physical opening stock+actual feed+auxiliary water+each other material input=physical closing stock+products+residues+species-specific releases/losses, on matched mass/constituent/moisture bases; energy retains its own units. Process feed can differ from completed input during the interval. Treatment products, residues and releases are not additional pre-completion losses or second deductions from pending status, and supplier-covered releases are not posted twice. Omitting openings requires an evidenced zero-opening lot origin over the whole cumulative interval; simple forward-only equations additionally require no reverse/other flows. Retain original Q through custody, scenario replacement and any transferred follow-on duties; successive downstream stages cannot multiply completion of the same named operation. Keep actual and pending/scenario states separate; actual evidence replaces its matched forecast or posts one delta, never adds both. Only evidenced completion calls a compatible treatment supplier using its own positive compatible reference quantity, then normalizes once by original Q. | generation/custody/operator ledgers; chemistry; original Q; scenario keys; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | mass/volume closure and original cohort treatment inventory | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Synthetic balance examples (not observed data or default factors)

Non-unit cohort Q = 4 accepted equal unit-periods. A shared event uses 120 kWh: causal service A/B/idle shares 0.5/0.3/0.2 give 60/36/24 kWh, totaling 120. The documented idle policy attributes idle 15/9 kWh to A/B, giving final A/B 75/45 = 120 kWh. If A has Q_A = 4 and B has Q_B = 3, A is 18.75 kWh = 67.5 MJ per reference flow, B is 15 kWh = 54 MJ; 4×67.5 + 3×54 = 432 MJ = 120×3.6. No subsidiary production is included.

Asset example: original N0 = 1 laptop; illustrative B0 = 100 vector units; prior posting P = 0.2 and B_post = 20. Remaining R = 0.8, C = 800 device-hours. Current use 200 hours includes A/B/failed = 100/60/40; draw = 0.2 laptop = 20 vector units, distributed 10/6/4. A documented failure policy assigns failed 2/2 to A/B, so final 12/8, summing 20; for Q_A=4 and Q_B=2 this is 3/4 vector units per reference. Closing R=0.6 and C=600. A prospective capacity revision to 300 preserves R=0.6 and prior 40 vector units; next use 100 draws 0.2 = 20 vector units, leaving R=0.4,C=200. Retirement posts residual 0.4 = 40 once to documented responsible cohorts; lifetime 20+20+20+40=100. Replacement battery has its own measured N0 and phase, no recharged laptop manufacture.

Stock example (one illustrative manufacture coordinate only): opening physical paper 10 kg, receipts 2 kg, withdrawal 6 kg, unused irreversible loss 1 kg, closing 5 kg: 10+2=6+1+5. Opening 10 kg had immutable F manufacture posting of 40%=4 kg-equivalent, already expanded to 8 vector units using illustrative compatible supplier S_p=2 vector units/kg-equivalent. New receipts 2 kg have no prior posting. Physical opening withdrawal/loss/closing are 5/1/4 kg, and receipt withdrawal/closing 1/1 kg. N alternative: remaining opening n_open=6 kg-equivalent splits release 3+0.6=3.6 and close 2.4; new n_receipts=2 splits release 1 and close 1. Thus 6+2=4.6 released+3.4 closing kg-equivalent. Only n_release=4.6 is eligible for S_p; per original Q=4, office_paper input is 1.15 kg-equivalent/reference, yielding 2.3 vector units/reference. The physical 7 kg withdrawal/loss (=1.75 kg/reference) stays nonexpandable. V alternative instead: opening carried V=12 and receipts V=4 split V_release=7.2+2=9.2 and V_close=4.8+2=6.8 vector units; stock_vector_release=9.2/4=2.3 per reference, office_paper has zero new eligible N for this coordinate and no supplier expansion. Never add the N and V alternatives. Either history closes F8+release9.2+close6.8=24 original vector units; F8 never repeats. Unknown coordinates remain gaps; different units are not summed.

Treatment example, independent of the paper stock example: historical cohort H, Q_H=2, opens with 8 kg waste paper; new cohort A, Q_A=4, generates 3 kg. Dispatch H6/A1 leaves generator H2/A2 =4 kg. Receive H5/A1 =6 kg, leaving H1 in transit. Complete H4/A1 =5 kg, leaving operator H1. Total 11 = 4 generator + 1 transit + 1 operator + 5 completed. Confirmed paper recycling treats only completed 5 kg; output recoverate/residue and water/emission balances require operator records. If historical scenario for completed H4 was 10 vector units and actual is 12, replace 10 with 12 or post keyed delta +2 once: 1 additional unit per H reference, never divide by current Q_A. Remaining H4 and A2 kg stay pending with separately identified scenarios; actual A1 is divided by Q_A only. Storage/dispatch/receipt impacts are distinct actual events with their generating cohort; no automatic asset-lifetime fraction.

Finite-duty example, independent of other examples, uses one illustrative environmental vector coordinate and synthetic compatible supplier references, not empirical factors. Cohort Q=4 has internal strategic follow-up events f1/f2/f3 with a fixed deadline in cp_duties; none is a purchased contract_support session. f1 actual office_electricity=2 kWh=7.2 MJ × S_e 0.5 vector units/MJ gives 3.6; actual cloud_compute=1 configured server-hour × S_c 2.4 vector units/server-hour gives 2.4, total 6. f2 actual office_electricity=1 kWh=3.6 MJ gives 1.8; cloud_compute=11/12 server-hour gives 2.2, total 4. Each quantity has its own cp_office/cp_cloud event id and supplier reference. S_e covers office terminal electricity only; S_c includes cloud electricity/hardware, which are not added again. The cp_duties link is nonadditive. f3 pending scenario is office electricity 1 kWh→1.8 plus cloud 4/3 server-hour→3.2, total 5. Actual-only total=10/4=2.5 and pending=5/4=1.25 per reference, combined declared scenario-inclusive=3.75. Later f3 actual 2 kWh→3.6 plus cloud 17/12 server-hour→3.4 gives 7. Replace scenario5 by actual7 or post event/coordinate/version-keyed delta+2 once; total becomes17/4=4.25. Original Q stays4 in a later reporting year; resources already posted through their performing rows are not charged again by calc_event, and no asset-life fraction is used.

Refrigerant example, independent of other examples, uses HFC-134a kg and Q=4. Unused U opens4, receives2 newly unposted kg, sends3 to circuit and closes3: 4+2=3+3. The actual new 2-kg receipt is the portion consumed, while the other1 sent to circuit comes from previously posted stock; N release2 kg (0.5 kg/reference) alone may acquire new supplier manufacture; the physical3 kg transfer is not an expandable input. Circuit C opens10, receives U3 and recovered recharge1, sends2 to recovered H, exports0.5 to a documented non-air treatment destination, has independently evidenced air release0.2, and closes11: 10+3+1=11+2+0.5+0.2+unknown0.3. Recovered H opens1, receives2, recharges1 and closes2: 1+2=1+2; its paired recovered charge has no new manufacture. Combined physical input=U4+C10+H1+external2=17; closing U3+C11+H2=16, non-air export0.5, evidenced air0.2 and unknown0.3 close to17. Air row=0.2/4=0.05 kg/reference only; non-air destination transfer=0.5/4=0.125 and unresolved residual=0.3/4=0.075 are separately disclosed and cannot be converted to air or zero. The balance-derived air inference is blocked until the0.3 residual and quantified uncertainty/other fates are resolved. Non-air transfer is not completed treatment; actual destination/chemistry requires its own atomic route/protocol before a complete dataset claim. All chemical supply histories retain F/N/V state; the example is synthetic, not a default leak rate.

Finite-boundary example, independent of other examples: a positive5 kWh pool with driver sum0 is blocked, not divided or assigned zero; a known0 kWh pool posts zero without division. An asset has original N0=1, prior P=0.8, R=0.2, and original vector100 with prior80 and remaining20. At C=0 and u=0 no ratio or draw occurs; R0.2/vector20 remain. Proposed use1 is inadmissible until an evidenced prospective capacity revision to C=2, which leaves prior0.8/80 and remaining0.2/20 unchanged. Then u=1 gives f=0.5, native draw0.1 OR vector draw10, closing R0.1/vector10 and C1. For original Q=4, the draw is0.025 native units OR2.5 vector units/reference, never their sum. Later retirement of the unused remainder posts native0.1 OR vector10 once to that documented original Q, giving another0.025 OR2.5/reference. Native1=0.8+0.1+0.1 and vector100=80+10+10 close independently; no negative balance or retrospective rewrite is allowed.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all rows | Verify actual identity, units and applicable route; blank UUIDs remain gaps; count support is not product identity. | Official object chain and supplier records |
| dq_coverage | all processes | Screen every stratum and duty; date-match sources, avoid monetary substitution; disclose proxies, allocation sensitivity and pending actual evidence. | Mandates, reconciled records and sensitivity |
| dq_history | assets, stock and waste | Require original quantities, prior postings, remaining balances, original Q and scenario versions; missing historical data prevents complete claims. | Versioned cohort and custody ledgers |

### Transfer and return arithmetic illustrations

These are synthetic bookkeeping cases, not measured defaults. For a waste period with operator opening2 kg, no generation/receipt/completion, and an operator return2 kg still in transit: O 2=0+other_out2; T other_in2=closing2. If received back by the generator, T other_in2=return_received_G2 and G return_received_G2=closing2. A direct return instead pairs O other_out2 with G other_in2 and leaves transit zero.

A separate zero-opening waste lot generates10 kg, is dispatched/received10, returns2 through transit to its generator, and is dispatched/received2 again before the same operation completes10. Gross dispatch and receipt are12, but G: 10+return2=dispatch12; T: dispatch12+return-leg-in2=receipt12+return-leg-out2; O: receipt12=completed10+return-leg-out2. Overall10=completed10, not12. An independent lot with generation10, evidenced pre-completion loss1 and completion9, all closing stocks0, closes10=9+1. A historical opening2 completed this period closes2=2 with its original Q and no new generation.

### Unused stock transfer arithmetic illustration

This is a synthetic case, not an empirical default. A paper lot with already-finalized manufacture opens10 kg, has no receipts, consumption or irreversible loss, returns2 kg unused to its supplier and closes8 kg. The physical equation is10=transfer_out2+closing8, not consumption2. Its finalized manufacture stays historical with no new manufacture or automatic credit. In a separate lot the same transfer could carry native-equivalent2 kg or an already-expanded vector (4,-0.4) in its own coordinate units: transfer that representation once with the portion and record receiving evidence; current consumption/loss postings remain0. The original remainder is the traced transferred portion plus local closing, not local closing alone.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_scope | reference service | Verify same-enterprise recipient relation, mandate and equivalent Q>0. Distinguish all functional strata and recipient production; no automatic benefit credits. | un-cpc3 |
| v_units | all inventory rows | Every row has one atomic flow, process-owned protocol, numerator unit and common reference denominator. Verify all conversions, supplier references, factor species/compartment and divide once. | ghg-product-2011 |
| v_conservation | all allocations and histories | Check complete finite nonnegative native pool/driver ledgers; positive pool requires positive finite driver sum, known zero bypasses division and unknown is not zero. For each asset require finite nonnegative N0/P/R/C and 0<=P<=N0, 0<=u<=C, 0<=draw<=R; C=0 allows only u=0 and no division, remaining R needs prospective evidence or retirement. Preserve history and close native and every finite vector coordinate independently. Check F/N/V exclusivity, n_release versus physical nonexpandable movements, stock_vector_release posting keys, failure/idle and no repeated manufacture. Never asset-draw a bounded building provision service again. | ghg-product-2011 |
| v_refrigerant | refrigerant_charge; refrigerant_air | Verify unused/circuit/recovered compartment closure, paired internal transfers, exact F/N/V new supply, evidence for air species release, separate non-air exits/transformation and quantified uncertainty. Unknown residual blocks balance-derived air and complete coverage; recovered recharge never adds manufacture. | ghg-product-2011 |
| v_duties | finite obligations and treatment | Bind actual/pending duties to original cohort/Q. Verify dispatch, receipt and operator completion separately, chemistry and route proof, actual/scenario reconciliation and unique settlement key. Receipt or payment alone cannot establish completed treatment; pending duties cannot silently disappear. | ghg-product-2011 |
| v_gaps | dataset profile | Unresolved UUIDs, support units, incomplete upstream or treatment factors, non-equivalent service pooling and missing original history require explicit review; do not claim complete or universally representative methodology. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset only after declared study qualification |
| downstream_use | A qualified intragroup head-office service input with matching magnitude, period, quality and recipient scope |
| allowed_use | Declared service cohort and evidenced compatible extrapolation with uncertainty |
| excluded_use | Generic corporate footprint; all subsidiary production; investment or profit impact; universal service factor; approval or quantified benefits |
| required_metadata | PCR/version/hash; same-enterprise relation; strata and mandate; Q/quality/dates; provider/site; native/vector/supplier choice; allocation; original histories; treatment and duty version keys |
| required_quality_disclosure | UUID/support gaps; foreground coverage; source age; supplier overlaps; scenarios versus actual; remaining balances; uncertainty; exclusions and review needs |
| update_trigger | Mandate, recipient, quality, consolidation boundary or supplier change; asset capacity/retirement; historical correction; duty completion; treatment scenario settlement |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3 | official_guidance | United Nations Statistics Division, Central Product Classification Version 3.0, explanatory notes, division 83, groups 831/8311 and subclass 83118, PDF pp. 413–416. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Official classification and intragroup strategic-service boundary only; not LCA inventory amounts or methodology approval. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pp. 30, 33, 38, 44, 64–65 (printed pp. 28, 31, 36, 42, 62–63). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service magnitude/duration/quality, boundary disclosure and allocation hierarchy. GHG scope, not complete multi-impact LCA rules; no empirical head-office factors, universal asset lives, present law or detailed ledger authority. Detailed executable ledger rules and synthetic examples are authored candidate methods requiring study review. |
