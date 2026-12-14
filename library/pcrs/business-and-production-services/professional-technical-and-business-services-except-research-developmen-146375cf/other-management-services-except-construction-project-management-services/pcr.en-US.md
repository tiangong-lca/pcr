---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-management-services-except-construction-project-management-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Other management services, except construction project management services

## 1. Scope and Applicability

This PCR covers coordination and supervision of resources for preparing, running and completing nonconstruction projects on behalf of a client, across providers and sectors. It covers the actually contracted budgeting, accounting and cost control; procurement; time-scale and operating-condition planning; subcontract coordination; inspection and quality control; project management and office management, with or without the provider’s own staff. Classify the actual responsibility, project phases and acceptance obligations. These strata may be supplied separately or together; the illustrative inventory below does not restrict the category to a provider, project type or advice-only engagement. Construction project management (CPC83330), including overall construction completion responsibility, is excluded. Strategic organization consulting alone (CPC83111), day-to-day IT-system management (CPC83162), architectural design and the client’s independent project production are distinct services. A mixed contract requires documented subdivision and applicability review. UNSD defines classification only; the specific resource ledgers and rules below are authored candidate methodology, with general GHG principles used only within their stated scope.

Each inventory card’s `ghg-product-2011` source link supports only general attribution, boundary disclosure and data transparency; the specific candidate exchange, conditional route and collection protocol are authored and require actual foreground/operator evidence. It supplies no chemical formulation, technology factor, asset life or default quantity. Classification source: `unsd-cpc3-2025`. General functional-unit, boundary disclosure and allocation hierarchy: `ghg-product-2011`. No claim of a sector-specific multi-impact service PCR is made.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-management-services-except-construction-project-management-services |
| classification_refs | CPC3.0:83190; classification context, no accepted positive mapping asserted |
| covered_products | Nonconstruction project resource coordination/supervision; budget/accounting/cost control, procurement, scheduling/conditions, subcontract coordination, inspection/quality and management/office management, with or without own staff |
| excluded_products | Construction project management83330; strategic advice-only83111; separately contracted IT management, architecture or client production |
| representative_product | Accepted multi-function nonconstruction project management engagement with stated phase/quality/period |
| production_route | Contract/responsibility definition; prepare resources/budget/procurement plan; run schedule/subcontract/quality coordination; complete/handover; finite follow-up where contracted |
| market_state | Delivered accepted service; no stored physical service or assumed IP-original amortization |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Coordinate and supervise client project resources outside construction project management |
| How much | One accepted equivalent project management engagement; scope stratified by actual function and phase |
| How well | Contracted responsibility matrix, budget/schedule/quality deliverables and acceptance criteria achieved; not project economic success promised by default |
| How long or cycle | Declared start/end dates and project phases; separately stated finite handover/support/retention obligations |
| reference_flow_link | managed_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted nonconstruction project management engagement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | project category and construction exclusion rationale; functions and phases; responsibility matrix; own-staff and subcontract control boundaries; provider and geography; budget schedule quality acceptance criteria; start end and observation period; original accepted cohort Q; final failure rework idle attribution; finite follow-up and retention due dates; original asset and stock histories; supplier S and included boundary; actual pending and unknown routes |

Declare every qualifier when constructing a data package. Count property/unit support does not establish this management service identity; the reference product-flow UUID is unverified and remains blank.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | managed_service | Number of items | Item(s) | Original homogeneous accepted cohort Q must be finite positive; divide assigned amounts by original Q once, with output exactly1 Item(s). Hours, budget and client project output do not replace engagement count. |
| electricity_energy | electricity; follow_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Preserve metered kWh; convert1kWh=3.6MJ; electricity identity alone does not establish supply technology. |
| supplier_units | all inventory rows | Row-native property | as specified per row | Only eligible upstream product/service inputs use compatible supplier S; mass, heat, activity hours and manufactured item-equivalents cannot exchange identities merely through unit compatibility. |

