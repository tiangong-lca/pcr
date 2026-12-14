---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-aircraft-without-operator
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Aircraft rental availability without operator

## 1. Scope and Applicability

Cross-provider operational leasing, rental and hiring of aircraft without operator, including aeroplanes and helicopters, all actual capacities and mission classes. Other non-excluded aircraft forms remain in category as distinct evidenced strata; examples in the classification are not an exhaustive list. Duration does not determine classification. Exclude aircraft supplied with operator, purely financial leasing, gliders and hang gliders. A rental output is the fulfilled right and practical ability to use an airworthy aircraft of specified configuration, not carriage of passengers/cargo. This candidate method requires actual records and makes no claim of approved methodology or complete numerical coverage of every technology.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-aircraft-without-operator |
| classification_refs | CPC 3.0:73116 |
| covered_products | Aeroplane/helicopter and other non-excluded aircraft operational lease/rental without operator; conventional, alternative and other actual energy/configuration strata retained |
| excluded_products | Aircraft with operator (66031/66032); financial lease (71152); gliders/hang gliders (73240) |
| representative_product | One fulfilled hour of one contractually specified aircraft duty, independently of brand or model |
| production_route | Acquire and maintain aircraft capacity; contract and hand over; operate under explicit responsibility; maintain/replace and recover through lifecycle |
| market_state | Short or long operational rental; maintained readiness may be used or idle |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Fulfilled aircraft availability without operator for one specified duty |
| How much | 1 aircraft-hour of compatible fulfilled availability; one countable service quantum |
| How well | Declared airworthiness, payload/seating/mission equipment, propulsion and operating envelope, handover and maintenance responsibilities; incompatible qualities form separate strata |
| How long or cycle | Exactly 1 elapsed hour (3600 s) within a stated observation/lifecycle window; actual partial intervals contribute proportionally |
| reference_flow_link | rental_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Aircraft rental availability service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | aircraft fixed-wing/rotorcraft/other class; propulsion and fuel/feedstock; capacity and mission configuration; airworthiness and quality; duty and asset identifiers; actual handover and availability intervals; observation window/timezone/calendar convention; maintenance/operation responsibility; observed/completed/prospective lifetime basis; supplier and inherited-vector coverage; non-CO2/altitude coverage and uncertainty |

The verified count property counts the defined service object; it does not establish the service UUID or a universal item-to-hour conversion. All required qualifiers must be present in the foreground package. Missing Q blocks normalization; it never creates a zero-burden result.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_availability | rental output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | H=(sum_d length_seconds(union fulfilled compatible intervals per duty clipped to W))/3600 in h; Q=H/(1 h). Use actual timestamp elapsed seconds, half-open [start,end), declared timezone, leap/calendar handling and observation clipping. Finite H>0 is required. A calendar month is not 30 days and an aircraft-hour is not a flight-hour or passenger-km. |
| m_native | all inventory | Actual native property | Declared compatible units | Keep raw quantity, unit conversion, attribution, native B, supplier expansion and Q stages distinct. No mass/lifetime/density or aircraft-to-transport conversion is assumed. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Specified actual aircraft/asset and supplier cradle-to-gate manufacturing boundary, installed original components and prior lifecycle postings |
| starting_condition_role | Collected start state, not a cut-off eliminating manufacture or prior burden |
| product_classification_scope | CPC 3.0:73116 |
| recursive_input_rule | A procured same-category rental is a distinct native service input with supplier R, scope and exact duty lineage; expand its supplier once and exclude those contained assets/operation from own pools. Unknown overlap is unresolved. |
| upstream_dataset_requirement | Configuration-, geography-, time- and unit-compatible supplier inventories with original reference extent and declared manufacture/maintenance/use/EOL coverage |
| disclosure | Separate asset, rental, use, maintenance and recovery modules; lifecycle basis, all actual configurations, responsibility transfers, missing evidence and scenarios. Downstream handoff states whether actual use is already included. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_lifecycle | all processes | Include aircraft original manufacture and replacements, enabling capital, delivery/ferry, control and office activity, scheduled/unscheduled maintenance and checks, tools, ground and actual linked lessee operation, storage and end of life. Match supplier coverage before adding disaggregated inputs. NLR/DLR source-case exclusions are not rental exclusions. Aircraft without operators defines the rental product, not a zero-use lifecycle. | nlr-dlr-aviation-2025 |
| b_ownership | operation | Separate provider ferry/test/maintenance/auxiliary operation from lessee flight/ground use using unique flight, meter and duty IDs. Attribute actual operation to the linked rental duty once irrespective of payer. The use module remains separately visible, with a handoff flag preventing downstream recollection. Do not import a complete passenger/freight transport service that already contains this aircraft, fuel or maintenance. Passenger/cargo manufacture and unrelated travel remain outside this rental system. | nlr-dlr-aviation-2025 |
| b_time | lifecycle | Declare observed-period, completed-lifetime or prospective full-lifecycle inventory. Period data alone is not a completed life. Future maintenance, component replacement and retirement obligations require configuration-specific evidence and uncertainty; assign native lifecycle obligations to responsible beneficiaries before each matching Q. Actual treatment replaces a prior scenario or posts a versioned reconciliation delta. No dumping all retirement burden into the retirement period. | nlr-dlr-aviation-2025 |
| b_technology | all aircraft strata | Keep rotorcraft, fixed-wing and other non-excluded aircraft forms, piston/turbine/electric/hydrogen and other actual energy configurations, passenger/cargo/special-purpose, capacity and airworthiness/mission quality distinct. These are strata, not brands. Unlisted real configurations (including other batteries, components, fuels, cleaners or gas species) require concrete added cards and evidence gaps; no implicit zero or category exclusion. No empirical all-aircraft coverage claim follows from one fixed-wing case. | nlr-dlr-aviation-2025 |
| b_nonco2 | flight emissions | Retain fuel/feedstock, engine, ground/flight phase, release altitude, location and time. Separately disclose CO2, NO/NO2, SO2, CO, particles, hydrocarbons, water and other actual emissions, plus contrail/non-CO2 characterization coverage, model and uncertainty. Missing species or altitude data is an explicit gap. Do not apply a universal radiative multiplier or substitute a GHG-only inventory for full LCA. | nlr-dlr-aviation-2025 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| asset | Aircraft and enabling capital | required | Actual occurrence or explicit absence/gap evidence | disjoint lifecycle owner | Native B assigned to same Q duties |
| rental | Rental availability and delivery | required | Actual occurrence or explicit absence/gap evidence | disjoint lifecycle owner | Native B assigned to same Q duties |
| operation | Aircraft flight and ground operation | required | Actual occurrence or explicit absence/gap evidence | disjoint lifecycle owner | Native B assigned to same Q duties |
| maintenance | Maintenance and component replacement | required | Actual occurrence or explicit absence/gap evidence | disjoint lifecycle owner | Native B assigned to same Q duties |
| recovery | Waste and aircraft end of life | required | Actual occurrence or explicit absence/gap evidence | disjoint lifecycle owner | Native B assigned to same Q duties |

### Process: Aircraft and enabling capital (`asset`)

#### Inputs

##### Product flows

###### Airworthy aircraft (`aircraft`)

Mandatory quantity derivation: Native original quantity N0 times frozen residual fraction f times target driver d/C gives B; expand once as I=(B/R)*v, then divide I by Q. N0 and supplier R use the same original aircraft/configuration or original asset extent, not an attributed size. For zero residual N0*f=0 set B=0 and bypass d/C. For positive residual require finite N0,R,C>0, 0<=f<=1, 0<=d<=C and complete nonnegative disjoint beneficiary/idle drivers summing C; no second time, trip or revenue share.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


