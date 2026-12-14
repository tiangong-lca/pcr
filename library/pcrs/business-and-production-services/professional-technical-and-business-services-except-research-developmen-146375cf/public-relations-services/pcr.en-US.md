---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.public-relations-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Public relations services

## 1. Scope and Applicability

This PCR covers advice, guidance and operational assistance concerning methods to improve an organization’s or individual’s image and relations with the general public, government, voters, shareholders and other stakeholders, across all providers. Distinguish strategic advice, ongoing media/public affairs liaison, crisis communications, shareholder communications and actual contracted campaign/event/content operations as functional strata; none is mandatory for every assignment. A single agency, office workflow or publicity event does not define the category. UN CPC3.0 subclass 83121 includes this scope and excludes advertising planning/creation (83611) and public-opinion polling (83940). Other purchased activities may be inputs where actually needed, while independent adjacent products remain separately classified. [un-cpc3-2025]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.public-relations-services |
| classification_refs | CPC 3.0 83121 |
| covered_products | Advice, guidance and operational assistance for relations/image with all named stakeholder groups; remote, onsite and hybrid delivery |
| excluded_products | Independent advertising planning/creation; public-opinion polling; client enterprise operations or political/economic outcomes not causally consumed in the service |
| representative_product | One disclosed, accepted public relations assignment in its actual stakeholder/function stratum, not a market-average default |
| production_route | Qualification, stakeholder analysis, advice and contracted execution, verification, finite support and responsibility closeout; each actual route separately inventoried |
| market_state | Completed disclosed service; no guaranteed reputation, vote, sales or emission outcome |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the declared public relations advice/guidance/operational assistance function |
| How much | One complete equivalent accepted assignment in one declared functional stratum; Q is the number completed in that stratum |
| How well | Contracted stakeholder coverage, deliverables, response/accuracy/confidentiality criteria and recorded acceptance; no presumed successful opinion change |
| How long or cycle | Recorded start/end, monitoring and correction/support windows and remaining finite duties; duration must match compared services |
| reference_flow_link | pr_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Public relations service assignment |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum; stakeholder group; organization/person; geographic reach; scale and deliverable specification; advice versus execution; quality/acceptance; start/end/support windows; Q; boundaries and client-furnished duties; event/media/content/travel applicability; supplier references; allocation; asset phases; stock postings; historical waste Q_g; uncertainties |

The service flow UUID is intentionally unresolved. Count support establishes only the counting basis. A concrete package must supply all qualifiers and independently verify a matching service identity before publication; services of unequal complexity, reach or duration are not comparable merely because both count as one. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | pr_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q counts only equivalent complete accepted assignments; output is 1 Item(s) per reference flow; all input protocols use the same cohort or explicitly locked originating Q_g. |
| energy_conversion | office_electricity; event_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1 kWh = 3.6 MJ; measured provider-free energy identity does not establish provider, voltage, region or supply technology. Do not copy an electricity energy property onto a chemically different carrier without verification. |
| unit_bridge | all inventory rows | Compatible declared property | row-native unit | Record supplier R in the same compatible unit as a; 1 tonne=1000 kg, passenger-km=persons times route km, room-night=rooms times nights. Counts require observed mass/configuration for kg treatment. Water m3 needs documented density, not an assumed equality to kg. Preserve wet/dry and full product versus active ingredient bases. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Original contract and starting stock/assets with complete prior posting history; record client-supplied resources and supplier delivery boundaries |
| starting_condition_role | Declared modelling start, never automatic zero-burden stock or equipment |
| product_classification_scope | CPC 3.0 83121 |
| recursive_input_rule | An equivalent public relations subcontract is a purchased distinct assignment with its own reference and full supplier boundary; expand one verified level or disclose unavailable upstream data. Do not self-link the output or recursively duplicate main service operations. |
| upstream_dataset_requirement | Verified original N/R, geography, date, technology, native-unit and boundary matrix; incomplete supplier data remains an explicit gap |
| disclosure | Actual route, finite duties, supplier inclusions, missing foreground evidence, causal allocation, asset/stock history, waste states and original Q_g |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| scope_responsibility | all processes | Classify actual contract deliverables, not provider brand or claimed social effects. Include service-caused research, content, media liaison, government/voter/shareholder engagement, digital distribution, events and subcontracted operational assistance. Split advertising planning/creation and public-opinion polling into adjacent systems; no reputation improvement or client emission savings are an automatic output credit. | un-cpc3-2025 |
| whole_obligation | all processes | Follow procurement through actual delivery, agreed monitoring, corrections, finite support/archival and waste responsibilities. Record each duty with original assignment, quantity, duration, responsible operator, completion evidence and residual obligation; future unknown operations remain scenarios or gaps. Do not end an assignment at report delivery if contractual execution continues. An observed complete-service dataset requires all finite duties closed; if remaining finite duties are modelled to represent a future completed service, label the whole dataset prospective and retain explicit pending/scenario states, never observed completeness. | ghg-product-2011 |
| extension_completeness | all processes | Cards are conditional production examples, not the category boundary. For every actual route extend inventory with one chemically/physically specific exchange per fuel, food ingredient, ink, coating, venue service, catering service, cleaning agent, component, battery, package, waste or emission. Create a process-owned protocol and verified supplier/unit support first. A missing row, UUID, route or factor is a disclosed gap, never zero. Screen labour-related travel, remote workplaces, owned/leased buildings and equipment, event logistics and client-furnished resources with causal responsibility and duplication checks. | ghg-product-2011 |
| source_scope | all processes | UN CPC establishes classification only. GHG Product Standard supports general functional-unit, disclosure and allocation principles only; its optional non-attributable-capital treatment does not establish a universal capital exclusion here. Detailed process cards, ledgers, capacity and event-duty rules in this PCR are authored candidate collection methods requiring study evidence. No empirical sector intensities, default asset lives, cut-off percentages or current legal approval are supplied. | ghg-product-2011 |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| service | Qualification, advice and service completion | required | Every assignment; actual advice, guidance or operational assistance | Foreground responsibility and complete upstream support | One accepted equivalent assignment; Q complete assignments in one stratum |
| execution | Communication content and event execution | conditional | Contracted public relations content, media liaison, stakeholder engagement or events actually supplied | Foreground responsibility and complete upstream support | Same assignment cohort Q; physical batch and event subledgers |
| resources | Workplace and reusable equipment support | conditional | Office, remote work, venue or technical equipment resources attributable to service | Foreground responsibility and complete upstream support | Same Q; activity, asset and facility subledgers |
| mobility | Service travel and freight | conditional | Actual service-caused staff or attendee travel, accommodation and material delivery | Foreground responsibility and complete upstream support | Same Q; actual leg, room-night and shipment records |
| treatment | Waste custody and verified treatment | conditional | Actual waste generation or a finite documented contractual treatment duty | Foreground responsibility and complete upstream support | Original generating cohort and Q_g for each waste lot |

