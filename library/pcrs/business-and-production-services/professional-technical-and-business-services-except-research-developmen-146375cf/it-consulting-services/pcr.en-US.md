---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.it-consulting-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# IT consulting services

## 1. Scope and Applicability

This PCR covers cross-brand, cross-provider isolated technical IT advice or expert opinion: hardware/software requirements and procurement, systems-integration requirements, systems-security advice, and IT-related expert testimony. Functional strata are requirements/procurement, integration advice, security advice and expert testimony; routes can be remote analysis, site inquiry, measured demonstrations or mixed delivery. The exemplar inventory limits no brand, scale or technology. Actual function, quality and duration define the service; staff hours, fees, CPU-hours or claimed commercial gains alone do not.

Business IT strategy such as an e-commerce strategy is 83111. Operational troubleshooting, patches/repair, audits without advice and disaster support are 83132. Advice bundled with IT-solution design/development belongs to the appropriate 8314 category. Security advice differs from implementation of security systems; integration-requirements opinion differs from implementing integration. The future complete client system lifecycle or avoided emissions from adopting advice is not this service output.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.it-consulting-services |
| classification_refs | CPC 3.0 83131 — IT consulting services |
| covered_products | Isolated requirements/procurement advice; technical integration advice; security advice; IT expert opinion and testimony |
| excluded_products | Business IT strategy; operational support/audit without advice; bundled design/development; ongoing hosting/operation; software originals |
| representative_product | Completed accepted configuration-qualified expert security-requirements opinion engagement; representative only |
| production_route | Scope definition → inquiry/analysis and conditional demonstration → check/delivery → finite clarification and actual waste settlement |
| market_state | Contract-delivered professional technical service, not physical hardware or staff-hour sale |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the contract-defined technical IT advice or expert opinion |
| How much | One accepted engagement covering declared function and deliverable scope |
| How well | Accepted against declared hardware/software environment, technical question, evidence and professional checking criteria, with uncertainty/limitations; testimony guarantees no legal outcome |
| How long or cycle | Declare start/end from scoping through delivery and finite clarification/review expiry; actual events retain original Q |
| reference_flow_link | consulting_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | IT consulting engagement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum; technical question; hardware/software environment; deliverable; quality acceptance; location/start/end; finite clarification scope/expiry; original Q; resource/supplier boundaries; unresolved scope |

Required qualifiers must be declared in the foreground data package. Count property/unit group support counting only and do not establish service-product identity; never borrow another counted flow for the unresolved product UUID.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | Item(s) | 1 reference flow is 1 accepted engagement; original Q is finite and >0; all rows normalize once by that same original Q. |
| energy_conversion | analysis_electricity; site_electricity; delivery_electricity; followup_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1 kWh=3.6 MJ; energy unit group 93a60a57-a3c8-11da-a746-0800200c9a66; retain original kWh, conversion and supplier boundary. |
| resource_units | all inventory rows | native flow property | row-specific | Preserve native units and resource intervals; device count does not imply mass; server-hours and user-hours are not automatically compatible; existing vectors retain species/units and cannot re-expand as product exchanges. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Contract technical question, client environment and inherited resource histories identified |
| starting_condition_role | Foreground inquiry starting point, no upstream-resource burden waiver |
| product_classification_scope | Full 83131 technical advice and expert opinion with 83111,83132 and bundled8314 exclusions |
| recursive_input_rule | Same-category subcontract opinion remains an upstream product input linked to a function-compatible supplier; do not repeat its internal resources |
| upstream_dataset_requirement | Per-row functional quantity and full boundary compatibility; missing scope stays unresolved, no fee proxy |
| disclosure | Stratum, site/testing, supplier boundary, inherited stock, finite duties, failed/idle responsibility, actual/scenario and all gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_category | service boundary | Classify the delivered service by actual contract: isolated technical advice/opinion on hardware/software requirements/procurement, integration or security, and IT expert testimony. Operational problem solving without advice is support; business IT strategy is 83111; advice bundled with solution design/development is 8314. Do not split an inseparable excluded contract just to fit this PCR. | `unsd-cpc-2025` |
| boundary_resources | service boundary | Include actual interview/analysis, on-premise/cloud testing and demonstrations, communications, site travel, review/rework, report/testimony delivery and finite follow-up resources. Record workers and hours as nonexchange drivers, never metabolic food or an invented human-work product. Inherited client IT stock is not zero burden by default; attributable use requires owner/supplier histories. |  |
| boundary_supplier | service boundary | For each eligible upstream native input identify supplier reference S and its complete environmental inventory U_S; S must be finite and strictly positive. Verify quantity-unit conversion, configuration, stages, geography/time/technology and full coverage matrix. Convert q_native to the same native unit, then expand q_native/S supplier references; S is distinct from original environmental vector R. Only eligible unexpanded upstream native inputs may call suppliers; carried vectors post directly in original species/units, and finalized physical movements cannot expand. Cloud, SaaS, network, office, accommodation and travel services can carry complete supplier boundaries only with evidence. Subdivide overlapping components before expansion; missing cooling, water, software-original development, hardware, backup or waste remains explicit, never a silent cut-off. | `gsf-sci-2024` |
| boundary_extension | service boundary | The atomic cards are a conditional starting inventory, not the limit of this cross-provider category. Actual server/switch/display, battery, cartridge housing, media, air travel, diesel transport, district heat, water, cleaning chemical, coolant/refrigerant, waste or elementary release needs one chemically/physically specific additional card and process-owned protocol before claiming coverage. Unsupported routes remain an enumerated gap. SCI is limited software GHG guidance and supplies no universal full-LCA factor, lifetime or service intensity. | `gsf-sci-2024` |
| boundary_treatment | service boundary | Distinguish waste generation, onsite storage, dispatch, operator receipt, completed treatment and pending/scenario amounts by original waste/cohort and original Q. A receipt proves custody only. Do not assign current operational treatment to durable asset-lifetime shares automatically. Prior stored waste retains its original generating responsibility; actual completion replaces scenario or posts one versioned delta, never both. |  |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| analysis | Technical requirements and expert analysis | required | All engagements; identify hardware/software procurement advice, integration requirements, security advice or IT testimony stratum. | foreground | per reference flow |
| site | Site inquiry and technical demonstration | conditional | Actual site visits, demonstration testing or physical testimony materials; absence evidenced. | foreground | per reference flow |
| delivery | Advice checking and delivery | required | Declared deliverable and technical quality acceptance, including expert testimony when contracted. | foreground | per reference flow |
| followup | Finite internal clarification obligation | conditional | Actual contractual clarification/review window with pending or performed internal work. | foreground | per reference flow |
| treatment | Generated-waste custody and completed treatment | conditional | Attributed waste generated, historically stored or actually treated; distinguish every state. | foreground | per reference flow |

