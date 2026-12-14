---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.marketing-management-consulting-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Marketing management consulting services


## 1. Scope and Applicability

This candidate method covers advice, guidance and operational assistance for marketing strategy and operations across providers and brands: strategy analysis/formulation; customer-service, pricing, advertising and distribution-channel programmes; sales management and sales staff training; organization of wholesale/retail/direct-mail/franchise channels; package design and related marketing matters. Declare one or combined functional strata; board prototypes or a particular customer do not define the category. Public relations (83121) and advertising services execution (836) are excluded; advising on advertising strategy is distinct from creating or placing advertisements. Classify and separate independently delivered market research, advertising production and continuing client business outsourcing by actual contract/responsibility; retain upstream burdens of research actually procured to support this consultancy. [un-cpc3-2025]

The assignment reference, collection, stock and temporal ledgers are authored candidate designs pending independent review. The generic GHG source supports function/boundary/allocation principles only, not marketing effectiveness, specific resource factors, complete LCA compliance or current law. Actual research, physical prototypes, site work and training duties must be included; absent activity requires scope evidence.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.marketing-management-consulting-services |
| classification_refs | CPC 3.0 83114 |
| covered_products | Full marketing management consulting functional strata, single or combined by contract |
| excluded_products | PR, advertising execution, independent client operations and uncontracted client implementation |
| representative_product | One functionally specified accepted marketing consulting assignment; reference example only |
| production_route | Scope→diagnosis→programme/operational assistance→responsible research/prototype/site/training→acceptance and specified follow-up |
| market_state | Delivered service accepted under contract |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide contracted marketing management advice, guidance and operational assistance with accepted deliverables |
| How much | 1 Item(s) accepted assignment with specified function/extent |
| How well | Meets contracted diagnosis, programme, training/site duties and acceptance criteria; no guaranteed sales uplift |
| How long or cycle | Declared contractual start/end and specified follow-up/retention with full actual duty coverage |
| reference_flow_link | `p06_output` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted marketing management consulting assignment |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Contract/assignment ID; functional strata/boundary; target populations/products/markets/geography; channels/brand coverage; deliverables/quality/acceptance; start/end and follow-up/retention; actual research/prototype/site/training responsibilities; supplier boundary; Q and homogeneous cohort; allocation/scenarios |

Declare all required qualifiers in package metadata, process notes or reference comments. Count property and unit group support measurement only; they establish neither consulting flow identity nor comparability between different assignments.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `m_reference` | reference product and p06_output | Number of items | Item(s) | 1 Item(s) is one homogeneous accepted assignment; collect cp_p06_acceptance and normalize by Q. |
| `m_energy` | p06_electricity | Net calorific value | MJ | Collect kWh with cp_p06_energy and convert using c_energy; retain the same assignment denominator. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Contracted scope and existing client evidence; existing assets/materials retain source history |
| starting_condition_role | Actual starting point for consulting diagnosis; existing resource burdens are not automatically zero |
| product_classification_scope | CPC 3.0 83114 |
| recursive_input_rule | Compatible purchased consultancy as p03_subconsulting with supplier reference and covered processes; no infinite recursion or omitted upstream |
| upstream_dataset_requirement | Supplier data matching actual unit, function, time/place and coverage; disclose mismatches/gaps |
| disclosure | Research/prototype/site/training responsibility, client implementation, capital/overhead, later retention/treatment, exclusions and scenarios |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `b_scope` | Include p01–p06 activities necessary for the contracted advice, guidance and operational assistance across providers and brands. Screen research, respondents, prototype manufacture/test, site travel, actual sales staff training, meetings, delivery, follow-up and required data retention. Each actual duty receives a process owner and atomic exchanges; these exemplar cards do not limit the category. [un-cpc3-2025; ghg-product-2011] | `un-cpc3-2025`; `ghg-product-2011` |
| `b_client` | Advice does not make the client’s entire sales, advertising campaign, packaging manufacture, distribution network or customer service operations consultant inventory. Include physical work actually performed/procured for this assignment, including client-hosted attributable resources, with one responsibility owner. Record independent client implementation separately. No forecast sales gain, avoided product emissions or monetary client revenue is an inventory credit. [un-cpc3-2025; ghg-product-2011] | `un-cpc3-2025`; `ghg-product-2011` |
| `b_supply` | Retain each supplier’s native amount/unit, reference function R and coverage. R is used only for compatible product/service reference conversion. Allocate native quantities before environmental expansion, expand once using the matched supplier vector, then normalize once to Q. Do not add supplier environmental vectors to native inventory quantities or re-add covered electricity/materials. [ghg-product-2011] | `ghg-product-2011` |
| `b_temporal` | The assignment interval includes actual preparation, rework, acceptance and specified finite follow-up, retention and deletion. Own every later duty in cp_p06_events with duty/event ID and responsible party, original generating cohort/Q, finite interval, native quantity/unit and compatible supplier reference, scenario/version, prior-posted native/vector, unique replacement or delta receipt, actual completion and remaining pending duty. Resource-owning protocols link these same event IDs; quantities from cp_p06_events are a reconciliation register, not additional inventory rows. Actual work replaces only the matching scoped scenario once; missing evidence remains unknown. [ghg-product-2011] | `ghg-product-2011` |
| `b_routes` | For actual fuels, chemicals, refrigerants, wastewater, e-waste or transport modes absent from the exemplar, add distinct atomic rows and process-owned collection before claiming completeness. Require actual chemistry, operator, technology, geography and supplier coverage for treatment. Direct non-CO2 releases require species-specific measurement/model and compartment; never reuse a carbon-to-CO2 formula for CH4, N2O or refrigerants. [ghg-product-2011] | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p01 | Contract and responsibility definition | required | All assignments | Consulting delivery/responsibility | same assignment cohort Q |
| p02 | Marketing diagnosis and evidence | required | Actual research depth and purchased studies vary | Consulting delivery/responsibility | same assignment cohort Q |
| p03 | Strategy and marketing programmes | required | Selected functional strata and subcontracting declared | Consulting delivery/responsibility | same assignment cohort Q |
| p04 | Channel and package strategy trials | conditional | Only actual prototype or pilot responsibility | Consulting delivery/responsibility | same assignment cohort Q |
| p05 | Sales management training and field assistance | conditional | Actual training, channel visits or implementation assistance | Consulting delivery/responsibility | same assignment cohort Q |
| p06 | Acceptance delivery and resource responsibility | required | All assignments, attributed resource and waste duties | Consulting delivery/responsibility | same assignment cohort Q |