## 5. System Boundary

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_responsibility | foreground system | Include the management provider’s attributable preparation, coordination, procurement administration, schedule and budget tracking, subcontract supervision, inspections, office administration, failed attempts, rework, mobilization, travel, computing, purchased support and finite contractual close-out. Include actually managed staffing resources under documented control/supply boundaries; salaries are not physical exchanges. Client project equipment, products, construction and operation do not enter merely because the service coordinates them. Distinguish purchasing management from buying the client’s whole project inventory. Cite unsd-cpc3-2025 and disclose exclusions under ghg-product-2011. | `unsd-cpc3-2025`; `ghg-product-2011` |
| boundary_inputs | foreground system | Upstream suppliers must match geography, period, technology, reference quantity S and included stages. Define S finite and positive in the input’s native unit. Expand only eligible upstream product/service INPUTS as q_native/S times the compatible supplier inventory, after allocation and before dividing once by original accepted cohort Q. Supplier reference S is not Q and not a carried environmental vector. Direct elementary emissions, waste generation outputs, physical transfers and the reference output make zero supplier calls. Already-expanded vectors are posted directly once. Electricity identity does not establish a regional supply mix or emission factor. |  |
| boundary_extension | foreground system | The cards are a starting inventory. Screen every site and subcontract boundary for actual purchased heat, supplied water, travel modes, accommodation, fuels, refrigerants, printing chemicals, equipment, communications, records retention and distinct wastes. Add one specific card and a process-owned protocol for each actual missing exchange; an unknown route is a disclosed gap, never zero. No default chemical composition, emission factor, life, recovery yield, avoided burden or significance cut-off is prescribed. Specific non-CO2 emissions require species-specific measurements or a justified model. | `ghg-product-2011` |
| boundary_events | foreground system | Internal finite follow-up and records-retention duties are a nonexchange event register with original contract, cohort Q, due date, scope, performing process/resources and version. They are not purchased sessions, durable lifetime fractions or a new service output. Future forecasts remain separately identified pending scenarios. Actual resources replace their matched forecast once, or post one versioned actual-minus-forecast delta; no addition of full actual over a retained full forecast. Actual management resources must still be collected when staff are internal. |  |
| boundary_waste | foreground system | Separate waste generation, on-site stock, dispatch, receipt, actual completed treatment, pending treatment and scenario amounts with dated paired transfer IDs. Original generating responsibility and Q follow stored waste across periods; treatment in a later period is not allocated to that period’s unrelated service outputs. Receipt is custody, not completion. Actual treatment is a separate compatible route input and replaces a matched scenario once. No generic lifetime waste obligation is assigned by asset amortization. Finite contractual treatment duties attach to original events/cohorts. |  |

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual client mandate and existing resource/asset/stock histories; no assumed burden-free office |
| starting_condition_role | service_production_start |
| product_classification_scope | CPC3.0:83190, with actual functions/phases and explicit83330 exclusion |
| recursive_input_rule | Keep same-category purchased service input explicit with its own scope and supplier; prevent circular supplier expansion and duplicated own resources |
| upstream_dataset_requirement | Compatible supplier per native reference S and included stages; otherwise disclose unavailable coverage |
| disclosure | Original Q; responsibility and cohort matrix; drivers; source scope; exclusions; unknown UUIDs/routes; actual versus scenario and prospective revisions |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_manage | Project resource coordination and management delivery | required | Always for actual contracted phases and functions | foreground process | per reference flow after original-cohort Q attribution |
| p_followup | Finite internal close-out and records duties | conditional | When the contract creates finite attributable events | foreground process | per reference flow after original-cohort Q attribution |
| p_paper_end | Generated paper treatment settlement | conditional | When paper waste is actually generated; pending and actual remain distinct | foreground process | per reference flow after original-cohort Q attribution |
| p_retire | Reusable laptop retirement settlement | conditional | When an attributable asset is actually retired, with original history | foreground process | per reference flow after original-cohort Q attribution |

### Process: Project resource coordination and management delivery (`p_manage`)

#### Inputs

##### Product flows

###### Alternating current (`electricity`)

Actual provider office, site inspections and coordination equipment electricity; subtract supplier-included electricity.