No card supplies a universal amount. Each actual route uses these process-owned protocols and extends atomic cards where necessary; absent and unknown are different states. All inventory bases below mean one reference flow, while raw event/batch/asset records are retained before allocation and normalization. Waste lots use their own originating Q_g.

### Process: Qualification, advice and service completion (`service`)

#### Inputs

##### Product flows

###### Public relations advisory subcontract service (`subcontract_pr`)

Public relations advisory subcontract service is recorded in Qualification, advice and service completion using cp_service; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Accepted subcontract units with their own functional scope; distinguish provider units from main assignment count; use supplier_expand and normalize_once.

- Selected flow: Public relations advisory subcontract service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_service`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subcontract_pr)
  - Upper: max(H_subcontract_pr)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for subcontract_pr
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cloud virtual CPU computing service (`cloud_compute`)

Cloud virtual CPU computing service is recorded in Qualification, advice and service completion using cp_service; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Tenant job metering including attributable media monitoring and distribution jobs; match provider processor definition, region and period, then supplier_expand and normalize_once.

- Selected flow: Cloud virtual CPU computing service
- Flow property / unit: Processor time / vCPU-hour
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_service`
- Sources: `ghg-product-2011`

#### Outputs

##### Product flows

###### Public relations service assignment (`pr_service`)

Public relations service assignment is recorded in Qualification, advice and service completion using cp_service; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Reference-output qualifications: 1 Item(s) complete accepted assignment; cp_service records Q comparable complete assignments for normalize_once.

- Selected flow: Public relations service assignment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_service`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Communication content and event execution (`execution`)

#### Inputs

##### Product flows

###### Uncoated woodfree paper (`paper_input`)

Uncoated woodfree paper is recorded in Communication content and event execution using cp_execution; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Direct printing only: measured paper stock consumed plus irreversible unused loss under stock_conserve, explicitly physical_expandable=false (activity-only/nonexpandable); supplier expansion is allowed only for its separately declared native_unexpanded equivalent, while vector_carried is posted directly and history_finalized adds no manufacture; purchased finished printing instead uses a separate supplier service row without duplicating this input.

- Selected flow: Uncoated woodfree paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_execution`
- Sources: `ghg-product-2011`

###### Black laser printer toner (`toner_input`)

Black laser printer toner is recorded in Communication content and event execution using cp_execution; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Direct laser printing only; cartridge gross minus documented container and recovered residual, supported by weighing or product net-fill records; stock_conserve, native_allocate and normalize_once.

- Selected flow: Black laser printer toner
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_execution`
- Sources: `ghg-product-2011`

###### Polyethylene terephthalate woven banner fabric (`banner_input`)

Polyethylene terephthalate woven banner fabric is recorded in Communication content and event execution using cp_execution; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Only verified PET textile banners: actual mass and coating composition; repeated use invokes asset_conserve, single use stock_conserve; other polymers and coatings require separate atomic rows.

- Selected flow: Polyethylene terephthalate woven banner fabric
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_execution`
- Sources: `ghg-product-2011`

###### Alternating current (`event_electricity`)

Alternating current is recorded in Communication content and event execution using cp_execution; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Actual venue/event meter or reconciled facility slice; convert measured kWh by 3.6, allocate the current event through native_allocate, then normalize_once; no facility double count.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_execution`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_event_electricity)
  - Upper: max(H_event_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for event_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Waste uncoated paper (`paper_waste`)

Waste uncoated paper is recorded in Communication content and event execution using cp_execution; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Measured discarded paper including unused loss; waste_conserve preserves generation responsibility, transfers and original Q_g; no second manufacture or treatment expansion at generation.

- Selected flow: Waste uncoated paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_execution`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste polyethylene terephthalate banner fabric (`banner_waste`)

Waste polyethylene terephthalate banner fabric is recorded in Communication content and event execution using cp_execution; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Actual retired PET fabric mass, coating separated where present; waste_conserve; actual disposal is a current retirement event duty, not automatically the historic lifetime equipment fractions.