Actual resources of p01–p05 are attributed through their process protocols below; shared resources are recorded once in p06 with benefiting-process links. Conditional activities absent in practice require auditable non-applicability evidence. Extend actual inventories to all relevant atomic exchanges.

### Process: Contract and responsibility definition (`p01`)

#### Inputs

##### Product flows

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows


### Process: Marketing diagnosis and evidence (`p02`)

#### Inputs

##### Product flows

###### Commissioned customer research (`p02_market_study`)

Conditional on actual commissioned interviews or related research. Identify sample, geography, channel, recruitment, interview medium, incentives as monetary transfers and actual attributable physical resources. Do not infer respondent travel or purchased goods from incentive amounts.

Mandatory quantity derivation and state restrictions: Accepted commissioned study count allocated to the assignment; apply c_supplier and c_normalize.

- Selected flow: Customer interview research service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_p02_research`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p02_market_study)
  - Upper: max(H_p02_market_study)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for p02_market_study
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows


### Process: Strategy and marketing programmes (`p03`)

#### Inputs

##### Product flows

###### Subcontracted strategy advice (`p03_subconsulting`)

Use only for a separately procured compatible marketing consulting deliverable, not internal consultant hours. Record the supplier boundary and exact function before recursion stops.

Mandatory quantity derivation and state restrictions: Compatible accepted subcontracted assignment count and supplier reference; apply c_supplier and c_normalize.

- Selected flow: Marketing management consulting service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_p03_strategy`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p03_subconsulting)
  - Upper: max(H_p03_subconsulting)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for p03_subconsulting
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows


### Process: Channel and package strategy trials (`p04`)

#### Inputs

##### Product flows

###### Packaging mock-up board (`p04_paperboard`)

Conditional example for a real board package mock-up. Record grade, coating, grammage, dimensions and tests; actual plastic, ink, adhesive or other materials require separate chemically specific cards and supplier references. A packaging recommendation alone consumes no board.

Mandatory quantity derivation and state restrictions: Actual native board consumed plus attributable irreversible stock loss; retain full physical mass while excluding previously posted manufacture from the separate vector; apply c_stock and c_normalize.

- Selected flow: Solid bleached paperboard
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_p04_prototype`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p04_paperboard)
  - Upper: max(H_p04_paperboard)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p04_paperboard
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Dispatched mock-up board waste (`p04_board_waste`)

Segregate adhesive-coated or otherwise contaminated board and revise the flow and route when chemistry differs. Retain the original generating task and its Q across later periods.

Mandatory quantity derivation and state restrictions: Actual dispatch mass from matched producer stock, not generation or completed treatment; apply c_waste and c_normalize.

- Selected flow: Waste bleached paperboard
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_p04_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p04_board_waste)
  - Upper: max(H_p04_board_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p04_board_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows


### Process: Sales management training and field assistance (`p05`)

#### Inputs

##### Product flows

###### Consultant rail travel (`p05_rail`)

Conditional on site observation, channel visits or sales training travel. Record route, class, legs and responsibility. Air, car, lodging and freight are separate conditional atomic cards, never folded into rail distance.

Mandatory quantity derivation and state restrictions: Actual project passengers multiplied by travelled rail distance; apply c_supplier and c_normalize.

- Selected flow: Passenger transport service by rail
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_p05_travel`
- Sources: `ghg-product-2011`

###### Sales training handouts (`p05_training_paper`)

Only actual training delivery or workshop handouts, not advice about training. Record audience, sessions, language, delivery medium and contract acceptance; printing ink, catering, venue, projector and travel are separately assessed.

Mandatory quantity derivation and state restrictions: Weighed actual handout paper consumed and attributable irreversible loss; apply c_stock and c_normalize.

- Selected flow: Uncoated woodfree printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_p05_training`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Dispatched handout waste (`p05_paper_waste`)

Retain data-security destruction responsibility and actual operator evidence. Shredding alone is not completed recycling.

Mandatory quantity derivation and state restrictions: Measured dispatched paper waste with source-task and historical Q retained; apply c_waste and c_normalize.

- Selected flow: Waste uncoated printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_p05_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p05_paper_waste)
  - Upper: max(H_p05_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p05_paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows


### Process: Acceptance delivery and resource responsibility (`p06`)

#### Inputs

##### Product flows

###### Delivery and shared activity electricity (`p06_electricity`)

Covers the verified allocation of desk analysis, research computing, prototype work, training and retention where the consultant owns the supply. Record each benefiting process. Supplier cloud electricity already included in a purchased cloud service is excluded here.

Mandatory quantity derivation and state restrictions: Allocated meter kWh multiplied by 3.6 MJ/kWh; apply c_energy and c_normalize. Later-duty quantities additionally link their cp_p06_events IDs and unique c_events settlement.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_p06_energy`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p06_electricity)
  - Upper: max(H_p06_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for p06_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Hosted research workspace (`p06_cloud`)

Use provider definition of GB and month and retain native reference conversion. Compute, network transfer and software support require separate actual services unless demonstrably inside this one provider boundary.

Mandatory quantity derivation and state restrictions: Provider-billed storage capacity-time attributable to the project including required retention; apply c_supplier and c_normalize. Settle finite retention intervals through their cp_p06_events IDs and c_events without duplicate posting.

- Selected flow: Cloud data storage service
- Flow property / unit: Data storage duration / GB-month
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_p06_cloud`
- Sources: `ghg-product-2011`

###### Laptop production share (`p06_laptop`)

Conditional reusable hardware example. Preserve supplier coverage of battery, display and components; replacement batteries and repairs get their own original event and specific cards when incurred. Operating energy is separate.

Mandatory quantity derivation and state restrictions: Native production share from the actual asset ledger, not one whole laptop each assignment; apply c_asset and c_normalize.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_p06_asset`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p06_laptop)
  - Upper: max(H_p06_laptop)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for p06_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Attributable office water (`p06_water`)