When present; a configuration-specific supplier inventory must match the actual assembly. Alternative technology remains in category and requires its own specific additional card and identity/evidence gap until resolved.

- Selected flow: Airworthy aircraft
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native original quantity N0 times frozen residual fraction f times target driver d/C gives B; expand once as I=(B/R)*v, then divide I by Q. N0 and supplier R use the same original aircraft/configuration or original asset extent, not an attributed size. For zero residual N0*f=0 set B=0 and bypass d/C. For positive residual require finite N0,R,C>0, 0<=f<=1, 0<=d<=C and complete nonnegative disjoint beneficiary/idle drivers summing C; no second time, trip or revenue share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `nlr-dlr-aviation-2025`

###### Aircraft maintenance hangar building (`hangar`)

Mandatory quantity derivation: Native original quantity N0 times frozen residual fraction f times target driver d/C gives B; expand once as I=(B/R)*v, then divide I by Q. N0 and supplier R use the same original aircraft/configuration or original asset extent, not an attributed size. For zero residual N0*f=0 set B=0 and bypass d/C. For positive residual require finite N0,R,C>0, 0<=f<=1, 0<=d<=C and complete nonnegative disjoint beneficiary/idle drivers summing C; no second time, trip or revenue share.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


When present; a configuration-specific supplier inventory must match the actual assembly. Alternative technology remains in category and requires its own specific additional card and identity/evidence gap until resolved.

- Selected flow: Aircraft maintenance hangar building
- Flow property / unit: Area / m2
- Amount rule: Native original quantity N0 times frozen residual fraction f times target driver d/C gives B; expand once as I=(B/R)*v, then divide I by Q. N0 and supplier R use the same original aircraft/configuration or original asset extent, not an attributed size. For zero residual N0*f=0 set B=0 and bypass d/C. For positive residual require finite N0,R,C>0, 0<=f<=1, 0<=d<=C and complete nonnegative disjoint beneficiary/idle drivers summing C; no second time, trip or revenue share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `nlr-dlr-aviation-2025`

###### Aircraft engine maintenance stand (`maintenance_tool`)

Mandatory quantity derivation: Native original quantity N0 times frozen residual fraction f times target driver d/C gives B; expand once as I=(B/R)*v, then divide I by Q. N0 and supplier R use the same original aircraft/configuration or original asset extent, not an attributed size. For zero residual N0*f=0 set B=0 and bypass d/C. For positive residual require finite N0,R,C>0, 0<=f<=1, 0<=d<=C and complete nonnegative disjoint beneficiary/idle drivers summing C; no second time, trip or revenue share.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


When present; a configuration-specific supplier inventory must match the actual assembly. Alternative technology remains in category and requires its own specific additional card and identity/evidence gap until resolved.

- Selected flow: Aircraft engine maintenance stand
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Native original quantity N0 times frozen residual fraction f times target driver d/C gives B; expand once as I=(B/R)*v, then divide I by Q. N0 and supplier R use the same original aircraft/configuration or original asset extent, not an attributed size. For zero residual N0*f=0 set B=0 and bypass d/C. For positive residual require finite N0,R,C>0, 0<=f<=1, 0<=d<=C and complete nonnegative disjoint beneficiary/idle drivers summing C; no second time, trip or revenue share.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_asset`
- Sources: `nlr-dlr-aviation-2025`

##### Waste flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

##### Elementary flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

#### Outputs

##### Product flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

##### Waste flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

##### Elementary flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

### Process: Rental availability and delivery (`rental`)

#### Inputs

##### Product flows

###### Alternating current (`office_power`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Office and rental-control electricity only; excludes separately metered ground, maintenance and charging electricity.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_power)
  - Upper: max(H_office_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for office_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aircraft rental availability service (`subrental`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Actual subrental of the same explicitly qualified service quantum only; supplier R and fulfilled duty lineage must match; exclude all contained aircraft, maintenance and operation from own collection.

- Selected flow: Aircraft rental availability service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `nlr-dlr-aviation-2025`

###### Aircraft ferry flight service (`ferry_service`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Actual purchased ferry flight with its specified aircraft, route and supplier reference; choose supplier-covered flight inventory or own fuel/emissions, never both.

- Selected flow: Aircraft ferry flight service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ferry_service)
  - Upper: max(H_ferry_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for ferry_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

##### Elementary flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

#### Outputs

##### Product flows

###### Aircraft rental availability service (`rental_output`)

Mandatory quantity derivation: Reference output is Q service quanta; exactly 1 Item(s) per functional unit. Exclude this output from inventory expansion.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: reference output Q, normalized amount 1; excluded from expansion.


All fulfilled qualified duty intervals, including a rented aircraft kept ready but not flown.

- Selected flow: Aircraft rental availability service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rental`
- Sources: `nlr-dlr-aviation-2025`

##### Waste flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

##### Elementary flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

### Process: Aircraft flight and ground operation (`operation`)

#### Inputs

##### Product flows

###### Aviation turbine kerosene (`kerosene`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Only the actual propulsion or auxiliary configuration and evidenced fuel lot; fossil, biogenic or synthetic feedstock and blend composition remain separate supplier strata. Includes linked lessee use, ferry, test, taxi and auxiliary use with disjoint ownership.

- Selected flow: Aviation turbine kerosene
- Flow property / unit: Mass / kg
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_kerosene)
  - Upper: max(H_kerosene)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for kerosene
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aviation gasoline (`avgas`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Only the actual propulsion or auxiliary configuration and evidenced fuel lot; fossil, biogenic or synthetic feedstock and blend composition remain separate supplier strata. Includes linked lessee use, ferry, test, taxi and auxiliary use with disjoint ownership.

- Selected flow: Aviation gasoline
- Flow property / unit: Mass / kg
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_avgas)
  - Upper: max(H_avgas)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for avgas
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Liquid hydrogen (`hydrogen`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Only the actual propulsion or auxiliary configuration and evidenced fuel lot; fossil, biogenic or synthetic feedstock and blend composition remain separate supplier strata. Includes linked lessee use, ferry, test, taxi and auxiliary use with disjoint ownership.

- Selected flow: Liquid hydrogen
- Flow property / unit: Mass / kg
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hydrogen)
  - Upper: max(H_hydrogen)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hydrogen
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alternating current (`charging_power`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Aircraft charging and separately metered ground equipment only; actual source and charging loss boundary.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_charging_power)
  - Upper: max(H_charging_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for charging_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Propylene glycol (`propylene_glycol`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Where an actual deicing product contains this measured constituent; water, other constituents, runoff and treatment need separate specific cards.

- Selected flow: Propylene glycol
- Flow property / unit: Mass / kg
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_propylene_glycol)
  - Upper: max(H_propylene_glycol)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for propylene_glycol
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

##### Elementary flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

#### Outputs

##### Product flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

##### Waste flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

##### Elementary flows

###### Carbon dioxide, fossil (`co2_fossil`)

Mandatory quantity derivation: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: direct elementary E/Q only, no supplier expansion.


Conditional on measured/evidenced engine, fuel and release route; absence requires evidence. Other actual hydrocarbon species, particle classes or releases require additional specific rows. Contrails are an atmospheric effect descriptor, not an invented kg exchange.

- Selected flow: Carbon dioxide, fossil
- Flow property / unit: Mass / kg
- Amount rule: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2_fossil)
  - Upper: max(H_co2_fossil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2_fossil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon dioxide, biogenic (`co2_biogenic`)

Mandatory quantity derivation: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: direct elementary E/Q only, no supplier expansion.


Conditional on measured/evidenced engine, fuel and release route; absence requires evidence. Other actual hydrocarbon species, particle classes or releases require additional specific rows. Contrails are an atmospheric effect descriptor, not an invented kg exchange.

- Selected flow: Carbon dioxide, biogenic
- Flow property / unit: Mass / kg
- Amount rule: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2_biogenic)
  - Upper: max(H_co2_biogenic)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2_biogenic
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitric oxide (`nitric_oxide`)