- Selected flow: Waste polyethylene terephthalate banner fabric
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_execution`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_banner_waste)
  - Upper: max(H_banner_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for banner_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Workplace and reusable equipment support (`resources`)

#### Inputs

##### Product flows

###### Alternating current (`office_electricity`)

Alternating current is recorded in Workplace and reusable equipment support using cp_resources; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Metered workplace and device consumption, excluding cloud or venue energy already supplied in complete datasets; kWh times 3.6; native_allocate and normalize_once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_electricity)
  - Upper: max(H_office_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for office_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### District hot-water heat (`district_heat`)

District hot-water heat is recorded in Workplace and reusable equipment support using cp_resources; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Only actual purchased hot-water heat: heat meter reading with supply/return scope; identify provider reference property before adopting UUID; native_allocate and normalize_once.

- Selected flow: District hot-water heat
- Flow property / unit: Delivered heat energy / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_district_heat)
  - Upper: max(H_district_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for district_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Municipal tap water (`tap_water`)

Municipal tap water is recorded in Workplace and reusable equipment support using cp_resources; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Metered volume multiplied by measured or documented density at stated temperature, subtract nonservice slices without confusing discharge with supply; native_allocate and normalize_once.

- Selected flow: Municipal tap water
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tap_water)
  - Upper: max(H_tap_water)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for tap_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Laptop computer (`laptop_share`)

Laptop computer is recorded in Workplace and reusable equipment support using cp_assets; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Physical equipment-equivalent quantity attributed by asset_conserve; keep original supplier N0/R and remaining vector, installed configuration and components; do not divide a native count by the supplier reference twice.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Powered public-address loudspeaker (`speaker_share`)

Powered public-address loudspeaker is recorded in Workplace and reusable equipment support using cp_assets; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Only actual service-owned reusable loudspeaker: asset_conserve; rented complete equipment service uses supplier boundary instead and shall not duplicate manufacture.

- Selected flow: Powered public-address loudspeaker
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### 1,1,1,2-Tetrafluoroethane (`r134a_supply`)

1,1,1,2-Tetrafluoroethane is recorded in Workplace and reusable equipment support using cp_resources; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Actual virgin R134a charged or irreversibly lost from the supply stock, not purchased mass assumed charged. Keep the store/circuit/recovered ledgers of refrigerant_release and stock_conserve representation states. Recovered internal charge is not new virgin supply. Supplier-included material must be identified and excluded from duplicate expansion; unresolved supply identity or quantity remains an extension gap.

- Selected flow: 1,1,1,2-Tetrafluoroethane
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: `ghg-product-2011`

#### Outputs

##### Waste flows

###### Sanitary wastewater (`wastewater`)

Sanitary wastewater is recorded in Workplace and reusable equipment support using cp_resources; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Measured discharge or justified water balance including evaporation/product retention and other destinations; waste_conserve, keeping treatment scope separate from supplied tap water.

- Selected flow: Sanitary wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_wastewater)
  - Upper: max(H_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste laptop computer (`laptop_waste`)

Waste laptop computer is recorded in Workplace and reusable equipment support using cp_assets; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Actual identified whole discarded laptop; component removals and separate batteries are linked without double counting, measured mass needed for kg-based treatment; waste_conserve.

- Selected flow: Waste laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_laptop_waste)
  - Upper: max(H_laptop_waste)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for laptop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### 1,1,1,2-Tetrafluoroethane to air (`r134a_release`)

1,1,1,2-Tetrafluoroethane to air is recorded in Workplace and reusable equipment support using cp_resources; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Only confirmed R134a equipment: refrigerant_release separates virgin stock, actual circuit charging, recovered stock, paired transfers, evidenced non-air fates and unknown residual. Air release needs independent evidence or a qualified closed balance with all non-air fates resolved; a positive unexplained residual is a gap, not air release. Apply final responsibility then normalize_once.

- Selected flow: 1,1,1,2-Tetrafluoroethane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resources`
- Sources: `ghg-product-2011`

### Process: Service travel and freight (`mobility`)

#### Inputs

##### Product flows

###### Intercity passenger rail transport (`rail_travel`)

Intercity passenger rail transport is recorded in Service travel and freight using cp_mobility; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Actual party size times actual rail route distance by leg; subtract independently travelled nonservice legs, allocate multi-purpose trips by documented causality, native_allocate and normalize_once.

- Selected flow: Intercity passenger rail transport
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_mobility`
- Sources: `ghg-product-2011`

###### Passenger air transport (`air_travel`)

Passenger air transport is recorded in Service travel and freight using cp_mobility; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Actual flown route, cabin and party size; include service-caused participant travel where causal responsibility exists; disclose aviation non-CO2 modelling separately, native_allocate and normalize_once.

- Selected flow: Passenger air transport
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_mobility`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_air_travel)
  - Upper: max(H_air_travel)
  - Unit: passenger-km
  - Basis: Per reference flow, independently screened by qa_matched_records for air_travel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hotel room accommodation (`hotel_stay`)

Hotel room accommodation is recorded in Service travel and freight using cp_mobility; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Actual occupied room-nights only, or separately verified physically provided reserved capacity with a compatible capacity-service dataset. A booking or cancellation fee is not physical occupied accommodation. Unused cancelled nights require actual attributable standby/administration resources or a verified reservation-service boundary; missing evidence remains a gap. Do not apply occupied-night intensity automatically; use supplier_expand and normalize_once only to the compatible supplied function.

- Selected flow: Hotel room accommodation
- Flow property / unit: Room time / room-night
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_mobility`
- Sources: `ghg-product-2011`

###### Road freight transport (`freight`)

Road freight transport is recorded in Service travel and freight using cp_mobility; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Measured consignment mass in kg divided by 1000 times actual road distance in km; identify empty return, load and supplier boundary, native_allocate and normalize_once.

- Selected flow: Road freight transport
- Flow property / unit: Mass distance / tonne-km
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_mobility`
- Sources: `ghg-product-2011`

#### Outputs

### Process: Waste custody and verified treatment (`treatment`)

#### Inputs

##### Product flows

###### Waste paper recycling service (`paper_recycling`)

Waste paper recycling service is recorded in Waste custody and verified treatment using cp_treatment; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Only actual completed treatment of the specified stream under waste_conserve; use operator-confirmed route, received and completed mass and supplier_expand with original cohort Q_g. Pending/scenario quantities are separate; actual replaces the same scenario or posts a versioned delta once.

- Selected flow: Waste paper recycling service
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_recycling)
  - Upper: max(H_paper_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste polyethylene terephthalate textile treatment service (`pet_treatment`)

Waste polyethylene terephthalate textile treatment service is recorded in Waste custody and verified treatment using cp_treatment; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Only actual completed treatment of the specified stream under waste_conserve; use operator-confirmed route, received and completed mass and supplier_expand with original cohort Q_g. Pending/scenario quantities are separate; actual replaces the same scenario or posts a versioned delta once.

- Selected flow: Waste polyethylene terephthalate textile treatment service
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_pet_treatment)
  - Upper: max(H_pet_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for pet_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste laptop dismantling service (`ewaste_treatment`)

Waste laptop dismantling service is recorded in Waste custody and verified treatment using cp_treatment; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Only actual completed treatment of the specified stream under waste_conserve; use operator-confirmed route, received and completed mass and supplier_expand with original cohort Q_g. Pending/scenario quantities are separate; actual replaces the same scenario or posts a versioned delta once.

- Selected flow: Waste laptop dismantling service
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ewaste_treatment)
  - Upper: max(H_ewaste_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ewaste_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Sanitary wastewater treatment service (`ww_treatment`)

Sanitary wastewater treatment service is recorded in Waste custody and verified treatment using cp_treatment; the amount rule below defines the actual route, responsibility and evidence required before inclusion.

Mandatory quantity derivation and state restrictions: Only actual completed treatment of the specified stream under waste_conserve; use operator-confirmed route, received and completed mass and supplier_expand with original cohort Q_g. Pending/scenario quantities are separate; actual replaces the same scenario or posts a versioned delta once.

- Selected flow: Sanitary wastewater treatment service
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ww_treatment)
  - Upper: max(H_ww_treatment)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ww_treatment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs



## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| native_first | all inventory rows | Avoid allocation by direct assignment and subdivision. Otherwise choose a measured causal driver for each native exchange: device use, occupied conditioned area-time, actual production or event duty, not automatic fee/turnover/employee shares. Include all beneficiaries and intermediate failure/rework/idle activity, but distinguish independent other work from failure/rework/idle caused by the target service. Trace the latter to final responsible cohorts before normalization. An intermediate zero-output account is not a final allocation sink. Any unresolved final responsibility stays an open gap and blocks complete attribution; closed intermediate sums alone are insufficient. Use economic allocation only with justified failure of causal alternatives and sensitivity. Apply native_allocate before supplier_expand and normalize_once; never allocate a whole provider footprint again after buying a complete service dataset. | ghg-product-2011 |
| asset_phases | laptop_share; speaker_share; banner_input | Use measured/justified remaining service capacity with configuration and phase boundaries. Preserve original unnormalized supplier vector N0 and reference R, acquired native quantity A0, historical posted native shares H and environmental vector HN, remaining Arem and Nrem. For phase p allocate only its opening remainder across all present and future evidenced beneficiaries and explicit idle/failure/residual shares. Freeze historical postings; revise capacity prospectively without retroactive scaling. New components/repairs open separate vectors and own capacities; replacement retires the displaced residual exactly once. Retirement must settle or explicitly transfer all remaining manufacture burden under a disclosed responsibility rule, never erase it. New actual waste obligations use event responsibility, not the durable manufacture fractions. | ghg-product-2011 |
| stock_postings | paper_input; toner_input; banner_input; r134a_supply | Track physical opening, additions, withdrawals, return, irreversible unused loss and closing stock per batch. Every original manufacturing portion has exactly one representation state: history_finalized, native_unexpanded or vector_carried. Physical stock movements have physical_expandable=false and are activity-only/nonexpandable. Only an eligible native_unexpanded equivalent calls a supplier N/R; an already expanded vector_carried portion is posted directly without supplier expansion. history_finalized never creates new manufacture. Transitions preserve portion ids and are exclusive; mixed stock must be split, not represented twice. Also track original manufacturing vector, previously posted vector portions and carried unposted vector. Consumption and loss release only the corresponding unposted portions; no second purchase burden for old stock. If purchase manufacture was already fully posted, current consumption still has native physical quantity but zero added manufacture, with documented historical allocation. Loss is never omitted merely because no accepted output occurred. | ghg-product-2011 |
| waste_event | treatment; all waste rows | Keep generation, onsite storage, dispatched quantity, operator receipt and actual completion separate. Current treatment/support is an actual event with finite original cohort and Q_g; durable lifetime shares do not automatically apply. Prior stored waste retains historical generating responsibility and Q_g, never the current Q. Finite contractual future treatment/support duties preserve the originating assignment and remaining event units; unknown outcomes remain pending/scenario. Actual evidence replaces a matched scenario or posts one versioned delta; never add both full scenario and full actual. Recovery credits require separately justified system method and destination; no automatic avoided virgin production. | ghg-product-2011 |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | service | pr_service; subcontract_pr; cloud_compute | Primary activity and conserved ledger | assignment id; stakeholder stratum; advice/assistance type; deliverables; quality acceptance; opening/closing dates; Q; failed/open work; subcontract native units; provider N/R; vCPU job logs; continuing duties; duty-event ledger cp_duties with resource row keys, mode, original Q and replacement versions | Reconcile contract, deliverables and signed acceptance; inspect provider scope and primary activity reports; map each job and subcontract to the original assignment. Unit count denotes a complete disclosed assignment, not a favourable public-opinion result. Mandatory aggregation derivation: sum equivalent accepted complete assignments Q within one declared stratum; keep cancelled/failed/open burdens in their causal ledger; allocate attributable native quantities then normalize once per reference flow | Item(s); vCPU-hour; provider-specific native unit | each contract/job and closeout | opening procurement through all finite duties; explicit unfinished register | all providers/client-furnished duties within responsibility | per reference flow | contract version; signed acceptance; tenant export; reconciled supplier reference and duplication matrix |
| cp_execution | execution | paper_input; toner_input; banner_input; event_electricity; paper_waste; banner_waste | Primary activity and conserved ledger | event/content id; contract responsibility; batch composition; gross/tare/net mass; stock opening/additions/return/loss/closing; portion id; physical_expandable=false activity-only quantities; provider_call_quantity; carried_vector_to_post; history_finalized/native_unexpanded/vector_carried state; eligible unexpanded native equivalent; posted/carried vector; event meter start/end; all beneficiaries; waste lot; Q_g; duration; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Weigh each material batch; verify PET chemistry and toner net fill; reconcile issue-return ledgers and event meter time windows; inspect actual media/content/event duties, distinguishing finished supplier products from direct manufacture. Repeated banner has its own cp_execution-owned asset subledger with all asset_conserve fields. Mandatory aggregation derivation: reconcile material and vector balances; allocate every current event slice to all beneficiaries, then per reference flow; waste records retain Q_g For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | kg; kWh; MJ; event-hour; banner use | each batch and event; inventory reconciliation at close | production, setup, operation, failed batches, teardown, storage and contractual corrections | owned and contracted production/event locations; no silent supplier exclusions | per reference flow | calibrated scales; stock counts; material declaration; event logs; invoice-scope crosscheck |
| cp_resources | resources | office_electricity; district_heat; tap_water; wastewater; r134a_supply; r134a_release | Primary activity and conserved ledger | site/home-office/venue id; meter interval and readings; energy carrier; device work time; occupancy and conditioned area-time; water density/temperature; discharge destinations; R134a identity; virgin-store V0/V1/receipts/actual-charge; circuit C0/C1/actual virgin and recovered charge; recovered-store R0/R1; paired equipment/recovery transfers; separately evidenced air/nonair/unknown fates; stock representation states; original manufacturing U, historical P, carried C, eligible native equivalent and portion id; duty-event id, row inclusion key and version; all intermediate and final responsible beneficiaries; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Read calibrated meters, separate cloud and event inclusions, reconcile residual facility loads; measure water and discharge or documented density/balance; read refrigerant original supply, actual charging, circuit and recovery records with paired transfers and fate evidence; do not turn unexplained residual into air or purchases into charging. Inspect linked duty-event row keys before including resources; no assumed leak percentage. Subdivision precedes causal driver allocation. Mandatory aggregation derivation: convert compatible units, conserve all site slices, native_allocate then per reference flow; wastewater original Q_g preserved For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | kWh; MJ; m3 with density kg/m3; kg R134a; m2-hour | each meter interval and refrigerant service event | full service interval including preparation, idle and finite support | all attributable workplaces and equipment, leased/remote included | per reference flow | meter calibration; utility bills; temperature/density basis; equipment chemical label; recovery certificates |
| cp_assets | resources | laptop_share; speaker_share; laptop_waste | Primary activity and conserved ledger | serial; configuration; A0; supplier N0/R/unit; original and remaining vector; historical shares and dates; capacity unit; opening capacity; actual phase use; failed/idle use; remaining capacity; all beneficiary ledger; component and repair additions; disposal mass; retirement/transfer responsibility | Inspect original supplier inventory and reference quantity; obtain serial-level use/capacity/history records, no assumed lifetime. Check components against complete-device boundary. Capacity revision opens a prospective phase; weigh discarded devices and batteries separately when needed. Mandatory aggregation derivation: asset_conserve posts native equivalents and vector portions separately; normalize current shares once per reference flow; new waste uses actual event Q_g | Item(s); device-hour or documented service-use capacity; kg for treatment conversion | acquisition; each use/repair/revision; retirement | original acquisition through full conserved phase history and retirement remainder | owned/leased/previously used technical assets and linked parts | per reference flow | supplier N0 and reference evidence; serial register; immutable past postings; meter history; retirement and component records |
| cp_mobility | mobility | rail_travel; air_travel; hotel_stay; freight | Primary activity and conserved ledger | assignment and event; responsible party; origin/destination/legs; route distance; traveller count/cabin; room count/nights/occupancy; shipment mass/route/load/empty return; provider N/R; occupied/cancelled/reserved-capacity states; cancellation fees separately; evidenced standby/administration activity or compatible reservation supplier scope; all purposes | Reconcile tickets, attendance, actual travel and consignment records; distinguish itinerary booking from completed travel; distinguish physical occupied lodging, evidenced provided reserved capacity and a financial cancellation charge. Only the first two use their matching functional supplier references; cancelled unused bookings use actual standby/administration rows or compatible reservation-service evidence, otherwise a resource gap; convert guest/room basis only from occupancy evidence, match supplier cabin/route/load boundary. Freight is actual consignment, not publicity audience reach. Mandatory aggregation derivation: native_allocate multi-purpose shares before matching supplier R and per reference flow normalization | passenger-km; room-night; kg; km; tonne-km | each actual leg, stay and shipment | outbound/return, setup, operation, teardown and finite follow-up | staff and service-caused participant transport plus materials | per reference flow | ticket/route verification; attendee causality; weighed shipments; provider boundary; no kgCO2e as physical quantity |
| cp_treatment | treatment | paper_recycling; pet_treatment; ewaste_treatment; ww_treatment | Primary activity and conserved ledger | waste lot and chemistry; generating process/date/cohort/Q_g; current/past stock; G,S,D,V,C,T; custody id; route/operator; receipt; completion; actual/scenario/pending ids; original scenario; revision delta; remaining finite contractual units; operator N/R and treatment scope | Trace generating record to weighbridge/receipt and actual operator completion, not dispatch alone. Segregate chemistry-specific streams and capacities; obtain e-waste measured mass per serial and wastewater wet-mass/density basis. Verify recycling, thermal, hazardous and effluent routes from actual operator technology; absent evidence remains pending. Supplier treatment vector covers only verified route and stated transport/storage scope. Mandatory aggregation derivation: waste_conserve per lot; completed mass expands operator N/R then divides original Q_g exactly once; current Q never absorbs old lots | kg wet/dry as declared; Item(s)-to-kg measured bridge; event unit; original Q_g | each custody, receipt, completion and obligation revision | generation through completion; old stored lots and pending finite duties remain open | original generating process and actual contractor facilities | per reference flow | custody chain; weighing/density basis; operator completion certificate; scenario replacement register; original-Q lock |
| cp_duties | service | nonexchange finite-duty event ledger; performing resource links | Primary activity and conserved ledger | duty-event id; original contract/cohort/Q_d; internal execution versus purchased service; obligation quantity/unit/window; performed/pending quantity; actual performing process/row id; meter interval; native amount; eligible expansion state; supplier N/R; included-resource keys; original scenario ids; actual evidence; replacement version; final responsible cohort | Maintain an event-owned nonexchange register, not an extra environmental exchange. Link each internal performed duty to actual resource rows in their owning process; time alone is not a resource factor. Each row carries unique duty-event/performing-process/row/interval/inclusion key. Purchased complete support uses its own compatible service reference; its included resources are not also expanded internally. Pair performed actuals with only the corresponding scenario portion and preserve pending scope. | event-hour or contract unit; linked row-native units; original Q_d | each duty, actual performance, supplier evidence or revision | original obligation through all performed/pending resources and once-only settlements | service-owned event plus identified performing processes and suppliers | For each unique inclusion key, normalize actual linked native quantities and eligible N/R vectors by original Q_d once. Do not multiply hours by an unsupported resource intensity. Keep performed actual and pending scenario separate; replace the matched scenario vector or post delta=actual-matched scenario once under one version. Never add full original scenario to full actual; event register itself adds no exchange. | contract obligation; actual duty completion; linked process meter/supplier record; inclusion matrix; original-Q lock; append-only scenario replacement version |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| native_allocate | all inventory rows | For interval/event k, require finite nonnegative native pool b and causal drivers d. If b=0 is evidenced, post zero without division; unknown is not zero. For b>0 require finite positive D=sum(d); D=0/missing, negative or nonfinite inputs are gaps/errors and no allocation is produced. Intermediate a_i,c,k=b_i,k*d_i,c,k/D includes failure/rework/idle, then a separately evidenced responsibility matrix transfers target-caused portions to final responsible cohorts, preserving native/vector history and total b. Independent other work stays separate. Unresolved residual is open, never a completed zero-output sink. Final shares sum to one with no duplicate supplier expansion; use final cohort quantities in normalize_once. | native quantity b; causal driver d; process-owned protocol | attributed native quantity a, still in row units | ghg-product-2011 |
| supplier_expand | all product inputs and treatment services | Keep physical activity-only/nonexpandable quantities, eligible native_unexpanded equivalent a, and environmental vector B distinct. An original portion in history_finalized is immutable history; vector_carried is already expanded and posts directly, never as supplier-call quantity. A state transition from native_unexpanded to a posted vector is recorded once under a unique original portion id. Only native_unexpanded a may enter the following supplier call. For unnormalized supplier vector N over positive compatible reference R, B = (a/R)*N. Record provider geography/date/technology/system boundary and compatible unit conversion. For existing assets/stock expand only the unposted portion under their ledgers. Do not treat N, kgCO2e, spending or an already normalized result as a native input; no second expansion or division by R. | a; original N; R; compatible unit bridge; supplier boundary | expanded vector B with native quantity retained | ghg-product-2011 |
| normalize_once | all inventory rows | For current cohort c with Q>0 equivalent complete accepted assignments, x_i = sum_k(a_i,c,k)/Q and E_c = sum_i(B_i,c)/Q. Reference output = Q/Q = 1 Item(s). Never mix strata or omit failed/unfinished/idle beneficiaries to inflate Q. Waste originating in cohort g instead uses locked Q_g; event outcomes and audience impressions are not Q. | a; B; Q; cp_service; originating Q_g where relevant | native inventory and expanded vector per reference flow | ghg-product-2011 |
| asset_conserve | laptop_share; speaker_share; banner_input | Original U0 = (A0/R)*N0. At phase start Arem = A0 - H and Urem = U0 - HN. All native quantities, capacities and use are finite/nonnegative; original supplier vector components are finite and preserve their original signs under bounded fractions. Require 0<=H<=A0, conserved historical/remaining vector components and 0<=sum(u_c)<=K. If native and vector remainders are both zero, no further manufacture is drawn even when operation continues. If K=0 with positive remainder, draw nothing: establish an evidenced prospective capacity revision before further use or settle/transfer the retirement remainder to final responsible cohorts. Positive use at zero or unknown K is a gap/error; do not clamp negative/exhausted remainders to zero. For K>0, s_c=u_c/K, sum(s_c)<=1; post intermediate a_c=Arem*s_c and B_c=Urem*s_c, resolve failure/idle responsibility to final cohorts without re-expansion, then carry Arem_next=Arem-sum(a_c), Urem_next=Urem-sum(B_c), K_next=K-sum(u_c). On revised remaining K replace only future K and preserve Urem/Arem. At retirement settle positive residual once to documented responsible beneficiaries or explicit successor ledger; new parts/repair vectors add separately and displaced residual closes. | A0; N0; R; H; HN; phase K; all u; cp_assets or cp_execution | native equivalents; posted vectors; conserved remainder and retirement receipt | ghg-product-2011 |
| stock_conserve | paper_input; toner_input; banner_input; r134a_supply | Per original portion preserve exactly one representation state: history_finalized (no added manufacture), native_unexpanded (eligible native equivalent for one supplier call), or vector_carried (already expanded vector posted directly). Physical movement always has physical_expandable=false and is activity-only/nonexpandable and cannot itself trigger manufacturing expansion. State transitions preserve the original portion id; split mixed states and no simultaneous native and vector calls for the same portion. Use the complete declared-boundary stock equation below; distinguish returned-to-stock material from outward unused supplier returns and transfers. Each quantity portion has original vector U, historical posted vector P and carried unposted C, U=P+C. Allocate carried C to consumed, irreversibly lost and closing quantities by traceable batch shares, so C_open+C_add+C_transfer_in = C_consumed+C_lost+C_transfer_out+C_close. Native consumption/loss remain visible even when their manufacture is already in P. No duplicate manufacture when adding carried stock to the current inventory. Declare the stock control volume, covered stores/users/transit, lot and common interval, with one compatible physical unit. Usable material still held within that boundary is closing stock, not consumed. Use mutually exclusive gross categories: opening+purchase_receipts+unused_transfer_in=actual_consumption+irreversible_unused_loss+unused_transfer_out+closing. unused_transfer_in includes unused returns from outside; unused_transfer_out includes unused supplier returns and outward reallocations. Neither is consumption, irreversible loss, waste generation or a new manufacture call. Do not also include those same events in purchase_receipts or in netted issues. For work-area issue/return records derive actual consumption from traced use and all ending stock; internal movements cancel once, and gross withdrawals minus returns alone cannot count external unused transfers as consumption. Retain dated paired counterparty/event IDs and each portion's original manufacturing status, history, units and responsible cohort/Q. Transfer unposted native equivalents and carried-vector coordinates with the unused portion rather than releasing them to current service. For each unposted native or vector coordinate separately: opening+receipts+transfer_in=posted_for_consumption_or_loss+transfer_out+closing; posted history stays immutable. Original remaining balances include traced transferred balances as well as locally held balances. This does not authorize new supplier expansion, an automatic credit/refund, or silent loss of responsibility. Unknown transfer status or signed reconciliation residual is an explicit blocking gap, never an inferred consumption or loss. | batch quantities; original U; posted P; carried C; cp_execution or cp_resources; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | consumed/lost native quantity and remaining unposted vector | ghg-product-2011 |
| refrigerant_release | r134a_supply; r134a_release | Use three linked R134a boundaries with paired transfer ids. Virgin store: V0+purchased_receipts+external_returns=V1+actual_virgin_charge+verified_store_nonair_or_loss+exports+unknown_store. Circuit: C0+actual_virgin_charge+actual_recovered_charge+equipment_transfer_in=C1+recovered_out+equipment_transfer_out+evidenced_nonair+evidenced_air+unknown_circuit. Recovered store: R0+recovered_out=R1+actual_recovered_charge+recovered_exports+verified_nonair+unknown_recovered. Purchases are receipts, never assumed actual charge. Every transfer is paired once with its destination; contained waste/recovery is not air. Only independently evidenced air mass or a qualified closed balance with every non-air fate resolved can populate r134a_release. Positive unexplained residual remains an explicit unknown gap; negative/nonfinite or inconsistent boundaries fail. Record actual supply r134a_supply with stock representation states, or prove it included in a complete supplier boundary and prevent duplication; missing support remains a supply gap. This is not a combustion model. Any other refrigerant or non-CO2 combustion species requires its own atomic row, chemical identity and species-specific measured/model basis, operating conditions and uncertainty. CO2 carbon oxidation cannot substitute for CH4, N2O, NOx or refrigerant calculation. | opening/additions/closing/recovery/transfers; cp_resources | kg R134a air release with uncertainty | ghg-product-2011 |
| waste_conserve | all waste rows; treatment | Per lot preserve generator and Q_g. Onsite stock S1=S0+G-D; transit V1=V0+D-C; operator inventory T1=T0+C-W, where G is generation, D dispatch, C accepted receipt and W actual completed treatment, never merely dispatched mass. Account for rejected returns as identified reverse transfers, not new G. Completed service quantity a=W in compatible treatment units; B=(a/Rt)*Nt, attributed by documented event responsibility then divided once by Q_g. Pending/scenario W has separate state. For a matched scenario B_s, replace with actual B_a or post delta=B_a-B_s once under one version id. Finite future contractual duties use original event units and Q_g, no durable lifetime shares. | S0,G,D,V0,C,T0,W; Nt/Rt; event attribution; Q_g; cp_treatment and generating protocol | custody/completion balances; original-Q treatment vector; open duties | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | requirement | evidence |
| --- | --- | --- | --- |
| source_roles | all processes | Source principles and authored protocol extensions are distinct; obtain actual study-specific quantities, technology, geography, temporal coverage and uncertainty. No default industry rates are provided. | ghg-product-2011 |
| physical_ledger | all inventory rows | Retain raw native quantity, conversion, allocation denominator and all beneficiaries, supplier N/R, vector posting states and normalized result. Reconcile bills/meters and records, do not turn monetary transactions or estimated benefits into physical exchanges. | Reconciled process-owned primary records |
| extension_routes | all processes | Actual sources/chemistry, release species, physical losses and treatment endpoints govern extensions. Unknown chemistry or operator completion blocks an asserted route; disclose alternative scenarios independently. | Supplier composition and operator primary evidence |