Only actually used and included office or workshop supply. If a mass-based supplier reference is used, measure/document the relevant water density and state before conversion; no assumed universal density. Wastewater service is a separate actual route.

Mandatory quantity derivation and state restrictions: Allocated measured supplied volume; apply c_normalize.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_p06_water`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p06_water)
  - Upper: max(H_p06_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for p06_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Completed board recycling (`p06_board_recycling`)

Conditional on compatible board chemistry and actual recycling completion. Receipt, sorting or dispatch alone is pending; do not label contaminated-board incineration as recycling.

Mandatory quantity derivation and state restrictions: Operator-confirmed completed input mass assigned to its original generating cohort; apply c_waste, c_supplier and original-Q c_normalize.

- Selected flow: Recycling treatment service for waste paperboard
- Flow property / unit: Mass treated / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_p06_board_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p06_board_recycling)
  - Upper: max(H_p06_board_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p06_board_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Completed handout recycling (`p06_paper_recycling`)

Use actual completion certificate and supplier boundary; no duplicate emissions for supplier-covered shredding and recycling. Pending destruction or later treatment remains separately visible.

Mandatory quantity derivation and state restrictions: Operator-confirmed completed paper input mass by source cohort; apply c_waste, c_supplier and original-Q c_normalize.

- Selected flow: Recycling treatment service for waste printing paper
- Flow property / unit: Mass treated / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_p06_paper_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_p06_paper_recycling)
  - Upper: max(H_p06_paper_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for p06_paper_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted marketing consulting assignment (`p06_output`)

Output is the accepted contracted function with its specified extent, quality and period, not a consultant hour, report page, sales uplift or customer-product emission reduction.

- Selected flow: Accepted marketing management consulting assignment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_p06_acceptance`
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

##### Elementary flows


## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `a_direct` | Subdivide dedicated project activities first. Shared electricity uses measured equipment/site activity, facility use uses occupied area-time or a demonstrated causal driver, and shared studies use documented attributable research scope/use. Preserve all beneficiaries, nonmarketing work, failed work and idle periods in the reconciliation; justify disposition of residual overhead. Fees and consultant hours are not physical exchanges; hours may be a demonstrated allocation driver. [ghg-product-2011] | `ghg-product-2011` |
| `a_asset` | Only actual reusable hardware/research resources invoke a ledger; ordinary consulting advice has no automatic IP-original amortization. For each original source event distinguish native N0 (Item(s)), compatible supplier reference R_s (Item(s)), and supplier vector V_s per R_s: complete event B0 = (N0 / R_s) × V_s. Capacity C0/C_rem in evidenced hours is a separate allocation driver, never a supplier reference. Preserve previously posted native/vector H and each original beneficiary/cohort/Q, source/event IDs, phase history and remaining native/vector. For a revised phase use s = attributed actual hours / C_rem and allocate s × native remainder and s × vector remainder separately; conserve H and never expand B0 again. New batteries/repairs are separate source events. At retirement allocate the entire unused residual exactly once to evidenced original beneficiaries using a documented causal residual rule, including other clients and owned failed/idle activity; retain each original Q for settlement. Zero-output failed/idle pools retain an explicit responsible owner and unresolved/overhead burden without division by zero or reassignment to new successful projects. Record the retirement settlement ID/prior posts, recipient weights and original-Q native/vector results. Physical device custody remains one actual device until transfer/disposal; fractional production shares are not physical waste quantities. [ghg-product-2011] | `ghg-product-2011` |
| `a_stock` | For board and paper, retain source-event opening stock, receipts, intact transfers in and out, consumption, irreversible loss, returns and closing stock. Native stock opening + receipts +unused transfers in=unused transfers out+ consumption + loss + returns + closing; keep the previously posted portion and carried manufacturing vector separately. Consumption/loss draws only unposted carried burdens, and unavoidable unused losses require one disposition. Recovered sales and advice do not automatically create avoided-production credits. [ghg-product-2011] Apply c_stock by lot. Keep intact transfers separate from receipts, returns, use and loss. Cancel internal movements and pass posting history and remaining manufacturing burden to the recipient once. | `ghg-product-2011` |
| `a_waste` | Operational waste treatment is recorded as a finite duty/event, without durable lifetime amortization. Stored waste retains its original generating assignment/Q. Match chemistry, route, interval and cohort before actual completion replaces a scenario or posts one versioned actual-minus-previous delta; never add a second full entry. Include real pending contractual and waste duties in cp_p06_events with their own native quantities and suppliers, not laptop capacity denominators. [ghg-product-2011] | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