Mandatory quantity derivation and state restrictions: 3.6 times attributable metered kWh / Q; apply normalize_once and compatible_supplier.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity)
  - Upper: max(H_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased nonconstruction project scheduling support service (`schedule_support`)

Only actual purchased scheduling task with deliverables; internal staff are an activity register, not this purchased input.

Mandatory quantity derivation and state restrictions: Verified attributable delivered support h / Q; compatible_supplier uses supplier reference in delivered h.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Purchased nonconstruction project scheduling support service
- Flow property / unit: Time / h
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_schedule_support`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_schedule_support)
  - Upper: max(H_schedule_support)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for schedule_support
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Virtual CPU computing service (`cloud_compute`)

Actual remote project management computing; storage and network services not included in supplier must get their own specific cards.

Mandatory quantity derivation and state restrictions: Attributable billed vCPU*h / Q; require compatible_supplier configuration and S.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Virtual CPU computing service
- Flow property / unit: Activity / vCPU*h
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_cloud_compute`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud_compute)
  - Upper: max(H_cloud_compute)
  - Unit: vCPU*h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud_compute
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated woodfree printing paper (`paper`)

Actual project records; woodfree denotes chemical-pulp-based grade, not an assumed zero mechanical-pulp composition.

Mandatory quantity derivation and state restrictions: Eligible used plus irreversible lost kg / Q under allocation_stock; compatible_supplier only for unexpanded portions.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Uncoated woodfree printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper)
  - Upper: max(H_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Black electrophotographic printing toner (`toner`)

Actual laser printing with exact formulation and cartridge boundary; do not combine cartridge manufacture with toner mass.

Mandatory quantity derivation and state restrictions: Actual eligible toner draw and irreversible stock loss kg / Q; apply allocation_stock and compatible_supplier.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Black electrophotographic printing toner
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_toner`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_toner)
  - Upper: max(H_toner)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for toner
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Laptop computer manufacture (`laptop_manufacture`)

Actual reusable laptop; physical asset use is not purchase of one new machine each project.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Laptop computer manufacture
- Flow property / unit: Number of items / Item(s)
- Amount rule: Native-eligible asset draw x in item-equivalents / Q under allocation_assets; supplier call only for its unexpanded manufacture stage.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_laptop_manufacture`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_laptop_manufacture)
  - Upper: max(H_laptop_manufacture)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for laptop_manufacture
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Passenger transport by intercity electric rail (`rail_travel`)

Actual management travel; cancelled tickets alone do not demonstrate transport.

Mandatory quantity derivation and state restrictions: Actual attributable passenger*km / Q; compatible_supplier matches route and class.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Passenger transport by intercity electric rail
- Flow property / unit: Transport work / passenger*km
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_rail_travel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_rail_travel)
  - Upper: max(H_rail_travel)
  - Unit: passenger*km
  - Basis: Per reference flow, independently screened by qa_matched_records for rail_travel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Municipal drinking-quality tap water (`tap_water`)

Actual office water of this supplied grade; wastewater is not included unless supplier boundary proves it.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Municipal drinking-quality tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable supplied m3 / Q with matching supplier boundary.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_tap_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_tap_water)
  - Upper: max(H_tap_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for tap_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased district hot-water heat (`district_heat`)

Actual district hot-water heating; not steam or a service-hour activity.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Purchased district hot-water heat
- Flow property / unit: Energy / MJ
- Amount rule: Attributable delivered thermal MJ / Q; preserve supplier delivery/loss boundary.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_district_heat`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_district_heat)
  - Upper: max(H_district_heat)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for district_heat
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted nonconstruction project management engagement (`managed_service`)

Final reference output, never an upstream supplier input.

Reference-output qualifications: Exactly 1 Item(s) per reference flow; cp_managed_service establishes original Q and homogeneous accepted engagement scope.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Accepted nonconstruction project management engagement
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_managed_service`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Waste uncoated woodfree printing paper (`paper_waste`)

Actual spent records and paper loss with evidenced solid-waste fate.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Waste uncoated woodfree printing paper
- Flow property / unit: Mass / kg
- Amount rule: Measured generated kg / Q; generation output makes zero supplier calls; link original cohort to actual treatment.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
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

###### Waste black printing toner (`toner_waste`)

Actual collected toner residue; unknown powder loss is a fate gap, not an assumed air emission.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Waste black printing toner
- Flow property / unit: Mass / kg
- Amount rule: Measured generated waste toner kg / Q; no supplier expansion; downstream treatment unresolved until exact operator route is added.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_toner_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_toner_waste)
  - Upper: max(H_toner_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for toner_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Finite internal close-out and records duties (`p_followup`)

#### Inputs

##### Product flows

###### Alternating current (`follow_electricity`)

Only actual internal correction, handover or finite records retention; register other performing resources as specific cards when present.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value / MJ
- Amount rule: Actual internal finite follow-up kWh times3.6 / original Q; replace matched forecast once under boundary_events.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_follow_electricity`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_follow_electricity)
  - Upper: max(H_follow_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for follow_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Generated paper treatment settlement (`p_paper_end`)

#### Inputs

##### Product flows

###### Hydropulping treatment of sorted waste uncoated woodfree paper (`paper_pulping`)

Only documented hydropulping route: sorted paper at pulper inlet through pulping/screening and dewatering to pulp, rejects and wastewater at operator exits; upstream collection/transport and downstream residues/water treatment included only if explicitly matched.

Mandatory quantity derivation and state restrictions: Actually completed eligible input kg / original generating Q; compatible_supplier reference S must be completed-input kg, not merely received kg.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Hydropulping treatment of sorted waste uncoated woodfree paper
- Flow property / unit: Mass of completed input / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper_pulping`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_pulping)
  - Upper: max(H_paper_pulping)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_pulping
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Reusable laptop retirement settlement (`p_retire`)