Mandatory quantity derivation: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: direct elementary E/Q only, no supplier expansion.


Conditional on measured/evidenced engine, fuel and release route; absence requires evidence. Other actual hydrocarbon species, particle classes or releases require additional specific rows. Contrails are an atmospheric effect descriptor, not an invented kg exchange.

- Selected flow: Nitric oxide
- Flow property / unit: Mass / kg
- Amount rule: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_nitric_oxide)
  - Upper: max(H_nitric_oxide)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for nitric_oxide
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen dioxide (`nitrogen_dioxide`)

Mandatory quantity derivation: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: direct elementary E/Q only, no supplier expansion.


Conditional on measured/evidenced engine, fuel and release route; absence requires evidence. Other actual hydrocarbon species, particle classes or releases require additional specific rows. Contrails are an atmospheric effect descriptor, not an invented kg exchange.

- Selected flow: Nitrogen dioxide
- Flow property / unit: Mass / kg
- Amount rule: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_nitrogen_dioxide)
  - Upper: max(H_nitrogen_dioxide)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for nitrogen_dioxide
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Carbon monoxide (`carbon_monoxide`)

Mandatory quantity derivation: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: direct elementary E/Q only, no supplier expansion.


Conditional on measured/evidenced engine, fuel and release route; absence requires evidence. Other actual hydrocarbon species, particle classes or releases require additional specific rows. Contrails are an atmospheric effect descriptor, not an invented kg exchange.

- Selected flow: Carbon monoxide
- Flow property / unit: Mass / kg
- Amount rule: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_carbon_monoxide)
  - Upper: max(H_carbon_monoxide)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for carbon_monoxide
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sulfur dioxide (`sulfur_dioxide`)

Mandatory quantity derivation: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: direct elementary E/Q only, no supplier expansion.


Conditional on measured/evidenced engine, fuel and release route; absence requires evidence. Other actual hydrocarbon species, particle classes or releases require additional specific rows. Contrails are an atmospheric effect descriptor, not an invented kg exchange.

- Selected flow: Sulfur dioxide
- Flow property / unit: Mass / kg
- Amount rule: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_sulfur_dioxide)
  - Upper: max(H_sulfur_dioxide)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for sulfur_dioxide
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Black carbon particulate (`black_carbon`)

Mandatory quantity derivation: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: direct elementary E/Q only, no supplier expansion.


Conditional on measured/evidenced engine, fuel and release route; absence requires evidence. Other actual hydrocarbon species, particle classes or releases require additional specific rows. Contrails are an atmospheric effect descriptor, not an invented kg exchange.

- Selected flow: Black carbon particulate
- Flow property / unit: Mass / kg
- Amount rule: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_black_carbon)
  - Upper: max(H_black_carbon)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for black_carbon
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Methane (`methane`)

Mandatory quantity derivation: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: direct elementary E/Q only, no supplier expansion.


Conditional on measured/evidenced engine, fuel and release route; absence requires evidence. Other actual hydrocarbon species, particle classes or releases require additional specific rows. Contrails are an atmospheric effect descriptor, not an invented kg exchange.

- Selected flow: Methane
- Flow property / unit: Mass / kg
- Amount rule: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_methane)
  - Upper: max(H_methane)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for methane
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Water vapour (`water_vapour`)

Mandatory quantity derivation: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: direct elementary E/Q only, no supplier expansion.


Conditional on measured/evidenced engine, fuel and release route; absence requires evidence. Other actual hydrocarbon species, particle classes or releases require additional specific rows. Contrails are an atmospheric effect descriptor, not an invented kg exchange.

- Selected flow: Water vapour
- Flow property / unit: Mass / kg
- Amount rule: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_vapour)
  - Upper: max(H_water_vapour)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_vapour
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hydrogen (`hydrogen_air`)

Mandatory quantity derivation: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: direct elementary E/Q only, no supplier expansion.


Conditional on measured/evidenced engine, fuel and release route; absence requires evidence. Other actual hydrocarbon species, particle classes or releases require additional specific rows. Contrails are an atmospheric effect descriptor, not an invented kg exchange.