The following protocols specify collection for the first actual data package; they do not assert that activity data or supplier vectors already exist. Each card links its process-owned protocol; shared resources retain cross-process attribution. All relevant stages, failed work, contractual later duties and evidence gaps remain visible.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_p01_scope | p01 | Contract function and duties | primary record and reconciliation | assignment ID; functions; client groups/products; channels; brands; geography; start/end; acceptance; research/prototype/training/site/retention duties; owner | Contract-to-workplan review with client acceptance and responsibility register; classify each actual work package | Item(s); dates; declared extent | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | No resource quantity; define compatible Q cohorts before collecting | Signed scope, exclusions and amendments |
| cp_p02_research | p02 | Customer research service | primary record and reconciliation | supplier; study acceptance; interview sample/medium; field location; respondent/resource responsibility; native study count; R; coverage; shared beneficiaries | Match purchase, actual field logs and supplier primary study inventory; distinguish payments from actual travel/materials Mandatory aggregation derivation: Allocate accepted study native quantity to functional cohort; apply c_supplier then c_normalize once | Item(s) per accepted study; supplier native units | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | per reference flow | Research brief, sample frame, invoices, supplier reference/vector and coverage |
| cp_p03_strategy | p03 | Strategy programmes and subconsulting | primary record and reconciliation | function strata; diagnosis versions; programme acceptance; subcontract supplier; native assignments; supplier R; boundary; allocation driver | Review actual pricing/customer-service/advertising/channel/sales/packaging strategy deliverables and compatible subcontract acceptance Mandatory aggregation derivation: Retain parent-child responsibility, assign native quantity without recursive duplication; c_supplier and c_normalize | Item(s) per accepted subcontract function | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | per reference flow | Versioned analysis, scope and acceptance, supplier coverage |
| cp_p04_prototype | p04 | Actual packaging prototype board | primary record and reconciliation | prototype/test ID; board specification; calibrated weighed mass; stock event; opening/receipts/use/loss/returns/closing; prior posted share; carried vector; supplier coverage Stock boundary, lot, unused transfers in and out with quantity, date, counterparty and matching ID, return classification and manufacturing posting history. | Weigh board feed and unused/trim stock by source event; reconcile accepted and failed prototype iterations; screen all actual additives separately Mandatory aggregation derivation: c_stock gives assignment consumed/lost native mass and unposted vector; c_normalize once | kg dry/wet state explicitly declared | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | per reference flow | Scale calibration, issue/return tickets, BOM and supplier inventory |
| cp_p04_waste | p04 | Prototype board waste custody | primary record and reconciliation | source task/Q; chemistry; interval; producer opening/generated/dispatched/closing; transit opening/dispatch/receipt/closing; operator opening/receipt/completed/loss/closing; route ; distinguish untreated operator stock and feed transfer; completion evidence independent of feed; treatment internal stock/auxiliary inputs separately reconciled under c_waste; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Weigh generation and each custody transfer independently; obtain operator records matching the same interval/cohort Mandatory aggregation derivation: c_waste: card output is dispatch only; retain generated/stored/pending/completed states separately; original Q For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg by cohort and interval | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | per reference flow | Custody tickets, weighbridge and operator completion/stock evidence |
| cp_p05_travel | p05 | Field/training rail travel | primary record and reconciliation | visit purpose; assignment/beneficiaries; traveller; route/legs; distance; class; cancellation; supplier R and boundary | Match tickets to actual attendance and rail route distance; allocate multi-purpose legs using justified causal scope Mandatory aggregation derivation: Sum actual assigned passenger-distance; retain cancelled-work attributable resources; c_supplier and c_normalize | passenger-km | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | per reference flow | Tickets, route evidence, attendance and supplier inventory |
| cp_p05_training | p05 | Training delivery and paper | primary record and reconciliation | session ID; client audience; mode/duration; acceptance; handout paper grade/grammage; weighed mass; opening/receipts/use/loss/return/closing; prior posted and carried vector Stock boundary, lot, unused transfers in and out with quantity, date, counterparty and matching ID, return classification and manufacturing posting history. | Match actual delivered sessions to handout weighing and inventory tickets; investigate venues, equipment, inks and supplies as separate actual cards Mandatory aggregation derivation: Apply c_stock to paper; allocate only actual responsibility; c_normalize | kg paper; session evidence not output denominator | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | per reference flow | Attendance/acceptance, scale/stock records, printer coverage |
| cp_p05_waste | p05 | Training paper waste custody | primary record and reconciliation | source session/task/Q; paper chemistry; interval; producer/transit/operator opening and closing; generated; dispatch; receipt; completed input; distinct losses ; distinguish untreated operator stock and feed transfer; completion evidence independent of feed; treatment internal stock/auxiliary inputs separately reconciled under c_waste; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Reconcile weighed paper waste and secured destruction custody through actual completed route Mandatory aggregation derivation: c_waste and original-Q c_normalize; never infer completion from destruction request For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg by cohort and interval | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | per reference flow | Confidential disposal transfers, operator records and stock counts |
| cp_p06_energy | p06 | Attributable electricity | primary record and reconciliation | meter ID; start/end kWh; site/equipment; actual p01–p06 use; all beneficiaries/idle; allocation driver; supplier geography/voltage/coverage ; duty/event and child-interval IDs; responsible party; original cohort/Q; finite start/end/completion; supplier R_s/V_s/coverage; scenario/version/prior post; posted native/vector; actual receipt; unique replacement/delta settlement ID; remaining pending | Read calibrated/submetered supply, remove cloud/provider-covered load and allocate measured remaining total once Mandatory aggregation derivation: Attributed kWh per cohort; c_energy then c_normalize ; link cp_p06_events and settle same-scope events with c_events, without duplicating resource rows | kWh collected; MJ exchange | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | per reference flow | Meter calibration, bills, load logs and residual reconciliation |
| cp_p06_cloud | p06 | Cloud retention service | primary record and reconciliation | provider; region; project; GB definition; billing month length; actual GB-time; retention end; supplier R/vector; coverage; compute/network exclusions ; duty/event and child-interval IDs; responsible party; original cohort/Q; finite start/end/completion; supplier R_s/V_s/coverage; scenario/version/prior post; posted native/vector; actual receipt; unique replacement/delta settlement ID; remaining pending | Reconcile provider usage exports and project retention schedule, including post-acceptance obligations Mandatory aggregation derivation: Allocate capacity-time by actual project use, c_supplier and c_normalize; future retention separate scenario ; link cp_p06_events and settle same-scope events with c_events, without duplicating resource rows | GB-month under provider definition | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | per reference flow | Usage exports, contract retention, supplier method and units |
| cp_p06_asset | p06 | Reusable laptop event and history | primary record and reconciliation | source event/serial/configuration; native N0/unit; compatible supplier R_s/unit and vector V_s per R_s; complete B0; capacity C0/C_rem/hour evidence; all original beneficiaries/original Q; posted native/vector H; phases/remainders; replacements; retirement residual weights/evidence; settlement ID/prior posts; physical custody | First match N0,R_s,V_s and verify B0, then audit independent capacity/history; revise future only; trace original-beneficiary residual responsibility and unique retirement settlement; reconcile physical custody separately Mandatory aggregation derivation: c_asset outputs separate native shares/vector; settle each original Q; do not divide zero-output pools; fractional manufacture is not physical waste | Item(s) native; hours causal capacity; vector units separately | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | per reference flow | Purchase, supplier boundaries, immutable historical ledger and capacity justification |
| cp_p06_water | p06 | Office/workshop supplied water | primary record and reconciliation | supply meter; start/end volume; assignment activity/site; other users; driver; upstream reference/unit; density/state if mass converted | Meter supplied water and allocate actual common use using demonstrated driver; investigate separate wastewater obligation Mandatory aggregation derivation: Native attributed volume and compatible supplier conversion; c_normalize | m3; kg only with documented density kg/m3 | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | per reference flow | Meter/bill, driver records, density evidence if needed |
| cp_p06_board_treatment | p06 | Paperboard treatment completion | primary record and reconciliation | operator/technology/chemistry; source cohort/original Q; interval; producer/transit/untreated custody openings/closings; feed transferred; internal process opening/closing (unfinished/treated material/residues separate); auxiliary water and each chemical/other input; each output/residue/species release and compartment; composition/moisture basis; independently certified completed original input; unfinished work and downstream residue duty; supplier reference/coverage; event/scenario/prior post/unique settlement; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Verify untreated custody balance, transformation balance with actual auxiliary inputs/internal stock changes, and completion evidence separately; match original cohort and downstream residue duty; deduplicate species releases against supplier coverage Mandatory aggregation derivation: c_waste distinguishes custody feed, unfinished work and certified completion; c_supplier expands matched service only; c_events and original-Q settlement once; retain pending downstream duty For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg under declared constituent/species/moisture basis; energy units separately | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | per reference flow | custody/process stocks and auxiliary-feed logs, constituent/moisture/species records, completion certificate, supplier coverage/deduplication and downstream event receipts |
| cp_p06_paper_treatment | p06 | Printing paper treatment completion | primary record and reconciliation | operator/technology/chemistry; source cohort/original Q; interval; producer/transit/untreated custody openings/closings; feed transferred; internal process opening/closing (unfinished/treated material/residues separate); auxiliary water and each chemical/other input; each output/residue/species release and compartment; composition/moisture basis; independently certified completed original input; unfinished work and downstream residue duty; supplier reference/coverage; event/scenario/prior post/unique settlement; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | Verify untreated custody balance, transformation balance with actual auxiliary inputs/internal stock changes, and completion evidence separately; match original cohort and downstream residue duty; deduplicate species releases against supplier coverage Mandatory aggregation derivation: c_waste distinguishes custody feed, unfinished work and certified completion; c_supplier expands matched service only; c_events and original-Q settlement once; retain pending downstream duty For applicable waste lots use the complete G/T/O custody equations; pair return legs once, separate exits/pre-completion loss from actual completion, and keep pending status equivalents separate from measured treatment-process physical balances. | kg under declared constituent/species/moisture basis; energy units separately | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | per reference flow | custody/process stocks and auxiliary-feed logs, constituent/moisture/species records, completion certificate, supplier coverage/deduplication and downstream event receipts |
| cp_p06_acceptance | p06 | Accepted assignment and Q | primary record and reconciliation | contract ID; functions/extent; quality; cycle; delivered versions; client acceptance date; follow-up/retention obligations; homogeneous completed count Q; failed/rework resource ownership ; duty/event and child-interval IDs; responsible party; original cohort/Q; finite start/end/completion; supplier R_s/V_s/coverage; scenario/version/prior post; posted native/vector; actual receipt; unique replacement/delta settlement ID; remaining pending | Match contract scope and actual accepted deliverable including required training/field duties; keep distinct functions in distinct cohorts | Item(s) | per event and interval-end reconciliation | preparation through acceptance and specified later duties; original cohort across intervals | actual consultant/client/supplier sites and process boundary | Q is positive accepted homogeneous assignments; output 1 Item(s) per reference flow; attribute failed/rework resources without inventing output ; link cp_p06_events and settle same-scope events with c_events, without duplicating resource rows | Contract, signed acceptance, change log and quality evidence |
| cp_p06_events | p06 | Finite later-duty and settlement register | event-linked reconciliation, no extra exchange | duty/event and child-interval IDs; source task/cohort/original Q; responsible party and resource-process owner; finite due/start/end/completion dates; native quantity/unit; supplier identity/R_s/unit/V_s and coverage; scenario/version and prior post IDs; prior-posted native/vector; actual record; replacement or delta settlement ID; superseded receipt; remaining pending quantity/interval; status | Reconcile contractual follow-up, retention, deletion and waste duties against actual resource-owner records and immutable event/version receipts; split intervals and reject repeated settlement IDs | each native unit separately; compatible supplier reference units; vector units separately | on duty creation, each scoped actual completion/change and final close | finite original assignment and subsequent specified event intervals | original responsible consultant/client/supplier and actual resource process | Apply c_events per event then original-Q c_normalize; reconcile only, never duplicate linked resource rows; retain uncompleted and zero-output responsibility | Contract amendments, event register, actual records, supplier references, prior posts and unique supersession/delta receipts |


### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `c_normalize` | all inventory rows | For each homogeneous completed cohort with Q > 0, x_per_reference = x_attributed / Q; retain native numerator unit. For later settlement use original generating Q, not current new assignments. Expanded vectors are normalized separately once. | x_attributed; Q; original cohort ID; cp_p06_acceptance | traceable attributed native quantity/separate vector | `ghg-product-2011` |
| `c_supplier` | p02_market_study; p03_subconsulting; p05_rail; p06_cloud; p06_water; p06_board_recycling; p06_paper_recycling | For compatible supplier function/reference only, multiplier = attributed native quantity / supplier reference quantity R after evidenced unit conversion; environmental vector = multiplier × matched supplier vector. Keep native exchange and vector separate; never expand already covered processes twice. | native quantity; R; unit conversion; supplier vector and coverage; process-owned protocol | traceable attributed native quantity/separate vector | `ghg-product-2011` |
| `c_energy` | p06_electricity | E_MJ = allocated E_kWh × 3.6; retain supplier geography, voltage and supply boundary without inventing supply factor. | E_kWh; cp_p06_energy | traceable attributed native quantity/separate vector | `ghg-product-2011` |
| `c_stock` | p04_paperboard; p05_training_paper | By original source event: opening + receipts + unused transfers in = unused transfers out + consumption + irreversible loss + returns + closing. Attribute native consumed/lost quantities and withdraw only their unposted carried vector; preserve previously posted amounts and remaining stock vector.For the same lot, material state and period, classify receipts, returns and intact transfers exclusively. An intact transfer is neither use nor loss. Pass the quantity, posting history and remaining manufacturing burden to the recipient. Cancel transfers internal to the stock boundary. | source-event stock/posted/vector ledger; cp_p04_prototype; cp_p05_training | traceable attributed native quantity/separate vector | `ghg-product-2011` |
| `c_asset` | p06_laptop | B0 = (N0 / R_s) × V_s once for compatible supplier native reference, independent of capacity C0/C_rem (hours). For each phase s = attributed actual hours / C_rem; assign s × native remainder and s × vector remainder separately, preserving all historical posts H. At retirement residual_j = evidenced recipient weight_j × remaining native/vector; weights across all original beneficiaries sum to 1. Settle each recipient against its original Q_j once by settlement ID; preserve zero-output failed/idle responsibility without division. Old posts + current all-beneficiary posts + remaining + unique retirement settlement = original native/vector totals. Physical custody is independent. | N0; R_s; V_s; B0; C0/C_rem; H; original beneficiaries/Q; weights; settlement ID; cp_p06_asset | traceable attributed native quantity/separate vector | `ghg-product-2011` |
| `c_waste` | p04_board_waste; p05_paper_waste; p06_board_recycling; p06_paper_recycling | For each original waste lot keep its generating cohort and original finite positive Q, one common interval [t0,t1) and a declared compatible material/moisture/input basis. G_store, T_transit and O_pending are mutually exclusive generator, transit and operator-pending states. Reconcile G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G; T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T; O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O. Every direct transfer, rejection, return and pre-completion loss has dated event IDs and an explicit direction: an operator return via transit is O other_out/T other_in, then T return_received_G/G return_received_G. A direct operator-to-generator return uses O other_out/G other_in instead; direct generator-to-operator delivery uses G other_out/O other_in. A dedicated dispatch, receipt or return_received_G event is never repeated in other_in/other_out. Split other_out into paired internal transfers, actual boundary exits and independently evidenced pre-completion losses with specific fate and continuing responsibility. Cancel paired internal legs only once before summing: total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss. Gross repeated dispatch/receipt is not new generation or completion. Stocks and actual flows are finite nonnegative; retain signed unexplained residuals as blocking gaps, not inferred air, completed input or balancing quantities. completed_input is actual original input whose specifically named operation completed, not receipt, pretreatment loss or recovered-product yield. If partial processing changes physical composition, keep O_pending in evidenced original-input status equivalents including unfinished process portions, separately from measured physical stocks; an unresolved conversion blocks reconciliation. Separately reconcile the actual treatment process: physical opening stock+actual feed+auxiliary water+each other material input=physical closing stock+products+residues+species-specific releases/losses, on matched mass/constituent/moisture bases; energy retains its own units. Process feed can differ from completed input during the interval. Treatment products, residues and releases are not additional pre-completion losses or second deductions from pending status, and supplier-covered releases are not posted twice. Omitting openings requires an evidenced zero-opening lot origin over the whole cumulative interval; simple forward-only equations additionally require no reverse/other flows. Retain original Q through custody, scenario replacement and any transferred follow-on duties; successive downstream stages cannot multiply completion of the same named operation. Keep actual and pending/scenario states separate; actual evidence replaces its matched forecast or posts one delta, never adds both. Only evidenced completion calls a compatible treatment supplier using its own positive compatible reference quantity, then normalizes once by original Q. | three custody ledgers; treatment opening/closing and unfinished/treated stock; feed/auxiliary inputs; constituent/species/moisture; completion evidence; original Q; event/version; original lot/Q; common interval and material/moisture/input basis; G/T/O openings and closings; generation; dispatch_G; receipt_O; return_received_G; each directed other_in/out with event/counterparty IDs; internal/external classification; pre-completion loss and evidenced fate; actual completion; process feed/stocks/auxiliary inputs and outputs; original-input conversion; unresolved residual | traceable attributed native quantity/separate vector | `ghg-product-2011` |
| `c_events` | p06_electricity; p06_cloud; p06_board_recycling; p06_paper_recycling | For one event/finite interval and each native unit separately, retain scenario version quantity n_prev and its already posted vector B_prev. Expand actual n_act against compatible supplier R_s/V_s once, B_act = (n_act/R_s) × V_s. Either replace the same-scope n_prev/B_prev with n_act/B_act, or post unique delta (n_act-n_prev, B_act-B_prev) with settlement ID referencing the superseded post, never both. Previously unposted actual uses zero previous post. Split completed and remaining intervals into child event IDs before settlement; actual-only confirmed portions and pending scenario portions remain distinct, normalized separately to original Q. Subsequent reads of the same completion add zero. A changed supplier/route requires explicit scope/reference reconciliation before vector subtraction; never subtract unlike native units. | event/interval/original Q; native/unit; R_s/V_s; prior posts; actual; settlement ID; cp_p06_events | separate actual, pending and unique delta register | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |


### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | assignment/all processes | Check functional stratum, extent, quality, cycle, technology and geography; do not force-average unlike assignments | cp_p01_scope and cp_p06_acceptance |
| dq_primary | all resources/suppliers | Retain native units, calibration, versions, coverage and causal allocation; label missing amounts and uncertainty; do not infer mass/energy from fees | process-owned protocols and supplier primary inventories |
| dq_history | actual assets/stocks/duties only | Retain immutable source event, prior posts, remaining native/vector, capacity evidence and unique settlement; absent history is neither free nor brand new | c_asset, c_stock, c_waste ledgers |

### Synthetic conservation example (not industry data)

Let a homogeneous accepted cohort have Q = 2. Shared measured electricity is 20 kWh: 12 for this cohort and 8 for other beneficiaries; 20 = 12 + 8, giving 6 kWh = 21.6 MJ per reference flow.

Synthetic source expansion and retirement extension: let N0 = 1 Item(s), supplier R_s = 2 Item(s), and V_s = 200 arbitrary vector units per 2 Item(s), so B0 = (1/2) × 200 = 100. These are illustrative ledger values, not an emission factor or default life. Original capacity C0 = 100 h; the first 40 h comprise cohort A 20 h (original Q_A = 4), failed work F 10 h and idle I 10 h. Historical posts are A 0.2 laptop/20 units, F 0.1/10 and I 0.1/10: H = 0.4/40, remainder 0.6/60. A newly evidenced C_rem = 120 h changes only future allocation. Current 30 h comprise cohort B 20 h (Q_B = 2) and cohort C 10 h (Q_C = 5); posts are B 0.10/10 and C 0.05/5, leaving 90 h and 0.45/45. Thus 1 = 0.4 + 0.10 + 0.05 + 0.45 and 100 = 40 + 10 + 5 + 45. At retirement before any further use, suppose the evidenced residual responsibility is proportional to the original realized exposure A:B:C:F:I = 20:20:10:10:10, giving weights 2/7,2/7,1/7,1/7,1/7 (an illustrative justified rule, not a default). Unique settlement T1 allocates the entire residual: A and B each 9/70 laptop and 90/7 vector units; C,F,I each 9/140 laptop and 45/7 vector units. Residual totals are 2×9/70 + 3×9/140 = 0.45 and 2×90/7 + 3×45/7 = 45. Settle A against its original Q_A=4, B against Q_B=2, C against Q_C=5; F/I retain explicit responsible failed/idle pools with no accepted output and no Q division. For B, retirement is 9/140 laptop and 45/7 units per reference flow, in addition to current 0.05 laptop/5 units, totaling 4/35 laptop and 80/7 units per B reference flow. History 40 + current 15 + retirement 45 = original 100; no later client inherits these original-Q settlements. Physical custody still transfers one whole actual laptop, whose disposal mass must be measured independently, not 0.45 laptop of physical waste.