### Process: Technical requirements and expert analysis (`analysis`)

#### Inputs

##### Product flows

###### Alternating current (`analysis_electricity`)

Metered attributable analysis IT electricity; convert measured kWh × 3.6; allocate with alloc_shared, then divide by original Q once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Metered attributable analysis IT electricity; convert measured kWh × 3.6; allocate with alloc_shared, then divide by original Q once.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_analysis_energy`
- Sources: `gsf-sci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_analysis_electricity)
  - Upper: max(H_analysis_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for analysis_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Notebook computer (`laptop_manufacture`)

Whole-engagement laptop manufacture (analysis, site, delivery and finite internal follow-up) is centrally collected in cp_analysis_assets without repeating these portions in other processes. Only unexpanded eligible native manufacture fraction from alloc_asset; link one compatible cradle-to-gate notebook supplier excluding use and treatment. Posted physical movements cannot expand. Carried environmental vectors are posted separately without this exchange.

- Selected flow: Notebook computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Whole-engagement laptop manufacture (analysis, site, delivery and finite internal follow-up) is centrally collected in cp_analysis_assets without repeating these portions in other processes. Only unexpanded eligible native manufacture fraction from alloc_asset; link one compatible cradle-to-gate notebook supplier excluding use and treatment. Posted physical movements cannot expand. Carried environmental vectors are posted separately without this exchange.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_analysis_assets`
- Sources: `gsf-sci-2024`

###### Reserved cloud virtual-server service (`cloud_analysis`)

Actual configuration-qualified reserved server-hours, including occupied and standby reservations, with documented CPU/memory/storage/network shares. Compatible supplier includes hardware, electricity, cooling, water, networking and its own operational waste; absent scope is a gap, never a CPU-hour factor assumption.

- Selected flow: Reserved cloud virtual-server service
- Flow property / unit: Service activity quantity / server-hour
- Amount rule: Actual configuration-qualified reserved server-hours, including occupied and standby reservations, with documented CPU/memory/storage/network shares. Compatible supplier includes hardware, electricity, cooling, water, networking and its own operational waste; absent scope is a gap, never a CPU-hour factor assumption.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_analysis_cloud`
- Sources: `gsf-sci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_analysis)
  - Upper: max(H_cloud_analysis)
  - Unit: server-hour
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_analysis
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fixed broadband data transmission service (`internet_analysis`)

Measured transferred GB for analysis and remote interviews, using a supplier reference with matching traffic direction and network segments; exclude segments already covered by cloud or SaaS. No universal kWh/GB factor.

- Selected flow: Fixed broadband data transmission service
- Flow property / unit: Service activity quantity / GB
- Amount rule: Measured transferred GB for analysis and remote interviews, using a supplier reference with matching traffic direction and network segments; exclude segments already covered by cloud or SaaS. No universal kWh/GB factor.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_analysis_network`
- Sources: `gsf-sci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_internet_analysis)
  - Upper: max(H_internet_analysis)
  - Unit: GB
  - Basis: Per reference flow, independently screened by qa_matched_records for internet_analysis
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hosted technical-analysis software service (`saas_analysis`)

Actual eligible active/reserved user-hours at identified version and provider boundary. Distinguish software-original development share from hosting operations; overlap with cloud/network is removed by evidenced subdivision.

- Selected flow: Hosted technical-analysis software service
- Flow property / unit: Service activity quantity / user-hour
- Amount rule: Actual eligible active/reserved user-hours at identified version and provider boundary. Distinguish software-original development share from hosting operations; overlap with cloud/network is removed by evidenced subdivision.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_analysis_software`
- Sources: `gsf-sci-2024`

###### Technical IT expert-opinion engagement (`subconsulting`)

Accepted subcontract technical-opinion engagements matched by scope, quality, delivery cycle and reference quantity; supplier coverage declares travel, testing and follow-up. A fee or generic count does not establish compatibility.

- Selected flow: Technical IT expert-opinion engagement
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Accepted subcontract technical-opinion engagements matched by scope, quality, delivery cycle and reference quantity; supplier coverage declares travel, testing and follow-up. A fee or generic count does not establish compatibility.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_analysis_subcontract`
- Sources: `unsd-cpc-2025`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subconsulting)
  - Upper: max(H_subconsulting)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for subconsulting
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Serviced office occupancy service (`office_occupancy`)

Occupied or causally reserved area-hours; provider boundary includes building stock, non-IT utilities, cleaning and operational waste. IT electricity must be demonstrably excluded where analysis_electricity is used. Additional direct utilities require exact separate cards.

- Selected flow: Serviced office occupancy service
- Flow property / unit: Service activity quantity / m2-hour
- Amount rule: Occupied or causally reserved area-hours; provider boundary includes building stock, non-IT utilities, cleaning and operational waste. IT electricity must be demonstrably excluded where analysis_electricity is used. Additional direct utilities require exact separate cards.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_analysis_office`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_occupancy)
  - Upper: max(H_office_occupancy)
  - Unit: m2-hour
  - Basis: Per reference flow, independently screened by qa_matched_records for office_occupancy
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Site inquiry and technical demonstration (`site`)

#### Inputs

##### Product flows

###### Intercity rail passenger transport service (`rail_travel`)

Actual passenger legs and route distance for requirements surveys, demonstration evaluation or testimony; return legs and causally required failed visits remain included.

- Selected flow: Intercity rail passenger transport service
- Flow property / unit: Service activity quantity / passenger-km
- Amount rule: Actual passenger legs and route distance for requirements surveys, demonstration evaluation or testimony; return legs and causally required failed visits remain included.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_site_travel`

###### Battery-electric taxi passenger transport service (`taxi_travel`)

Actual battery-electric taxi occupied passenger-km, with compatible service supplier covering evidenced empty repositioning. Other modes/fuels need separate exact cards; do not silently substitute this row.

- Selected flow: Battery-electric taxi passenger transport service
- Flow property / unit: Service activity quantity / passenger-km
- Amount rule: Actual battery-electric taxi occupied passenger-km, with compatible service supplier covering evidenced empty repositioning. Other modes/fuels need separate exact cards; do not silently substitute this row.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_site_travel`

###### Occupied hotel room-night service (`hotel_occupancy`)