### Synthetic worked examples (not industry defaults)

The following numbers demonstrate conservation only, not service intensities. Current target assignments have identical declared scope and Q=2. Event electricity is 100 kWh: direct target 60, independent other work 20, target-caused failure 10 and target-caused idle 10. A responsibility record assigns both latter portions to the target cohort, not zero-output sinks. Final target=80 and other=20 kWh; 80+20=100. The 4-hour driver interval closes 2.4+0.8+0.4+0.4=4 hours. Native target=288 and other=72 MJ, total360. With original supplier N=8 vector units over R=10 MJ, intermediate vectors are172.8,57.6,28.8,28.8; final target172.8+28.8+28.8=230.4 and independent other57.6, total288. Transfers preserve the original expansion and do not call the supplier again. Target normalization is144 MJ and115.2 vector units per reference flow. Unknown final failure/idle responsibility would instead remain an open gap, not a completed allocation.

Synthetic reusable asset: A0=2 Item(s), original N0=120 over R=4 Item(s), U0=60. Immutable historical H=0.5 and HN=15 leave Arem=1.5 and Urem=45. K=300 device-hours closes target120+target-caused failure30+target-caused idle30+remaining120=300. Intermediate native shares0.6+0.15+0.15+0.6=1.5 and vectors18+4.5+4.5+18=45 remain in history. Final responsibility transfers failure/idle to the target: native0.9 and vector27, no new expansion; per Q=2 these are0.45 Item(s) and13.5 vector units. Remaining native0.6/vector18 is preserved while evidenced future capacity is revised from120 to60 hours. Later independent other work30 hours receives0.3/9, and retirement of the remaining30 hours settles0.3/9 once to that later responsible cohort. Full final closure is native0.5+0.9+0.3+0.3=2 and vector15+27+9+9=60. Historical postings are never scaled. At zero remaining native/vector no manufacture can be drawn; if capacity is zero while manufacture remains, revision or retirement settlement is required before a further draw.

