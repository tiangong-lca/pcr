---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.computer-systems-management-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Computer systems management services

## 1. Scope and Applicability

This category covers cross-brand, cross-provider day-to-day management and operation of client computer systems. Parent8316 covers hardware, software and network infrastructure; the83162 function is continuing responsibility for operating the client system, distinguished from hardware rental/hosting alone or network-only monitoring. Functional strata include job and operating-system administration, configuration/accounts/access control, patches and updates, performance/capacity management, incident/change handling, operational logging, backup/restore verification, and contracted disaster readiness and finite support. Include actual contractual duties and physical activities; no technology is universally required. Distinguish standalone network management83161, one-off design/integration83142, independent technical support83132, software originals83143 and hosting/storage-only8315. Subdivide mixed contracts by responsibility and service output or retain applicability review. Example cards do not limit the category. [un-cpc-2025]


The reference is one accepted annual management/operation service for a fully qualified client system. Customer ownership does not make equipment, energy or workloads burden-free; operator ownership does not automatically add rental to the function. A responsibility matrix must identify customer/operator asset manufacture, operational energy, software development/maintenance, transmission, cooling, backup copies, disaster reservations and treatment, with supplier-covered portions. Comparisons must match configuration, annual interval, successful/failed operation, workload and SLA; CPU-hours, fees, money saved, tickets or brand do not prove equivalent function. Conservation, stock and duty rules below are authored candidate accounting requirements. ITU supplies lifecycle/allocation context; SCI supplies bounded software energy/reserved-resource climate-method context, not these ledgers or full-impact LCA defaults. No default equipment mass, life, recipe, failure rate or emissions factor is prescribed.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.computer-systems-management-services |
| classification_refs | CPC 3.0 83162 |
| covered_products | Full day-to-day client computer systems management and operation across the actual functional strata above |
| excluded_products | Rental/hosting alone; standalone network management; independent advice/design/development/support; software originals |
| representative_product | One qualified client system annual management/operation service |
| production_route | Remote/site operation, updates, backup and actual disaster duties |
| market_state | Bounded annual service confirmed by operation records and contractual acceptance |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Annual management and operation of a fully qualified client computer system |
| How much | 1 accepted homogeneous annual service; actual batch Q in Item(s) |
| How well | Specified system configuration, operational availability, recovery objectives, change/update and acceptance outcomes |
| How long or cycle | One year with exact start/end dates; finite post-period duties separately bound to original cohort |
| reference_flow_link | service_output |


| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Annual computer systems management service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | client system/configuration and strata; exact annual interval and Q; hardware/software/network responsibility; workload and reserved resources; operational success/failure and acceptance; SLA/backup retention/RPO/RTO; finite follow-up; supplier stages and S; asset/stock manufacturing history; waste generating responsibility and actual/pending status |


Count-support UUIDs do not prove service identity; the service product UUID is unresolved and a generic count flow is not a substitute. Declare all required qualifiers in package metadata, process notes or reference-flow comments; missing qualifiers make the reference incomplete.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Output fixed at1; only homogeneous services form Q; Q finite positive; allocate then divide by Q once; hours cannot equate different configurations. |
| m_energy | system_electricity; operator_electricity; resilience_electricity; followup_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Measured kWh times3.6 gives MJ; W*h/1000 gives kWh; energy unit group `93a60a57-a3c8-11da-a746-0800200c9a66`; avoid repeated conversion. |
| m_physical | waste_server; diesel; r134a | Mass | kg | Actual weighing or evidenced volume-density conversion; never convert service count to kg using assumed machine mass. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Initial client-system configuration/state, responsibility and existing asset/stock stage-specific manufacturing history |
| starting_condition_role | Foreground service starting condition, not a zero-burden assumption |
| product_classification_scope | CPC 3.0 83162 |
| recursive_input_rule | Purchased same-category management requires a more specific compatible boundary/provider; do not recursively expand this unqualified service |
| upstream_dataset_requirement | Each expandable native input needs finite positive supplier S in matching physical unit, configuration, time/geography and included stages |
| disclosure | Customer/operator responsibility, supplier overlap, unknowns, backup/disaster duties, actual/scenario and untreated waste |


| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_full | all processes | Include hardware, software, networks and contracted day-to-day operation; collect management tools and managed workloads, monitoring, patches/tests, backup, idle reservations and failures. Responsibility and physical activity define function; control or fees alone cannot cut burdens. | un-cpc-2025; itu-ict-lca-2024 |
| b_routes | actual technologies | Cards are specific conditional exemplars. Any actual different equipment, chemical, water grade, fuel, species, transport, packaging or waste route needs its own atomic card/process protocol; no collection labels or unknown-as-zero. Listed treatment technologies are candidate entry/exit boundaries requiring operator verification, not universal routes. | itu-ict-lca-2024 |
| b_suppliers | eligible product inputs | Expand only eligible upstream product/service INPUT native quantities: allocate before q_native/S; S finite positive and compatible in quantity, unit, function and stages. Carried expanded environmental vectors post directly and separately; physical transfers with already posted manufacture are nonexpandable. Direct elementary emissions and waste generation outputs call no supplier; actual treatment is a separate specific service input. Reconcile hardware, software, cooling, energy, network and backup inclusions; no duplicate PUE or components. | itu-ict-lca-2024; sci-software-1-1 |
| b_waste | waste and duties | Preserve original generating cohort, positive Q, identity, generation, storage, dispatch, receipt, actual completion and pending/scenario. Receipt does not prove completion; current operating waste never automatically inherits durable lifetime shares. Historical stored waste keeps historical Q/responsibility; actual replaces only matched forecast version once. Finite contractual treatment/support is an original-cohort event duty, not an asset-lifetime waste exception. | itu-ict-lca-2024 |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| systems | Client systems operation and day-to-day management | required | All systems-management contracts | service production and original responsibility | Q Item(s) |
| operator | Operator tools, site work and enabling office | required | Actual operator delivery resources | service production and original responsibility | Q Item(s) |
| resilience | Backup, restore, disaster readiness and facility utilities | conditional | Contracted backup/resilience or actual utility technology | service production and original responsibility | Q Item(s) |
| followup | Finite contractual internal and external follow-up | conditional | Actual bounded post-period duty | service production and original responsibility | Q Item(s) |
| treatment | Actual completed specific treatment | conditional | Actual verified treatment route and generating cohort | service production and original responsibility | Q Item(s) |


### Process: Client systems operation and day-to-day management (`systems`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`system_electricity`)

Actual attributable client-system electricity, including operations, updates, monitoring and idle/reserved duties; apply c_energy, c_pool and c_normalize. Exclude only amounts already inside a selected supplier.