- Selected flow: Hydrogen
- Flow property / unit: Mass / kg
- Amount rule: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hydrogen_air)
  - Upper: max(H_hydrogen_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hydrogen_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lead (`lead_air`)

Mandatory quantity derivation: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: direct elementary E/Q only, no supplier expansion.


Conditional on measured/evidenced engine, fuel and release route; absence requires evidence. Other actual hydrocarbon species, particle classes or releases require additional specific rows. Contrails are an atmospheric effect descriptor, not an invented kg exchange.

- Selected flow: Lead
- Flow property / unit: Mass / kg
- Amount rule: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lead_air)
  - Upper: max(H_lead_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for lead_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Propylene glycol (`glycol_freshwater`)

Mandatory quantity derivation: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: direct elementary E/Q only, no supplier expansion.


Only measured/evidenced direct discharge of propylene glycol to freshwater from the responsible deicing activity, with exact receiving compartment and date. E is chemical mass, not wet runoff. Collected runoff dispatched to treatment is not this elementary exchange; supplier-contained treated-effluent releases are not posted again. Uncollected or unverified fate remains a gap, never automatically freshwater discharge or zero.

- Selected flow: Propylene glycol
- Flow property / unit: Mass / kg
- Amount rule: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operation`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_glycol_freshwater)
  - Upper: max(H_glycol_freshwater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for glycol_freshwater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Maintenance and component replacement (`maintenance`)

#### Inputs

##### Product flows

###### Replacement aircraft turbine engine (`engine`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


When present; a configuration-specific supplier inventory must match the actual assembly. Alternative technology remains in category and requires its own specific additional card and identity/evidence gap until resolved.

- Selected flow: Replacement aircraft turbine engine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maintenance`
- Sources: `nlr-dlr-aviation-2025`

###### Replacement aircraft piston engine (`piston_engine`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


When present; a configuration-specific supplier inventory must match the actual assembly. Alternative technology remains in category and requires its own specific additional card and identity/evidence gap until resolved.

- Selected flow: Replacement aircraft piston engine
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maintenance`
- Sources: `nlr-dlr-aviation-2025`

###### Helicopter main rotor blade (`rotor_blade`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


When present; a configuration-specific supplier inventory must match the actual assembly. Alternative technology remains in category and requires its own specific additional card and identity/evidence gap until resolved.

- Selected flow: Helicopter main rotor blade
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maintenance`
- Sources: `nlr-dlr-aviation-2025`

###### Aircraft rubber tire (`tire`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


When present; a configuration-specific supplier inventory must match the actual assembly. Alternative technology remains in category and requires its own specific additional card and identity/evidence gap until resolved.

- Selected flow: Aircraft rubber tire
- Flow property / unit: Mass / kg
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maintenance`
- Sources: `nlr-dlr-aviation-2025`

###### Synthetic aircraft turbine lubricating oil (`lubricant`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


When present; a configuration-specific supplier inventory must match the actual assembly. Alternative technology remains in category and requires its own specific additional card and identity/evidence gap until resolved.

- Selected flow: Synthetic aircraft turbine lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maintenance`
- Sources: `nlr-dlr-aviation-2025`

###### Nickel-cadmium aircraft battery (`battery`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


When present; a configuration-specific supplier inventory must match the actual assembly. Alternative technology remains in category and requires its own specific additional card and identity/evidence gap until resolved.

- Selected flow: Nickel-cadmium aircraft battery
- Flow property / unit: Mass / kg
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maintenance`
- Sources: `nlr-dlr-aviation-2025`

###### Process water (`water`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


When present; a configuration-specific supplier inventory must match the actual assembly. Alternative technology remains in category and requires its own specific additional card and identity/evidence gap until resolved.

- Selected flow: Process water
- Flow property / unit: Mass / kg
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maintenance`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water)
  - Upper: max(H_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Alternating current (`maintenance_power`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Metered hangar and maintenance equipment consumption not included in purchased maintenance datasets.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maintenance`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_maintenance_power)
  - Upper: max(H_maintenance_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for maintenance_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-Tetrafluoroethane (R134a) (`r134a`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Only installed equipment using this exact substance; retain unused stock, installed charge and recovered substance ledgers and prior-posting state. Different refrigerants/extinguishants require their own specific cards.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a)
- Flow property / unit: Mass / kg
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maintenance`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a)
  - Upper: max(H_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Bromotrifluoromethane (Halon 1301) (`halon1301`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Only installed equipment using this exact substance; retain unused stock, installed charge and recovered substance ledgers and prior-posting state. Different refrigerants/extinguishants require their own specific cards.

- Selected flow: Bromotrifluoromethane (Halon 1301)
- Flow property / unit: Mass / kg
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maintenance`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_halon1301)
  - Upper: max(H_halon1301)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for halon1301
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aircraft airworthiness inspection service (`inspection_service`)

Mandatory quantity derivation: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Actual purchased inspection with explicit configuration/task and supplier reference; exclude its contained material, tool, energy and waste inventory from own cards; uncovered actual tasks need specific additional cards.

- Selected flow: Aircraft airworthiness inspection service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Collect native consumed or irreversible unposted loss quantity; unit-convert, attribute once to disjoint duties to obtain B. Direct quantities bypass shared allocation. Expand I=(B/R)*v once using compatible R>0, then I/Q; supplier-contained exchanges are not recollected.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maintenance`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_inspection_service)
  - Upper: max(H_inspection_service)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for inspection_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

##### Elementary flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

#### Outputs

##### Product flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

##### Waste flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

##### Elementary flows

###### 1,1,1,2-Tetrafluoroethane (R134a) (`r134a_air`)

Mandatory quantity derivation: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: direct elementary E/Q only, no supplier expansion.


Only independently evidenced releases of this exact substance from unused stock U, installed equipment A and recovered-stock G handling/storage, including responsible charged-equipment events. cp_maintenance forms E=U_air+A_air+G_air from disjoint releases once; exclude supplier-contained releases and paired internal transfers. Unexplained balance residual is not presumed emission.

- Selected flow: 1,1,1,2-Tetrafluoroethane (R134a)
- Flow property / unit: Mass / kg
- Amount rule: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maintenance`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_air)
  - Upper: max(H_r134a_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Bromotrifluoromethane (Halon 1301) (`halon1301_air`)

Mandatory quantity derivation: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: direct elementary E/Q only, no supplier expansion.


Only independently evidenced releases of this exact substance from unused stock U, installed equipment A and recovered-stock G handling/storage, including responsible charged-equipment events. cp_maintenance forms E=U_air+A_air+G_air from disjoint releases once; exclude supplier-contained releases and paired internal transfers. Unexplained balance residual is not presumed emission.

- Selected flow: Bromotrifluoromethane (Halon 1301)
- Flow property / unit: Mass / kg
- Amount rule: Collect attributable native elementary quantity E by species, fossil/biogenic origin, release compartment, flight phase and altitude; convert units and attribute once, then E/Q. No supplier expansion. Measured net exhaust is not reduced a second time.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_maintenance`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_halon1301_air)
  - Upper: max(H_halon1301_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for halon1301_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Waste and aircraft end of life (`recovery`)

#### Inputs

##### Product flows

###### Vacuum-distillation and hydrofinishing treatment of waste synthetic aircraft lubricating oil (`oil_treatment`)

Mandatory quantity derivation: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Conditional candidate only when the actual facility confirms vacuum distillation followed by hydrofinishing for this identified synthetic aircraft-oil feed. Match ester/base-oil chemistry, additives, water and contaminant acceptance to the supplier wet-mass reference and recovered-oil quality. Supplier scope must close distillation bottoms, wastewater, catalyst and treatment emissions; uncovered actual residues need specific cards or explicit gaps. Other accepted actual routes remain separate candidates/gaps; no universal route, yield or avoided-production credit.

- Selected flow: Vacuum-distillation and hydrofinishing treatment of waste synthetic aircraft lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_oil_treatment)
  - Upper: max(H_oil_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for oil_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hydrometallurgical treatment of waste nickel-cadmium aircraft batteries (`battery_treatment`)

Mandatory quantity derivation: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Candidate route only when actual receipt confirms chemistry, pack/component scope and facility route; alternative actual routes need their own specific cards. No automatic recycling credit or assumed route share.

- Selected flow: Hydrometallurgical treatment of waste nickel-cadmium aircraft batteries
- Flow property / unit: Mass / kg
- Amount rule: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_battery_treatment)
  - Upper: max(H_battery_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for battery_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Mechanical recycling treatment of aircraft rubber tires (`tire_treatment`)

Mandatory quantity derivation: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Candidate route only when actual receipt confirms chemistry, pack/component scope and facility route; alternative actual routes need their own specific cards. No automatic recycling credit or assumed route share.

- Selected flow: Mechanical recycling treatment of aircraft rubber tires
- Flow property / unit: Mass / kg
- Amount rule: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`

###### Remelting treatment of aircraft aluminium alloy scrap (`aluminium_treatment`)

Mandatory quantity derivation: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Candidate route only when actual receipt confirms chemistry, pack/component scope and facility route; alternative actual routes need their own specific cards. No automatic recycling credit or assumed route share.

- Selected flow: Remelting treatment of aircraft aluminium alloy scrap
- Flow property / unit: Mass / kg
- Amount rule: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_aluminium_treatment)
  - Upper: max(H_aluminium_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for aluminium_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Landfill treatment of aircraft carbon-fibre epoxy composite scrap (`composite_landfill`)

Mandatory quantity derivation: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Candidate route only when actual receipt confirms chemistry, pack/component scope and facility route; alternative actual routes need their own specific cards. No automatic recycling credit or assumed route share.

- Selected flow: Landfill treatment of aircraft carbon-fibre epoxy composite scrap
- Flow property / unit: Mass / kg
- Amount rule: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_composite_landfill)
  - Upper: max(H_composite_landfill)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for composite_landfill
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Pyrolysis treatment of aircraft carbon-fibre epoxy composite scrap (`composite_pyrolysis`)

Mandatory quantity derivation: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Candidate route only when actual receipt confirms chemistry, pack/component scope and facility route; alternative actual routes need their own specific cards. No automatic recycling credit or assumed route share.

- Selected flow: Pyrolysis treatment of aircraft carbon-fibre epoxy composite scrap
- Flow property / unit: Mass / kg
- Amount rule: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_composite_pyrolysis)
  - Upper: max(H_composite_pyrolysis)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for composite_pyrolysis
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rotary-kiln thermal oxidation treatment of waste R134a with acid-gas scrubbing (`r134a_destroy`)

Mandatory quantity derivation: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Conditional candidate only when actual manifests and plant records identify rotary-kiln thermal oxidation with acid-gas scrubbing for this R134a stream. Match measured R134a fraction, water/oil and other contaminants, cylinder-versus-bulk boundary and supplier reference mass; do not treat a mixed refrigerant as pure R134a. Supplier scope must cover flue-gas releases, scrubber liquor/sludge and cylinder residues/treatment; uncovered actual streams require specific cards or explicit gaps. Alternative technologies remain separately evidenced candidates; no universal destruction efficiency or route share.

- Selected flow: Rotary-kiln thermal oxidation treatment of waste R134a with acid-gas scrubbing
- Flow property / unit: Mass / kg
- Amount rule: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_destroy)
  - Upper: max(H_r134a_destroy)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_destroy
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reclamation treatment of waste Halon 1301 (`halon_reclaim`)

Mandatory quantity derivation: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Candidate route only when actual receipt confirms chemistry, pack/component scope and facility route; alternative actual routes need their own specific cards. No automatic recycling credit or assumed route share.

- Selected flow: Reclamation treatment of waste Halon 1301
- Flow property / unit: Mass / kg
- Amount rule: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_halon_reclaim)
  - Upper: max(H_halon_reclaim)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for halon_reclaim
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aerobic biological treatment of collected propylene-glycol-bearing aircraft deicing runoff (`glycol_biological_treatment`)

Mandatory quantity derivation: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: native attributable B expands once to I=(B/R)*v, then I/Q; no further normalization or attribution.


Conditional actual aerobic biological wastewater treatment only when facility acceptance and treatment records match measured wet-runoff reference mass, glycol concentration, COD and other deicing constituents. T is actually treated runoff, not glycol mass or dispatched W; no universal concentration, removal efficiency or treatment share. Supplier scope must cover process emissions, effluent discharge and sludge treatment once; uncovered actual streams need specific cards/gaps. Glycol recovery or another actual treatment route requires a separate evidenced route and never an automatic recycling credit.

- Selected flow: Aerobic biological treatment of collected propylene-glycol-bearing aircraft deicing runoff
- Flow property / unit: Mass / kg
- Amount rule: Use actual treated native mass T matching this route, chemistry and configuration; assign once to the originating lifecycle beneficiaries, expand (T/R)*v once and divide by their matching Q. Supplier-contained residues have one owner; uncovered residues require specific added cards/gaps. Pending scenarios are tagged separately and replaced by actual treatment, not added.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_glycol_biological_treatment)
  - Upper: max(H_glycol_biological_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for glycol_biological_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

##### Elementary flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

#### Outputs

##### Product flows

###### Recovered propylene glycol (`recovered_glycol`)

Mandatory quantity derivation: Record measured qualified recovered propylene-glycol mass G and actual purity for reuse as G/Q, retaining prior-posted lineage. This product-output ledger is neither a purchased input nor an elementary flow and has no supplier expansion or automatic avoided-virgin credit. If already contained in a treatment supplier inventory, retain that sole owner instead of duplicating its recovery or benefit.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: recovered product ledger G/Q only; no supplier expansion or automatic substitution credit.


Only an actually recovered identified propylene-glycol product meeting evidenced reuse quality; this mass is separate from unrecovered glycol in wet runoff, direct environmental release and retained stock.

- Selected flow: Recovered propylene glycol
- Flow property / unit: Mass / kg
- Amount rule: Record measured qualified recovered propylene-glycol mass G and actual purity for reuse as G/Q, retaining prior-posted lineage. This product-output ledger is neither a purchased input nor an elementary flow and has no supplier expansion or automatic avoided-virgin credit. If already contained in a treatment supplier inventory, retain that sole owner instead of duplicating its recovery or benefit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`

##### Waste flows

###### Waste synthetic lubricating oil (`waste_oil`)

Mandatory quantity derivation: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: measured dispatch W/Q ledger only, no supplier expansion or presumed treatment.


Actual identified non-emitted stream; distinguish reusable certified components from waste and preserve prior upstream burden. Other actual streams require specific cards.

- Selected flow: Waste synthetic lubricating oil
- Flow property / unit: Mass / kg
- Amount rule: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_oil)
  - Upper: max(H_waste_oil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_oil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste nickel-cadmium aircraft battery (`waste_battery`)

Mandatory quantity derivation: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: measured dispatch W/Q ledger only, no supplier expansion or presumed treatment.


Actual identified non-emitted stream; distinguish reusable certified components from waste and preserve prior upstream burden. Other actual streams require specific cards.

- Selected flow: Waste nickel-cadmium aircraft battery
- Flow property / unit: Mass / kg
- Amount rule: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_battery)
  - Upper: max(H_waste_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste aircraft rubber tire (`waste_tire`)

Mandatory quantity derivation: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: measured dispatch W/Q ledger only, no supplier expansion or presumed treatment.


Actual identified non-emitted stream; distinguish reusable certified components from waste and preserve prior upstream burden. Other actual streams require specific cards.

- Selected flow: Waste aircraft rubber tire
- Flow property / unit: Mass / kg
- Amount rule: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_tire)
  - Upper: max(H_waste_tire)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_tire
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aircraft aluminium alloy scrap (`aluminium_scrap`)

Mandatory quantity derivation: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: measured dispatch W/Q ledger only, no supplier expansion or presumed treatment.


Actual identified non-emitted stream; distinguish reusable certified components from waste and preserve prior upstream burden. Other actual streams require specific cards.

- Selected flow: Aircraft aluminium alloy scrap
- Flow property / unit: Mass / kg
- Amount rule: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_aluminium_scrap)
  - Upper: max(H_aluminium_scrap)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for aluminium_scrap
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Aircraft carbon-fibre epoxy composite scrap (`cfrp_scrap`)