#### Inputs

##### Product flows

###### Manual dismantling treatment of waste laptop computers (`laptop_dismantling`)

Documented route from complete waste laptop inlet through safe isolation and removal of lithium-ion battery and manual segregation to battery, board, metal and plastic exits; downstream refining/battery treatment not assumed. No default mass yields.

Mandatory quantity derivation and state restrictions: Actually completed laptop input kg / original responsible Q; compatible_supplier requires completed-input S.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Manual dismantling treatment of waste laptop computers
- Flow property / unit: Mass of completed input / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_laptop_dismantling`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_laptop_dismantling)
  - Upper: max(H_laptop_dismantling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for laptop_dismantling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Waste laptop computer containing a lithium-ion battery (`laptop_waste`)

Actual retirement only; no assumed lifetime mass per machine.

Complete collection and normalization conditions: per reference flow; attributed to original accepted cohort Q

- Selected flow: Waste laptop computer containing a lithium-ion battery
- Flow property / unit: Mass / kg
- Amount rule: Actual discarded equipment kg / original responsible cohort Q; physical output is nonexpandable manufacture.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_laptop_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_laptop_waste)
  - Upper: max(H_laptop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for laptop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_pools | all attributable resources | Subdivide and directly assign measured resources first. For every positive residual shared pool use finite nonnegative causal drivers a_i for all beneficiaries, including failed, idle and rework users; A=sum(a_i) must be finite positive, and x_i=x_pool*a_i/A. A known zero pool bypasses division after validating operands; unknown is not zero. A failed/idle intermediate account must reach evidenced final responsible accepted cohorts, or remain an unresolved allocation gap; zero-output accounts are not final sinks. Use justified fallback and sensitivity when physical causality cannot be established; revenue or staff-hours are not automatic universal drivers. General hierarchy: ghg-product-2011; explicit ledger controls here are authored. | `ghg-product-2011` |
| allocation_assets | all attributable resources | For every reusable asset and manufacture stage retain original physical N0, finalized physical manufacture H, native-eligible remaining R, and already-expanded physical manufacture marker N_v linked to finite signed carried environmental vector V. Physical N0,H,R,N_v,C,d are finite nonnegative, 0<=R<=N0; H+R+N_v=N0. Preserve the original expanded-stage vector E0=historical finalized vector+V separately; its finite components may be signed. Each manufacture portion is mutually exclusively finalized, unexpanded native-eligible, or already expanded and carried. Validate histories and invalid operands first. For native R>0 require finite C>0, 0<=d<=C, draw x=R*d/C, then R_next=R-x and C_next=C-d. R=0 has zero draw without 0/0. C=0 with R>0 blocks draw pending evidenced prospective capacity revision or retirement settlement. Draws include all beneficiaries; no reset on resale or project change. A revision changes future capacity only and conserves remaining burden and historical postings. For a nonzero carried vector, use its own finite positive remaining capacity C_v and finite0<=d_v<=C_v; C_v=0 with nonzero V blocks draw until an evidenced prospective revision or retirement settlement. Validate physical markers and finite signed components first; a zero vector contributes zero without division. A carried vector draw V*d_v/C_v is posted directly, never expanded again; move its proportional N_v marker to H and conserve the vector components, without turning N_v back into eligible R. Retirement assigns residual manufacture to evidenced responsible historical cohorts, never drops it or invents a last-project obligation. Physical transfer of already posted/carried manufacture is nonexpandable. Actual retirement treatment is distinct from manufacture. |  |
| allocation_stock | all attributable resources | Stock balance is opening + actual receipts = used + irreversible loss + returns/transfers + closing for each material and batch. Preserve manufacture status by portion: previously posted use/loss makes no manufacture call; unexpanded eligible use and irreversible unused loss call the matched supplier once; carried vector portions are posted once directly. Irreversible loss remains a burden even when never used; physical fate is separate and loss is not automatically air. Recovered material never acquires new virgin manufacture. No credit is inferred for waste or recycling. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_electricity | p_manage | electricity | traceable foreground ledger | meter ID; start/end readings; interval; kWh; equipment/site; direct contracts; shared pool; all drivers; supplier inclusions; original Q | Use calibrated electricity submeter; reconcile utility invoice. A power-time alternative records measured W and h per state, integrates W*h/1000 kWh and multiplies3.6; do not use rated W as actual power. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | kWh; MJ | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_schedule_support | p_manage | schedule_support | traceable foreground ledger | purchase order; task; provider; delivered h; acceptance; staff/control boundary; supplier reference S; included resources; original Q | Reconcile accepted subcontract work logs with invoice and responsibility matrix; exclude own duplicated labour/resource records. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | h | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_cloud_compute | p_manage | cloud_compute | traceable foreground ledger | tenant; job; virtual CPU count; start/end timestamps; active duration; CPU architecture; memory GiB; storage included/excluded; region; supplier S; original Q | Export supplier usage ledger and job trace; multiply concurrent virtual CPUs by actual hours; reconcile included electricity/hardware to prevent duplicated local calls. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | vCPU*h | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_paper | p_manage | paper | traceable foreground ledger | batch; chemical-pulp grade; supplier composition evidence; opening; receipts; used; irreversible loss; returns; closing kg; manufacture status per portion; carried vector; destination; original Q | Weigh stock movements on calibrated scale; reconcile paper sheets to measured grammage and size when using count conversion; track previous postings and actual waste destinations. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | kg | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_toner | p_manage | toner | traceable foreground ledger | toner formulation; safety data sheet; cartridge inclusion; opening/receipt/use/loss/return/closing kg; previous manufacture postings; recovered kg; waste route; original Q | Weigh replenishment and remaining powder on calibrated scale with tare correction; reconcile purchasing, cartridge return and recovery records; add separate cartridge card if actual. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | kg | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_laptop_manufacture | p_manage | laptop_manufacture | traceable foreground ledger | asset/serial; model; CPU; memory; storage; screen; battery; included charger; original N0; stage; finalized physical H; native-eligible R; expanded physical N_v; original stage E0; finalized vector history; carried V; remaining capacity C in equipment h; all user draws d; revisions; retirement recipients; original Q | Read asset acquisition and original manufacture ledger, verify configuration against supplier; measure use logs for every project including idle/rework; retain each prospective revision and retirement residual settlement. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | Item(s); equipment h | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_rail_travel | p_manage | rail_travel | traceable foreground ledger | traveller; project purpose; journey date; route; electric rail mode; class; actual passengers; distance km; shared-trip allocation; cancellation; supplier S; original Q | Match used tickets with itinerary and route distance; record multi-purpose shares before expansion; add cards for other actual modes and occupied accommodation. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | passenger*km | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_tap_water | p_manage | tap_water | traceable foreground ledger | water meter; grade; opening/closing m3; period; direct uses; all beneficiary drivers; supplier included stages; discharge fate; original Q | Read calibrated water meter and supplier water-quality/invoice records; isolate client project consumption and reconcile actual discharge separately. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | m3 | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_district_heat | p_manage | district_heat | traceable foreground ledger | heat meter; delivered MJ; temperatures; calibration; period; shared drivers; distribution losses included; supplier S; original Q | Use calibrated thermal meter/invoice and heat contract; add another specific card if actual heating technology differs. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | MJ | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_managed_service | p_manage | managed_service | traceable foreground ledger | contract; project category; phase coverage; resource coordination responsibility; budget/procurement/scheduling/subcontract/inspection/office duties; provider/own staff; quality criteria; period; accepted IDs; rejected/cancelled IDs; original Q; finite follow-up dates | Reconcile signed scope and responsibility matrix with phase deliverables, budget/schedule/quality registers and acceptance; group only equivalent engagements. Do not count milestones as additional engagements. | Item(s) | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | retain original accepted Q; output1 Item(s) after normalization | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_paper_waste | p_manage | paper_waste | traceable foreground ledger | batch; generating project/cohort Q; generation date; measured kg; storage opening/closing; dispatch/receipt pair IDs; actual completion kg; pending kg; route version | Weigh segregated paper using calibrated scale; reconcile dated custody and completed-treatment certificates separately; retained documents are stock until discarded. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | kg | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_toner_waste | p_manage | toner_waste | traceable foreground ledger | formulation; recovered residue kg; capture location; generating cohort Q; stock; dispatch; receipt; completion; hazardous classification evidence; operator route; unresolved fates | Weigh contained residue with tare correction and verify safety data plus operator acceptance; preserve pending downstream route instead of assuming generic incineration. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | kg | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_follow_electricity | p_followup | follow_electricity | traceable foreground ledger | event ID; original cohort Q; original forecast version and kWh; actual date; staff task log; meter start/end; actual kWh; future pending kWh; replacement/delta ID | Match actual staff follow-up task with calibrated power/energy record; retain actual and pending versions separately; never substitute purchased support units. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | kWh; MJ | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_paper_pulping | p_paper_end | paper_pulping | traceable foreground ledger | generator batch/Q; operator; paper grade; route; dispatch; receipt kg; completed-input kg/date; supplier S; included collection/transport; pulp/reject/wastewater outputs; downstream fate; pending/scenario version | Match batch-specific completed process ticket with operator mass balance and supplier entry/exit boundary; disclose unverified yields/downstream routes; no automatic recycled-product credit. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | kg | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_laptop_waste | p_retire | laptop_waste | traceable foreground ledger | serial; components/battery; calibrated actual kg; original asset/cohort ledger; residual manufacture disposition; generation; storage; dispatch; receipt; completed treatment; pending route | Weigh actual complete retired equipment and reconcile serial/components and original residual ledger; retain operator chain and missing battery downstream route explicitly. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | kg | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |
| cp_laptop_dismantling | p_retire | laptop_dismantling | traceable foreground ledger | serial/batch; generator cohort Q; operator; complete-input kg; received kg; completed kg/date; battery isolation evidence; output fractions/fates; supplier S; stages; pending/scenario version | Reconcile actual dismantling certificate and mass balance to dispatch/receipt; verify included stages; add distinct battery/refining route cards before claiming complete downstream treatment. Mandatory aggregation derivation: assign directly or via allocation_pools to original cohort; normalize once by original Q; preserve applicable stock/asset/event rules | kg | each actual event and period reconciliation | original engagement start/end, event due dates and actual completion; identify pending intervals | this performing process provider, controlled site and matched supplier | per reference flow | retain original record, calibration, configuration, responsibility and version; reconcile duplicated boundary and unknown fates |

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_finite_event | p_followup | internal finite event (nonexchange) | event register | event ID; original contract/Q; finite duty; due date; forecast version; actual staff/task; performing resource rows; actual and pending intervals; replacement ID | verify finite scope from handover/retention clause; link actual task to follow_electricity and other actual added resource cards | event register; not exchange unit | each event and revision | original finite duty through actual settlement | internal process performing the event | retain original Q under boundary_events/event_settlement; replace matched estimate once | signed clause, task/resource evidence, disjoint actual and pending scope |

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_management_activity | p_manage | internal management work (nonexchange) | task and responsibility register | contract/project; phase; budget/accounting/cost control task; procurement task; schedule/operating conditions task; subcontract coordination; inspection/quality task; office task; actual staff; direct task h; failed/rework/idle h; linked performing resource rows; accepted cohort IDs/Q; final responsibility rule | Match actual time logs and budget, procurement, schedule, inspection and handover deliverables with signed responsibility matrix; link each task to actual metered resources and subcontract boundary, without inventing a labour-product input | task h; nonexchange | each task and period | actual preparation, running and completion intervals | provider own-staff and actual controlled site | directly assign resource rows or justified shared pool with all beneficiaries and final failed/idle responsibility; normalize once by original Q | signed matrix, task logs, accepted deliverables and resource linkage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_once | all inventory rows | After original-cohort assignment, q_per_ref=q_cohort/Q with finite original Q>0. Reference output managed_service=1 Item(s). Preserve native unit, scope and original Q; do not divide twice. | q_cohort; Q; cp_managed_service | native amount per reference flow | `ghg-product-2011` |
| compatible_supplier | all inventory rows | Eligible upstream product/service INPUT contribution = q_native/S * I_supplier with matching finite S>0 in native units, allocated before expansion; divide contribution once by original Q. Carried environmental vectors are posted directly. Waste generation, direct elementary emissions and final output have zero supplier calls. Actual treatment uses its own route input. | q_native; S; supplier boundary; original Q | expanded contribution per reference flow |  |
| energy_conversion | electricity; follow_electricity | E_MJ=3.6*E_kWh; alternative E_kWh=sum(W_state*h_state)/1000 with measured power. Subtract supplier-included shares before allocation. | metered kWh; measured W; h; inclusions | MJ |  |
| event_settlement | follow_electricity; paper_pulping; laptop_dismantling | Register event_id, original Q, forecast version, actual completion and remaining pending scope. Replace matched estimate with actual once, or post versioned delta actual-minus-matched-estimate; preserve unmatched pending scenarios separately. Never charge newly produced Q for an old obligation. | event ledger; matched scenario; actual resource record; original Q | settled actual and separately pending vectors |  |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_identity | all inventory rows | Confirm each selected flow and support identity with original object evidence before publication; unresolved service/reference flow, material and route IDs remain blank. Count support establishes units only. Specify supplier native S, all included stages, actual configuration and original Q. | Full supplier specification and signed functional/phase/quality scope; identity evidence |
| quality_completeness | all processes | Inventory every actual attributable resource, physical fate and finite obligation; document absent versus unknown. Missing UUID, toner treatment, wastewater, dismantling fractions and downstream routes remain explicit unverified scope when not resolved. No zero-output allocation sink or unsupported zero is accepted. | Site screen; boundary matrix; custody/completion register; gap log |
| quality_history | stock; assets; waste; events | Retain original histories, versions and responsible cohorts; reconcile nonnegative physical balances separately from finite signed environmental vectors. Test capacity limits and original denominator before zero branches. Treatment actual and pending intervals must be disjoint. | Original ledgers and reconciliation with metered records; revision audit trail |

### Synthetic non-unit example and conservation checks

All numbers in this paragraph are synthetic, not defaults. Original homogeneous accepted management cohort A has Q=4 engagements; another accepted cohort B has Q=2. A shared 100 kWh management pool has direct drivers A=60, B=30 and failed/idle=10; the evidenced responsibility rule assigns the latter 6 to A and4 to B. Final A=66 kWh, B=34 kWh; 100=66+34. A=237.6 MJ; supplier S=18 MJ gives13.2 calls to the compatible inventory, hence3.3 calls per A engagement (B=122.4 MJ,6.8 calls,3.4 per B engagement); supplier calls total20. A laptop manufacture stage has original N0=2 item-equivalents, historical finalized0.4, native-eligible R=1.6 and capacity C=8000 equipment h. A draws2000h and B1000h in that phase: x_A=0.4, x_B=0.2; remaining R=1.0 and C=5000;2=0.4+0.4+0.2+1.0. An evidenced prospective revision changes remaining C to4000 without altering R/history; further A1000h draws0.25 and B1000h draws0.25, leavingR=0.5,C=2000. At actual early retirement the residual0.5 is assigned by recorded historical responsibility A0.3,B0.2, giving final2=historical0.4 + A0.95 + B0.65. A’s new manufacturing share0.95 / supplier S=2 items =0.475 supplier calls, or0.11875 calls per engagement; B0.65 gives0.325 calls total,0.1625 per engagement. Historical0.4 is not called again. A separate already-expanded manufacture cohort has original N0=1, H=0, R=0, N_v=1 and original/carried vector E0=V=(12,-3) over C=600h with draws A200h,B100h gives A(4,-1), B(2,-0.5), remaining(6,-1.5); physical finalized markers are A1/3, B1/6 with remaining N_v=1/2 (1=1/3+1/6+1/2); these signed components conserve V and have zero supplier calls. No fictitious retirement treatment is embedded in manufacture. Paper opening10kg comprises2kg previously posted manufacture and8kg eligible stock; receipts5kg eligible; use6kg (posted2+eligible4), irreversible unused loss1kg eligible, return2kg eligible and closing6kg eligible:15=6+1+2+6. New manufacture call quantity is5kg, not7kg; S=2kg gives2.5 calls, divided by A Q=4 gives0.625. The used6kg and loss1kg are evidenced as solid discarded paper; no air loss is assumed. Of7kg generated,5kg dispatched and received,2kg remains on site; initial completed3kg leaves2kg received-pending plus2kg on-site pending. Hydropulping supplier S=2 completed-input kg gives1.5 actual calls total (0.375 per A engagement); remaining4kg is pending scenario, never actual. Later remaining4kg completes: final7/2=3.5 actual calls total (0.875 per A engagement), replacing the corresponding4kg forecast once, not retaining actual+forecast. Separate downstream reject/wastewater treatment remains an explicit route gap until confirmed. Internal finite handover event for A forecast20kWh includes4kWh actual to date plus16kWh pending; actual is3.6MJ per A engagement and pending14.4MJ. Later the matched16kWh forecast is replaced by18kWh actual: final actual22kWh=79.2MJ,19.8MJ per A engagement, pending0; incremental actual18kWh is16.2MJ per engagement while forecast16kWh (14.4MJ per engagement) is removed, net delta1.8MJ. Using a separately matched electricity supplier with S=18 MJ for this internal event, initial actual14.4 MJ gives0.8 calls total (0.2 per A engagement), and pending57.6 MJ gives3.2 scenario calls total (0.8 per engagement). Final actual79.2 MJ gives4.4 calls total (1.1 per engagement), pending0; the added18 kWh actual gives3.6 calls total and removes the matched3.2 forecast calls once, net0.4 total calls (0.1 per engagement). It is internal staff work using follow_electricity; no purchased session is fabricated. All other rows are zero in this example only with documented absence, not universal defaults.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | complete data package | One accepted equivalent engagement is the output; declaration includes actual preparation/running/completion coverage, functions, providers, staff boundaries, acceptance quality and period. Original Q is finite positive. Reject automatic use of client project budget or area as exchange quantities. |  |
| validate_exchanges | complete data package | Every actual exchange has an atomic specific card, native unit, owned protocol, finite quantity and source/foreground evidence; the final output is fixed1. Verified electricity is generic point-of-use identity only. Add actual missing routes and report unknown IDs/fates as gaps. Non-CO2 species require their own evidence. |  |
| validate_ledgers | complete data package | Reconcile all pools and final responsible beneficiaries; original asset N0, histories, R and V, capacity changes and retirement residual; stock consumed and unused loss; supplier S compatibility; allocation-before-expansion and normalize once. Invalid/unknown physical operands block even a zero branch. Never reexpand posted/carried manufacture or outputs. |  |
| validate_settlement | complete data package | Reconcile generation, custody, completion and pending waste with original Q; actual route entry/exit scope and completed-input supplier basis. Separate internal event register from purchased services, preserve finite original duties and once-only forecast replacement. Manual review and unverified downstream scope prevent claims of complete validation. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Declared foreground management service inventory with original supplier references |
| downstream_use | secondary_dataset; background_dataset when scope compatibility is independently established |
| allowed_use | Scoped service inventory for the declared functions, phase, quality and period; disclose incomplete support and route coverage |
| excluded_use | Construction project management; whole client project footprint; legal or scientific approval; generic service impact factor; complete claim while actual routes or obligations unresolved |
| required_metadata | All reference qualifiers; original Q; supplier S; boundaries and drivers; asset/stock/event histories and actual/pending versions |
| required_quality_disclosure | Identity and source limits; manual review; missing routes; scenario sensitivity; allocation residuals; no assumed default values |
| update_trigger | Change of contract functions/phase/quality, source identity, supplier boundary, asset prospective capacity, actual completion, new waste fate or corrected measurement |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | United Nations Statistics Division, CPC Version3.0 Explanatory Notes,30June2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | PDF413–414,419–421,426: parent/leaf, adjacent and construction management exclusion classification only; no quantities, method factors or current legal approval |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011, PDF30,33,38,44,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service magnitude/duration/quality, boundary disclosure, attribution and allocation hierarchy within GHG scope. Specific ledgers, full asset scope and synthetic examples are authored candidate rules, not source-prescribed requirements or multi-impact sector defaults |
