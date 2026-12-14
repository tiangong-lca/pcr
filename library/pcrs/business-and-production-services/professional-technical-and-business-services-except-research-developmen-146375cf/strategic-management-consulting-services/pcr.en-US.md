---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.strategic-management-consulting-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Strategic management consulting services

## 1. Scope and Applicability

This category covers cross-brand advice, guidance and operational assistance to higher management on business policy, strategy and overall organizational planning, structure and control. It covers policy formulation, decision-making/legal organization, strategic plans, corporate development and restructuring (mergers, acquisitions, joint ventures, alliances, diversification and privatization), defining management information systems, management reports/controls, turnaround plans, management audits, profit improvement and related higher-management matters. These functions can occur singly or together; the examples below do not restrict the category. `un-cpc3-2025` defines scope, not an environmental recipe.

Separate financial management consulting (including transaction valuation/payment/finance), HR, marketing, operations and supply-chain consulting by their actual decision subject, not by consultant brand. IT implementation and outsourced routine business-process execution are separate products; defining an information system for overall strategic control can remain here. Head-office internal strategic management is not automatically a purchased consultancy. Legal/accounting work and the client’s construction, production and whole-enterprise operations are not automatically inputs to this service. For mixed contracts, subdivide and disclose the included strategic component.

| Functional stratum | Declare comparable delivered scope |
| --- | --- |
| Policy, planning and organization | Decision problem; organizational/legal entities; geographic/business-unit coverage; strategic horizon; approved options and decision-control design. |
| Corporate development and restructuring | Transaction/restructuring scope; entities and options assessed; implementation-assistance duties and completion criteria. Financial valuation work is separately bounded. |
| Information and management control | Management-system requirements, reporting/control specification, data coverage, usability and handover tests; distinguish software build/hosting. |
| Turnaround, audit and profit improvement | Diagnosis depth; reviewed processes; action programme and governance; scheduled support and accepted milestones. Client profit is not an inventory denominator. |


## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.strategic-management-consulting-services |
| classification_refs | CPC 3.0 83111 |
| covered_products | Declared strategic consulting assignments in all four functional strata, including advice/guidance/contracted operational assistance. |
| excluded_products | Standalone financial/HR/marketing/operations/supply-chain consulting; routine outsourced process execution; software implementation; internal head-office service; client-wide business outputs. |
| representative_product | One accepted strategy-and-control assignment with declared diagnosis, options, recommended programme, handover and specified assistance; an illustrative configuration only. |
| production_route | Scope agreement → evidence collection/diagnosis → option analysis → advice and guidance → agreed operational assistance → acceptance/handover. Remote, on-site and hybrid routes are distinguished. |
| market_state | Contracted professional service; no universal hours, price, success rate or burden factor. |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the declared strategic-management decision support and contracted operational assistance. |
| How much | One complete accepted assignment for the declared entities, decision questions and deliverable package. Cohort Q counts only assignments with equivalent declared scope and acceptance. |
| How well | Meet documented evidence coverage, analytical review, confidentiality/security, client decision/handover and assistance acceptance criteria; record unresolved limitations. Advice does not guarantee client commercial success. |
| How long or cycle | Declared assignment start/end, strategic horizon and included assistance/follow-up period; all promised duties needed for acceptance must be completed or disclosed as pending. |
| reference_flow_link | strategic_service |


| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Strategic management consulting service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum and objective; deliverable/assistance scope; entities/business units/geography; baseline data and complexity; analysis depth and quality/acceptance criteria; start/end and strategic horizon; remote/on-site route; confidentiality/security; included follow-up and pending duties; Q and equivalence criteria; subcontract/shared-resource boundary; exclusions and uncertainty |