Synthetic old paper stock: physical10 kg closes consumption6+irreversible unused loss1+closing3=10. Every physical movement is activity-only/nonexpandable. Original manufacture U=20 has immutable history_finalized P=5 and already-expanded vector_carried C=15. This old lot has native_unexpanded eligible equivalent=0 kg; its physical7 kg must never call a supplier. Carried vector posts9 to consumed6 kg and1.5 to loss1 kg, with4.5 carried on closing3 kg;15=9+1.5+4.5 and20=5+9+1.5+4.5. For original responsible Q_g=2, physical movement is3.5 kg/reference flow, separately flagged nonexpandable; newly posted carried manufacture is5.25 vector units/reference flow. Immutable historical5 is not reposted. All consumed paper is discarded here, so G=7 kg includes loss1 kg and retains Q_g=2, with no new manufacture on the waste. A distinct new lot illustrates native_unexpanded:2 kg received,1 consumed,0.25 irreversibly lost,0.75 closing;2=1+0.25+0.75. Its supplier original N=12 over R=3 kg is called only for eligible1.25 kg, producing5 vector units and a recorded state transition. Closing0.75 kg remains native_unexpanded, with no posted vector; its potential future3 plus posted5 equals potential original8 for audit only. This distinct new lot belongs to Q_new=5, giving0.25 kg eligible native and1 vector unit/reference flow; it is not combined with old Q_g=2. Its generated1.25 kg is all stored pending: S0=0,G=1.25,D=C=W=0,S1=1.25, with original Q_new locked.