Mandatory quantity derivation: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: measured dispatch W/Q ledger only, no supplier expansion or presumed treatment.


Actual identified non-emitted stream; distinguish reusable certified components from waste and preserve prior upstream burden. Other actual streams require specific cards.

- Selected flow: Aircraft carbon-fibre epoxy composite scrap
- Flow property / unit: Mass / kg
- Amount rule: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cfrp_scrap)
  - Upper: max(H_cfrp_scrap)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cfrp_scrap
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste R134a refrigerant (`waste_r134a`)

Mandatory quantity derivation: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: measured dispatch W/Q ledger only, no supplier expansion or presumed treatment.


Actual identified non-emitted stream; distinguish reusable certified components from waste and preserve prior upstream burden. Other actual streams require specific cards.

- Selected flow: Waste R134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_r134a)
  - Upper: max(H_waste_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste Halon 1301 extinguishant (`waste_halon`)

Mandatory quantity derivation: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: measured dispatch W/Q ledger only, no supplier expansion or presumed treatment.


Actual identified non-emitted stream; distinguish reusable certified components from waste and preserve prior upstream burden. Other actual streams require specific cards.

- Selected flow: Waste Halon 1301 extinguishant
- Flow property / unit: Mass / kg
- Amount rule: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_halon)
  - Upper: max(H_waste_halon)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_halon
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Propylene-glycol-bearing aircraft deicing runoff (`glycol_runoff`)