Board stock from one source opens at 10 kg: manufacture of 2 kg was posted previously and 8 kg carries unposted burden. This cohort consumes 3 kg and irreversibly loses 1 kg, both drawn from the unposted portion; no receipts/returns; closing 6 kg = 2 posted + 4 unposted. Thus 10 = 3 + 1 + 6. Expand only the unposted portion corresponding to 4 kg, never manufacture of the old posted 2 kg or the whole 10 kg again; native consumption/loss is 2 kg per reference flow, with closing unposted vector still carried by 4 kg.

For a separate generated waste cohort with original Q = 2, opening stocks are producer 4 kg, transit 1 kg, operator 2 kg. Current generation is 3 kg, dispatch 5 kg, operator receipt 4 kg and completed input 4 kg, with no external custody losses. Closing stocks are producer 2, transit 2, operator 2 kg: 4 + 3 = 5 + 2; 1 + 5 = 4 + 2; 2 + 4 = 4 + 2. Globally 7 + 3 = closing 6 + completed input 4. In this synthetic case with no auxiliary inputs or internal process stock change, completed input 4 = recovered output 3 + residue 0.8 + internal loss 0.2 kg on a consistent composition/moisture basis; do not subtract 3/0.8/0.2 from operator stock again. Actual treatment is 2 kg per original reference flow; 6 kg remains pending and is not reassigned to new tasks. If a scenario for this same 4 kg/route was posted previously, replace it once or post only the actual-minus-scenario delta, never a second full entry. Reconcile any differently scoped prior scenario/actual by cohort before subtraction.

The preceding 4 = 3 + 0.8 + 0.2 treatment split is restricted to the synthetic no-auxiliary-input/no-internal-stock-change case; it is not an actual recycler default. A separate synthetic wet-process interval illustrates nonzero auxiliary water and stock change: untreated feed released is 4 kg (0.8 water+3.2 dry solid); process opening is 1 kg (0.2 water+0.8 dry solid), auxiliary water is 2 kg, with no other auxiliary input in this example. Dispatched recovered material is 3 kg (0.3 water+2.7 dry solid), dispatched residue 0.8 kg (0.2 water+0.6 dry solid), water evaporation to air 1.7 kg, and process closing held treated material 1.5 kg (0.8 water+0.7 dry solid). Total 1+4+2=3+0.8+1.7+1.5=7 kg; water 0.2+0.8+2=0.3+0.2+1.7+0.8=3 kg; dry solid 0.8+3.2=2.7+0.6+0.7=4 kg; internal stock grows by 0.5 kg. All feed is independently certified completed here; closing 1.5 kg is held treated material, not unfinished feed. Real work-in-progress would stay pending until separately certified. The dispatched 0.8 kg residue retains its original-cohort downstream duty; dispatch is not its final treatment. The 1.7 kg water release is a synthetic species/compartment example, not a measured emission or factor; actual species-specific records and all real chemicals/other inputs are required. A supplier service already covering this internal water, electricity and releases is expanded once; the reconciliation does not add them again as foreground exchanges.