Synthetic current paper waste: S0=0, G=7, D=5 gives S1=2 kg; V0=0, C=4 gives V1=1 kg; T0=0, W=3 gives T1=1 kg; onsite 2 + transit 1 + operator 1 + completed 3 = generated 7 kg. Operator original Nt=9 over Rt=3 kg gives actual completed vector 9, or 4.5 per original Q_g=2. If a matched 3 kg completion scenario previously posted 12, replace 12 with 9 or post delta -3 once; never total 21. Separately an old stored lot generated by Q_g=4 has S0=8, G=0, D=8, C=8, W=8, S1=V1=T1=0; original Nt=20/Rt=10 kg yields 16 total, 4 per historical reference flow, never 8 per current Q=2. Finite support resource accounting is demonstrated separately below. All intervals, quantities and treatments here are synthetic.

Synthetic refrigerant boundaries (kg, a distinct Q_r=2 cohort): virgin store V0=1 plus purchased receipts1 equals actual virgin charge0.6+verified non-air stock loss0.1+V1=1.3;1+1=0.6+0.1+1.3. Circuit C0=2+virgin charge0.6+recovered charge0.2+paired equipment transfer-in0.1 equals C1=2+recovery-out0.4+paired equipment transfer-out0.1+contained non-air waste0.1+independently measured air0.15+unexplained residual0.15; both sides2.9. Recovered store R0=0.3+recovery-in0.4 equals reused charge0.2+export0.1+verified non-air waste0.05+R1=0.35; both sides0.7. Each internal circuit/store transfer is paired and not external supply. Whole closure is opening3.3+purchase1+equipment transfer-in0.1=closing3.65+recovered export0.1+equipment transfer-out0.1+known non-air0.25+air0.15+unknown0.15=4.4 kg. Actual virgin consumed/lost native quantity0.7 is activity-only until its stock representation declares eligible unexpanded quantity or carried vector; purchase1 is not charge0.6. Per Q_r=2, supply activity0.35 kg, independently evidenced air0.075 kg, known non-air0.125 kg and unknown0.075 kg are distinct. Unknown0.15 is not added to air; its unresolved fate blocks complete attribution. Non-air streams need their own actual chemistry/treatment cards and original cohort, with unresolved support disclosed rather than a default route.