Mandatory quantity derivation: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.

Original collection and normalization context: Per 1 Item(s) of explicitly qualified 1 h rental service: measured dispatch W/Q ledger only, no supplier expansion or presumed treatment.


Only actually collected deicing runoff dispatched as waste. W is total measured wet runoff mass with measured propylene-glycol fraction and other constituents, not kg of pure glycol. Keep storage, recovered-for-reuse product and actual environmental discharge disjoint; unknown or uncollected fate is an explicit gap, not assumed treatment or zero.

- Selected flow: Propylene-glycol-bearing aircraft deicing runoff
- Flow property / unit: Mass / kg
- Amount rule: Record measured dispatch W by stream, destination and date in the waste ledger; W/Q is a waste exchange only, without supplier expansion or automatic treatment credit. Reconcile generation and storage separately; actual treatment has its own service card.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recovery`
- Sources: `nlr-dlr-aviation-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_glycol_runoff)
  - Upper: max(H_glycol_runoff)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for glycol_runoff
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

No predefined exchange here; actual occurrences require a specific additional card and ownership evidence.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_driver | shared pools | Subdivide first. For positive shared native pool X, use B=X*d/sum(d_all), complete finite nonnegative physical drivers and a positive denominator including all beneficiaries, failed activities and idle capacity; target share is bounded. Zero X bypasses division. Direct/already-attributed quantities bypass allocation. Rent, insurance premium, lease price and aircraft value are not universal physical drivers. Retain idle/failed postings in reconciliation; assign their rental-support burden once to responsible duties by evidenced causality or disclose an unallocated completeness gap, never zero. Document causal choice and sensitivity. | nlr-dlr-aviation-2025 |
| a_capital | capital phases | Capital card formula is N0*f*d/C. Freeze residual f and remaining capacity C together at each phase start; update both consistently only in a versioned restatement. Allocate nonnegative phase shares summing at most N0*f, with beneficiaries/idle disjoint and finite drivers capped by evidenced capacity. A life revision either restates prior phases or conserves the remaining fraction; retirement subtracts all current-phase postings from phase opening, not only older phases. Reconcile whole history separately. Use exclusive aircraft-hours for aircraft, occupied/reserved usable-area-hours for hangar and device-capacity-hours for tools; all drivers in one pool have identical dimensions, physically disjoint occupied/reserved capacity and evidenced bounds. No default life/mass and no inversion of environmental vector into asset quantity. | nlr-dlr-aviation-2025 |
| a_mro | maintenance and retirement | Assign flight-hour, cycle and calendar-driven maintenance pools separately using evidenced task causality; a single task is never fully charged under all drivers. Reusable engines, blades and certified components retain transfer lineage, prior-posting state and remaining burden across aircraft; procurement, installed original assembly and replacement must not overlap. No automatic avoided virgin-production or end-of-life credits. | nlr-dlr-aviation-2025 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collection-output contract: Amount rule states the final native exchange at the declared reference flow. Mandatory quantity derivations on flow cards and protocol collection methods remain normative, including every calculation-rule link, conversion, attribution, inventory balance, native-versus-expanded distinction and matching Q. Aggregation rule identifies the delivered result basis, not a claim that raw observations were already normalized. Supplier expansion yields a separate environmental inventory vector, not a physical numerator to repost as the same native exchange. Measurement-basis checking verifies the declared final basis only; it does not prove the arithmetic, empirical inputs, applicability or scientific approval of the retained derivations.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_asset | asset | capital service | Asset passport and phase ledger | asset_id; original configuration; N0; R; supplier v boundary; installation; full-life/period/scenario flag; phase_start; prior postings; f; C; raw beneficiary interval endpoints and occupied/reserved usable area or device capacity; original available area/capacity; idle and downtime intervals; retirement; revised forecast | Match manufacturer/supplier assembly evidence to asset passport. Measure original size/mass when required by supplier reference; derive phase capacity from evidenced elapsed life plan and retained logs, not financial depreciation. Mandatory derivation and reconciliation before delivery: Apply N0*f*d/C as a native quantity; freeze residual and denominator jointly. Separate hangar original area from leased/attributed area; original aircraft assembly includes original engines. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | Item(s); m2; kg; h | Each event and period close | Declared window plus original lifecycle and future scenario evidence where claimed | All linked providers/lessees/assets/sites, failed work and idle capacity | per reference flow | Asset passport; original supplier scope; capacity evidence; complete phase postings; uncertainty |
| cp_rental | rental | availability and control | Contract duty and asset substitution ledger | duty_id; asset_id; promised configuration/capacity/quality; actual assignment start/end timestamps and timezone; fulfilled/suspended/failure; substitution event; window; electricity meters; all office beneficiaries; subrental service reference/amount; ferry supplier reference/amount and covered operation | Join contract promises to actual available airworthy assets and handover evidence; union overlap for same duty, clip observation window, validate physical asset conflicts and meter attribution. Mandatory derivation and reconciliation before delivery: H=sum fulfilled duty union seconds/3600; Q=H/(1 h). One physical asset cannot satisfy simultaneous incompatible duties; replacement/spare overlap does not duplicate one duty. Maintained unused availability counts; downtime/failure/cancellation has no output but retains attributable burden. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | s; h; Item(s); kWh; MJ | Each event and period close | Declared window plus original lifecycle and future scenario evidence where claimed | All linked providers/lessees/assets/sites, failed work and idle capacity | per reference flow | Contracts; airworthiness/configuration evidence; handover; cancellations and fleet conflict audit; meter reconciliation |
| cp_operation | operation | energy and releases | Flight-phase, fuel-lot and ground-operation log | flight/duty/asset/engine_id; payer and collector; timestamps; phase/altitude/location; fuel kind/feedstock; opening lots with prior-posting flags; receipts/transfers/returns; closing fuel; burn; spills; unburned releases; carbon composition; electricity; deicing product/constituent mass; runoff; species measurements; capture; remaining stock; actual direct glycol discharge chemical mass/compartment/date; collected wet-runoff mass and measured composition separate opening/closing surface glycol and stock glycol; external receipts/returns; paired application issue and recovered-return IDs; stock losses/residuals | Link provider and lessee records by unique duty/flight IDs. Reconcile stock mass separately from actual fuel burned; sample fuel carbon and exhaust/species or use applicable evidenced factors with stated technology/altitude. Read charging meters at defined boundary. For glycol use the separate stock and surface balances in c_glycol_fate and cancel paired internal transfers in a combined boundary. Mandatory derivation and reconciliation before delivery: Opening+receipts+inward transfers=closing+burn+outward unused transfers/returns+spills+unburned releases. New upstream B includes consumed previously unposted lots and unposted irreversible loss/discard; prior-posted opening mass has no new manufacture. Net supply deducting unused returns has no second return credit. Burn is not net supply. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; kgC; kWh; MJ; s; h; m | Each event and period close | Declared window plus original lifecycle and future scenario evidence where claimed | All linked providers/lessees/assets/sites, failed work and idle capacity | per reference flow | Fuel tickets and lot chain; actual metering; flight phase/altitude log; emissions method; custody split; stock reconciliation and uncertainty |
| cp_maintenance | maintenance | maintenance and substances | Task, component, battery and installed-gas ledger | task_id; asset/component serial; scheduled/unplanned; calendar/flight-hour/cycle trigger; all benefited duties; material lot and prior postings; purchased inspection task/reference/amount and supplier coverage; battery chemistry/pack/cell/casing/electronics scope; unused stock; issue; direct external charge; recovery; reuse; equipment transfer; installed charge; release ID and exact substance; U_air/A_air/G_air separately with compartment/event and charged-equipment event responsibility; supplier-contained release coverage; dispatch; closing stock | Use actual task/material and component logs plus planning documents for future obligations. Keep unused substance U, installed charge A and recovered substance G as three separate measured ledgers with paired transfer IDs. Record partial lots and state of upstream posting for every child. Mandatory derivation and reconciliation before delivery: Uopen+new receipts+unused_transfer_in=Uclose+issue_to_A+unused returns+unused_transfer_out+unused air+unused waste; Aopen+issue_U+direct_external+reuse_G+charged_equipment_in=Aclose+recovery_to_G+measured_A_air+charged_equipment_out+nonemitted_A_waste; Gopen+recovery_A+external_recovered=Gclose+reuse_A+external_reuse+G_air+G_waste. Paired internal transfers are not emissions or new supply. Prior-posted recovered reuse creates no virgin burden; unposted child installed from stock or directly externally charged, and irreversible unposted unused loss do. Original factory charge already included in aircraft manufacture is excluded from new supply. For each exact substance, E=U_air+A_air+G_air sums all disjoint responsible air releases once, excluding supplier-contained emissions, then E/Q without supplier expansion. Subtract independently evidenced air before naming unexplained residual; residual remains gap. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; Item(s); MJ; h; cycle | Each event and period close | Declared window plus original lifecycle and future scenario evidence where claimed | All linked providers/lessees/assets/sites, failed work and idle capacity | per reference flow | Task plans and actual job cards; supplier coverage; serial/component lineage; chemistry evidence; calibrated gas weighing; paired transfers and waste receipts |
| cp_recovery | recovery | dispatch and treatment | Waste generation, storage, dispatch and treatment ledger | origin asset/task/phase; stream chemistry; generation; opening/closing storage; dispatch weight/date; destination; reused certified component; actual treated mass/date/route; supplier R/v boundary; residual stream; scenario ID and replacement delta; deicing runoff wet mass and actual glycol fraction/COD/other constituents; recovered glycol product mass/purity/use; route acceptance and covered residues; sampling/custody cut before or after recovery and matching residual stream | Weigh dispatch independently; meter/weigh collected wet runoff at the declared recovery sampling/custody cut and obtain batch-representative chemical analysis and recovered-product purity measurements. Trace custody and obtain route-specific actual treatment receipts separately. Audit dismantling, material recovery, battery and gas handlers and all residues; reuse versus waste status needs evidence. Link recovered-stock returns to the same transfer ID; retained recovered stock is not also an external recovered output. Mandatory derivation and reconciliation before delivery: W is measured dispatch, never inferred treatment. Opening storage+generation+receipts=closing storage+dispatch; reconcile without adjusting measured dispatch twice. Track T separately by route; delayed actual T replaces tagged prospective scenario for the original beneficiaries. Unresolved treatment stays gap; no automatic avoided-production credit. Deliver the final row-specific native exchange quantity per declared reference flow only after this derivation and the mandatory row derivation, including all scope, original/historical Q and supplier-boundary conditions. Raw batch totals, attributed native exchanges and expanded supplier/carried vectors are distinct. Normalize each result once by its matching compatible Q; do not divide an already-normalized result again. Unknown quantities or Q<=0 retain burden and unresolved coverage; this output basis neither makes an unknown value zero nor creates another supplier expansion. | kg; Item(s) | Each event and period close | Declared window plus original lifecycle and future scenario evidence where claimed | All linked providers/lessees/assets/sites, failed work and idle capacity | per reference flow | Dispatch weighbridge and custody; calibrated runoff metering and representative composition/purity analysis; facility acceptance; distinct treatment certificates and supplier scope; storage reconciliation; residual closure; lineage to lifecycle beneficiaries |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | reference output | H=(sum_d length_seconds(union fulfilled compatible intervals per duty clipped to W))/3600 in h; Q=H/(1 h). Use actual timestamp elapsed seconds, half-open [start,end), declared timezone, leap/calendar handling and observation clipping. Finite H>0 is required. A calendar month is not 30 days and an aircraft-hour is not a flight-hour or passenger-km. | cp_rental duty/asset interval records | Q in counted service Item(s); one item denotes the explicitly defined 1 h service quantum, not a generic time conversion | nlr-dlr-aviation-2025 |
| c_capital | asset | Native original quantity N0 times frozen residual fraction f times target driver d/C gives B; expand once as I=(B/R)*v, then divide I by Q. N0 and supplier R use the same original aircraft/configuration or original asset extent, not an attributed size. For zero residual N0*f=0 set B=0 and bypass d/C. For positive residual require finite N0,R,C>0, 0<=f<=1, 0<=d<=C and complete nonnegative disjoint beneficiary/idle drivers summing C; no second time, trip or revenue share. | cp_asset native original quantity and phase/reference records | native asset B then expanded I/Q | nlr-dlr-aviation-2025 |
| c_carbon | fuel emissions | For a carbon-balance calculation, reconcile burned carbon into carbon actually oxidized to CO2, CO, CH4, other hydrocarbons/particles and residual carbon. Gross CO2=C_to_CO2*(44/12); subtract captured CO2 mass once, converting captured kgC by 44/12 first. Complete oxidation needs evidence and cannot silently coexist with additional carbon-bearing exhaust. Measured net exhaust bypasses this subtraction; origin remains split. | cp_operation fuel composition/carbon partition/capture/exhaust | species-specific E/Q with altitude and origin | nlr-dlr-aviation-2025 |
| c_units | electricity and fuel | MJ=3.6*kWh; mass fuel from volume requires actual lot density and temperature; energy-to-mass requires actual LHV and compatible basis. No universal density, LHV or emissions factor is supplied. | cp_operation and process meter/lot measurements | native MJ or kg before attribution | nlr-dlr-aviation-2025 |
| c_final | final expanded inventory | I_FU=[sum disjoint purchased products (B_i/R_i)*v_i + sum owned actual-treatment services (B_t/R_t)*v_t + sum directly collected attributable elementary E_e + sum attributable unnormalized inherited expanded vectors V_u]/Q + sum already-normalized compatible inherited vectors V_n. R_i,R_t>0 unit-compatible. Use either V_u or V_n for a lineage, never both; unknown basis blocks use. Reference output, recovered product output and waste dispatch ledgers are excluded from expansion; W/Q and qualified recovered glycol G/Q are separately reported without automatic substitution credit. Never feed expanded I back as native B or divide again. | all process-owned protocols and supplier references plus direct species/lineage basis | one environmental inventory vector per qualified service item, with separate dispatch ledger | nlr-dlr-aviation-2025 |
| c_glycol_fate | deicing glycol fate | For each linked deicing batch use the application-surface boundary: opening surface glycol plus applied glycol equals closing surface glycol plus qualified recovered glycol plus glycol remaining in collected wet runoff plus measured direct environmental release plus other independently evidenced fates. Storage is a separate boundary: opening stock plus external receipts plus paired recovered return equals closing stock plus application issue plus external returns/dispatch plus evidenced stock loss plus unexplained residual. Application issue and any recovered return are paired internal transfers when combining stock and application boundaries; cancel them rather than add applied glycol again to total opening stock. Recovered glycol retained in combined closing stock cannot also count as an external recovered output. Measure runoff wet mass and glycol mass fraction separately; glycol_in_runoff=wet_mass*measured_fraction, with compatible sampling. Declare one sampling/custody cut. Before recovery, count complete collected glycol in runoff and do not also add post-recovery G at that cut. After recovery, count measured G plus only the measured residual glycol in runoff. Never combine pre-recovery wet-runoff chemical mass with post-recovery G as additive fates. A glycol quantity entering biological treatment is not also direct environmental discharge or recovered output. Treatment supplier owns its covered transformation/emissions/residues once. Uncollected or unexplained fate remains a disclosed gap; no default loss, purity, removal or treatment factor. | cp_operation deicing and discharge records plus cp_recovery runoff/reuse/treatment custody | Disjoint chemical-mass fate ledger and separate wet-mass W/T with matching service Q | nlr-dlr-aviation-2025 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