Mandatory quantity derivation and state restrictions: Actual attributable client-system electricity, including operations, updates, monitoring and idle/reserved duties; apply c_energy, c_pool and c_normalize. Exclude only amounts already inside a selected supplier.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_system_electricity`
- Sources: `itu-ict-lca-2024`; `sci-software-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_system_electricity)
  - Upper: max(H_system_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for system_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rack-mounted server (`server_manufacture`)

Only actual rack-mounted server within managed-system responsibility. c_asset determines native eligible manufacturing draw in equivalent items; carried expanded vectors are posted separately and physical possession draws no repeated manufacture.

Mandatory quantity derivation and state restrictions: Only actual rack-mounted server within managed-system responsibility. c_asset determines native eligible manufacturing draw in equivalent items; carried expanded vectors are posted separately and physical possession draws no repeated manufacture.

- Selected flow: Rack-mounted server
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_server_manufacture`
- Sources: `itu-ict-lca-2024`; `sci-software-1-1`

###### Desktop computer (`desktop_manufacture`)

Only actual desktop computer within managed-system responsibility. c_asset determines native eligible manufacturing draw in equivalent items; carried expanded vectors are posted separately and physical possession draws no repeated manufacture.

Mandatory quantity derivation and state restrictions: Only actual desktop computer within managed-system responsibility. c_asset determines native eligible manufacturing draw in equivalent items; carried expanded vectors are posted separately and physical possession draws no repeated manufacture.

- Selected flow: Desktop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_desktop_manufacture`
- Sources: `itu-ict-lca-2024`; `sci-software-1-1`

###### Magnetic hard disk drive (`disk_manufacture`)

Only actual magnetic hard disk drive within managed-system responsibility. c_asset determines native eligible manufacturing draw in equivalent items; carried expanded vectors are posted separately and physical possession draws no repeated manufacture.

Mandatory quantity derivation and state restrictions: Only actual magnetic hard disk drive within managed-system responsibility. c_asset determines native eligible manufacturing draw in equivalent items; carried expanded vectors are posted separately and physical possession draws no repeated manufacture.

- Selected flow: Magnetic hard disk drive
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_disk_manufacture`
- Sources: `itu-ict-lca-2024`; `sci-software-1-1`

###### Server operating-system annual right-to-use licence (`os_licence`)

Actual qualified annual entitlement, c_normalize; collect software development/maintenance scope separately from electricity and hardware. Perpetual, desktop and other licences require their own cards.

Mandatory quantity derivation and state restrictions: Actual qualified annual entitlement, c_normalize; collect software development/maintenance scope separately from electricity and hardware. Perpetual, desktop and other licences require their own cards.

- Selected flow: Server operating-system annual right-to-use licence
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_os_licence`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_os_licence)
  - Upper: max(H_os_licence)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for os_licence
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reserved virtual-machine hosting hour (`vm_hosting`)

Only externally purchased hosting actually used by management or managed systems. Apply c_pool and c_normalize to qualified VM-hours; never add covered hardware/power/cooling/network again.

Mandatory quantity derivation and state restrictions: Only externally purchased hosting actually used by management or managed systems. Apply c_pool and c_normalize to qualified VM-hours; never add covered hardware/power/cooling/network again.

- Selected flow: Reserved virtual-machine hosting hour
- Flow property / unit: Service duration / h
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_vm_hosting`
- Sources: `itu-ict-lca-2024`; `sci-software-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_vm_hosting)
  - Upper: max(H_vm_hosting)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for vm_hosting
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Packet data transmission service (`packet_transmission`)

Only separate actual transmission not already in hosting; scope includes management traffic and attributed managed workload where contracted, c_pool and c_normalize.

Mandatory quantity derivation and state restrictions: Only separate actual transmission not already in hosting; scope includes management traffic and attributed managed workload where contracted, c_pool and c_normalize.

- Selected flow: Packet data transmission service
- Flow property / unit: Data volume / GB
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packet_transmission`
- Sources: `itu-ict-lca-2024`

#### Outputs

##### Product flows

###### Annual computer systems management service (`service_output`)

1 Item(s) per reference flow; cp_service defines accepted homogeneous annual systems-management units Q and all responsibilities.

- Selected flow: Annual computer systems management service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_service`
- Sources: `un-cpc-2025`; `itu-ict-lca-2024`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Discarded rack-mounted server (`waste_server`)

Actual retired rack server mass, data sanitization and waste decision, c_waste; c_normalize uses original retirement responsibility; no manufacture or treatment expansion here.

Mandatory quantity derivation and state restrictions: Actual retired rack server mass, data sanitization and waste decision, c_waste; c_normalize uses original retirement responsibility; no manufacture or treatment expansion here.