Synthetic finite duty event d1, distinct original Q_d=3:6 internal support hours split performed4 and pending2. cp_duties links performed4 hours to resources/office_electricity, actual interval8 kWh, unique inclusion key d1/resources/office_electricity/t1. The original scenario for all6 hours was15 kWh, split matched performed scenario10 and pending scenario5. Original supplier N=10 vector units over R=20 MJ: performed actual8*3.6/20*10=14.4, matched scenario18 and pending scenario9. Replace18 with14.4 or post delta -3.6 once at versionv1; retain pending9. Interim total23.4=14.4+9, or7.8 per Q_d=3, with actual4.8 and pending3 distinguished. Later pending2 hours actually use3 kWh at new intervalt2; actual vector5.4 replaces9 or posts delta -3.6 once at versionv2. Completed hours4+2=6, actual electricity8+3=11 kWh=39.6 MJ, final vector14.4+5.4=19.8=27-3.6-3.6; per original Q_d,13.2 MJ and6.6 vector units. Do not add the original full27 again. This is internal execution; a purchased complete support service would instead use its own supplier reference and inclusion matrix, without duplicating these internal resources. All other linked resources must also be collected; the example demonstrates electricity only and does not establish a complete duty footprint.

Synthetic cancellation, distinct Q_h=2:5 booked room-nights resolve to2 actually occupied and3 unused cancelled. Occupied supplier N=20 over R=2 room-nights gives20 vector units,10 per reference flow. A cancellation charge of100 currency units is recorded as financial information, not3 physical occupied nights. For the cancelled capacity, primary operator evidence attributes6 kWh standby electricity to resources/office_electricity at its own unique interval/inclusion key; original supplier N=6 over R=10 MJ gives6*3.6/10*6=12.96 vector units,6.48 per reference flow, with3 kWh=10.8 MJ per reference flow. These standby resources are distinct from the occupied dataset and not already included. Total evidenced example vector20+12.96=32.96,16.48 per reference flow. If physical standby/administration or compatible reservation-service evidence were absent, keep an explicit cancellation resource gap rather than zero or an occupied-night default; any additional actual resources require their own rows.




### Unused stock transfer arithmetic illustration

This is a synthetic case, not an empirical default. A paper lot with already-finalized manufacture opens10 kg, has no receipts, consumption or irreversible loss, returns2 kg unused to its supplier and closes8 kg. The physical equation is10=transfer_out2+closing8, not consumption2. Its finalized manufacture stays historical with no new manufacture or automatic credit. In a separate lot the same transfer could carry native-equivalent2 kg or an already-expanded vector (4,-0.4) in its own coordinate units: transfer that representation once with the portion and record receiving evidence; current consumption/loss postings remain0. The original remainder is the traced transferred portion plus local closing, not local closing alone.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| function_gate | pr_service | Require comparable documented assignment stratum, stakeholder audience, deliverables, magnitude, quality and duration, positive Q, signed acceptance and complete finite duty register. A UUID for number does not prove public relations service identity. Missing product UUID remains blocking for publication. | ghg-product-2011 |
| ledger_gate | all inventory rows | Require each applicable row with process-owned protocol, native unit, supporting fields, actual records or explicit estimate/gap, allocation closure across all beneficiaries and matched supplier N/R. Preserve native versus expanded layers and normalize once. Reject negative/nonfinite native pools, drivers, capacities or quantities, positive pool with zero denominator, use beyond evidenced remaining capacity, unbounded/inconsistent native or vector remainder, duplicate expansion of physical/vector-carried stock, unsupported unit conversions, duplicate cloud/venue/asset manufacture and retroactive asset history changes. Zero pools bypass division; zero remaining manufacture draws nothing; positive remainder at zero capacity requires prospective revision or retirement settlement. Unknown responsibility, capacity or denominator stays a gap. | ghg-product-2011 |
| treatment_gate | treatment; all waste rows | Require generation/storage/transit/receipt/completion closure, route/chemistry evidence, historical Q_g, stock posted/carried reconciliation and one actual/scenario settlement. Dispatch/receipt without completion remains pending. A scenario is disclosed separately with uncertainty; it cannot masquerade as observed treatment. | ghg-product-2011 |
| completeness_gate | all processes | Screen every functional stratum and actual route for missing non-office activities, direct fuel/species releases, assets, future duties and stakeholder travel. Unknown identity, primary quantity, supplier boundary, legal route or comparison equivalence remains explicit manual review. Do not declare full LCA or methodology approval from structural checks. | ghg-product-2011 |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional public relations service inventory in a declared functional stratum |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Reuse only with matching function, scope, quality, duration, stakeholder, geography, technology, supplier and temporal boundaries |
| excluded_use | Unqualified cross-provider comparisons; reputation or emission benefit claims; automatic legal compliance; prediction of vote/share price/sales outcomes |
| required_metadata | All reference qualifiers; original evidence and N/R; native/expanded layers; allocation and phase histories; stock posted/carried states; route and waste Q_g; scenario ids; finite obligation ledger |
| required_quality_disclosure | Source-role limits; missing identities/quantities/unit support; manual-review scope; supplier uncertainty and treatment pending/scenario status; no approval implied |
| update_trigger | Changed contract/function/duration, provider or asset configuration, capacity revision, stock discovery, chemistry/route evidence, completion or scenario settlement |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | PDF413–416: section83/group831/subclass83121 and adjacent exclusions; classification only, no LCA factors |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011); https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | PDF30/33 functional magnitude-duration-quality and service reference; PDF38/44 boundary/disclosure; PDF64/65 subdivision and causal allocation. General GHG principles only; detailed PCR ledgers/collection methods are authored candidate extensions; no default service burden, equipment life, treatment duty or full LCA approval |