Synthetic glycol boundary example (not an empirical default): opening stock10 kg, no receipts, application issue5 kg, closing stock5 kg; opening/closing surface0 kg and collected runoff containing5 kg glycol. Stock closes10=5+5; surface closes0+5=0+5; combined closes10=5+5 after cancelling internal application. Do not calculate10+5=5+5. If2 kg is recovered from that runoff and returned to stock, final stock is7 kg and residual runoff contains3 kg: combined10=7+3, not7+3+2. Wet runoff mass remains a separately measured quantity.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | every exchange | Verify one atomic identity, official names, unit support and supplier scope; unresolved UUID never validates interchangeability. Count support does not validate rental identity. | Direct official object/receipt chain or explicit gap |
| dq_coverage | all strata/modules | Report technological/geographic/temporal representativeness, observed versus prospective lifetime, completeness, measurement uncertainty, all cutoffs and non-CO2 limitations. No numeric default supplied. | Source scope, original records, versioned scenarios and sensitivity |
| dq_owner | all quantities | Each quantity retains raw-to-native-to-attributed-to-expansion-to-Q provenance; inherited vector basis and downstream use inclusion are explicit. | Reproducible ledger and supplier coverage matrix |

Synthetic accounting checks below are authored dimensional/conservation examples, not empirical aircraft values or a complete automated semantic test.