Synthetic finite-event example: original assignment cohort D has Q_D=2. Duty register version S1 contains E1 follow-up electricity in days 1–2, 6 kWh; E2a retention month 1, 20 GB-month; E2b retention month 2, 10 GB-month; E3 deletion at the declared end of month 2, 2 kWh. E1/E3 are consultant-operated workstation electricity owned by p06_electricity; E2a/E2b are provider storage owned by p06_cloud. Each event has its own responsible party, original cohort, resource-owner row, finite interval and prior-post ID. Electricity supplier reference R_s=2 kWh with V_s=6 arbitrary units per reference gives E1 scenario 18 and E3 pending 6; storage reference R_s=10 GB-month with V_s=20 gives E2a scenario 40 and E2b pending 20. The same illustrative vector component totals 84; native 8 kWh and 30 GB-month remain separate. Actual completion receipts A1 and A2 establish E1=4 kWh/12 units and completed E2a=18 GB-month/36 units. Unique settlements U1 and U2 either replace their matched S1 posts or post only deltas (-2 kWh,-6 units) and (-2 GB-month,-4 units); these are accounting corrections, not negative physical resource use. Do not do both. E2b=10 GB-month/20 units and E3=2 kWh/6 units remain explicitly pending with future intervals; no deletion completion is inferred. Final register: actual 4 kWh and 18 GB-month (12+36=48 vector units), pending 2 kWh and 10 GB-month (6+20=26 units), total 74 = 84-6-4. Against original Q_D=2: actual 2 kWh and 9 GB-month/24 units, pending 1 kWh and 5 GB-month/13 units, total 37 vector units/reference. Re-reading A1/A2 posts zero; subsequent E2b/E3 completion must use their own original event/version and unique settlement. Native kWh and GB-month are never summed or subtracted from each other.

### Transfer and return arithmetic illustrations

These are synthetic bookkeeping cases, not measured defaults. For a waste period with operator opening2 kg, no generation/receipt/completion, and an operator return2 kg still in transit: O 2=0+other_out2; T other_in2=closing2. If received back by the generator, T other_in2=return_received_G2 and G return_received_G2=closing2. A direct return instead pairs O other_out2 with G other_in2 and leaves transit zero.

A separate zero-opening waste lot generates10 kg, is dispatched/received10, returns2 through transit to its generator, and is dispatched/received2 again before the same operation completes10. Gross dispatch and receipt are12, but G: 10+return2=dispatch12; T: dispatch12+return-leg-in2=receipt12+return-leg-out2; O: receipt12=completed10+return-leg-out2. Overall10=completed10, not12. An independent lot with generation10, evidenced pre-completion loss1 and completion9, all closing stocks0, closes10=9+1. A historical opening2 completed this period closes2=2 with its original Q and no new generation.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `v_identity` | Require a real accepted function, its functional strata, client population/channel/product scope, quality/acceptance criteria and interval. Check advice versus PR/advertising execution and independent client implementation. A count property does not verify the service flow UUID. | `ghg-product-2011` |
| `v_measure` | Check Q > 0, homogeneous reference assignments, output link p06_output, compatible supplier R, units/conversions, all actual process cards and one normalization. A zero accepted-output cohort retains failed-work burden for explicit reconciliation, never division by zero. | `ghg-product-2011` |
| `v_balance` | Reconcile supplier R_s/V_s and original-event B0 separately from capacity C0/C_rem; preserve native/vector histories, residual recipient weights, original beneficiary Q and unique retirement settlement, with physical custody separate. Check finite future duty/event IDs, scenario/prior-posted/actual/pending intervals and unique replacement/delta receipts. Reconcile material stocks and producer/transit/untreated-operator custody. For treatment separately reconcile process opening stock + feed + all auxiliary inputs = dispatched recovered outputs + dispatched residues + species/compartment releases + process closing stock on matched composition/moisture/species bases. Confirm certified completion separately from receipt, feed transfer and unfinished work; retain downstream residue duties and avoid duplicate supplier-covered releases or double subtraction of internal outputs. | `ghg-product-2011` |
| `v_quality` | Report performed/skipped checks, unresolved identities, missing quantities, actual/scenario coverage, responsibility gaps, exclusions and sensitivity. Blank UUIDs, missing relevant rows and unsupported quantitative factors prevent a claim of a complete verified study; no source/translation or scientific approval is inferred. | `ghg-product-2011` |
| verify_stock_transfers | Match dispatch and receipt by lot before closing the ledger. Do not classify unexplained discrepancies as losses. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | candidate process dataset for actual marketing management consulting |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | accounting for consulting services after checking equivalent function/extent/quality/cycle |
| excluded_use | automatic market comparison, sales-growth or client emission-reduction credits; completeness claims with unverified service identity/missing inventory |
| required_metadata | all reference qualifiers, supplier references/coverage, responsibility/processes, native units, Q, allocation/history/scenario versions |
| required_quality_disclosure | actual/pending/scenario status, unresolved UUIDs, missing quantities, exclusions, representativeness and uncertainty |
| update_trigger | changes in function/scope, supplier coverage, actual technology/route, capacity, history corrections, acceptance or later completion |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | United Nations Statistics Division, CPC Ver. 3.0 Explanatory Notes, 30 June 2025; pp. 413–416. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full category and parent/neighbour boundaries; not current law or empirical inventory evidence |
| `ghg-product-2011` | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), printed pp. 28, 31, 36, 42, 62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional unit, service magnitude/duration/quality, boundary disclosure and allocation principles. No marketing-specific factors or universal capital lifetime; detailed candidate collection/temporal formulas are authored method designs, not verbatim source prescriptions |