Declare every required qualifier in dataset metadata or equivalent process/reference notes. The service flow UUID is unresolved: count-property support is not evidence of service identity. Hours, fees, enterprise turnover and pages are collection descriptors, not substitutes for accepted function. Comparisons require compatible strata, scope, quality and period, and documented scope/complexity differences; no generic “one engagement” comparison is valid.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_basis | strategic_service | Number of items | Item(s) | Reference output is 1 Item(s); record cohort Q > 0 and normalize attributed totals once by Q. Do not pool unlike scopes or normalize by successful documents. |
| native_units | all inventory rows | Native row property | Declared card unit | Retain native exchange quantities before expansion. Supplier reference R has exactly the same property, unit, configuration and scope as native N. N/R is dimensionless; do not report it as kg or Item(s). |
| energy_conversion | electricity | Net calorific value | MJ | Use measured kWh × 3.6 = MJ; preserve units and supplier delivery boundary; do not convert twice. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Agreed client decision question and available client evidence at assignment intake; client data are information, not the client enterprise inventory. |
| starting_condition_role | Service-production intake; report source evidence origin and any actual attributable collection work. |
| product_classification_scope | Full strategic management consulting category, independent of provider and consulting brand. |
| recursive_input_rule | Separately purchased strategic work remains a product input with its own scope/reference. Link a compatible supplier inventory; do not recursively rebuild or erase it. Unresolved supplier evidence remains a gap. |
| upstream_dataset_requirement | Compatible cradle-to-delivery datasets for actual purchased products/services and equipment shares, preserving their native reference and included stages; no emission vector may masquerade as a service quantity. |
| disclosure | Partial service-production inventory through declared acceptance/support and attributable waste events. Client implementation/enterprise effects are excluded unless a separately justified consequential study is supplied; do not present partial results as whole-enterprise cradle-to-grave impacts. |


| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_delivery | all phases | Include agreed scoping, evidence acquisition, diagnosis, options, advice, workshops, decision support, on-site/remote operational assistance, acceptance, attributable rework and support. Screen actual additional utilities, software/storage/network services, materials and transport; add one specific card and owned protocol for each material exchange not represented below. An exemplar inventory is not a category limit. | un-cpc3-2025; ghg-product-2011 |
| boundary_client | client activity | Include client-furnished facilities, travel or data-collection resources only when causally attributable to delivering this assignment, reconciled against consultant/supplier records. Do not import the client entire enterprise inventory, transaction value, financing or projected future business output. Recommendations receive no automatic avoided-emission or profit credit. | ghg-product-2011 |
| boundary_completion | events and omissions | Separate actual work, scenario estimates and pending duties. Failed proposals, abandoned diagnosis, rework and idle support retain recorded burdens and an explicit causal attribution; they never count as accepted reference outputs. Do not call zero evidence zero impact. Disclose/justify exclusions and uncertainty; no fixed cutoff or default industry factor is introduced. | ghg-product-2011 |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p01 | Scope, evidence collection and diagnosis | required | Actual activities for the declared cohort; cards conditional on occurrence. | Foreground service stage | One accepted assignment; Q cohort ledger |
| p02 | Strategic options and control design | required | Actual activities for the declared cohort; cards conditional on occurrence. | Foreground service stage | One accepted assignment; Q cohort ledger |
| p03 | Guidance, operational assistance and acceptance | required | Actual activities for the declared cohort; cards conditional on occurrence. | Foreground service stage | One accepted assignment; Q cohort ledger |
| p04 | Assignment support and physical resource accounting | required | Actual activities for the declared cohort; cards conditional on occurrence. | Foreground service stage | One accepted assignment; Q cohort ledger |


### Process: Scope, evidence collection and diagnosis (`p01`)

#### Inputs

##### Product flows

###### Subcontracted strategic diagnosis (`subcontract_strategy`)

Only an actual separately procured strategic diagnosis within the assignment. Record its accepted scope; do not also model its provider resources.

Mandatory quantity derivation and state restrictions: Accepted native subcontract quantity attributable to this cohort divided by Q; use calc_supplier.

- Selected flow: Strategic management consulting service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_scope`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_subcontract_strategy)
  - Upper: max(H_subcontract_strategy)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for subcontract_strategy
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Strategic options and control design (`p02`)

#### Inputs

##### Product flows

###### Cloud computation (`cloud_compute`)

When external computation supports analysis or defining a management information system. Class, region, reserved/idle time and included storage/network functions must match the provider reference; separate uncovered services into their own cards.

Mandatory quantity derivation and state restrictions: Attributed measured CPU-hours divided by Q; use calc_supplier with a compatible CPU-hour supplier reference.

- Selected flow: Virtual machine computation service
- Flow property / unit: Processor time / CPU-hour
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_analysis`
- Sources: `ghg-product-2011`

### Process: Guidance, operational assistance and acceptance (`p03`)

#### Outputs

##### Product flows

###### Accepted strategic management assignment (`strategic_service`)

One complete declared assignment provides advice, guidance and the contracted operational assistance. Documents are evidence of delivery, not an additional functional output.