Actual occupied room-nights with travel link and compatible accommodation boundary. Cancelled bookings are not occupancy; evidenced reserved capacity or standby resources require separate compatible modelling and unresolved fees remain disclosed.

- Selected flow: Occupied hotel room-night service
- Flow property / unit: Service activity quantity / room-night
- Amount rule: Actual occupied room-nights with travel link and compatible accommodation boundary. Cancelled bookings are not occupancy; evidenced reserved capacity or standby resources require separate compatible modelling and unresolved fees remain disclosed.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_site_hotel`

###### Network security appliance (`demo_appliance`)

Unexpanded native-eligible manufacture fraction of the actual demonstration appliance under alloc_asset; no fictitious per-device mass, generic lifetime or client procurement inferred from advice.

- Selected flow: Network security appliance
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Unexpanded native-eligible manufacture fraction of the actual demonstration appliance under alloc_asset; no fictitious per-device mass, generic lifetime or client procurement inferred from advice.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_site_assets`
- Sources: `gsf-sci-2024`

###### Alternating current (`site_electricity`)

Attributable test/demo electricity from metering and declared baseline; kWh × 3.6, remove supplier-included power and normalize once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable test/demo electricity from metering and declared baseline; kWh × 3.6, remove supplier-included power and normalize once.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_site_energy`
- Sources: `gsf-sci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_site_electricity)
  - Upper: max(H_site_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for site_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated woodfree office paper (`paper_input`)

Weighed consumed paper for survey records or testimony; chemical-pulp-based woodfree grade is verified, without a guessed pulp composition. Separate stock losses under calc_stock.

- Selected flow: Uncoated woodfree office paper
- Flow property / unit: Mass / kg
- Amount rule: Consumed or irreversibly lost paper kg from cp_site_paper, with manufacture-posting portions separated; eligible unexpanded native kg divided by original Q once per reference flow. Previously finalized manufacture is not repeated; carried vectors post separately.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_site_paper`

###### Black electrophotographic toner (`toner_input`)

Measured net toner consumption or traceable cartridge net-content balance; cartridge housing is not toner and needs a separate card if attributable. Use calc_stock, never pages-to-mass without verified basis.

- Selected flow: Black electrophotographic toner
- Flow property / unit: Mass / kg
- Amount rule: Net consumed or irreversibly lost black toner kg from cp_site_toner, with manufacture-posting portions separated; eligible unexpanded native kg divided by original Q once per reference flow. No page-to-mass assumption; housing is separate and carried vectors post directly.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_site_toner`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Advice checking and delivery (`delivery`)

#### Inputs

##### Product flows

###### Alternating current (`delivery_electricity`)

Actual attributable report preparation, peer checking and expert testimony communication electricity, including failed drafts and retests, kWh × 3.6 and alloc_shared.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual attributable report preparation, peer checking and expert testimony communication electricity, including failed drafts and retests, kWh × 3.6 and alloc_shared.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_delivery_energy`
- Sources: `gsf-sci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_delivery_electricity)
  - Upper: max(H_delivery_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for delivery_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### IT consulting engagement (`consulting_output`)

1 Item(s) of the declared accepted IT consulting engagement per reference flow. Original collection Q counts compatible accepted engagements; finite follow-up remains assigned to this original Q.

- Selected flow: IT consulting engagement
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_delivery_output`
- Sources: `unsd-cpc-2025`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

### Process: Finite internal clarification obligation (`followup`)

#### Inputs

##### Product flows

###### Alternating current (`followup_electricity`)

Actual electricity consumed by internal clarification/review events attached to original cohort, using cp_followup_energy; scenario and actual settlement under calc_duty, never purchased support-session substitution.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Actual internal clarification/review-event electricity from cp_followup_energy: attributable collected kWh multiplied by 3.6 MJ/kWh, divided by immutable original Q once per reference flow. Keep actual/scenario settlement and pending scope separate; no purchased support-session substitution.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_followup_energy`
- Sources: `gsf-sci-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reserved cloud virtual-server service (`followup_cloud`)

Actual configuration-qualified finite follow-up server reservations, compatible supplier boundary as cloud_analysis, on original Q; distinguish scenario/pending/actual by unique event.

- Selected flow: Reserved cloud virtual-server service
- Flow property / unit: Service activity quantity / server-hour
- Amount rule: Actual configuration-qualified finite follow-up server reservations, compatible supplier boundary as cloud_analysis, on original Q; distinguish scenario/pending/actual by unique event.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_followup_cloud`
- Sources: `gsf-sci-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Generated-waste custody and completed treatment (`treatment`)

#### Inputs

##### Product flows

###### Completed notebook dismantling and material separation service (`electronics_treatment`)

Actual completed-input kg under the evidenced operator route only; match supplier to completed-input basis. Receiving-input supplier instead needs received kg and explicit unfinished inventory, without a second completed-service charge. No recovery credit is assumed.

- Selected flow: Completed notebook dismantling and material separation service
- Flow property / unit: Mass / kg
- Amount rule: Actual completed-input kg under the evidenced operator route only; match supplier to completed-input basis. Receiving-input supplier instead needs received kg and explicit unfinished inventory, without a second completed-service charge. No recovery credit is assumed.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment_completion`

###### Completed paper repulping service (`paper_recycling`)

Actual completed eligible paper-input kg at a documented repulping operator, excluding pending stored/received waste. If contaminated/unaccepted, retain route gap and add the evidenced actual route; no generic landfill default.

- Selected flow: Completed paper repulping service
- Flow property / unit: Mass / kg
- Amount rule: Actual completed eligible paper-input kg at a documented repulping operator, excluding pending stored/received waste. If contaminated/unaccepted, retain route gap and add the evidenced actual route; no generic landfill default.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment_completion`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_recycling)
  - Upper: max(H_paper_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Waste notebook computer (`laptop_waste`)

Measured whole-device waste generated at actual retirement, allocated to historically responsible beneficiaries separately from manufacture. Generation is not receipt or treatment completion.

- Selected flow: Waste notebook computer
- Flow property / unit: Mass / kg
- Amount rule: Measured whole-device waste generated at actual retirement, allocated to historically responsible beneficiaries separately from manufacture. Generation is not receipt or treatment completion.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment_laptop`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_laptop_waste)
  - Upper: max(H_laptop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for laptop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste uncoated woodfree office paper (`paper_waste`)

Measured discarded or irreversibly lost paper, identified by original stock/cohort; paper recycling is conditional on operator evidence, not automatic.

- Selected flow: Waste uncoated woodfree office paper
- Flow property / unit: Mass / kg
- Amount rule: Measured discarded or irreversibly lost paper, identified by original stock/cohort; paper recycling is conditional on operator evidence, not automatic.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment_paper`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| alloc_direct | attributable resources | Subdivide direct engagement resources first; no allocation by fees or claimed client savings. Compare only function/quality/duration-compatible outputs. Purchased subcontract engagement is one explicit upstream input, not extra final output. |  |
| alloc_shared | attributable resources | For a positive shared pool B, use finite nonnegative causal drivers d_i for all beneficiaries and finite D=sum(d_i)>0; B_i=B*d_i/D and sum(B_i)=B. Known B=0 bypasses division; unknown is not zero. Include failed/reworked/idle work and allocate to actual responsible completed/cohort outputs. A zero-output failure account is not a final sink: trace its responsibility to finite positive original Q or disclose an unresolved gap. |  |
| alloc_asset | attributable resources | Each asset/component retains immutable original physical inventory N0 and original environmental vector R as source evidence, not additional postings. Each manufacture stage/portion is exclusively finalized, eligible unexpanded native remainder N, or already-expanded carried environmental vector V; retain the original portion and nonoverlapping state history. For a native stage retain original eligible N_initial and native draw history so N_initial=historical native draws+N. For a carried stage retain V0 and component units so V0=historical vector postings+V, componentwise. Native quantities N and physical capacities C0/C/use u must be known finite nonnegative; signed components of V0/V/history must be finite and retain their original species, direction and units. Validate states/history and finite 0<=u<=C before any zero bypass. Known u=0 draws zero without division; known zero N and zero V make zero contributions without division. A nonzero remaining stage draw requires finite C>0: f=u/C in [0,1], native_draw=N*f, vector_draw=V*f, N_next=(1-f)*N, V_next=(1-f)*V, C_next=C-u. Constrain native_draw between zero and N; never compare a burden quantity or vector to time capacity C. Include all idle/failed beneficiaries. Only native_draw calls a matching manufacture supplier; V is posted separately and directly, never in an Item(s) amount or a supplier call. Finalized/carried physical transfers cannot re-expand. SCI supports reservation logic only; these conservation/history controls are authored candidate protocols. | `gsf-sci-2024` |
| alloc_revision | attributable resources | Prospective evidenced capacity revisions conserve all prior postings and remaining native N/signed vector V; record old/new C and evidence without rewriting original capacity or history. If C=0 and N>0 or V is nonzero, block any nonzero draw until evidenced prospective revision or retirement settlement. Retirement assigns all residual N and each signed V component once to historically responsible final cohorts using finite nonnegative causal drivers and original positive Q, or retains a responsibility gap. A zero-output intermediate is not a final sink. Manufacture residual, actual waste generation and actual treatment are distinct accounts; no generic lifetime-waste obligation is authorized. |  |
| alloc_stock | attributable resources | For consumed or irreversibly lost stock, separate previously posted manufacture, eligible unexpanded native stock and already-expanded carried vector. Only the eligible unexpanded quantity invokes the material supplier once; carried vectors post directly and previously posted manufacture stays finalized. Unused irreversible loss remains charged to the actual responsible original cohort, with physical waste/fate separate; closing physical stock is not new procurement. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

For every protocol aggregate its own process-native quantities, remove duplicate supplier coverage and apply the declared allocation. Divide its original responsible cohort total by immutable original Q exactly once; preserve actual/scenario versions separately. The aggregation cells below name the resulting basis.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_analysis_energy | analysis | analysis_electricity | meter log | meter id; start/end; kWh; IT boundary; cohort; Q; all beneficiary drivers; baseline; overlap exclusions; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility | Read calibrated plug/submeter interval, reconcile invoices and operations; trace failed and idle work to responsible cohorts. | kWh | every interval | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_analysis_assets | analysis | laptop_manufacture | asset ledger | serial/configuration; original physical N0 and environmental R with component units; original native N_initial; finalized/native/carried state history; native draw history and N; original carried V0, historical vector postings and signed remaining V; C0/C; actual u and all beneficiaries; prospective capacity versions; retirement; original Q; supplier S/unit/configuration/stages; full U_S; native expansion eligibility | Inspect asset register, supplier manufacture inventory and postings; preserve history and audit native/vector exclusivity before any draw. | Item(s); capacity-hour; vector original units | each draw/revision/retirement | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_analysis_cloud | analysis | cloud_analysis | provider telemetry | provider/config/version; reservation start/end; server-hours; CPU/memory/storage/network reservations; energy/cooling/hardware coverage; overlaps; cohort; Q; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility | Reconcile reservation and billing telemetry with provider primary reference and boundary matrix, including standby and unsuccessful trials. | server-hour | each reservation | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_analysis_network | analysis | internet_analysis | network record | endpoint; timestamp; transferred GB; traffic direction; route segment; supplier reference; cloud/SaaS overlaps; cohort; Q; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility | Read gateway/provider traffic counters for declared network segments, reconcile time and provider reference basis. | GB | each interval | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_analysis_software | analysis | saas_analysis | software subscription and usage | provider; application/version; active/reserved users and hours; development/hosting boundary; upstream reference; duplicate components; cohort; Q; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility | Reconcile access/reservation logs, not monetary invoice totals, with complete supplier service reference. | user-hour | each session/reservation | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_analysis_subcontract | analysis | subconsulting | acceptance record | contract; isolated technical scope; deliverable; acceptance; quantity; travel/test/follow-up scope; supplier functional quantity; Q; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility | Read statement of work and accepted expert opinion; verify exclusion boundaries and supplier conversion before linking. | Item(s) | each engagement | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_analysis_office | analysis | office_occupancy | occupancy and supplier record | area; occupancy/reservation hours; causal beneficiary drivers; supplier reference; IT power exclusion; building/non-IT utility/waste coverage; Q; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility | Measure area and reservation intervals; inspect serviced-office primary boundary and remove double-counted IT electricity. | m2-hour | each occupancy interval | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_site_travel | site | rail_travel; taxi_travel | travel record | traveller; task; mode; fuel/powertrain; actual legs; passenger count; route km; empty repositioning scope; supplier reference; failed visit; Q; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility | Reconcile tickets/actual travel log and route distance; verify each transport mode separately and retain return/repositioning responsibilities. | passenger-km | each actual leg | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_site_hotel | site | hotel_occupancy | occupancy record | guest; travel link; occupied room-nights; date/place; supplier boundary; cancellation versus occupation; Q; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility | Use hotel stay confirmation and actual occupancy evidence; isolate unresolved reservations from room-night quantity. | room-night | each actual stay | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_site_assets | site | demo_appliance | demonstration asset ledger | serial/configuration; original physical N0 and environmental R with component units; original native N_initial; finalized/native/carried state history; native draw history and N; original carried V0, historical vector postings and signed remaining V; C0/C; actual u and all beneficiaries; prospective capacity versions; retirement; original Q; supplier S/unit/configuration/stages; full U_S; native expansion eligibility | Inspect demonstration device register and owner history with capacity evidence; apply alloc_asset without treating advised client procurement as actual consumption. | Item(s); capacity-hour; vector original units | each use/reservation/revision | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_site_energy | site | site_electricity | test meter | test id; meter; kWh; start/end; actual test configuration; baseline; owner; supplier overlap; beneficiary; Q; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility | Read calibrated test meters and site logs; verify baseline/reserved intervals and attribution to advice evidence gathering. | kWh | each test interval | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_site_paper | site | paper_input | stock balance | paper grade; kg opening/receipts/use/loss/closing; cohort; original Q; finalized/native/carried manufacture history; supplier; waste fate; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Weigh paper or use traceable pack net mass; verify grade and reconcile physical stock and manufacture/vector postings separately. For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | kg | each issue/loss and stock close | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_site_toner | site | toner_input | consumable balance | toner grade; verified cartridge net toner; weighed residual; kg use/loss/closing; housing exclusion; manufacture posting status; original Q; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Use calibrated consumption/residual weighing or verified net-content ledger, not page yield; separate toner and housing routes. For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | kg | each issue/stock close | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_delivery_energy | delivery | delivery_electricity | delivery meter | deliverable version; checker/testimony event; meter; kWh; rework/failed draft driver; supplier overlap; cohort; Q; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility | Read delivery-work electricity intervals and peer-check/rework logs, allocating all attributable failed drafts to responsible outputs. | kWh | each delivery/check interval | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_delivery_output | delivery | consulting_output | accepted output register | contract; service stratum; technical problem; hardware/software environment; deliverable; acceptance/limitations; geography; start/end; finite clarification duty; accepted Q; failed/rework responsibility | Count only function/quality/duration-compatible accepted engagements, retaining original Q and responsibility for incomplete or failed work. | Item(s) | each acceptance and cohort close | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_followup_energy | followup | followup_electricity | internal event and meter | original cohort/Q; duty id; finite end date; event id; performer; actual kWh; meter; scenario version; pending scope; replacement/delta receipt; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility | Link the nonexchange duty register to actual internal staff work and electricity intervals; settle each event once against its scenario, preserving prior postings. | kWh | each event and duty close | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_followup_cloud | followup | followup_cloud | internal event and cloud telemetry | original cohort/Q; duty/event id; performer; configuration; actual reserved server-hours; supplier boundary; pending scenario; settlement version; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility | Read internal clarification/review task and provider reservation telemetry; retain finite duty and complete supplier/overlap coverage. | server-hour | each event/reservation | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_treatment_laptop | treatment | laptop_waste | retirement waste register | device id; actual measured kg; original beneficiary/cohort/Q; generation time; storage; dispatch; receipt; completed amount; manufacture ledger separate; physical processing control volume and common interval; actual_feed with dates and original-lot links; separately completed original input; physical process opening/closing including WIP and held treated products/residues; actual auxiliary/other physical inputs and outputs; original-input pending equivalents and evidenced conversion; unfinished-work resources; once-only supplier-stage coverage ; each G/T/O opening/closing and directed paired transfers; historical eligible receipts separate from current receipts | Weigh retired notebook waste and trace original generating responsibility; reconcile custody intervals, never infer treatment from a transfer receipt. Use actual feed in the physical process ledger, separately reconciling completed original input and pending status including WIP; completion of historical WIP requires no new feed in the current interval. | kg | each retirement/custody event | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_treatment_paper | treatment | paper_waste | paper waste register | grade/contamination; weighed kg; original stock/cohort/Q; generation; stored/dispatch/receipt/completed; loss fate uncertainty; physical processing control volume and common interval; actual_feed with dates and original-lot links; separately completed original input; physical process opening/closing including WIP and held treated products/residues; actual auxiliary/other physical inputs and outputs; original-input pending equivalents and evidenced conversion; unfinished-work resources; once-only supplier-stage coverage ; each G/T/O opening/closing and directed paired transfers; historical eligible receipts separate from current receipts | Weigh discarded paper and reconcile cp_site_paper; retain original Q for prior stored waste and unknown fates as gaps. Use actual feed in the physical process ledger, separately reconciling completed original input and pending status including WIP; completion of historical WIP requires no new feed in the current interval. | kg | each generation/custody event | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |
| cp_treatment_completion | treatment | electronics_treatment; paper_recycling | operator completion | waste lot/chemistry; original cohort/Q; operator/technology; dispatch/received/completed kg and dates; supplier input basis; pending; scenario version; once-only replacement/delta; supplier reference S/unit; supplier configuration/stages; complete U_S; native expansion eligibility; physical processing control volume and common interval; actual_feed with dates and original-lot links; separately completed original input; physical process opening/closing including WIP and held treated products/residues; actual auxiliary/other physical inputs and outputs; original-input pending equivalents and evidenced conversion; unfinished-work resources; once-only supplier-stage coverage ; each G/T/O opening/closing and directed paired transfers; historical eligible receipts separate from current receipts | Match actual operator completion certificate and mass balance to route-specific supplier boundary; receiving-only certificates cannot establish completed treatment. Use actual feed in the physical process ledger, separately reconciling completed original input and pending status including WIP; completion of historical WIP requires no new feed in the current interval. | kg | each operator completion and settlement | complete contract and relevant historical/settlement periods | actual performing sites/providers, original cohort tagged | per reference flow | original meter/calibration, contract/provider primary records, responsibility and versioned settlement chain |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_normalize | all inventory rows | After subdivision/allocation, only eligible unexpanded upstream native input q_native may expand as (q_native/S)*U_S; S must be finite and >0 and match native units, configuration and stages, and U_S is the complete environmental inventory for that supplier reference. Carried environmental vectors post directly without a supplier call; finalized physical movements cannot expand. Actual waste generation posts physical mass only; its separately linked actual treatment-service input alone invokes a compatible treatment supplier. consulting_output remains 1 Item(s) and invokes no upstream supplier. Finally divide each original responsible cohort native quantity or environmental vector by immutable finite positive original Q exactly once; environmental result is [sum of upstream expansions + eligible directly carried vectors + actual foreground elementary exchanges]/Q, preserving separate species/units. If already emitting a Q-normalized native exchange (q_native/Q), its supplier expansion is (q_native/Q)/S without another Q division; this is an alternative to q_native/S then dividing by Q, never an additional operation. Keep pending scenarios separate. Known q_native=0 makes no supplier call and bypasses S division; positive quantity with zero, negative, unknown or nonfinite S blocks expansion and retains a gap. | eligible native quantity; supplier S; supplier inventory U_S; direct carried vector; finalized history; original Q | native quantity and separate environmental vector per reference flow |  |
| calc_energy | analysis_electricity; site_electricity; delivery_electricity; followup_electricity | E_MJ=3.6*E_kWh; E_kWh is metered attributable electricity after supplier overlap removal and causal allocation. Native MJ invokes one compatible electricity supply; no additional direct grid-emission exchange. | meter kWh; overlap; driver | MJ before normalization |  |
| calc_stock | paper_input; toner_input | Use the complete kg stock/transfer equation below. Split every manufacture portion into finalized, eligible-native or carried-vector state; charge use and loss once under alloc_stock; preserve remaining closing burden. Declare the stock control volume, covered stores/users/transit, lot and common interval, with one compatible physical unit. Usable material still held within that boundary is closing stock, not consumed. Use mutually exclusive gross categories: opening+purchase_receipts+unused_transfer_in=actual_consumption+irreversible_unused_loss+unused_transfer_out+closing. unused_transfer_in includes unused returns from outside; unused_transfer_out includes unused supplier returns and outward reallocations. Neither is consumption, irreversible loss, waste generation or a new manufacture call. Do not also include those same events in purchase_receipts or in netted issues. For work-area issue/return records derive actual consumption from traced use and all ending stock; internal movements cancel once, and gross withdrawals minus returns alone cannot count external unused transfers as consumption. Retain dated paired counterparty/event IDs and each portion's original manufacturing status, history, units and responsible cohort/Q. Transfer unposted native equivalents and carried-vector coordinates with the unused portion rather than releasing them to current service. For each unposted native or vector coordinate separately: opening+receipts+transfer_in=posted_for_consumption_or_loss+transfer_out+closing; posted history stays immutable. Original remaining balances include traced transferred balances as well as locally held balances. This does not authorize new supplier expansion, an automatic credit/refund, or silent loss of responsibility. Unknown transfer status or signed reconciliation residual is an explicit blocking gap, never an inferred consumption or loss. | stock kg; posting state; vector units; original cohort; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | exclusive native draw and direct vector |  |
| calc_duty | followup_electricity; followup_cloud | Finite duty is a nonexchange register: original cohort/Q, scope, expiry, performer, event and scenario/actual version. Actual performing electricity/cloud is posted through these resource rows. Replace the matching scenario OR post actual minus previously posted scenario once; do not sum both or turn internal staff time into purchased sessions. Expiry requires documented completed/cancelled/unresolved scope and final resource settlement. | duty/event; original Q; actual native resources; scenario posting | actual resources and separately pending scope |  |
| calc_treatment | laptop_waste; paper_waste; electronics_treatment; paper_recycling | Physical waste custody outputs do not call a second same-stage treatment supplier when completed-service input already accounts for it. Match the received-input or completed-input supplier reference and evidenced bridge explicitly; settle actual/scenario replacement or one versioned delta to the original cohort once. Current event resources do not automatically use lifetime fractions. For every original lot use the same interval, material/moisture and original-input basis. G, T and O are generator storage, transit and operator pending status including unfinished processing. opening_storage means G_open+T_open+O_open, never onsite storage alone; closing_storage is G_close+T_close+O_close. Reconcile G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G; T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T; O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O. Pair each dated internal leg once: return through transit is O other_out/T other_in then T return_received_G/G return_received_G; direct O-to-G return is O other_out/G other_in, and direct G-to-O delivery is G other_out/O other_in instead of the dedicated transit counters. Split other_out into internal transfers, external exits and independently evidenced pre-completion losses; retain fate and responsibility. Dedicated counters and other_in/out never repeat the same event. After cancelling internal pairs use total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss. All actual stocks/flows are finite nonnegative; unresolved signed residuals are blocking gaps, not air, consumption or completed treatment. Original-input status equivalents and actual process physical masses follow the separate processing rule below. Completion may come from historical eligible receipt and pending opening, even when current receipt is zero. Cumulative lot completion is bounded by traced original route-eligible input, after its other fates and pending stock are reconciled; period completion is not bounded only by current-period receipt. Keep original generating Q through every interval and actual/scenario settlement. Use one declared physical processing control volume and interval. Record actual_feed as the material crossing into that control volume during the interval, independently of completed_input, the original input whose named operation actually completed. Reconcile physical_process_open+actual_feed+auxiliary_in+other_physical_in=physical_process_close+products_out+residues_out+species_losses_out+other_physical_out. Physical closing includes unfinished material and held treated products/residues; output terms contain only actual exits, not production still held in closing stock. An equivalent stock-change form uses delta_process_stock=physical_process_close-physical_process_open and actual_feed on the input side. Use compatible physical mass/constituent/moisture bases, with each auxiliary water/reagent/gas and fate separately evidenced; energy retains its own units. completed_input is a completion-status quantity, never a substitute for actual_feed in this physical balance. Operator pending status includes both not-yet-fed and unfinished processing portions in evidenced original-input equivalents. Keep those equivalents separate from measured physical stocks, auxiliary mass and retained completed products; define and verify the conversion when composition changes, or retain a blocking reconciliation gap. Trace original portions so internal feed, completed output and transformation losses are not removed twice from the status ledger. A completed-input treatment supplier still uses evidenced completed_input/S, with the compatible positive supplier reference S (R_s where so named), then original Q once; actual-feed quantity is not a new supplier denominator or a completed treatment claim. Resources actually used on unfinished work remain recorded to the original cohort and reconciled against later supplier coverage, without omission or duplicate posting. Historical in-process stock can complete with zero new feed; a completed-sub-batch whole-cycle balance may be used only with an explicitly isolated sub-batch, matching inputs/outputs and evidenced zero process opening/closing, separately from the interval ledger. | lot kg; custody/completion; operator boundary; original Q; physical processing control volume and common interval; actual_feed with dates and original-lot links; separately completed original input; physical process opening/closing including WIP and held treated products/residues; actual auxiliary/other physical inputs and outputs; original-input pending equivalents and evidenced conversion; unfinished-work resources; once-only supplier-stage coverage | completed actual and separate pending scenario |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_scope | all inventory rows | Record geography, time, technology, configuration, measured coverage and unknowns for each process/supplier boundary; all conditional cards (products, services, energy, waste and elementary exchanges) require actual occurrence or evidenced absence. | contracts, resource ledgers, provider primary boundary matrix |
| quality_identity | all inventory rows | Unresolved flow/support UUIDs remain blank; count support is not service identity; verify electricity region/voltage/losses rather than infer from the generic flow. | full official objects/direct-read chain, supplier compatibility evidence |
| quality_range | all inventory rows | No compatible independent empirical ranges are established; no invented defaults. Range evidence for important energy/material/waste/treatment amounts remains unresolved pending collection and independent verification; retain candidate warnings. | actual foreground measurements and future independent compatible range study |
| quality_completeness | service and settlement | Disclose pending duties, missing supplier boundaries, historical responsibility, routes and UUIDs separately; distinguish actual/scenario; unverifiable is neither zero nor full coverage. | original-Q event ledger, gap register and settlement records |

### Synthetic non-unit closure examples and guards

All numbers below are synthetic arithmetic tests, not industry defaults, measured data or environmental factors. Cohort A has original Q_A=4 compatible accepted security-advice engagements; cohort B has Q_B=2. A shared 100 kWh analysis pool has drivers A=6 h (4 productive + 2 failed/rework), B=4 h. The failed 2 h belongs to A, not a zero-output sink. D=10 h gives A=60 and B=40 kWh, or A=15 kWh=54 MJ/reference and B=20 kWh=72 MJ/reference. Supplier-included cloud energy remains excluded from this meter pool.

An asset has original native inventory N0=1 Item(s), original capacity C0=80 capacity-hours and historical finalized manufacture fraction 0.4 after 20 h (A 12 h, B 8 h). Its remaining mutually exclusive portions are eligible unexpanded native manufacture 0.3 Item(s) and already-expanded manufacture fraction 0.3 represented only by carried vector R=(30 g CO2, 2 g SO2), at C=60 h. A new phase uses A=12 h, B=8 h, idle=10 h; idle responsibility is A:B=3:2, so final accountable use is A=18 h, B=12 h. Draws are A 0.09 Item(s)+(9 g CO2,0.6 g SO2), B 0.06 Item(s)+(6 g CO2,0.4 g SO2); remaining C=30 h, native=0.15 Item(s), vector=(15 g CO2,1 g SO2). An evidenced prospective C revision from 30 to 45 h changes no history or burden. The next 15 h (A9,B6) draws A0.03 Item(s)+(3 g CO2,0.2 g SO2), B0.02 Item(s)+(2 g CO2,2/15 g SO2); remaining C=30 h, native=0.10 Item(s), vector=(10 g CO2,2/3 g SO2). Early retirement assigns residual at documented historical responsibility 3:2 (all 65 actual used/idle h are A39,B26): A0.06 Item(s)+(6 g CO2,0.4 g SO2), B0.04 Item(s)+(4 g CO2,4/15 g SO2). Current total new manufacture is A0.18 and B0.12 Item(s), invoking a matching notebook manufacture supplier once; carried vector totals A(18 g CO2,1.2 g SO2), B(12 g CO2,0.8 g SO2) post directly. Historical finalized 0.4 is not repeated. Initial native remainder 0.3 and carried vector (30,2) are fully conserved; no new mass is invented. Current normalized A is 0.045 Item(s)+(4.5 g CO2,0.3 g SO2) per engagement; B is 0.06 Item(s)+(6 g CO2,0.4 g SO2). These illustrative vector entries are ledger quantities, not universal device emissions.

Paper opening stock 3 kg consists of 1 kg with manufacture finalized, 1 kg eligible native and 1 kg with carried vector 20 g CO2. Physical use is 2.4 kg, irreversible unused loss 0.3 kg, closing stock 0.3 kg, proportionally 0.8/0.1/0.1 kg in each posting state. Eligible manufacture draw is 0.9 kg (use0.8+loss0.1); the 0.9 kg previously finalized manufacture is not repeated; carried vector draw is 18 g CO2. Closing retains eligible0.1 kg and carried2 g CO2. If all used/lost paper becomes waste, generation is 2.7 kg, independent of manufacture state. For A this is 0.225 kg eligible manufacture +4.5 g carried CO2 per reference; physical waste is 0.675 kg/reference. Do not omit the unused irreversible loss.

The synthetic finite duty spans day0 to day30: e1 is performed day5, e2 is pending at day12 for planned day20, actually performed day20 and closed day30. The actual cloud reservations (2 h for e1 and 1 h for e2) have distinct non-overlapping event intervals. Finite internal clarification for original A has event e1 actual 3 kWh and 2 reserved server-hours; e2 pending scenario 5 kWh and 3 server-hours. At that snapshot actual=3 kWh+2 server-hours and pending is separately 5+3, never actual. Later e2 actual is 4 kWh and 1 server-hour. Replace the e2 scenario, or if already posted use delta (-1 kWh,-2 server-hours) once. Final actual total is 7 kWh and 3 server-hours, normalized by original Q_A=4 to 1.75 kWh=6.3 MJ and 0.75 server-hour. Native electricity expands through a matching supply reference and native cloud through the configuration-qualified complete cloud supplier; the cloud-included energy is not added again. Internal staff work is documented by the event, not a purchased support session. Both events are closed with receipts and no pending scope; absent closure the snapshot remains incomplete.

Actual retired notebook waste is synthetically weighed at 2 kg, independently of the manufacture fractions. Its historical generating responsibility A:B=3:2 gives A1.2,B0.8 kg. Actual current custody is onsite1.0+in transit0.4+received not completed0.2+completed0.4=2.0 kg. A completed-input treatment supplier expands only 0.4 kg (A0.24,B0.16), which is A0.06 and B0.08 kg/reference, with 1.6 kg still pending; custody receipt cannot expand 0.6 kg as completed service. Actual paper waste2.7 kg has onsite1.7+in transit0.2+received not completed0.3+completed0.5=2.7 kg. An additional historic stored paper lot H of0.4 kg, Q_H=2, is dispatched/received/completed0.4 kg and retains H responsibility. The current paper completed service is A0.5 kg and H0.4 kg, normalized separately to A0.125 and H0.2 kg/reference. A's prior 2.7 kg completion scenario replaces only the matched actual0.5 portion, leaving pending2.2 explicitly prospective; H's prior scenario0.4 is replaced once by actual0.4. Neither H nor the current treatment acquires a generic durable-asset fraction. The actual treatment process resources are in the compatible completed-input supplier boundary, not inferred from receipt or manufacture.

Synthetic non-unit supplier expansion: reuse the above allocated current eligible-native notebook manufacture A0.18 and B0.12 Item(s). Let the compatible same-configuration manufacture-only supplier reference be S_asset=2 Item(s), with complete environmental inventory U_asset for that reference (not original carried vector R). A invokes0.18/2=0.09 and B0.12/2=0.06 supplier references; total0.15 references represents native0.30 Item(s). Normalizing exactly once by original Q_A=4 and Q_B=2 gives0.0225*U_asset and0.03*U_asset per engagement. Carried vectors A(18 g CO2,1.2 g SO2), B(12 g CO2,0.8 g SO2) still divide directly by their original Q to give(4.5 g CO2,0.3 g SO2) and(6 g CO2,0.4 g SO2); they invoke zero suppliers. Historical finalized0.4 does not re-expand. Actual completed notebook treatment is A0.24 and B0.16 kg; let the compatible completed-input reference, excluding manufacture, be S_treat=2 kg completed input with U_treat. A invokes0.12 and B0.08 references, total0.20 references ×2 kg=0.4 kg completed; original-Q normalization gives0.03*U_treat and0.04*U_treat per engagement. Neither waste-generation mass2 kg nor pending1.6 kg invokes this completed-treatment supplier. consulting_output remains1 Item(s) per reference flow and makes no upstream supplier call. Zero, negative, unknown or nonfinite S_asset or S_treat with positive quantity blocks expansion; known zero quantity makes no supplier call and bypasses division. S differs from R; U_asset and U_treat are symbolic complete inventories with compatible reference boundaries, not new default emissions factors.

Guard counterexamples: unknown meter data is not zero; positive B with D=0 blocks allocation; Q=0 blocks normalization; C=0 with remaining B>0 blocks drawing until evidenced prospective revision or retirement; use>C or draw>B blocks; receipt without completion leaves pending; an unowned failed cohort remains a responsibility gap. Known B=0 bypasses D division without asserting data completeness.


### Unused stock transfer arithmetic illustration

This is a synthetic case, not an empirical default. A paper lot with already-finalized manufacture opens10 kg, has no receipts, consumption or irreversible loss, returns2 kg unused to its supplier and closes8 kg. The physical equation is10=transfer_out2+closing8, not consumption2. Its finalized manufacture stays historical with no new manufacture or automatic credit. In a separate lot the same transfer could carry native-equivalent2 kg or an already-expanded vector (4,-0.4) in its own coordinate units: transfer that representation once with the portion and record receiving evidence; current consumption/loss postings remain0. The original remainder is the traced transferred portion plus local closing, not local closing alone.

### Cross-period process-stock arithmetic

Synthetic cases, not empirical defaults: period A has actual feed2 kg, completion0, no auxiliaries or outputs, and process opening0/closing2; physical0+2=2. Period B has process opening2, actual feed0, completion2, products leaving2 and closing0; physical2+0=2. The operator original-input pending ledger separately moves2 to completed2. It must not count completion2 as new physical feed. A measured completed-input supplier with S=2 kg has one call in period B, zero completed-service calls in A; actual resources of A remain recorded with original responsibility and reconciled against later covered stages.

If independently evidenced unfinished physical stock5 kg contains original-input pending equivalent2 kg plus auxiliary material3 kg, do not replace the original-input status by physical5 or invent a universal conversion. Preserve both ledgers and their evidence. A missing conversion is a gap.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | complete package | Require finite original Q>0 and one accepted function/quality/duration declaration, unique output link consulting_output, compatible subcontract references, full stratum disclosure and no excluded bundled design/development or business-strategy substitution. | `unsd-cpc-2025` |
| validate_resource | complete package | Reconcile meters, reservation intervals and supplier coverage; validate original and remaining physical/native quantities separately from finite signed environmental vectors. Physical quantities/capacities/drivers are finite nonnegative and positive pools have complete beneficiaries and positive denominators. Apply alloc_asset and alloc_revision state/history guards, componentwise vector conservation and known-zero branches before division; native_draw<=N and u<=C constrain different dimensions. Never apply a nonnegative or scalar-size test to signed vector components. Every final failed/idle responsibility reaches original positive-Q cohorts or remains an explicit gap. |  |
| validate_completion | complete package | Follow-up and treatment events retain immutable original Q, native resources, actual performer/operator and once-only scenario/actual settlement. Storage/dispatch/receipt cannot prove completion. Show pending coverage separately; no claimed complete footprint while a material resource/identity/route is unresolved. |  |
| validate_emission | complete package | Do not copy combustion CO2 formula to non-CO2 species. Actual direct releases require chemical/species, compartment, measured/model basis and uncertainty. Refrigerant accounting separates unused, circuit and recovered compartments with paired transfers, actual new supply, evidenced air/non-air fates and unknowns; recovered charge is not new manufacture and circuit residual is not automatically air. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground IT-consulting unit process or aggregated service with complete inspectable supplier boundaries |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | modelling IT-advice engagements with compatible function,quality,duration and technology boundary |
| excluded_use | business strategy, bundled development, staff-hour-only comparison, guarantees of client emissions reduction/legal outcomes; incomplete packages cannot claim full footprint |
| required_metadata | stratum,original Q,configuration/scope,delivery/acceptance,finite duties,resource/supplier boundaries,asset/stock histories,geography/time |
| required_quality_disclosure | identity/range gaps,pending events,actual/scenario separation,supplier overlap removal,responsibility gaps,measurement coverage and uncertainty |
| update_trigger | actual settlement,supplier-reference change,capacity revision,material resource/route or contract function/quality changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc-2025 | official_guidance | UNSD, CPC3.0 Explanatory Notes, 30 June 2025, pp.413–419. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Only83131/neighbour category boundaries; no environmental intensities,equipment lifetime or service conversion factors. |
| gsf-sci-2024 | standard | Green Software Foundation, Software Carbon Intensity (SCI) Specification1.1.0, https://sci.greensoftware.foundation/ | Only software-resource system boundary,reserved energy and hardware time/resource share principles; GHG-only scope,not full-service all-impact LCA or universal parameters. Quantities,supplier q_native/S conversion,conserved histories,finite duties and treatment completion are authored candidate foreground protocols,not SCI prescriptions. |