Availability: duty D promises 3 h. Aircraft A supplies [0,1.5), B replaces it [1,3); union is 3 h, Q=3, not 3.5. A second independent duty with a genuinely separate aircraft for 0.5 h adds Q=0.5; assigning A simultaneously to an incompatible duty is invalid. A failed additional 0.25 h contributes no Q but its work remains in B.

Capital revision: synthetic N0=2 items; old phase posts 0.6 items, so f=0.7 and opening residual=1.4. A revised remaining plan is two aircraft each with two sequential disjoint 100 elapsed h capacity slots, C=400 slot-h (including idle). Target raw assignments total 50+30=80 slot-h, hence d/C=0.2 and B=0.28 items. Another beneficiary posts 0.42; retiring now leaves 1.4-0.28-0.42=0.70, not 1.4-0.6. Whole-history closure is 0.6+0.28+0.42+0.70=2. With supplier R=2 items and v=300 inventory units, this target expands to 42 units. These same 80 target slot-h are 80 qualified fulfilled rental hours (no target idle/failed hours in this example), so H=80 h and Q=80 gives 0.525 inventory units/service item. The separate 3 h substitution example is a different population and is not its denominator. Never invert 0.28/42 or divide by Q twice.

Fuel lot and waste: opening 5 kg already posted plus 8 kg unposted receipts equals 4 kg closing unposted + 6 kg burn (5 opening +1 new) +1 kg unused unposted return +2 kg unposted irreversible spill. New upstream B=1+2=3 kg; burn remains 6 kg. If measured dispatch W=7 kg and actual treatment T=5 kg, 2 kg remains pending, not an inferred extra 7 kg treated. An inherited attributable total vector of 12 units and Q=3 becomes 4 units/item; an already-normalized 4 units/item vector is retained once, not divided by 3.

Synthetic R134a U/A/G example for one matching Q=9 service-item population (all masses kg, no supplier-contained releases): U opening8+new receipts6=closing5+issue_A7+U_air0.5+unused waste1.5. A opening12+issue_U7+direct external2+reuse_G3+charged-equipment in1=closing17+recovery_G4+A_air1+charged-equipment out2+nonemitted waste1. G opening5+recovery_A4+external recovered1=closing4+reuse_A3+external reuse1+G_air0.75+G_waste1.25. Transfers7/4/3 are paired, not emissions. The r134a_air card records E=0.5+1+0.75=2.25 kg, then E/Q=0.25 kg/service item once. The same ledger form applies independently to Halon1301; never pool different substances or turn an unexplained residual into air.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | reference output | Require complete qualifiers, fulfilled compatible duty intervals and finite Q>0. Reject duplicated assets/duties, unknown intervals and unsupported flight/passenger-distance-to-availability conversions. | nlr-dlr-aviation-2025 |
| v_balance | all inventories | Check native unit conversion, disjoint ownership, capital phase conservation, fuel and substance prior-posting ledgers, waste dispatch versus treatment and supplier coverage. Missing identity, life, operational use or treatment evidence remains a blocking study gap, never zero. | nlr-dlr-aviation-2025 |
| v_expansion | final inventory | Require one native B and one expansion owner for every purchased product/actual treatment; direct elementary emissions and inherited expanded vectors never expand again. Verify Q is applied exactly once and no reference output enters I. Report performed/skipped checks, uncertainties and incomplete non-CO2 characterization separately; structural checks do not establish scientific approval. | nlr-dlr-aviation-2025 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Qualified rental availability input with explicit lifecycle modules and operation handoff |
| allowed_use | Matched configuration, quality, lifecycle basis and supplier boundaries; downstream users read included-use flag before adding use |
| excluded_use | Unqualified cross-aircraft comparison; passenger/freight transport claim; full-LCA claim with missing use/EOL/non-CO2 coverage; methodology approval claim |
| required_metadata | All reference qualifiers; provider/geography/time; Q/H provenance; native and supplier reference units; phase and transfer lineage; identity gaps |
| required_quality_disclosure | Module coverage, scenarios versus actual data, all sources/proxies, identity gaps, uncertainty, allocation, emission altitude and LCIA limitations |
| update_trigger | Configuration, fuel/chemistry, useful-life/maintenance plan, provider geography, duty quality, supplier boundary, treatment or emission method changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD. CPC Version 3.0 Explanatory Notes, 30 June 2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | PDF396–400; division73/731 parent and73116 inclusion/exclusion only; not LCA rules |
| nlr-dlr-aviation-2025 | literature | NLR/DLR. Life Cycle Assessment in the Air Transport System. October 2025 Guidance Document. https://reports.nlr.nl/server/api/core/bitstreams/77712636-e2a5-4ad6-bc85-beeb6de9b5da/content | PDF1,2,5,6,8–16,33–35,42–43; four-part function, aviation lifecycle/MRO/EOL and altitude/non-CO2 coverage. Research guidance without formal consensus, not rental PCR. No source-case exclusion, numeric default, transport FU or universal factor adopted. Equations and named treatment technologies are authored accounting controls and conditional collection candidates, not source-verified technological or numerical defaults. |