- Selected flow: Discarded rack-mounted server
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste_server`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_server)
  - Upper: max(H_waste_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Operator tools, site work and enabling office (`operator`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`operator_electricity`)

Attributable operator management-console, monitoring, patching, deployment/testing and office electricity; c_energy, c_pool, c_normalize.

Mandatory quantity derivation and state restrictions: Attributable operator management-console, monitoring, patching, deployment/testing and office electricity; c_energy, c_pool, c_normalize.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operator_electricity`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_operator_electricity)
  - Upper: max(H_operator_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for operator_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Notebook computer (`operator_laptop`)

c_asset manufacturing draw for actual operator notebook, including unsuccessful interventions; no new purchase inferred from possession.

Mandatory quantity derivation and state restrictions: c_asset manufacturing draw for actual operator notebook, including unsuccessful interventions; no new purchase inferred from possession.

- Selected flow: Notebook computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_operator_laptop`
- Sources: `itu-ict-lca-2024`

###### District heating hot-water heat (`office_heat`)

Only supplied district hot-water heat actually used by operator premises, c_pool, c_normalize; MJ is heat energy, not service activity.

Mandatory quantity derivation and state restrictions: Only supplied district hot-water heat actually used by operator premises, c_pool, c_normalize; MJ is heat energy, not service activity.

- Selected flow: District heating hot-water heat
- Flow property / unit: Energy / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_office_heat`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_heat)
  - Upper: max(H_office_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for office_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Municipally supplied potable water (`potable_water`)

Actual supplied potable grade used by staff/facility, c_pool, c_normalize; no implied deionized grade.

Mandatory quantity derivation and state restrictions: Actual supplied potable grade used by staff/facility, c_pool, c_normalize; no implied deionized grade.

- Selected flow: Municipally supplied potable water
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_potable_water`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_potable_water)
  - Upper: max(H_potable_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for potable_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated woodfree printing paper (`paper`)

Actual paper for operations documentation; c_stock and c_normalize. Woodfree identifies chemical-pulp-based paper; no assumed pulp percentage.

Mandatory quantity derivation and state restrictions: Actual paper for operations documentation; c_stock and c_normalize. Woodfree identifies chemical-pulp-based paper; no assumed pulp percentage.

- Selected flow: Uncoated woodfree printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper`
- Sources: `itu-ict-lca-2024`

###### Passenger transport by electric intercity train (`rail_travel`)

Actual site-visit travel, including unsuccessful visits and attributable return legs; c_normalize.

Mandatory quantity derivation and state restrictions: Actual site-visit travel, including unsuccessful visits and attributable return legs; c_normalize.

- Selected flow: Passenger transport by electric intercity train
- Flow property / unit: Passenger-distance / passenger*km
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rail_travel`
- Sources: `itu-ict-lca-2024`

### Process: Backup, restore, disaster readiness and facility utilities (`resilience`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`resilience_electricity`)

Actual separately metered backup storage, restore tests, offsite disaster readiness, UPS losses and cooling electricity not in other suppliers; c_energy, c_pool, c_normalize.

Mandatory quantity derivation and state restrictions: Actual separately metered backup storage, restore tests, offsite disaster readiness, UPS losses and cooling electricity not in other suppliers; c_energy, c_pool, c_normalize.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_resilience_electricity`
- Sources: `itu-ict-lca-2024`; `sci-software-1-1`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_resilience_electricity)
  - Upper: max(H_resilience_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for resilience_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lithium iron phosphate stationary UPS battery (`ups_battery`)

Only verified LiFePO4 UPS technology, c_asset; separate cell/pack/inverter supplier scope. Other chemistry requires a distinct card.

Mandatory quantity derivation and state restrictions: Only verified LiFePO4 UPS technology, c_asset; separate cell/pack/inverter supplier scope. Other chemistry requires a distinct card.

- Selected flow: Lithium iron phosphate stationary UPS battery
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_ups_battery`
- Sources: `itu-ict-lca-2024`

###### Low-sulfur fossil diesel fuel (`diesel`)

Only actual diesel standby generator fuel, c_stock and c_normalize; distinguish stock drawn, returned, spilled and combusted.

Mandatory quantity derivation and state restrictions: Only actual diesel standby generator fuel, c_stock and c_normalize; distinguish stock drawn, returned, spilled and combusted.

- Selected flow: Low-sulfur fossil diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_diesel`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel)
  - Upper: max(H_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Virgin 1,1,1,2-tetrafluoroethane (R134a) (`r134a`)

Only actual R134a circuit; newly supplied virgin amount eligible under c_stock; recovered recharge is paired transfer with no virgin manufacture.

Mandatory quantity derivation and state restrictions: Only actual R134a circuit; newly supplied virgin amount eligible under c_stock; recovered recharge is paired transfer with no virgin manufacture.

- Selected flow: Virgin 1,1,1,2-tetrafluoroethane (R134a)
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_r134a`
- Sources: `itu-ict-lca-2024`

#### Outputs

##### Waste flows

###### Recovered waste R134a refrigerant (`waste_r134a`)

Actual waste generation, storage and transfer separately recorded by c_waste; c_normalize uses original generating Q; no supplier call from this output.

Mandatory quantity derivation and state restrictions: Actual waste generation, storage and transfer separately recorded by c_waste; c_normalize uses original generating Q; no supplier call from this output.

- Selected flow: Recovered waste R134a refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_waste_r134a`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_r134a)
  - Upper: max(H_waste_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Carbon dioxide, fossil, to air (`co2`)

Actual species-specific release only; c_emission then c_normalize; zero upstream supplier calls.

Mandatory quantity derivation and state restrictions: Actual species-specific release only; c_emission then c_normalize; zero upstream supplier calls.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_co2`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_co2)
  - Upper: max(H_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Nitrogen oxides, expressed as NO2, to air (`nox`)

Actual species-specific release only; c_emission then c_normalize; zero upstream supplier calls.

Mandatory quantity derivation and state restrictions: Actual species-specific release only; c_emission then c_normalize; zero upstream supplier calls.

- Selected flow: Nitrogen oxides, expressed as NO2, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_nox`
- Sources: `itu-ict-lca-2024`

###### Particulate matter less than 2.5 micrometres, to air (`pm25`)

Actual species-specific release only; c_emission then c_normalize; zero upstream supplier calls.

Mandatory quantity derivation and state restrictions: Actual species-specific release only; c_emission then c_normalize; zero upstream supplier calls.

- Selected flow: Particulate matter less than 2.5 micrometres, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_pm25`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pm25)
  - Upper: max(H_pm25)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pm25
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### 1,1,1,2-tetrafluoroethane (R134a), to air (`r134a_air`)

Actual species-specific release only; c_refrigerant then c_normalize; zero upstream supplier calls.

Mandatory quantity derivation and state restrictions: Actual species-specific release only; c_refrigerant then c_normalize; zero upstream supplier calls.

- Selected flow: 1,1,1,2-tetrafluoroethane (R134a), to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_r134a_air`
- Sources: `itu-ict-lca-2024`

### Process: Finite contractual internal and external follow-up (`followup`)

#### Inputs

##### Product flows

###### Alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`followup_electricity`)

Actual internal finite post-period restore/reconfiguration duty energy; c_event, c_energy, c_normalize using original Q, including pending forecasts kept separate.

Mandatory quantity derivation and state restrictions: Actual internal finite post-period restore/reconfiguration duty energy; c_event, c_energy, c_normalize using original Q, including pending forecasts kept separate.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_followup_electricity`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Notebook computer (`followup_notebook`)

Actual internal follow-up notebook manufacture draw via c_asset and c_event, original Q; asset phase cannot be charged a second time via operator row.

Mandatory quantity derivation and state restrictions: Actual internal follow-up notebook manufacture draw via c_asset and c_event, original Q; asset phase cannot be charged a second time via operator row.

- Selected flow: Notebook computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_followup_notebook`
- Sources: `itu-ict-lca-2024`

###### Purchased server operating-system troubleshooting session (`purchased_support`)

Only an actually purchased qualified OS troubleshooting session, separate from internal work; c_event, c_normalize; verify finite positive S and all included resources.

Mandatory quantity derivation and state restrictions: Only an actually purchased qualified OS troubleshooting session, separate from internal work; c_event, c_normalize; verify finite positive S and all included resources.

- Selected flow: Purchased server operating-system troubleshooting session
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_purchased_support`
- Sources: `itu-ict-lca-2024`

### Process: Actual completed specific treatment (`treatment`)

#### Inputs

##### Product flows

###### Rack-server depollution and mechanical separation service (`server_treatment`)

Only actual operator-verified rack-server route: receipt and data-secure dismantling, removal of batteries/hazardous components, mechanical shredding and separation of remaining dry fractions to gate. Completed-input basis S must match completed kg. Downstream metals refining, plastics treatment and removed battery treatment are excluded and unresolved until separately modelled; no recovery yield or substitution credit.

- Selected flow: Rack-server depollution and mechanical separation service
- Flow property / unit: Treated waste mass / kg
- Amount rule: Only actual operator-verified rack-server route: receipt and data-secure dismantling, removal of batteries/hazardous components, mechanical shredding and separation of remaining dry fractions to gate. Completed-input basis S must match completed kg. Downstream metals refining, plastics treatment and removed battery treatment are excluded and unresolved until separately modelled; no recovery yield or substitution credit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_server_treatment`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_server_treatment)
  - Upper: max(H_server_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for server_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a waste high-temperature destruction service (`r134a_treatment`)

Only verified dedicated high-temperature oxidation of recovered R134a, including feed preparation, reactor, off-gas acid-gas scrubbing and residue containment to operator gate; S per completed input kg. Downstream scrubber liquor/residue treatment requires its own evidenced route and cards or remains an explicit gap. No default destruction efficiency.

- Selected flow: R134a waste high-temperature destruction service
- Flow property / unit: Treated waste mass / kg
- Amount rule: Only verified dedicated high-temperature oxidation of recovered R134a, including feed preparation, reactor, off-gas acid-gas scrubbing and residue containment to operator gate; S per completed input kg. Downstream scrubber liquor/residue treatment requires its own evidenced route and cards or remains an explicit gap. No default destruction efficiency.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_r134a_treatment`
- Sources: `itu-ict-lca-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_treatment)
  - Upper: max(H_r134a_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | shared pools | Meter/subdivide first; otherwise use physical causality. For positive pool B, every d_i finite nonnegative and D=sum(d_i) finite positive; w_i=d_i/D and sum(w_i)=1. Known zero pool bypasses division; unknown/negative/nonfinite data or positive pool with zero denominator block. Include all successful, failed, reworked, idle-reserved and other users. A failed or zero-output intermediate account is no final responsibility sink; assign actual beneficiary output cohorts or retain a gap. | itu-ict-lca-2024 |
| a_resources | shared compute and standby | Record capacity, reservation and actual time series for CPU, memory, storage, IOPS, network throughput/bandwidth, rack power/space, UPS and cooling separately. Never add resource-dimensional fractions or default to vCPU alone. Subdivide metered components; for indivisible joint resources adopt one evidenced complete allocation, disclose bottleneck/idle/redundancy and sensitivity, and conserve each pool to1. | itu-ict-lca-2024; sci-software-1-1 |
| a_asset | reusable manufacturing stages | Keep original asset N0 and original supplier S with manufacturing-stage history. Each stage/portion is mutually exclusively finalized, unexpanded native remainder, or expanded carried vector. c_asset prospectively draws evidenced remaining capacity/burden, preserves past postings and never remanufactures old assets. Retirement residual settles to actual beneficiary/failure-responsibility cohorts, never a zero-output account or arbitrary write-off. | itu-ict-lca-2024; sci-software-1-1 |
| a_waste | waste and recovered outputs | Waste mass/receipt is neither a negative product nor an avoided-burden credit. Record separated product/residual mass closure, quality and onward routes; no default recovery yield. Actual treatment settles by original generation responsibility/Q; prospective asset-manufacturing shares cannot replace operational waste responsibility. | itu-ict-lca-2024 |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_system_electricity | systems | system_electricity | primary activity and audited ledger | meter serial; start/end kWh; UTC intervals; client/operator ownership; workloads; power-state logs; supplier inclusions | Read reconciled submeter intervals; integrate measured W and h only where no meter; separate managed workloads from management tooling and unrelated customer work. | MJ | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_server_manufacture | systems | server_manufacture | primary activity and audited ledger | server serial; CPU generation; cores; memory; power supply; chassis; original N0; supplier S; phase C; d; manufacture-stage state; historical postings | Read asset register, supplier manufacturing boundary and phase/event history; verify the named configuration, measured capacities and separate component inclusion; no default mass or life. | Item(s) | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_desktop_manufacture | systems | desktop_manufacture | primary activity and audited ledger | desktop serial; motherboard; CPU; memory; included display boundary; original N0; supplier S; phase C; d; manufacture-stage state; historical postings | Read asset register, supplier manufacturing boundary and phase/event history; verify the named configuration, measured capacities and separate component inclusion; no default mass or life. | Item(s) | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_disk_manufacture | systems | disk_manufacture | primary activity and audited ledger | disk serial; magnetic storage technology; capacity; already-in-server status; original N0; supplier S; phase C; d; manufacture-stage state; historical postings | Read asset register, supplier manufacturing boundary and phase/event history; verify the named configuration, measured capacities and separate component inclusion; no default mass or life. | Item(s) | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_os_licence | systems | os_licence | primary activity and audited ledger | OS product/version; entitlement period; seats/instances; supplier S; development and support inclusion; update records | Reconcile licence entitlement to operated systems and patch/change records; do not treat royalties as physical energy or assume development is free. | Item(s) | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_vm_hosting | systems | vm_hosting | primary activity and audited ledger | supplier; region; vCPU; GiB RAM; storage class and GiB; IOPS; throughput; reserved hours; idle/failover periods; S; included stages | Read reservation and billing telemetry with provider lifecycle inventory; document all capacity constraints, not vCPU alone; supplier functional equivalence must be demonstrated. | h | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_packet_transmission | systems | packet_transmission | primary activity and audited ledger | interfaces; direction; decimal GB bytes; management versus workload counters; access/core boundary; standby bandwidth; S | Reconcile interface byte counters and reserved-bandwidth obligations with supplier delivery scope; separate fixed standby from traffic-sensitive resources. | GB | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_service | systems | service_output | primary activity and audited ledger | client system register; exact year interval; accepted operational units Q; SLA tests; failures; hardware/software/network roles; backup/recovery objectives; finite duties | Read contract, asset/configuration scope, availability and incident reports, client acceptance and responsibility matrix. Do not count failed/cancelled service as good output; retain its burden for responsible beneficiaries. | Item(s) | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_operator_electricity | operator | operator_electricity | primary activity and audited ledger | console/device meters; test/patch logs; UTC h; office submeter; shifts and staff allocation; customer overlap | Meter operator equipment and separate office overhead; reconcile remote/site support and unsuccessful updates; active staff hours alone cannot remove idle management systems. | MJ | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_operator_laptop | operator | operator_laptop | primary activity and audited ledger | notebook configuration; serial; original N0/S; phase capacity; productive/idle/failed use; historical manufacture state | Reconcile asset and duty roster to work, standby and unsuccessful events, and manufacturing provider boundary. | Item(s) | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_office_heat | operator | office_heat | primary activity and audited ledger | heat meter MJ; temperature boundary; office area-hours; heating season; supply inclusions | Read heat meter or supplier measured thermal energy; reconcile operator floor area and shared building load. | MJ | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_potable_water | operator | potable_water | primary activity and audited ledger | water meter m3; potable grade; density and temperature for kg; facility beneficiaries; wastewater custody | Read supply/meter records and documented density conversion; separately resolve wastewater supplier and actual sewer/treatment boundary before accepting a nonzero discharge. | kg | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_paper | operator | paper | primary activity and audited ledger | grade; grammage; purchased/drawn/lost kg; opening stock manufacture state; document events; remaining stock | Weigh drawn and damaged paper or derive from measured sheets/area/grammage; reconcile stock and prior postings, retain irreversible unused loss. | kg | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_rail_travel | operator | rail_travel | primary activity and audited ledger | trip purpose; passenger count; actual route km; return trip; operator boundary; contract cohort | Read travel records with ticket route and deployment/incident ID; allocate shared trips by documented purpose and physical participation. | passenger*km | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_resilience_electricity | resilience | resilience_electricity | primary activity and audited ledger | backup copies; retention; restore tests; RPO/RTO; reserved regions; energy meters; UPS input/output; PUE boundary | Reconcile backup and restore logs with separate energy meters and reserved-system duty; apply PUE only to matching IT-only energy and never to an already facility-inclusive total. | MJ | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_ups_battery | resilience | ups_battery | primary activity and audited ledger | battery chemistry and pack serial; capacity kWh; cycles/calendar duty; N0/S; manufacture history; replacement events | Read manufacturer chemistry and actual operating/replacement history; choose evidenced phase capacity without manufactured default lifetime. | Item(s) | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_diesel | resilience | diesel | primary activity and audited ledger | fuel grade; tank opening/closing; receipts kg; combusted kg; carbon fraction; losses; test/failover IDs; manufacture posting state | Reconcile tank measurement and calibrated fuel-flow meter to actual generator runs; spill is not automatically combustion or air. | kg | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_r134a | resilience | r134a | primary activity and audited ledger | CAS811-97-2; cylinder/circuit/recovery compartments; weighed additions; recovered recharge; air/non-air fates; N0/S and prior postings | Use certified refrigerant identity and calibrated cylinder weighing plus service logs; close each compartment with paired transfers and evidenced fate, leaving unknowns explicit. | kg | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_co2 | resilience | co2 | primary activity and audited ledger | combusted diesel kg; carbon mass fraction; oxidized carbon fraction; CO2 carbon fraction; measured stack coverage | Use measured stack mass, or actual carbon balance with oxidation and carbon-to-CO2 conversion; do not treat lost stock as combusted. | kg | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_nox | resilience | nox | primary activity and audited ledger | generator operating load; measured NOx concentration as NO2; dry standardized stack flow; duration; instrument calibration | Integrate species-specific concentration times matched dry standardized volume; document NO/NO2 convention; a CO2 fuel-carbon formula is invalid. | kg | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_pm25 | resilience | pm25 | primary activity and audited ledger | PM2.5 size-selective stack concentration; dry standard volume; run interval; sampling method and uncertainty | Integrate size-specific measured concentration and volume, or evidenced generator/aftertreatment/load-specific model; total dust cannot be assumed PM2.5. | kg | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_r134a_air | resilience | r134a_air | primary activity and audited ledger | weighed compartment balance; leak test; actual vent event; recovered amounts; non-air fates; unknown gap | Record only evidenced atmospheric release from c_refrigerant; neither circuit residual nor lost unused stock automatically proves air fate. | kg | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_waste_r134a | resilience | waste_r134a | primary activity and audited ledger | recovered cylinder net kg; waste decision; generation cohort and Q; storage; dispatch; receipt; completed kg; forecast versions; common [t0,t1) interval; original lot/generation cohort/Q; G/T/O opening and closing waste-input kg; period generation/dispatch/receipt/completed-input kg; dated paired transfer/return/external-transfer IDs; separately evidenced losses/fates; treatment outputs and pending downstream scope | Read recovery log, waste consignment and treatment completion by batch; recovered reusable refrigerant is not waste until actual waste designation. | kg | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_waste_server | systems | waste_server | primary activity and audited ledger | serial; actual net mass; data sanitization; components removed; generation date/cohort Q; custody; completion; common [t0,t1) interval; original lot/generation cohort/Q; G/T/O opening and closing waste-input kg; period generation/dispatch/receipt/completed-input kg; dated paired transfer/return/external-transfer IDs; separately evidenced losses/fates; treatment outputs and pending downstream scope | Weigh actual discarded configuration and reconcile asset retirement; no arbitrary kg-per-server factor and no inferred recovery yield. | kg | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_followup_electricity | followup | followup_electricity | primary activity and audited ledger | event ID; original contract cohort Q; due date; performer; measured kWh; actual/pending version; replacement key | Match internal duty event to actual system meter intervals; forecast incomplete work separately and atomically replace only matched forecast scope. | MJ | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_followup_notebook | followup | followup_notebook | primary activity and audited ledger | event ID; notebook serial; stage-state; C; d; native remainder and carried vector; original Q; overlap | Join event performing resources to asset ledger and operator schedule; internal labour register is not an inventory exchange. | Item(s) | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_purchased_support | followup | purchased_support | primary activity and audited ledger | external provider; OS/version; completed session; S; resource inclusions; original cohort Q; duty event | Read signed external support completion and supplier inventory; never substitute purchased sessions for internally performed work. | Item(s) | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_server_treatment | treatment | server_treatment | primary activity and audited ledger | operator permit/technology; server chemistry/configuration; received kg; depolluted and completed kg; separated output masses; hazardous removals; original Q; S; downstream gaps; common [t0,t1) interval; original lot/generation cohort/Q; G/T/O opening and closing waste-input kg; period generation/dispatch/receipt/completed-input kg; dated paired transfer/return/external-transfer IDs; separately evidenced losses/fates; treatment outputs and pending downstream scope; physical processing control volume and common interval; actual_feed with dates and original-lot links; separately completed original input; physical process opening/closing including WIP and held treated products/residues; actual auxiliary/other physical inputs and outputs; original-input pending equivalents and evidenced conversion; unfinished-work resources; once-only supplier-stage coverage | Read operator batch completion and output balance; receipt alone is insufficient. Bind exact included stages and completed-input supplier inventory before c_waste and c_normalize. Use actual feed in the physical process ledger, separately reconciling completed original input and pending status including WIP; completion of historical WIP requires no new feed in the current interval. | kg | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |
| cp_r134a_treatment | treatment | r134a_treatment | primary activity and audited ledger | R134a batch identity; feed received/completed kg; reactor technology; measured destruction and offgas; scrubber outputs; original Q; S; downstream exclusions; common [t0,t1) interval; original lot/generation cohort/Q; G/T/O opening and closing waste-input kg; period generation/dispatch/receipt/completed-input kg; dated paired transfer/return/external-transfer IDs; separately evidenced losses/fates; treatment outputs and pending downstream scope; physical processing control volume and common interval; actual_feed with dates and original-lot links; separately completed original input; physical process opening/closing including WIP and held treated products/residues; actual auxiliary/other physical inputs and outputs; original-input pending equivalents and evidenced conversion; unfinished-work resources; once-only supplier-stage coverage | Read actual destruction certificate with mass/technology and offgas/residue boundary; supplier must distinguish receipt from completed treatment and disclose unresolved downstream routes. Use actual feed in the physical process ledger, separately reconciling completed original input and pending status including WIP; completion of historical WIP requires no new feed in the current interval. | kg | each event/meter interval and annual reconciliation | full year, original histories and finite duties to settlement | declared client/operator/supplier physical boundary | per reference flow | original record, calibration, version and inclusion reconciliation |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_normalize | all inventory rows | Resolve responsibility/state first; x_ref=x_allocated/Q, Q finite positive, homogeneous and matching original cohort; normalize once, output fixed1. Eligible upstream product/service native inputs expand q_native/S, S finite positive and compatible; carried expanded vectors normalize separately/directly; elementary/waste outputs call zero suppliers. | x_allocated; Q; q_native; S | x_ref; upstream multiplier | itu-ict-lca-2024 |
| c_energy | system_electricity; operator_electricity; resilience_electricity; followup_electricity | kWh=meter difference or sum(W_i*h_i)/1000; MJ=3.6*kWh. Distinguish IT energy, distribution losses, cooling and supplier inclusions; PUE only applies to matched IT-only energy; no duplicate generator output/fuel upstream. | W_i; h_i; meter kWh; inclusions | MJ before allocation | itu-ict-lca-2024; sci-software-1-1 |
| c_pool | shared resources | Meter/subdivide first; positive pools use conserved a_subdivide weights. Check all dimensional capacities, temporal overlap and beneficiaries; indivisible joint resources use one evidenced complete weight set; never sum CPU/RAM fractions. Allocate native quantity and signed environmental vector separately with the same weights; vectors are not nonnegative physical counts. | pool; all d_i; capacities; histories | conserved allocated pools | itu-ict-lca-2024; sci-software-1-1 |
| c_asset | server_manufacture; desktop_manufacture; disk_manufacture; operator_laptop; ups_battery; followup_notebook | Keep original stage N0/S unchanged; native remainder U in items/original actual unit, expanded carried vector V separate. Only when C finite positive and d finite with0<=d<=C: draw_native=U*d/C, draw_vector=V*d/C; reduce U, V and capacity C-d separately. When U and every V component are zero, bypass division, including0/0. U and physical capacities/draws must be finite nonnegative; V components must be finite and may be signed. Unknown/negative physical operands or nonfinite components block. C=0 with remaining burden requires evidenced prospective revision before draw or retirement settlement; never rewrite history. Capacity re-estimation redistributes only unallocated burden across new evidenced remainder. New repair parts get their own N0/S/stages; retirement residual settles to actual original beneficiary cohorts. | N0; S; finalized portions; U; V; C; d; cohorts | native draw; separate vector draw; conserved remainder | itu-ict-lca-2024; sci-software-1-1 |
| c_stock | paper; diesel; r134a | Physical opening+new receipts=use+return/transfer+irreversible unused loss+closing. Each manufacture portion retains finalized/native-expandable/expanded-carried state; only native use/loss portions call compatible manufacturing S, carried vector posts once directly, finalized manufacture never repeats. Unused irreversible loss cannot disappear; unknown fate stays a gap, never presumed air. | opening; receipts; use; transfers; loss; closing; stage states | closed physical and manufacture ledgers | itu-ict-lca-2024 |
| c_refrigerant | r134a; r134a_air; waste_r134a | For unused cylinder, circuit and recovery container separately: opening+in-out=closing+evidenced air+evidenced non-air+unknown gap; pair internal transfers equally. Separate new virgin supply and recovered recharge; recovered recharge acquires no new manufacture. Circuit residual stays separate, unused stock loss is not automatically air, unknown gap blocks completeness. | compartment stocks; paired transfers; evidenced fates | R134a balance; actual atmospheric release | itu-ict-lca-2024 |
| c_emission | co2; nox; pm25 | CO2 uses measurement or evidenced combusted carbon times44/12 net of other carbon fates; NOx uses species-convention concentration times matched gas volume; PM2.5 uses size-specific measurement/model and volume. Species models must match generator, load and aftertreatment; never copy CO2 formula or enter CO2 as CO2e inventory. | actual fuel carbon; concentration; standard dry volume; species basis | individual elementary species kg | itu-ict-lca-2024 |
| c_event | followup_electricity; followup_notebook; purchased_support | Nonexchange duty register keeps eventID, original contract cohort/Q, scope/deadline, performer, resource rows/protocols, actual/pending version and replacement key. Internal work links actual resources, never fictional purchased sessions. Replace matched forecast scope by actual once or post only evidenced version delta; never add actual plus entire forecast. Remaining work stays separately pending and cannot shift to unrelated future customers. | event register; original Q; performing resources; versions | once-only original-cohort settlement | itu-ict-lca-2024 |
| c_waste | waste_server; waste_r134a; server_treatment; r134a_treatment | For each original waste lot/generating cohort and original Q, fix the same [t0,t1) reconciliation interval and record same-basis original waste-input masses at generator G and transit T, and evidenced original-input pending equivalents at operator O including not-yet-fed and unfinished processing; these status equivalents do not replace transformed physical process masses. Use G_open+generation+returns_to_G+other_G_in=G_close+dispatch_G+other_G_out; T_open+dispatch_G+other_T_in=T_close+receipt_O+returns_to_G+other_T_out; O_open+receipt_O+other_O_in=O_close+completed_input+other_O_out. Record every return/external transfer/known loss separately with dated paired IDs; a return to transit is O_out/T_in, not also a direct return to G. All internal transfers cancel once at the common boundary; external transfers/losses retain specific evidenced fates. Closing G/T/O are pending stocks, not additional generated mass; completion is a period flow in original qualified input kg, not product/residue output mass. The separate treatment-stage physical balance uses actual feed, physical process stocks and material inputs/outputs as defined below, retaining unresolved downstream fates. Never mix cumulative lifetime dispatch/receipt with period flows or closing snapshots. Historical material keeps its original generating Q through every custody state; do not use current Q. Native treatment calls only actual completed-input kg with compatible finite positive S; a received-input supplier requires an explicit bridge to completion/outstanding duty, never receipt-as-completion. Actual replaces only matching scenario/forecast once or posts one documented version delta; retain all pending quantities, responsibility and open routes. No default credit. Use one declared physical processing control volume and interval. Record actual_feed as the material crossing into that control volume during the interval, independently of completed_input, the original input whose named operation actually completed. Reconcile physical_process_open+actual_feed+auxiliary_in+other_physical_in=physical_process_close+products_out+residues_out+species_losses_out+other_physical_out. Physical closing includes unfinished material and held treated products/residues; output terms contain only actual exits, not production still held in closing stock. An equivalent stock-change form uses delta_process_stock=physical_process_close-physical_process_open and actual_feed on the input side. Use compatible physical mass/constituent/moisture bases, with each auxiliary water/reagent/gas and fate separately evidenced; energy retains its own units. completed_input is a completion-status quantity, never a substitute for actual_feed in this physical balance. Operator pending status includes both not-yet-fed and unfinished processing portions in evidenced original-input equivalents. Keep those equivalents separate from measured physical stocks, auxiliary mass and retained completed products; define and verify the conversion when composition changes, or retain a blocking reconciliation gap. Trace original portions so internal feed, completed output and transformation losses are not removed twice from the status ledger. A completed-input treatment supplier still uses evidenced completed_input/S, with the compatible positive supplier reference S (R_s where so named), then original Q once; actual-feed quantity is not a new supplier denominator or a completed treatment claim. Resources actually used on unfinished work remain recorded to the original cohort and reconciled against later supplier coverage, without omission or duplicate posting. Historical in-process stock can complete with zero new feed; a completed-sub-batch whole-cycle balance may be used only with an explicitly isolated sub-batch, matching inputs/outputs and evidenced zero process opening/closing, separately from the interval ledger. | original Q; generation; custody; completion; S; versions; physical processing control volume and common interval; actual_feed with dates and original-lot links; separately completed original input; physical process opening/closing including WIP and held treated products/residues; actual auxiliary/other physical inputs and outputs; original-input pending equivalents and evidenced conversion; unfinished-work resources; once-only supplier-stage coverage | actual treatment and separate pending ledger | itu-ict-lca-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |


### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | all rows | Verify atomic chemical/physical identity, unit, configuration, supplier S and boundary; blank UUID is not verification and compatible units cannot prove identity. | original objects and supplier inventory |
| dq_coverage | all processes | Collect full annual operations, failures/rework, idle reservations, backup/restore and finite duties; unknowns remain gaps, not zero or active CPU alone. | contract responsibility matrix and meter logs |
| dq_history | assets; stock; waste; duties | Keep original manufacture/generation stages, finalized histories, carried vectors, original Q and prospective revisions; separate physical/native/vector/supplier reference, version partial and final settlements. | historical ledger and delta reconciliation |
| dq_completeness | actual route | Unverified treatment routes, unmodelled wastewater/battery/separated-residue downstream or unknown physical fate leave incompleteness. No full-category/lifecycle qualification or full source-standard conformity claim. | treatment completion evidence and gap list |


### Synthetic accounting examples (not observations or defaults)

All numbers below are synthetic dimensional tests, not suggested service intensities or source observations. Use original homogeneous cohort A with Q_A=2 accepted annual system services; cohort B has Q_B=3. Actual joint host reservation intervals are[0,4) and[4,10)h. CPU reserved A/B/idle=2/4/2 of8 cores, RAM=8/16/8 of32GiB, disk=100/200/100 of400GB, IOPS=100/200/100 of400 and bandwidth=10/20/10 of40Mbit/s throughout; rack power-space and UPS capacity have evidenced same1:2:1 entitlement. Thus each dimension is complete but fractions are NOT added. A synthetic measured/modelled causal joint pool supports weights1/4,1/2,1/4. After failure review, idle quarter is standby responsibility of A and B in1:2 ratio: final weights A=1/3,B=2/3. If that causal/standby evidence is missing the quarter is an unresolved responsibility gap, not a zero-output sink. A1000W joint measured load for10h gives10kWh=36MJ; A12MJ,B24MJ. Compatible electricity supplier S_e=9MJ yields multipliers4/3 and8/3 (sum4), then A normalized multiplier(4/3)/2=2/3. No extra cooling/PUE if the pool already includes it. A signed environmental vector is allocated componentwise, never treated as positive physical count.

Asset phase: a real configuration in the synthetic register originally N0=2 rack servers with manufacturing supplier S_m=4servers. Stage history is finalized0.5server, native-eligible U=1server, expanded carried vector V equivalent to original0.5server and explicitly already expanded at original S_m; totals0.5+1+0.5=2. V is a separate signed vector, not a native manufacturing input. Remaining phase capacity C=20 qualified reserved hours; present d=6h over[0,6), including failed/standby duties, draws native0.3server and0.3V, leaves U=0.7,V=0.7V,C=14. A/B final1/3:2/3 receive native0.1/0.2server and0.1V/0.2V. Native supplier multipliers0.025/0.05; A normalization gives0.0125 per service plus0.05V per service, posted separately. Evidence then changes remaining capacity prospectively14→7h; histories stay unchanged. A next d=7 consumes native0.7 and0.7V with same responsibility, remainder0.5finalized+1native posted+0.5carried posted=2 original-equivalent servers, no remanufacture. If retired instead immediately after first draw, residual0.7 and0.7V must settle to evidenced A/B (0.233333/0.466667 native and vectors); unknown responsibility blocks settlement. C=0 with nonzero burden cannot divide; evidenced revision or retirement is required. New replacement parts are separate stages, not a reset of old N0.

Stock: opening10kg paper consists of4kg previously finalized manufacture and6kg expanded carried vector V_p (per whole6kg); new5kg is native eligible with compatible supplier S_p=2kg. Same-duty use is7kg, irreversible unused damage2kg, closing6kg:10+5=7+2+6. FIFO evidence assigns use4finalized+3carried, damage2carried, closing1carried+5native. Current manufacture posts5/6 V_p directly, zero new native manufacture for unused closing5kg;4kg finalized does not repeat. Loss fate is separately documented as stored damaged paper awaiting route, not air; its treatment identity remains a gap until card/route added. No false complete-lifecycle claim.

R134a compartments, synthetic kg: unused opening3+new virgin2=charge3+unused closing1.5+evidenced contained spill0.5. Circuit opening4+virgin charge3+recovered recharge1=closing5.5+recovery2+measured air0.5. Recovery container opening0+recovery2=recharge1+generated waste1. Internal transfers pair exactly; total opening7+new2=closing7+contained spill0.5+air0.5+waste1=9. Only0.5kg is air, all fates evidenced; the contained spill is not air and needs its own actual waste/route card before complete use. Opening unused3kg and circuit4kg have finalized manufacturing history; recovered transfers retain that history. The new virgin2kg stays1.5kg closing native stock plus0.5kg native irreversible spill; with manufacturing supplier S_r=2kg only spill0.5kg calls0.25 supplier reference, then original Q_A=2 gives0.125 per service. Closing native1.5kg remains unposted for future allocation; opening finalized3kg charged into the circuit repeats no manufacture. Recharged1kg has zero new virgin manufacture. If circuit fate of0.5kg were unknown, label gap0.5, not air. This example does not authorize an absent spill-treatment card.

Finite internal obligation F for A after the annual period is a nonexchange restore-verification event with original Q_A=2 and deadline. Initial forecast8kWh plus native notebook draw0.08item; suppliers S_e=9MJ,S_n=2items. Partial actual3kWh and0.03item replace matched forecast3kWh/0.03, leaving pending5kWh/0.05, so actual+pending stays8/0.08, never11/0.11. Final actual remainder4kWh/0.04 replaces pending5/0.05: final7kWh=25.2MJ and0.07item. Actual native supplier multipliers2.8 and0.035, per original A service1.4 and0.0175. Initial forecast multipliers3.2 and0.04 are retired once (final delta−0.4,−0.005), not kept alongside actual. Internal event links cp_followup_electricity and cp_followup_notebook; there is NO purchased_support exchange in this internal example. A distinct notebook stage has U=0.10item,C=10h with no carried/finalized portion in this stage: initial forecast d=8h implies0.08item; partial actual d=3h draws0.03 and leaves U=0.07,C=7h; final actual d=4h draws0.04 and leaves U=0.03,C=3h. The unused forecast hour is cancelled, not consumed;0.07posted+0.03remaining=0.10. Other notebook stages retain their own histories; no overlap with operator_laptop. Work still pending is explicitly uncompleted scope.

Historical R134a waste H1kg has original Q_H=4, not Q_A=2. Present generation1kg belongs to A. Opening storage H1+new A1=dispatch H1+A1=2kg, closing storage0; received2,in-transit0. Partial completion H0.6,A0.4 leaves operator pending H0.4,A0.6 (2=1completed+1pending). Compatible destruction supplier S_t=0.5kg COMPLETED input gives multipliers H1.2,A0.8; normalized H0.3,A0.4. Final completes remaining H0.4,A0.6: total multipliers H2,A2 and normalized H0.5,A1. Original forecast H1+A1 is replaced by these actual matched portions once; no actual+full forecast sum. A receipt-based S_t alone cannot prove these completion amounts. No lifetime fraction changes H's original Q. All destruction outputs and downstream scrubber liquor/residue routes still need actual evidence/cards; omitted downstream remains disclosed incompleteness, not a credit.

Synthetic cross-period custody test, not a default: one historical lot retains Q_H=4. Over one common interval generator opening1 kg plus generation2 kg dispatches2 kg and closes1 kg; transit opening3 kg plus dispatch2 kg delivers4 kg and closes1 kg; operator opening5 kg plus receipt4 kg completes6 kg and closes3 kg. No returns/losses/other transfers occur in this test. The balances are 1+2=2+1, 3+2=4+1 and 5+4=6+3. Common-boundary opening9+generation2=closing5+completed6. Completed treatment contributes6/4=1.5 kg per original service reference, never to an unrelated current Q; closing5 kg stays pending. Neither receipt4 nor dispatch2 establishes completion6, which needs independent original-input completion records.

### Cross-period process-stock arithmetic

Synthetic cases, not empirical defaults: period A has actual feed2 kg, completion0, no auxiliaries or outputs, and process opening0/closing2; physical0+2=2. Period B has process opening2, actual feed0, completion2, products leaving2 and closing0; physical2+0=2. The operator original-input pending ledger separately moves2 to completed2. It must not count completion2 as new physical feed. A measured completed-input supplier with S=2 kg has one call in period B, zero completed-service calls in A; actual resources of A remain recorded with original responsibility and reconciled against later covered stages.

If independently evidenced unfinished physical stock5 kg contains original-input pending equivalent2 kg plus auxiliary material3 kg, do not replace the original-input status by physical5 or invent a universal conversion. Preserve both ledgers and their evidence. A missing conversion is a gap.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | service_output | Reference fixed1; Q finite positive/homogeneous, complete qualifiers and operational acceptance; failed/cancelled outputs excluded from good Q but real responsibility retained. | un-cpc-2025; itu-ict-lca-2024 |
| v_conserve | all rows | Every resource pool weights sum1; native/carried/finalized states mutually exclusive and conserved; no asset capacity overdraw; stock/refrigerant compartment closure; actual/forecast duties and waste settle once. Unknowns, invalid operands, positive pool zero denominator or zero-output responsibility sinks make results incomplete. | itu-ict-lca-2024 |
| v_supply | upstream and outputs | Verify each native input supplier S finite positive and compatible; allocate then expand then normalize once; elementary/waste outputs zero supplier calls; no duplicate hardware/software/energy/PUE/network/treatment. | itu-ict-lca-2024; sci-software-1-1 |
| v_treatment | treatment; finite duties | Separate generation/custody/receipt/completion; historical Q never becomes current Q; verify operator technology/stages/products/residuals/downstream gaps. Outstanding duties or unknown fates remain pending/manual_review; receipt never proves treatment completion. | itu-ict-lca-2024 |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Qualified annual client-system operations-management foreground dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Use only with matching function/configuration, responsibility, year, quality and supplier scope |
| excluded_use | Unqualified cross-system comparison, fee/CPU-only equivalence, full ICT-standard conformity or unverified methodology approval |
| required_metadata | Reference qualifiers, original Q/S, responsibility matrix, asset-stage/capacity histories, resource pools, actual/pending duty and waste versions |
| required_quality_disclosure | Blank UUIDs, missing suppliers, models versus measurements, scenarios, fate/downstream gaps and unaccepted scope |
| update_trigger | Configuration/responsibility/SLA/year, supplier-boundary/capacity-expectation change, actual duty completion, treatment route or evidence update |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30 June2025,PDF416–419; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full8316/83162 and neighbor classification boundaries only; no environmental intensity or operating recipe |
| itu-ict-lca-2024 | official_guidance | ITU-T L.1410(11/2024),clauses7.2.2.4,7.2.3.4–5,7.3.2–3,8; https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual realistic service, hardware/software/infrastructure/support boundary and subdivision/physical allocation framework; no full conformity, default lives/recycling convention or attribution of authored ledgers to this standard |
| sci-software-1-1 | standard | Green Software Foundation Software Carbon Intensity Specification,1.1.0 retained official specification; https://sci.greensoftware.foundation/ | Bounded software infrastructure energy, reserved time/resources and supporting-systems climate-method context; not full-impact LCA; no illustrative life, universal vCPU default, factors or duplicate PUE adopted |