- Selected flow: Strategic management consulting service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_delivery`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Assignment support and physical resource accounting (`p04`)

#### Inputs

##### Product flows

###### Office and controlled-device electricity (`electricity`)

Include analysis, interviews, workshops, implementation support and attributable office support across all phases. Exclude electricity already included in purchased cloud or hotel datasets.

Mandatory quantity derivation and state restrictions: 3.6 times attributed metered kWh divided by Q; apply calc_supplier in MJ.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_resources`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity)
  - Upper: max(H_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Printed working and delivery documents (`office_paper`)

When paper is consumed for the assignment; weigh or convert counted sheets using verified dimensions and grammage. Prior-stock physical withdrawal is not automatically new manufacture.

Mandatory quantity derivation and state restrictions: Only the allocated unposted, unexpanded manufacturing-equivalent paper kg eligible for one compatible supplier expansion under calc_stock, divided by original Q. This Mass/kg card never contains a carried environmental vector. Release any already-expanded carried vector only through the separate coordinate/unit-labelled burden ledger, normalized once by its original Q; F finalized manufacture generates no new upstream amount. Retain physical use/loss kg separately as a nonexpandable memo; missing representation history is unresolved, not zero.

- Selected flow: Uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_stock`
- Sources: `ghg-product-2011`

###### Reusable laptop production share (`laptop_share`)

Include a justified production share of controlled equipment where in scope; use its actual configuration, native inventory and remaining capacity. No default device lifetime, mass or embodied factor is supplied.

Mandatory quantity derivation and state restrictions: Current native laptop production equivalent under calc_asset divided by Q; fractional Item(s) is a burden share, not a physical purchase.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ghg-product-2011`

###### Business rail travel (`rail_travel`)

Include actual assignment journeys, interviews and workshops. Split shared itineraries and record class/traction/geography supported by the supplier; do not invent travel when remote.

Mandatory quantity derivation and state restrictions: Sum attributable passengers times route km divided by Q; calc_supplier uses passenger-km.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghg-product-2011`

###### Business air travel (`air_travel`)

Conditional on actual flights; retain itinerary, cabin, distance method and supplier boundary. Separate any non-CO2 aviation sensitivity from the base inventory with a documented model.

Mandatory quantity derivation and state restrictions: Sum attributable passenger-km divided by Q; use calc_supplier and disclose any distance uplift once.

- Selected flow: Scheduled passenger air transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_air_travel)
  - Upper: max(H_air_travel)
  - Unit: passenger-km
  - Basis: Per reference flow, independently screened by qa_matched_records for air_travel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Assignment accommodation (`hotel_stay`)

Only actual assignment stays; distinguish room-night from guest-night and prevent separate electricity/water charges already included in the accommodation supplier boundary.

- Selected flow: Hotel room accommodation service
- Flow property / unit: Room time / room-night
- Amount rule: Attributed occupied room-nights divided by Q; compatible room-night reference required.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_travel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hotel_stay)
  - Upper: max(H_hotel_stay)
  - Unit: room-night
  - Basis: Per reference flow, independently screened by qa_matched_records for hotel_stay
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Supplied office water (`tap_water`)

When supplied to the included office/workshop. Meter supplied water; do not use net consumption as the purchased quantity.

- Selected flow: Tap water
- Flow property / unit: Mass / kg
- Amount rule: Attributed supplied kg divided by Q; documented density converts measured volume.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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

#### Outputs

##### Waste flows

###### Office wastewater transfer (`office_wastewater`)

Only actual sanitary wastewater generated within the boundary. Record destination, receipt and actual treatment completion separately; supplied-water kg is not assumed equal to discharge.

Mandatory quantity derivation and state restrictions: Attributed generated wastewater kg divided by original generating Q; apply calc_waste.

- Selected flow: Domestic wastewater
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_wastewater)
  - Upper: max(H_office_wastewater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for office_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Discarded office paper (`paper_waste`)

Separate confidential shredding, storage, dispatch, receipt and completed recycling/incineration/landfill events as evidenced. No route is universally prescribed and no avoided-production credit is automatic.

Mandatory quantity derivation and state restrictions: Actual generated kg divided by original generating Q; reconcile stock and use under calc_waste.

- Selected flow: Waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Retired laptop transfer (`laptop_waste`)

Conditional on an actual retirement event; record physical units independently of the fractional manufacturing share. Lifetime manufacturing residual is settled under calc_asset; current waste-service burden is a separate event.

Mandatory quantity derivation and state restrictions: Physical retired Item(s) assigned to their documented beneficiaries divided by original generating Q; calc_waste.

- Selected flow: Waste laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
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

###### Actual refrigerant release (`r134a_air`)

Only where actual R134a equipment is included. Distinguish charge purchased, recovery, contained stock and atmospheric loss; this card represents only loss to air, with no supplier reference.

Mandatory quantity derivation and state restrictions: Species-specific measured leak kg or reconciled R134a mass balance allocated to the cohort, divided by Q; calc_release.

- Selected flow: 1,1,1,2-Tetrafluoroethane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_release`
- Sources: `ghg-product-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_subdivide | joint assignments and mixed contracts | Separate deliverables/resources first. A report, workshop and support milestone within one accepted assignment are not three co-products. For unavoidable common resources, use measured causal drivers (device time, room occupancy time, trip purpose or verified work effort) with a complete beneficiary register; explain suitability for each resource. Fees are no default physical driver. | ghg-product-2011 |
| allocation_conserve | native shared quantities | For each interval allocate native N_total using shares a_j whose sum including other clients, nonstrategic work, failed/unfinished work and idle support is 1. Record direct attribution and unallocated residual; never silently rescale only successful tasks. Allocation precedes supplier expansion and Q normalization. A later overhead assignment must preserve the pool and show its own causal rule. | ghg-product-2011 |
| allocation_assets | equipment | Use calc_asset only with actual native original/history/remaining quantities and justified remaining technical capacity. Future capacity revisions apply prospectively to the unchanged remaining burden, never rewrite historical postings or reload full original production. Retired assets have zero future use capacity and settle residual once to documented beneficiaries. Current waste operations do not acquire a fictitious lifetime amortization. | ghg-product-2011 |


## 8. Foreground Data Collection, Calculation, and Quality Rules

The following are authored collection methods for this candidate category. Public sources support category and general attribution principles only; they do not establish observed consulting intensities, default lifetimes, release factors or empirical ranges. A concrete dataset must supply the records and evidence.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_scope | p01 | subcontract_strategy | Contract and intake ledger | assignment/cohort id; functional stratum; Q; entities; decision questions; coverage/complexity; acceptance specification; subcontract native N; unit; supplier reference R; provider scope; failed/abandoned tasks; staff effort; evidence provenance | Read signed scope and change orders; reconcile task/time/subcontract records against actual diagnosis delivered. Log client collection resources and excluded work. Mandatory aggregation derivation: Separate scope classes; attribute compatible native N then divide by Q once; preserve nonaccepted work ledger. | Item(s); staff-hour | Each task/change | Full cohort intake and diagnosis | Consultant, client and subcontract sites | per reference flow | Signed scope; source register; task/time records; subcontract acceptance and invoices |
| cp_analysis | p02 | cloud_compute | Analytical job and supplier ledger | task/job id; option/model/version; MIS definition boundary; region/configuration; actual/reserved/idle CPU-hours; allocation shares/all beneficiaries; native N; supplier R/unit/vector included services; storage/network coverage; data quality | Reconcile computation logs, analysis register and supplier bill/reference; distinguish client routine IT operation from consulting analysis. Mandatory aggregation derivation: Deduplicate tasks and included supplier functions; allocate native CPU-hours, expand compatible supplier vector and divide by Q once. | CPU-hour; staff-hour | Each job and billing interval | Complete analysis including rejected options/rework | Controlled and purchased computation | per reference flow | Job logs; reviewed models; provider reference and scope |
| cp_delivery | p03 | strategic_service | Milestone and acceptance ledger | assignment id; deliverables; advice/guidance records; operational-assistance duties; actual staff effort; dates; support/follow-up duration; quality tests; client signoff; pending/failed/rework status; Q; original cohort link | Inspect actual reports/decision logs, workshop attendance, assistance records and signed acceptance. Q includes only complete equivalent assignments; pending contractual duties are not erased. | Item(s); staff-hour; day | Each milestone/acceptance | Intake through agreed assistance end | Client and consultant delivery locations | Q accepted assignments / Q = 1 Item(s) per reference flow; allocate rework/failed effort with recorded causal rule, not extra output. | Acceptance, change orders, quality review and pending-duty register |
| cp_resources | p04 | electricity; tap_water | Meter and occupancy ledger | meter/site/date; opening/closing/readings; supplied kWh and water kg/volume/density; complete beneficiaries and causal shares; native N/unit; supplier R/unit/scope/vector; overlap with hotel/cloud; extra utility screen | Read meters/invoices and occupancy/device logs; remove separately metered loads before allocating residual; reconcile supplied water separately from discharge and consumption. Mandatory aggregation derivation: Reconcile direct + allocated + other/residual = total; convert kWh to MJ; retain native N and expand using R then divide by Q once. | kWh; MJ; kg; m3 | Meter interval/month | All assignment and shared-support periods | Included offices, remote work and workshop sites | per reference flow | Bills; calibration; readings; allocation register; supplier boundary |
| cp_travel | p04 | rail_travel; air_travel; hotel_stay | Journey and lodging ledger | person/trip/purpose; assignment id; dates; mode; route km; passenger count; cabin; distance method/uplift; room/guest nights; shared itinerary shares; native N/unit; supplier R/scope; cancellations | Use tickets, route records and hotel folios; reconcile employer/client reimbursement to avoid duplicates. Attribute actual cancellations and failed travel when burdens occurred. Mandatory aggregation derivation: Sum compatible native mode-specific quantities; allocate shared purpose before expansion; divide by Q once. | passenger-km; room-night | Each journey/stay | Full cohort travel period | All relevant origin/destination regions | per reference flow | Tickets; route calculation; folios; supplier references and inclusion map |
| cp_assets | p04 | laptop_share | Asset native-burden and capacity ledger | asset/configuration id; original native N0 Item(s); supplier R Item(s) and vector b; historical-posted native H_N/vector H_b; remaining native L_N/vector L_b; original capacity C0; consumed history; current remaining capacity C; all beneficiary device-hours including failed/idle; current native n_j; post-close balance; prospective revisions; retirement date/residual/beneficiaries | Reconcile procurement/configuration and prior posting records to use logs and evidence for remaining useful capacity; report unknown history/capacity as a gap. Physical custody and native manufacturing equivalents are separate. Mandatory aggregation derivation: Apply calc_asset to unchanged remaining balance; record native and vector equations per interval before Q normalization. | Item(s); device-hour; vector components | Each interval and revision/retirement | Original acquisition through closure | All equipment beneficiaries, not only the studied tasks | per reference flow | Asset register; supplier scope/R; historical ledger; usage/capacity rationale; retirement records |
| cp_stock | p04 | office_paper | Paper physical and carried-burden ledger | lot id; opening stock; purchases; withdrawal/use; unused irreversible loss; return; closing stock in kg; sheet dimensions/grammage or weights; original N0 kg and supplier R kg/vector; historical posted quantity/vector; remaining unposted quantity/vector; exclusive F/N/V state by supplier-stage/lot portion; native expansion eligibility; separate carried-vector ledger with coordinate units and immutable posting key; original recipient/Q; attribution to all beneficiaries | Reconcile store counts/weights and issuance with invoices and earlier posting ledger. Paper unused but irreversibly damaged/discarded is a loss, not an omitted manufacturing share. Mandatory aggregation derivation: Physical opening + purchases = used + irreversible loss + closing, net of returns/transfers; apply calc_stock once to unposted balance. | kg; vector components | Each lot withdrawal/loss and close | Cohort plus inherited stock history | Included stores/users | per reference flow | Weighing/counts; purchasing/issuance; historical burden records |
| cp_waste | p04 | office_wastewater; paper_waste; laptop_waste | Waste custody and event ledger | stream/lot id; physical kg or Item(s); generating assignment and original Q; opening stored waste; generation; closing storage; dispatch; destination/technology; receiver receipt; actual completion/certificate; pending/scenario id/version; prior actual/scenario postings; treatment native service N/R/unit and covered stages; overlap; retrospective delta link; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh/count and reconcile custody; distinguish delivery to a receiver from actual treatment. Use operator evidence for actual chemistry/technology; link each waste output to one downstream treatment record, never both duplicate service expansion and full treatment. Mandatory aggregation derivation: Apply calc_waste with original Q; prior stored waste is not reassigned to current outputs; no invented future lifetime obligation. For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg; Item(s); treatment-reference units | Generation, dispatch, receipt, completion and update | Current and inherited waste events | Generating site through evidenced receiver/route | per reference flow | Manifests; weights/counts; receipts; treatment certificates; versioned settlement |
| cp_release | p04 | r134a_air | Species and compartment release ledger | equipment/species id; opening charge; additions; recovery/removal; closing contained charge; transfer; direct leak measurement; kg; uncertainty; interval; causal allocation/all beneficiaries; air compartment; procurement overlap | Use technician mass records or calibrated species-specific leak measurements; reconcile contained and transferred R134a. If equipment uses another refrigerant, author its separate exact-species card, not this one. Mandatory aggregation derivation: Apply calc_release and assign only direct emitted species mass; no supplier expansion or CO2 proxy. | kg | Each charge/service/leak interval | All included equipment intervals | Included equipment and air compartment | per reference flow | Technician records; scales; direct readings; species/compartment identity |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_supplier | subcontract_strategy; cloud_compute; electricity; rail_travel; air_travel; hotel_stay; tap_water | For compatible native N and supplier reference R > 0, allocate native n_j first, then B_j = (n_j/R) × b_R; result = B_j/Q. Retain n_j/Q in the inventory, R and b_R in the linked supplier record. Never divide b_R twice, multiply an already expanded vector by R, or expand a direct emission, waste custody or reference output as a purchased supplier service. | n_j; R; b_R; Q; relevant collection protocol | native exchange and expanded vector per reference flow | ghg-product-2011 |
| calc_asset | laptop_share | N0 = H_N + L_N and original vector B0 = H_b + L_b. For an interval with justified remaining capacity C > 0, current n_j = L_N × u_j/C and vector B_j = L_b × u_j/C; sum all used/idle beneficiary capacities plus future remaining capacity = C. Update balances by subtracting all interval postings. Compatible native expansion uses n_j/R × b_R only when it equals the carried-vector method; choose one method. At retirement future capacity = 0, post remaining native/vector once to documented past/current beneficiaries; do not allocate it to imaginary future tasks. Then divide the studied share by Q once. | N0; H_N; L_N; H_b; L_b; C; u_j; R; b_R; Q; cp_assets | current native manufacturing share and conserved vector | ghg-product-2011 |
| calc_stock | office_paper | Allocate the remaining unposted manufacturing burden to documented used and irreversibly lost stock, conserving original = historical posted + current posted + remaining separately for each native quantity and environmental coordinate. Partition each supplier-stage/lot portion into exclusive F finalized manufacture, N unposted and unexpanded native manufacturing equivalent, or V unposted already-expanded carried vector, with source, units, original recipient/Q and immutable posting key. Only attributed N paper kg enter office_paper for one compatible supplier expansion. Attributed V coordinates are released directly through a separate coordinate/unit-labelled burden ledger, never through the Mass/kg product card and never expanded again; F generates no new upstream amount. Physical withdrawal/loss kg remain a separate nonexpandable memo in every state. Include irreversible unused loss and reconcile waste custody. Unknown history/representation remains unresolved. Normalize each eligible N amount or separate V coordinate by original Q once. | physical stock; historical posted; remaining carried quantity/vector; Q; cp_stock | eligible native manufacturing kg per reference flow; separate carried-vector coordinates per original reference flow | ghg-product-2011 |
| calc_waste | office_wastewater; paper_waste; laptop_waste |  Link compatible treatment native N/R to an evidenced actual downstream operation once and retain original generating Q. Pending events have no claimed completion. A declared scenario remains separately labelled; on actual evidence replace it or post one versioned actual-minus-prior delta, not scenario plus full actual. Current treatment receives no unsupported lifetime capacity share; later costs or settlement do not change the generating Q. For each original waste lot keep its generating cohort and original finite positive Q, one common interval [t0,t1) and a declared compatible material/moisture/input basis. G_store, T_transit and O_pending are mutually exclusive generator, transit and operator-pending states. Reconcile G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G; T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T; O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O. Every direct transfer, rejection, return and pre-completion loss has dated event IDs and an explicit direction: an operator return via transit is O other_out/T other_in, then T return_received_G/G return_received_G. A direct operator-to-generator return uses O other_out/G other_in instead; direct generator-to-operator delivery uses G other_out/O other_in. A dedicated dispatch, receipt or return_received_G event is never repeated in other_in/other_out. Split other_out into paired internal transfers, actual boundary exits and independently evidenced pre-completion losses with specific fate and continuing responsibility. Cancel paired internal legs only once before summing: total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss. Gross repeated dispatch/receipt is not new generation or completion. Stocks and actual flows are finite nonnegative; retain signed unexplained residuals as blocking gaps, not inferred air, completed input or balancing quantities. completed_input is actual original input whose specifically named operation completed, not receipt, pretreatment loss or recovered-product yield. If partial processing changes physical composition, keep O_pending in evidenced original-input status equivalents including unfinished process portions, separately from measured physical stocks; an unresolved conversion blocks reconciliation. Separately reconcile the actual treatment process: physical opening stock+actual feed+auxiliary water+each other material input=physical closing stock+products+residues+species-specific releases/losses, on matched mass/constituent/moisture bases; energy retains its own units. Process feed can differ from completed input during the interval. Treatment products, residues and releases are not additional pre-completion losses or second deductions from pending status, and supplier-covered releases are not posted twice. Omitting openings requires an evidenced zero-opening lot origin over the whole cumulative interval; simple forward-only equations additionally require no reverse/other flows. Retain original Q through custody, scenario replacement and any transferred follow-on duties; successive downstream stages cannot multiply completion of the same named operation. | custody events; matched completion; prior postings; original Q; cp_waste; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | physical waste and once-only downstream treatment attribution | ghg-product-2011 |
| calc_release | r134a_air | R134a loss = opening contained mass + additions - recovered/removed/transferred mass - closing contained mass, after reconciling all species-specific records; alternatively use compatible direct measured leak mass without adding it twice. Investigate negative/nonclosing balance. Allocate emitted kg before dividing by Q; no CO2 carbon-content formula or supplier reference applies. | contained charge; additions; recovery; closing charge; Q; cp_release | R134a kg to air per reference flow | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |


### Synthetic conservation example

The following numbers demonstrate arithmetic only, not industry defaults. Let Q = 2 equivalent accepted assignments. A shared interval uses 1,200 MJ of electricity: studied cohort 600, other accepted work 300, failed/unfinished work 180, idle support 120 MJ, summing to 1,200. For supplier R = 10 MJ and vector b_R, the studied cohort vector is 60 b_R; per reference flow native electricity is 300 MJ and expanded result 30 b_R. The supplier ratio is dimensionless and the reference output remains 1 Item(s).

For a laptop pool, original N0 = 2 Item(s), original supplier R = 4 Item(s), so B0 = 0.5 b_R. Original capacity 8,000 device-hours; historical 2,000 hours have posted H_N = 0.5 Item(s) and H_b = 0.125 b_R. Remaining L_N = 1.5 Item(s), L_b = 0.375 b_R and C = 6,000 device-hours. This interval assigns 2,000 hours to the studied cohort, 2,000 to other work, 1,000 to failed work and 1,000 idle: respective native shares 0.5, 0.5, 0.25, 0.25 Item(s), total 1.5, and vectors 0.125, 0.125, 0.0625, 0.0625 b_R, total 0.375. Closing capacity/native/vector balance is zero; retirement leaves no future share. Historical plus current native = 2 and vectors = 0.5 b_R. The studied per-reference share is 0.25 Item(s), or 0.0625 b_R using R = 4, not a new physical laptop purchase.

For paper, opening physical stock 10 kg plus purchases 2 = use 5 + irreversible unused loss 1 + closing 6 kg. Of the opening 10 kg, 4 kg was already posted; 6 kg carried unposted burden. The 5 kg used comprises 3 previously posted + 2 carried kg; the loss is 1 carried kg. Current manufacture-equivalent posting is 3 kg (2 used + 1 lost), closing unposted quantity 5 kg (3 inherited + 2 new), and historical 4 + current 3 + remaining 5 = total original 12 kg. No repeat manufacture is posted for the 3 previously posted kg. This native variant classifies the unposted inherited 6 kg and new 2 kg as N unexpanded manufacturing equivalents with compatible supplier evidence: office_paper contains 3/Q = 1.5 kg per reference flow. In the alternative V already-expanded representation for those same portions, the 3 kg equivalent and physical use/loss are nonexpandable memos, office_paper has no additional native manufacture amount for V, and only the tracked carried-vector coordinates for the 2 used plus 1 lost kg release once in the separate ledger. Never post both alternatives for the same portion. If all 6 kg use/loss becomes waste, opening stored waste 1 + generated 6 = dispatched 4 + closing stored 3 kg. Receiver receipt 4 kg includes historical 1 and current 3; completed treatment 2 kg includes historical 1 and current 1, leaving 2 received kg pending. The historical 1 kg keeps its old Q = 4; current waste retains Q = 2, so current completed treatment is 0.5 kg per reference flow and historical completed treatment is 0.25 kg per its old reference. These are separate ledgers; neither receipt nor pending mass is claimed as completed.

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_function | strategic_service | Complete qualifiers and equivalent acceptance; disclose differing complexity and decision scope; absence of demonstrated client profit does not erase delivered consulting. | cp_scope; cp_delivery |
| quality_coverage | all processes | Complete actual activity periods and beneficiaries, including failed/unfinished/idle; screen extra exchanges and report gaps and scenario status. No unsupported empirical range. | cp_scope; cp_analysis; cp_resources |
| quality_identity | all exchanges | Verify actual flow/property/unit identity and supplier reference boundary before use. Unresolved UUIDs stay blank and block claims of identity-complete modelling. | Direct original objects and supplier metadata |
| quality_history | assets, stock, waste and releases | Conserve native quantities and vector histories, preserve original Q, match custody/completion, retain uncertainty and once-only posting. Document revisions and no double counting across supplier stages. | cp_assets; cp_stock; cp_waste; cp_release |


### Transfer and return arithmetic illustrations

These are synthetic bookkeeping cases, not measured defaults. For a waste period with operator opening2 kg, no generation/receipt/completion, and an operator return2 kg still in transit: O 2=0+other_out2; T other_in2=closing2. If received back by the generator, T other_in2=return_received_G2 and G return_received_G2=closing2. A direct return instead pairs O other_out2 with G other_in2 and leaves transit zero.

A separate zero-opening waste lot generates10 kg, is dispatched/received10, returns2 through transit to its generator, and is dispatched/received2 again before the same operation completes10. Gross dispatch and receipt are12, but G: 10+return2=dispatch12; T: dispatch12+return-leg-in2=receipt12+return-leg-out2; O: receipt12=completed10+return-leg-out2. Overall10=completed10, not12. An independent lot with generation10, evidenced pre-completion loss1 and completion9, all closing stocks0, closes10=9+1. A historical opening2 completed this period closes2=2 with its original Q and no new generation.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | strategic_service | Require all qualifiers, accepted equivalent scope and Q > 0; one unique product output links to the reference. Unsupported service identity, incomplete duties and unmatched comparison scopes remain explicit gaps. | un-cpc3-2025; ghg-product-2011 |
| validate_quantities | all inventory rows | Check process-owned protocol, native property/unit and R compatibility; require complete shares and one Q normalization after allocation/expansion. Reproduce both native and expanded conservation, including non-unit R and Q. Reject duplicate provider resources and automatic recommendation credits. | ghg-product-2011 |
| validate_history | assets, stock and downstream events | Original = historical + current + remaining in native and vector ledgers; retirement has no future use capacity. Reconcile physical stock/unused loss, original generating Q, matched receipts/completion and versioned scenario replacement/delta. A missing history, unsupported route or unbalanced quantity cannot be marked conforming. | ghg-product-2011 |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Declared strategic-consulting service-production dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Supply compatible declared consulting service to a downstream study with function/scope/period evidence. |
| excluded_use | Generic consultant-hour benchmark; client-enterprise footprint; automatic savings/profit credit; unconditional cross-brand/category ranking; identity-complete output with unresolved flows. |
| required_metadata | All reference qualifiers, source/supplier pins, native units and R, Q, process map, boundary/inclusion matrix, beneficiary/history/stock/waste ledgers. |
| required_quality_disclosure | Actual/scenario/pending status; identity and evidence gaps; allocation rationale; comparable-scope limits; exclusions, uncertainty and sensitivity. |
| update_trigger | Scope/quality/support changes; revised supplier evidence; new native identity; asset capacity/retirement; stock-history correction; actual waste settlement replacing scenario. |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 413–415. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Complete parent 83/831 and 83111 scope, adjacent service boundaries; classification only, not quantitative/environmental authority. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pp. 30, 33, 38, 44, 64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service magnitude/duration/quality, attribution, partial-boundary disclosure, exclusions and allocation hierarchy. Supports principles only; category collection methods and synthetic examples are authored here, not observed industry data. |
