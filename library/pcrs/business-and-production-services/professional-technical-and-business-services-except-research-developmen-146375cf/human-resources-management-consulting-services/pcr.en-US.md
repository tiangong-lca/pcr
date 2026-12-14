---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.human-resources-management-consulting-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Human resources management consulting services

## 1. Scope and Applicability

This category covers advice, guidance and operational assistance concerning an organization's human resources strategies, policies, practices and procedures across providers, sectors and delivery modes. It covers recruitment strategy, compensation and benefits design, performance measurement/appraisal, organizational development within and between groups, employee training/development needs, outplacement procedures and assistance plans, succession planning, compliance advice on health/safety/workers' compensation/employment equity, labour-management relations and HR audits. An assignment may cover one or several of these functions; a payroll or recruitment example does not delimit the category. [un-cpc3-2025]

The study declares its actual functional strata, client establishments, workforce/role coverage, jurisdictions, advice versus operational assistance, evidence cut-off, acceptance tests, deliverables and contracted support duties. A recommendation, consultant hour, worker headcount, salary expenditure or predicted performance gain is not a completed consulting output. Recruitment execution/placement, routine payroll or benefits administration, staff outsourcing, training delivery, legal representation and separately supplied IT implementation are distinct duties. If bundled, assess and inventory each actual duty, distinguish its output and boundary, and justify whether a combined qualified functional unit or separately modelled service is appropriate. Training-needs advice does not automatically include running training. Outplacement advice does not automatically include placement outcomes. Actual employee interviews, surveys, HR audits, workplace observations, negotiations, workshops and travel must be assessed even if no physical report is printed. [un-cpc3-2025]

UN classification is scope evidence, not current labour-law authority or proof of compliance. Record applicable current jurisdiction/version and qualified advice review in the foreground; absence is an evidence gap. The detailed collection, resource, stock and temporal rules below are authored candidate modelling protocols; the GHG source supports general functional/reference, boundary transparency and allocation principles only. Its optional treatment of some non-attributable processes does not approve omission of relevant supporting resources here, and its examples are not consulting factors or all-impact LCA certification. [ghg-product-2011]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.human-resources-management-consulting-services |
| classification_refs | CPC 3.0 83113; classification context, not accepted mapping authority |
| covered_products | HR strategy/policy/practice/procedure advice, guidance and operational assistance across all functions in section 1 |
| excluded_products | Standalone placement/recruitment execution, payroll/benefits administration, labour supply, training delivery, legal representation and IT implementation; assess actual bundled duties explicitly |
| representative_product | One accepted HR consulting assignment for a declared client population and functional scope; illustrative, not a category restriction |
| production_route | Commission and scope; collect evidence; diagnose and design; consult stakeholders; verify and deliver advice; fulfil support and attributable residual duties |
| market_state | Remote, on-site or hybrid; internal/external specialists and subcontractors; provider-neutral, with jurisdiction and reporting period declared |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | HR management advice/guidance/operational assistance with declared functional strata and accepted deliverables |
| How much | One completed and accepted, equivalently qualified consulting assignment |
| How well | Contracted evidence coverage, privacy controls, review, client acceptance criteria, limitations and promised corrections/support met; no guaranteed employment or business outcome |
| How long or cycle | Defined commission-to-acceptance interval plus declared correction, retention/deletion and support periods; record start/end dates and all future duties, with provisional scenarios distinguished |
| reference_flow_link | `accepted_hr_assignment` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Human resources management consulting assignment |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional strata; client and workforce/role coverage; establishments; jurisdiction and evidence cut-off; advice/operational assistance and bundled-duty separation; accepted deliverables and tests; commission/acceptance/support/retention dates; privacy and lawful data access; provider/site/supplier boundary; cohort Q and unfinished/failed work; allocation and stock history; future duties/scenarios and unresolved identities |

Count support identifies a unit only, not a verified HR service flow. Q is the positive count of completed, accepted assignments in a homogeneous declared cohort. Heterogeneous scopes/coverage/quality/intervals require separate results; hours and workforce coverage are descriptors and allocation evidence, not conversion factors into Q. Service output is normalized once to 1 Item(s). [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `completed_output` | accepted_hr_assignment | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count Q completed and accepted equivalent assignments; output Q/Q = 1 Item(s); exclude incomplete/failed work from Q but retain attributable burdens. |
| `native_energy` | electricity rows | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Meter native kWh, allocate within a matched interval, convert 1 kWh = 3.6 MJ, then divide by original cohort Q once. Do not equate MJ to an environmental impact. |
| `quantity_layers` | all input and waste rows | Row-specific physical/service property | Row-specific unit | Retain native quantity N, supplier reference quantity R with the same identity/property/unit, expanded environmental vector B in its own units, allocation share and cohort Q separately; only compatible service/product inputs use N/R. Supplier references do not convert money or consultant hours to physical flows. |
| `mass_and_stock` | paper, toner, water, waste and refrigerant | Mass | kg | Use measured net mass; volume conversion requires measured density and conditions; paper count uses measured grammage/area or batch weighing, cartridge/computer count uses measured actual configuration mass for waste conversion. No assumed per-device mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Commissioned HR consulting scope with client-owned records and workforce already existing; disclose cut-off, lawful access and previously incurred resource/stock burdens |
| starting_condition_role | Administrative and evidence starting condition, not a zero-burden reset of resources actually consumed |
| product_classification_scope | Whole HR management consulting category; actual assignment functional scope declared separately |
| recursive_input_rule | Subcontracted HR consulting input is recorded only with equivalent verified function, deliverables and native supplier reference; stop recursion at a declared supplied boundary and expand its upstream dataset once |
| upstream_dataset_requirement | Each purchased service/material/energy/asset share has a compatible upstream reference, geography/time/technology and coverage; unverified suppliers remain gaps, never zero |
| disclosure | Foreground sites, client-provided facilities, remote work, travel, research/interview/workshop modes, supporting resources, included capital/overhead, stock carry-in, future duties and cut-offs; no automatic client-wide inventory or benefit credits |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_hr_functions` | Include actual attributable diagnosis/design/stakeholder engagement and delivery across each declared HR stratum. Client data collection, sampling, paid databases, survey hosting, translation and specialist advice are assessed; instantiate separate atomic supplier inputs when present. Exclude routine client operations except resources actually caused/provided for this assignment; assess bundled execution separately. | un-cpc3-2025 |
| `boundary_resources` | Include attributable electricity, heating, facilities, water, equipment/components, consumables, computing/hosting, travel and waste management with explicit process ownership. Additional actual fuels, heat carriers, cleaning agents, refrigerants and emissions need separate specific cards and protocols. Supplier-covered activities cannot be duplicated as foreground releases. Relevance gaps stay visible. | ghg-product-2011 |
| `boundary_time` | Preserve initial preparation, failed/reworked activities, idle supporting capacity and contracted post-acceptance support/retention/deletion. Allocate current operations by current event drivers, not a fictional lifetime HR entitlement. Only a real reusable asset/source has a conserved lifetime ledger; finite support/retention/deletion and residual duties use the event register in section 8. No general amortization of ordinary advice or recommendations. | ghg-product-2011 |
| `boundary_no_credit` | Salary savings, reduced employee turnover, compliance risk changes and forecast productivity effects are not inventory exchanges or avoided-emission credits. A separate consequential comparison needs its own evidence and scenario; it cannot silently offset the consulting inventory. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| hr_evidence | Commission, evidence collection and diagnosis | required | Every assignment; survey/interview/audit routes assessed individually | Foreground HR evidence, lawful access and sampling | Declared assignment cohort Q |
| hr_design | HR strategy, policy and procedure design | required | Actual functional strata and specialist research | Analysis and options, including compensation/performance/succession/compliance | Declared assignment cohort Q |
| hr_dialogue | Stakeholder consultation and facilitated review | conditional | Interviews, organizational/labour relations workshops or review sessions actually occur | Group/site/remote engagement, not automatic training delivery | Declared assignment cohort Q |
| hr_mobility | Assignment travel | conditional | Actual staff/participant movement attributable to work | Actual itinerary and mode | Declared assignment cohort Q |
| hr_support | Facilities, equipment and shared support | conditional | Actual attributable supporting resources exist | Current operations and actual reusable asset ledger | Declared assignment cohort Q |
| hr_delivery | Delivery, acceptance and retained duties | required | Every assignment; subcontract and support conditional | Accepted advice output, corrections and retention/deletion | Q completed accepted assignments |
| hr_residual | Residual storage, transfer and verified treatment | conditional | Actual assignment/allocated asset waste arises | Native waste cohorts and original-Q settlement | Original generating cohort Q, not current receiving period |

### Process: Commission, evidence collection and diagnosis (`hr_evidence`)

#### Inputs

##### Product flows

###### Alternating current (`electricity_evidence`)

Meter or measured device-load integration for lawful HR record extraction, interviews and survey capture; future service periods retain explicit scenario and true-up, never a duplicated current meter total.

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × allocated native kWh / Q; cp_electricity_evidence records disjoint meter/period/driver and supplier-covered exclusions
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity_evidence`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity_evidence)
  - Upper: max(H_electricity_evidence)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity_evidence
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Personnel questionnaire hosting service (`survey_hosting`)

Only when hosted survey capture occurs; record provider data-region, response definition, storage duration, privacy and coverage; unreturned contacts are not completed responses but their actual burdens remain.

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Personnel questionnaire hosting service
- Flow property / unit: Completed hosted response / response
- Amount rule: Allocated actual completed hosted responses / Q; expand compatible supplier response reference once
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_survey_hosting`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_survey_hosting)
  - Upper: max(H_survey_hosting)
  - Unit: response
  - Basis: Per reference flow, independently screened by qa_matched_records for survey_hosting
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: HR strategy, policy and procedure design (`hr_design`)

#### Inputs

##### Product flows

###### Alternating current (`electricity_design`)

Meter or measured device-load integration for analysis, policy modelling and specialist review; future service periods retain explicit scenario and true-up, never a duplicated current meter total.

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × allocated native kWh / Q; cp_electricity_design records disjoint meter/period/driver and supplier-covered exclusions
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity_design`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity_design)
  - Upper: max(H_electricity_design)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity_design
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Salary benchmarking database access service (`benchmark_access`)

Conditional on actual licensed benchmark use; record dataset edition, population/job comparability, access period and supplier hosting coverage; salary values remain evidence, not material inputs.

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Salary benchmarking database access service
- Flow property / unit: Authorized access / session
- Amount rule: Actual logged access sessions allocated by function/client and original cohort / Q; match supplier session reference
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_benchmark_access`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_benchmark_access)
  - Upper: max(H_benchmark_access)
  - Unit: session
  - Basis: Per reference flow, independently screened by qa_matched_records for benchmark_access
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Stakeholder consultation and facilitated review (`hr_dialogue`)

#### Inputs

##### Product flows

###### Alternating current (`electricity_dialogue`)

Meter or measured device-load integration for actual consultation/workshop venue and equipment; future service periods retain explicit scenario and true-up, never a duplicated current meter total.

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × allocated native kWh / Q; cp_electricity_dialogue records disjoint meter/period/driver and supplier-covered exclusions
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity_dialogue`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity_dialogue)
  - Upper: max(H_electricity_dialogue)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity_dialogue
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Uncoated A4 office paper (`office_paper`)

Only actual printed interview/audit/workshop/delivery records; weigh net sheets or measure area and grammage; preserve report-retained mass and separate waste generation.

Mandatory quantity derivation and state restrictions: Full physical paper consumed C plus irreversible unused loss L by lot, divided by original Q; prior upstream burden postings never reduce this physical quantity; use calc_stock for separate unposted upstream accounting

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Uncoated A4 office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office_paper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_paper)
  - Upper: max(H_office_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for office_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Black laser-printer toner (`black_toner`)

Conditional on actual laser printing; identify cartridge and toner composition; weigh or use reconciled fill/return residual records. Cartridge shell is a separate actual component/waste, not included as toner mass.

Mandatory quantity derivation and state restrictions: Full physical toner consumed C plus irreversible unused loss L by lot / original Q, including material whose manufacturing burden was previously posted; separate unposted upstream accounting under calc_stock

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Black laser-printer toner
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_black_toner`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_black_toner)
  - Upper: max(H_black_toner)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for black_toner
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Assignment travel (`hr_mobility`)

#### Inputs

##### Product flows

###### Passenger rail transport service (`rail_travel`)

Only actual rail itineraries for interviews/site audit/facilitation; distinguish commute, multi-client travel and class/region/date; other modes require separate cards.

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger distance / passenger-km
- Amount rule: Sum actual attributable passenger count × route distance × causal share / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rail_travel`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_rail_travel)
  - Upper: max(H_rail_travel)
  - Unit: passenger-km
  - Basis: Per reference flow, independently screened by qa_matched_records for rail_travel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Facilities, equipment and shared support (`hr_support`)

#### Inputs

##### Product flows

###### Alternating current (`electricity_support`)

Meter or measured device-load integration for shared network, lighting, cooling and attributable idle support; future service periods retain explicit scenario and true-up, never a duplicated current meter total.

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × allocated native kWh / Q; cp_electricity_support records disjoint meter/period/driver and supplier-covered exclusions
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity_support`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity_support)
  - Upper: max(H_electricity_support)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity_support
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Notebook computer (`notebook_asset`)

Only actual owned supporting notebook; asset ledger covers manufacture/acquisition, transport, repair/replacement components and retirement with distinct events and actual inventory. Rented/provider-covered equipment is accounted through its compatible service without duplicate manufacture.

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Notebook computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Allocated remaining native acquisition equivalent Nrem × phase usage / phase remaining capacity / original Q; preserve historical native shares and expanded vector separately
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_notebook_asset`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_notebook_asset)
  - Upper: max(H_notebook_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for notebook_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Office room occupancy service (`office_occupancy`)

Only actual supplier occupancy; record facility construction/maintenance/operations coverage. Subtract exactly those activities separately metered here; unresolved landlord coverage is a gap, not zero.

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Office room occupancy service
- Flow property / unit: Area-time / m2 h
- Amount rule: Allocated measured occupied area × matching occupied hours / Q; reconcile to supplier m2 h reference
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office_occupancy`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_office_occupancy)
  - Upper: max(H_office_occupancy)
  - Unit: m2 h
  - Basis: Per reference flow, independently screened by qa_matched_records for office_occupancy
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Municipal tap water (`tap_water`)

Only actual attributable use not already in occupancy supplier; distinguish consumption, discharge and storage; process-owned meter interval and occupancy drivers required.

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Municipal tap water
- Flow property / unit: Mass / kg
- Amount rule: Allocated actual metered withdrawal converted with measured applicable density / Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tap_water`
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

##### Elementary flows

###### 1,1,1,2-Tetrafluoroethane to air (`hfc134a_release`)

Only documented equipment actually charged with HFC-134a and an evidenced release; reconcile opening/closing charge, additions, recovered transfers and losses per equipment interval. Other refrigerants need separate identity/cards. Exclude releases already inside a supplier dataset.

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: 1,1,1,2-Tetrafluoroethane to air
- Flow property / unit: Mass / kg
- Amount rule: Allocated measured/modelled species-specific released mass / Q; no generic CO2 combustion formula
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hfc134a_release`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hfc134a_release)
  - Upper: max(H_hfc134a_release)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hfc134a_release
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Delivery, acceptance and retained duties (`hr_delivery`)

#### Inputs

##### Product flows

###### Alternating current (`electricity_delivery`)

Meter or measured device-load integration for delivery, acceptance, corrections and retention/deletion; future service periods retain explicit scenario and true-up, never a duplicated current meter total.

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: 3.6 × allocated native kWh / Q; cp_electricity_delivery records disjoint meter/period/driver and supplier-covered exclusions
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity_delivery`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity_delivery)
  - Upper: max(H_electricity_delivery)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity_delivery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Human resources management consulting assignment (`hr_subcontract`)

Only actual independently supplied equivalent service; partial deliverables cannot be assumed equal to a full assignment; document function, scope, supplier boundary and causal contribution or keep relationship under review.

Mandatory quantity derivation and state restrictions: Allocated actual N equivalent accepted supplied assignments / original Q, in Item(s)/Item(s); supplier expansion is separate under calc_supplier

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Human resources management consulting assignment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hr_subcontract`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hr_subcontract)
  - Upper: max(H_hr_subcontract)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for hr_subcontract
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Human resources management consulting assignment (`accepted_hr_assignment`)

Delivery owner maintains scope/functional-strata, coverage, review, acceptance and promised support/retention/deletion register; still-open duties remain assigned to this original Q.

Reference-output qualifications: Q/Q = 1 Item(s) completed output; Q counts only equivalent assignments with recorded acceptance

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Human resources management consulting assignment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_accepted_hr_assignment`
- Sources: `ghg-product-2011`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Residual storage, transfer and verified treatment (`hr_residual`)

#### Inputs

##### Product flows

###### Confidential office-paper sorting and shredding service (`paper_recycling`)

Only documented operator/technology accepts this paper and confirms actual sorting/shredding completion. Receipt alone remains pending. Recycling destination/output/residue and downstream duties require evidence; no automatic substitution credit.

Mandatory quantity derivation and state restrictions: Allocated actual verified completed treatment mass T in kg / original generating cohort Q; supplier expansion is separate under calc_supplier

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Confidential office-paper sorting and shredding service
- Flow property / unit: Mass treated / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_recycling`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_recycling)
  - Upper: max(H_paper_recycling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_recycling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Data-sanitized notebook dismantling service (`notebook_dismantling`)

Only actual evidenced dismantling route after authorized data sanitization; track battery and circuit board separately as actual downstream streams, not a generic landfill assumption. Other routes require separate cards and evidence.

Mandatory quantity derivation and state restrictions: Verified completed actual configured notebook kg by original asset beneficiaries / original Q; native mass only, supplier expansion separate under calc_supplier

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Data-sanitized notebook dismantling service
- Flow property / unit: Mass treated / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_notebook_dismantling`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_notebook_dismantling)
  - Upper: max(H_notebook_dismantling)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for notebook_dismantling
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Discarded uncoated office paper (`paper_waste`)

Record confidential-document retention expiry, destruction authorization, storage, handover and operator receipts by generating activity and lot. Delivery-retained paper is not yet waste.

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Discarded uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Actual dispatch mass by original generation cohort / that cohort Q; no inference that dispatch equals completed treatment
- Value mode: Calculated value (`calculated_value`)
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

###### Discarded notebook computer (`notebook_waste`)

Actual retirement only; record asset serial/configuration, data-erasure authorization, component removals/reuse and net device mass. Do not infer a fixed weight from item count.

Complete collection and normalization conditions: per 1 Item(s) accepted HR consulting assignment from original cohort Q

- Selected flow: Discarded notebook computer
- Flow property / unit: Mass / kg
- Amount rule: Actual measured configured retired mass dispatched × original beneficiary allocation / each original cohort Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_notebook_waste`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_notebook_waste)
  - Upper: max(H_notebook_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for notebook_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocate_events` | Subdivide directly metered/process-specific activities first. For each shared event retain total native quantity, exact interval, all beneficiaries, driver numerator/denominator and exclusions; causal physical/service use is preferred, documented alternatives require rationale and sensitivity. Driver shares sum to one, including other clients, failed work, rework and idle use; assign attributable failure/idle burdens to the responsible service or disclosed overhead pool, never erase them by omitting output. Fees, compensation amounts and employee counts are not universal burden drivers. | ghg-product-2011 |
| `allocate_layers` | Inventory amount cards report native quantities n=N/Q (or completed treatment T/Q), never a ratio N/R_s or an expanded environmental vector. For a purchased compatible technosphere input, keep supplier reference R_s in the same native unit and supplier vector B_s per R_s separate from complete acquisition/source-event vector B0. Expand allocated N once as E=(N/R_s)×B_s/Q. If allocation share a is not already included in N, use aN and apply a once. Complete source-event B0=(N0/R_s)×B_s before phase release; a carried B0 or stock/asset vector is not expanded again. Output, waste-custody and direct HFC quantities do not invoke supplier expansion. Environmental vector units remain distinct; neither native stock nor kg CO2 becomes hardware. Stock physical-only rows use the exclusive upstream representations in stock_history. | ghg-product-2011 |
| `finite_duty_settlement` | Delivery owns the finite duty register; the named performing-process owner and linked row protocol own each measured or projected resource event. Each support, retention, deletion, correction and pending residual event retains stable duty/source-event IDs, original cohort/Q, obligation interval/status, raw and canonical native quantities/units, compatible R_s/B_s when used, scenario and actual versions, prior posting ID/native quantity/vector and one settlement mode/key. A current actual replaces the same event scenario or posts one delta from the prior posting, never both, with no new service output. Retired scenario versions remain immutable history and are not active inventory. Pending duties remain explicitly projected; actual-only results and actual-plus-pending full-obligation projections are labelled separately. No finite event is assigned a blanket consulting lifetime share. | ghg-product-2011 |
| `asset_history` | Only actual reusable assets use a phase ledger. At acquisition bind N0 in native units, supplier R, complete source-event vector B0, attributable boundaries and evidence-based capacity C0. At a phase opening carry remaining native equivalent Nrem, remaining vector Brem and remaining capacity Crem after immutable historical postings. Current phase usage d gives native share Nrem*d/Crem and vector share Brem*d/Crem; include every beneficiary and failed/idle consumption. Every native component j satisfies N0_j = posted_j + remaining_j; each vector component k satisfies B0_k = posted_k + remaining_k. Repairs/components are distinct source events with their own N/R/B and beneficiaries; replacement cannot manufacture the original device again. Prospective capacity revision carries the unchanged remaining N/B to the new evidenced remaining capacity; it never rewrites historical shares. At retirement distribute all remaining N/B to evidenced original beneficiaries by a declared causal driver, true-up each old Q once, and close balances; do not move residual to the newest client by default. Unknown history/capacity remains review, not an invented life. | ghg-product-2011 |
| `stock_history` | Paper, toner and actual stocked replacements have separate physical and upstream-accounting ledgers by immutable lot/sub-lot and source-event membership. Physical stock follows the declared-boundary transfer equation in calc_stock; the native flow card always gives full (C+L)/Q, including physical material with a historical manufacturing posting. In the upstream ledger U0 is the original supplier-requirement equivalent in native units, not extra physical stock: U0=U_prior+U_current+U_remaining; separately complete source-event B0=B_prior+B_current+B_remaining for every environmental component. Bind original N0/R_s/B_s and B0, prior posting IDs/recipient original Q/basis, opening unposted U/B, current consumed/lost tagged sub-lots and released U/B, and remaining U/B. Manufacturing-equivalent portions already posted are excluded only from current upstream release, never from physical consumption. Current irreversibly unused unposted stock loss releases its attributable U/B; posted loss still leaves full physical loss visible without repeat manufacture. Choose exactly one upstream representation per source event: carried_vector books B_current/Q directly with no further expansion; unposted_supplier_requirement books U_current/R_s×B_s/Q instead, with compatibility and reconciliation to B_current. Mark physical-only paper/toner cards as not independently expandable upstream; never add physical (C+L)/R_s expansion to either representation. No second purchase/manufacture vector or re-expansion of carried B is allowed. Original/prior/current/remaining histories and closing stock persist across periods; ordinary advice is not assumed to be a reusable intellectual product. | ghg-product-2011 |
| `waste_time` | Preserve waste generation, producer storage, dispatch, transit, operator receipt and actual completed treatment separately for each material/cohort/interval. Producer opening+generation = dispatch+producer closing; transit opening+dispatch = receipt+transit closing; operator opening+receipt = completed input+operator closing. Returns or other transfers require explicit signed additions with matched counterparty records. The treatment physical-process ledger uses the actual-feed and stock-change rule in calc_waste. Completed input is not subtracted twice when transformed outputs/losses are tracked. Track water/air exchanges separately; no assumed dry-mass closure when chemistry changes. Treatment outputs and releases already covered in a matched supplier vector are not added again. Operator custody stocks use original-input pending status equivalents including not-yet-fed and unfinished processing portions, separately from physical process stocks. | ghg-product-2011 |
| `waste_original_q` | Actual operator treatment belongs to the waste-generating service/asset beneficiaries and their original Q even in a later period. Receipt alone is pending; store scenarios and actuals as different versions. Actual replaces a prior scenario or posts one versioned delta, not both. Current sorting/dismantling operational events use actual event quantities/drivers, not a lifetime share. All actual contractual and end-of-life pending duties remain finite identified events with original generating responsibility under the section 8 register; this PCR defines no lifetime waste-obligation amortization. Pending downstream battery, circuit board, paper residue and other actual routes remain explicit duties. | ghg-product-2011 |
| `no_co_product_claim` | HR advice and included printed reports are one declared consulting function. A report or customer business gain is not automatically a separate co-product or credit. Separately valuable outputs require demonstrated function, subdivision and reviewed allocation; no automatic avoided recruitment, wage or training burden. | un-cpc3-2025; ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

The following are process-owned prospective protocols, not claims that a real consulting project or supplier has already been measured. Record actual collector, instrument/source, consent/access authority, transformations, interval, raw units, uncertainty and owner. Keep personal HR records protected and publish only authorized aggregated evidence. A protocol's named owner resolves coverage and rejects unsupported conversions. No numerical activity ranges, service lives or supplier factors are prescribed.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_electricity_evidence | hr_evidence | electricity_evidence | Measured or auditable foreground record | Process energy owner hr_evidence: meter/device ID; kWh start/end or measured W×h; dated intervals; scope/client/function/session; grid/provider/voltage; supplier-covered events; all driver shares; finite-duty register duty_id/source_event_id/performing owner/protocol/interval/status; scenario and actual versions; prior native quantity/unit and vector posting IDs; settlement mode/key; original Q | Read process submeter or actual device-power integration; reconcile site/landlord/cloud covered totals and interview/design/workshop/support/delivery time logs Mandatory aggregation derivation: Disjoint interval kWh×causal share; reconcile all beneficiaries and convert ×3.6, divide by original Q once | kWh; W; h; MJ | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_electricity_design | hr_design | electricity_design | Measured or auditable foreground record | Process energy owner hr_design: meter/device ID; kWh start/end or measured W×h; dated intervals; scope/client/function/session; grid/provider/voltage; supplier-covered events; all driver shares; finite-duty register duty_id/source_event_id/performing owner/protocol/interval/status; scenario and actual versions; prior native quantity/unit and vector posting IDs; settlement mode/key; original Q | Read process submeter or actual device-power integration; reconcile site/landlord/cloud covered totals and interview/design/workshop/support/delivery time logs Mandatory aggregation derivation: Disjoint interval kWh×causal share; reconcile all beneficiaries and convert ×3.6, divide by original Q once | kWh; W; h; MJ | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_electricity_dialogue | hr_dialogue | electricity_dialogue | Measured or auditable foreground record | Process energy owner hr_dialogue: meter/device ID; kWh start/end or measured W×h; dated intervals; scope/client/function/session; grid/provider/voltage; supplier-covered events; all driver shares; finite-duty register duty_id/source_event_id/performing owner/protocol/interval/status; scenario and actual versions; prior native quantity/unit and vector posting IDs; settlement mode/key; original Q | Read process submeter or actual device-power integration; reconcile site/landlord/cloud covered totals and interview/design/workshop/support/delivery time logs Mandatory aggregation derivation: Disjoint interval kWh×causal share; reconcile all beneficiaries and convert ×3.6, divide by original Q once | kWh; W; h; MJ | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_electricity_support | hr_support | electricity_support | Measured or auditable foreground record | Process energy owner hr_support: meter/device ID; kWh start/end or measured W×h; dated intervals; scope/client/function/session; grid/provider/voltage; supplier-covered events; all driver shares; finite-duty register duty_id/source_event_id/performing owner/protocol/interval/status; scenario and actual versions; prior native quantity/unit and vector posting IDs; settlement mode/key; original Q | Read process submeter or actual device-power integration; reconcile site/landlord/cloud covered totals and interview/design/workshop/support/delivery time logs Mandatory aggregation derivation: Disjoint interval kWh×causal share; reconcile all beneficiaries and convert ×3.6, divide by original Q once | kWh; W; h; MJ | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_electricity_delivery | hr_delivery | electricity_delivery | Measured or auditable foreground record | Process energy owner hr_delivery: meter/device ID; kWh start/end or measured W×h; dated intervals; scope/client/function/session; grid/provider/voltage; supplier-covered events; all driver shares; finite-duty register duty_id/source_event_id/performing owner/protocol/interval/status; scenario and actual versions; prior native quantity/unit and vector posting IDs; settlement mode/key; original Q | Read process submeter or actual device-power integration; reconcile site/landlord/cloud covered totals and interview/design/workshop/support/delivery time logs Mandatory aggregation derivation: Disjoint interval kWh×causal share; reconcile all beneficiaries and convert ×3.6, divide by original Q once | kWh; W; h; MJ | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_survey_hosting | hr_evidence | survey_hosting | Measured or auditable foreground record | Survey lead: provider; data region; authorized sample; returned response IDs; failed contacts; session/storage dates; hosting boundary; consent; Q | Export pseudonymized hosted-response and storage logs, reconcile sample response disposition and supplier response definition Mandatory aggregation derivation: Sum compatible completed responses by cohort; allocate failed contacts and hosting retention to causal work without inventing output | response | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_benchmark_access | hr_design | benchmark_access | Measured or auditable foreground record | Research lead: edition; HR strata; job/population comparability; licensed provider; access session IDs; dates; R; hosting cover; Q | Export database audit logs and license reference; research lead verifies what one supplier session covers Mandatory aggregation derivation: Allocate actual access sessions by causal assignment; reconcile supplier R once; do not use salary values as quantities | session | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_office_paper | hr_dialogue | office_paper | Measured or auditable foreground record | Facilitation records owner: lot; opening/receipt/consumed/lost/closing kg; retained report mass; waste generated; physical-only expansion flag; exclusive stock_upstream_mode; original N0/R_s/B_s/B0/U0; prior posting IDs/recipient/basis/original Q; opening unposted U/B; tagged consumed/lost sub-lots; current released U/B; remaining U/B; current Q; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Calibrated batch weighing or sheet area×measured grammage; reconcile print/destruction register and carried upstream lot vector Mandatory aggregation derivation: Full physical (C+L)/Q; do not subtract prior postings from physical mass; separately release tagged unposted U/B in exclusive upstream mode and carry physical stock plus remaining U/B For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | kg | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_black_toner | hr_dialogue | black_toner | Measured or auditable foreground record | Print owner: toner formulation; lot; cartridge gross/tare; opening/fill/return residual; printed job; unused loss; lot/sub-lot source membership; physical-only expansion flag; exclusive stock_upstream_mode; original N0/R_s/B_s/B0/U0; prior posting IDs/recipient/basis/original Q; opening unposted U/B; current released U/B by consumed/lost sub-lot; remaining U/B; current Q; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Measure net toner inventory change and job attribution; supplier fill/return evidence checked, shell excluded Mandatory aggregation derivation: Reconcile each toner lot/sub-lot physical C/L/closing and all jobs; full physical (C+L)/Q; prior manufacturing postings affect only unposted U/B release, never physical mass; retain remaining U/B and unused physical stock For applicable consumable lots apply the complete stock transfer equation; unused outbound material is not current consumption/loss and retains its original burden state with counterparty receipt. | kg | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_rail_travel | hr_mobility | rail_travel | Measured or auditable foreground record | Travel owner: itinerary; passenger count; distance evidence; train class/region/date; purpose; all beneficiary tasks; supplier reference; Q | Reconcile tickets, attendance and route-distance evidence; distinguish commute/multi-client routing and actual travel mode Mandatory aggregation derivation: Sum person×route km after causal shared-trip allocation; expand compatible passenger-km dataset once | passenger-km | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_notebook_asset | hr_support | notebook_asset | Measured or auditable foreground record | Asset custodian: serial/configuration; N0/R/B0; source events; acquisition/transport/repair/component/end-of-life cover; C0; phase opening N/B/C; historical postings and old Q; all usage/idle/failed beneficiaries; revision/retirement records | Audit invoices and upstream source objects, device usage logs and component/repair records; sign capacity evidence and conservation ledger, not a default life Mandatory aggregation derivation: Allocate remaining native/vector by phase actual device-hours over same-unit remaining capacity; retain old postings and distribute retirement residual to original beneficiaries | Item(s); device-hour; vector-specific units | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_office_occupancy | hr_support | office_occupancy | Measured or auditable foreground record | Facilities owner: measured area; occupied hours; site; clients; construction/maintenance/utility inclusions; landlord R; separately inventoried events; Q | Reconcile room bookings and measured floor plan with supplier inventory boundary and interval Mandatory aggregation derivation: Area×hours within matched interval allocated across every beneficiary; remove exactly duplicated utility/asset event coverage | m2 h | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_tap_water | hr_support | tap_water | Measured or auditable foreground record | Facilities water owner: meter; opening/closing readings; volume unit; density/temperature evidence; clients/occupied hours; consumed/discharged/stored splits; landlord coverage; Q | Read actual water meter and site supply/withdrawal records; verify volume-to-mass conversion and attribution Mandatory aggregation derivation: Reconcile native withdrawal and partition; allocate only uncovered use; conversion before original Q normalization | m3; kg | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_hfc134a_release | hr_support | hfc134a_release | Measured or auditable foreground record | Facilities refrigeration owner: equipment ID; confirmed HFC-134a charge; opening/closing kg; top-ups; recovery/export/import; measurement/model basis; supplier-covered release; beneficiaries; Q | Species-specific leak test/service mass balance with measured transfer records and uncertainty; reject CO2 fuel formula Mandatory aggregation derivation: Reconcile charge balance per equipment/time, allocate uncovered release by causal cooling service and original Q | kg HFC-134a | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_hr_subcontract | hr_delivery | hr_subcontract | Measured or auditable foreground record | Delivery procurement owner: supplier identity; function/strata/coverage; accepted deliverables; N; compatible R_s unit and B_s per R_s; complete event B0 distinct; boundaries; period; overlap events; Q | Inspect actual supplier deliverable/acceptance and full reference dataset; reject unverified partial-to-full equivalence Mandatory aggregation derivation: For equivalent supplied assignments, aggregate allocated native N and card N/Q; keep R_s and B_s per R_s separately, expand only under calc_supplier once; subdivide overlap | Item(s) | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_accepted_hr_assignment | hr_delivery | accepted_hr_assignment | Measured or auditable foreground record | Delivery owner: assignment IDs; HR functional strata; workforce/roles/sites; jurisdiction/cut-off; contract dates; acceptance tests/sign-off; support/retention/deletion finite-duty register with duty/source-event IDs, responsible performing process/protocol, actual/future interval/status, native quantity/unit, supplier R_s/B_s if used, scenario/version, prior posting quantity/vector/ID, actual version and unique replacement/delta key; failures/WIP; original Q | Verify client-approved accepted deliverable register and qualified evidence review; reconcile open duties and separate failed/WIP records | Item(s) | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | Count only equivalent accepted Q>0 and output Q/Q; retain original Q for later corrections and future-duty scenarios | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_paper_waste | hr_residual | paper_waste | Measured or auditable foreground record | Residual owner: paper lot; generation event/process; original Q; retention/destruction authorization; producer/transit/operator opening and closing kg; generated/dispatched/received/completed kg; dates/operator/routes; scenario/actual event versions | Weigh paper handovers and reconcile custody manifests/receipts across each interval, matched to generation and downstream completion records Mandatory aggregation derivation: Separate generation/storage/dispatch/receipt/completion by original cohort; each interface reconciles, dispatch output is not completion | kg | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_notebook_waste | hr_residual | notebook_waste | Measured or auditable foreground record | Residual asset owner: asset serial/configuration; source beneficiaries/old Q; data erasure authorization; measured net kg; removed components; transfer dates; custody opening/closing stocks; operator receipt/completion; pending route | Calibrated net device/component weighing and asset retirement register matched to licensed operator custody evidence Mandatory aggregation derivation: Retain actual Item(s)-to-kg measurement and original beneficiary shares; separate transfer and completed treatment, no duplicate component mass | kg; Item(s) | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_paper_recycling | hr_residual | paper_recycling | Measured or auditable foreground record | Treatment owner: material/cohort/old Q; operator/technology; producer/transit/operator stocks; dispatch/receipt/completion dates and kg; sorting outputs/residue; auxiliary inputs/releases; supplier R_s unit and B_s per R_s; complete event B0 distinct; scenario version and prior postings; physical processing control volume and common interval; actual_feed with dates and original-lot links; separately completed original input; physical process opening/closing including WIP and held treated products/residues; actual auxiliary/other physical inputs and outputs; original-input pending equivalents and evidenced conversion; unfinished-work resources; once-only supplier-stage coverage | Obtain actual completion certificate, operator material balance and compatible full treatment dataset, not just collection receipt Mandatory aggregation derivation: Separate custody/transformation balances; native completed card T/Q; separate compatible expansion (T/R_s)×B_s/Q once; replace scenario or post one delta to old Q Use actual feed in the physical process ledger, separately reconciling completed original input and pending status including WIP; completion of historical WIP requires no new feed in the current interval. | kg completed; vector-specific units | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |
| cp_notebook_dismantling | hr_residual | notebook_dismantling | Measured or auditable foreground record | Treatment owner: configured asset kg; erasure clearance; original beneficiaries/old Q; operator/technology; receipt/completion dates; stocks; recovered fractions/battery/board/residue; auxiliary/releases; R/B cover; scenario/prior-event IDs; physical processing control volume and common interval; actual_feed with dates and original-lot links; separately completed original input; physical process opening/closing including WIP and held treated products/residues; actual auxiliary/other physical inputs and outputs; original-input pending equivalents and evidenced conversion; unfinished-work resources; once-only supplier-stage coverage | Inspect operator completion and measured dismantling outputs matched to asset chain; verify hazardous downstream routes and supplier coverage Mandatory aggregation derivation: Close custody and transformed-output balances, keep unfinished downstream responsibilities, post actual/delta to each original Q once Use actual feed in the physical process ledger, separately reconciling completed original input and pending status including WIP; completion of historical WIP requires no new feed in the current interval. | kg completed; vector-specific units | Each event and interval close | Whole commission/acceptance/support lifecycle; original cohorts retained across periods | Actual process sites and named supplier boundary; other clients reconciled | per reference flow | Named responsible owner; calibrated/readable originals; uncertainty; custody and source-event overlap audit |

### Finite duty event register

This register is a required linked record under cp_accepted_hr_assignment and each performing row's own protocol, not an extra service output or a new generic flow. Delivery coordinates completeness; the performing process signs activity, supplier coverage and settlement. One duty may have several source events, but every resource event has exactly one active representation per original cohort. Pending residual events link the existing waste custody/actual-completion ledger; receipt cannot set status to completed. Missing event evidence remains unresolved.

| Field | Required record and ownership |
| --- | --- |
| duty_id; source_event_id; process_id; row_id; protocol_id; responsible_owner | Stable contractual duty and specific energy/service/material event IDs; named performing-process owner; exact owning row/protocol; cp_accepted_hr_assignment maintains the cross-process obligation list |
| original_cohort_id; original_Q; beneficiary_share; acceptance_id | Original accepted cohort and positive Q, original acceptance and causal allocation; all shares reconciled; settlement does not generate another acceptance/output |
| obligation_interval; actual_interval; status; scope | Due start/end and actual start/end where known, support/retention/deletion/residual function, site/supplier boundary, pending/scenario/completed/cancelled status with evidence; future remains future |
| raw_native_quantity; raw_unit; canonical_native_quantity; canonical_unit; conversion | Scenario or measured quantity with original evidence and conversion, allocation included once; e.g. kWh to MJ. Direct releases/custody retain native accounting without invented supplier R |
| supplier_id; R_s; R_s_unit; B_s; B_s_units; supplier_version; source_event_B0 | Only for a compatible purchased input: supplier vector per matched reference R_s, separate from complete event B0; record boundaries/overlap and expand once; unsupported fields remain unverified, not inferred |
| scenario_id; scenario_version; evidence_id; actual_version; actual_evidence_id | Original scenario identity/version/evidence and subsequent measured version/completion evidence; never label a forecast as an actual observation |
| prior_posting_id; prior_native_quantity_unit; prior_vector_units; prior_original_Q; prior_status | Exact prior posted pre-normalization native quantity and expanded event vector, units, original Q and active/superseded state; zero only with proved absence, not unknown history |
| settlement_mode; settlement_key; replaced_posting_id; delta_native_unit; delta_vector_units; active_posting_id | Exactly one replacement OR delta mode keyed by duty_id/source_event_id/original_cohort_id/actual_version; replacement retires prior active representation, delta equals actual minus that identified prior native/vector in matched units and is posted once; retain all versions and reconciliation |

A negative settlement delta corrects a prior projected amount; it is not a new physical negative consumption, elementary removal or avoided-emission credit. An actual-only inventory uses measured actual activity; a forecast-inclusive full-duty projection uses the unique active actual or pending scenario for each event, with status disclosed. Do not add full actual plus full prior scenario plus delta, or re-expand an already expanded event vector. Finite events stay event obligations even if their scheduled dates are years later; no unsupported durable-waste lifetime exception is defined.

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_output` | accepted_hr_assignment | Q = count of accepted equivalent assignments; normalized output = Q/Q = 1 Item(s); Q>0 | Acceptance register; qualifiers; cohort dates; failed/WIP register | 1 Item(s) declared output with original Q provenance | ghg-product-2011 |
| `calc_native` | All current-event rows | N_p,c = sum of disjoint measured event quantities times causal shares; native inventory n_p,c = N_p,c / Q_c. Direct HFC release, waste-custody quantities and completed output remain native quantities without supplier expansion; purchased technosphere expansion is separately calc_supplier and carried stocks separately calc_stock | Process-owned raw records; all beneficiary drivers; original Q_c; supplier N/R/B coverage | Native inventory and separately labelled expanded vector | ghg-product-2011 |
| `calc_supplier` | Actual purchased compatible technosphere inputs, including hr_subcontract and paper_recycling | Native card n=N_allocated/Q (t=T_allocated/Q for treatment). Separately E=(N_allocated/R_s)×B_s/Q, where B_s is supplier vector for R_s of the identical unit/function; full source-event B0=(N0/R_s)×B_s is distinct. Do not expand direct HFC/waste/output, physical-only carried stock or an already carried vector. | Allocated N or T; original Q; supplier R_s with unit; B_s per R_s; coverage; exclusive stock mode where relevant | Native card and separate vector/Q, never a ratio/vector as native amount | ghg-product-2011 |
| `calc_finite_duty` | Identified finite support/retention/deletion and pending residual events | For original cohort c and stable event e, native n_e=N_e/Q_c; compatible supplier E_e=(N_e/R_s)×B_s/Q_c only when required. Actual replacement removes prior active scenario and installs actual; alternative unique delta is ΔN=N_actual−N_prior and ΔB=B_actual−B_prior in matched units, posted once to the same Q_c. Preserve prior, active status, event IDs and one settlement key; pending events remain scenarios and no extra output is counted. | Finite event register; performing row protocol; raw/canonical quantity/unit; original Q; prior posting N/B/ID; supplier references if applicable; scenario/actual versions and evidence; one settlement mode/key | Actual-only inventory and separately labelled actual-plus-pending projection with one active representation per event | ghg-product-2011 |
| `calc_energy` | electricity rows | MJ_c = 3.6×kWh_c; device integration kWh = measured W×h/1000; no assumed computer power or office allocation factor | Meter/load records; same-interval drivers; supplier overlap exclusions | MJ/Q_c; supplier vector separately | ghg-product-2011 |
| `calc_asset` | notebook_asset and actual reusable source events | At phase opening Nrem/Brem/Crem, d allocation consumes Nrem×d/Crem and Brem×d/Crem; sum all phase d≤Crem. New remaining = opening minus all posted shares. Prospective capacity revision changes Crem only; retirement distributes remaining native/vector once to original beneficiaries and original Q | Original N0/R/B0/C0; immutable historical phase postings; actual usage/failed/idle; revised capacity evidence; retirement responsibility | Conserved native shares and vectors/Q_c with phase history and residual settlement | ghg-product-2011 |
| `calc_stock` | office_paper and black_toner | Physical stock follows the declared-boundary transfer equation in calc_stock and card quantity=(C+L)/Q regardless of prior upstream posting. Per source-event/sub-lot, U0=U_prior+U_current+U_remaining and B0=B_prior+B_current+B_remaining. Release only current unposted U/B for tagged consumed/lost fractions; select carried_vector B_current/Q OR compatible unposted_supplier_requirement (U_current/R_s)×B_s/Q, never both and never expansion of the physical-only row or carried B Declare the stock control volume, covered stores/users/transit, lot and common interval, with one compatible physical unit. Usable material still held within that boundary is closing stock, not consumed. Use mutually exclusive gross categories: opening+purchase_receipts+unused_transfer_in=actual_consumption+irreversible_unused_loss+unused_transfer_out+closing. unused_transfer_in includes unused returns from outside; unused_transfer_out includes unused supplier returns and outward reallocations. Neither is consumption, irreversible loss, waste generation or a new manufacture call. Do not also include those same events in purchase_receipts or in netted issues. For work-area issue/return records derive actual consumption from traced use and all ending stock; internal movements cancel once, and gross withdrawals minus returns alone cannot count external unused transfers as consumption. Retain dated paired counterparty/event IDs and each portion's original manufacturing status, history, units and responsible cohort/Q. Transfer unposted native equivalents and carried-vector coordinates with the unused portion rather than releasing them to current service. For each unposted native or vector coordinate separately: opening+receipts+transfer_in=posted_for_consumption_or_loss+transfer_out+closing; posted history stays immutable. Original remaining balances include traced transferred balances as well as locally held balances. This does not authorize new supplier expansion, an automatic credit/refund, or silent loss of responsibility. Unknown transfer status or signed reconciliation residual is an explicit blocking gap, never an inferred consumption or loss. | Paper and toner lot/sub-lot membership; physical P/C/L; original N0/R_s/B_s/B0/U0; prior posting IDs/recipient/basis/Q; opening unposted U/B; current releases; remaining U/B; exclusive upstream mode; original Q; declared stock boundary and interval; purchase_receipts; unused_transfer_in/out; actual_consumption; irreversible_unused_loss; all covered closing stocks; paired counterparty/event IDs; original portion/status/Q; native-equivalent and vector-coordinate transfer amounts and units; counterparty receipt; unresolved residual | Full physical consumed/lost native input; separately current unposted upstream representation/Q_c; conserved physical closing stock and remaining U/B | ghg-product-2011 |
| `calc_waste` | paper_waste; notebook_waste; paper_recycling; notebook_dismantling | Match interval/cohort: Sprod_open+G = D+Sprod_close; Strans_open+D = Rec+Strans_close; Sop_open+Rec = T+Sop_close. T is completion status only; the physical transformation ledger uses actual_feed and actual process stocks. For treatment, native input t_c=T_c/Q_c; supplier expansion only E_c=(T_c/R_s)×B_s/Q_c. B_s covers R_s in matching completed-kg units, not a complete event B0; settle to original Q_c by replacement or one delta from prior posted scenario Use one declared physical processing control volume and interval. Record actual_feed as the material crossing into that control volume during the interval, independently of completed_input, the original input whose named operation actually completed. Reconcile physical_process_open+actual_feed+auxiliary_in+other_physical_in=physical_process_close+products_out+residues_out+species_losses_out+other_physical_out. Physical closing includes unfinished material and held treated products/residues; output terms contain only actual exits, not production still held in closing stock. An equivalent stock-change form uses delta_process_stock=physical_process_close-physical_process_open and actual_feed on the input side. Use compatible physical mass/constituent/moisture bases, with each auxiliary water/reagent/gas and fate separately evidenced; energy retains its own units. completed_input is a completion-status quantity, never a substitute for actual_feed in this physical balance. Operator pending status includes both not-yet-fed and unfinished processing portions in evidenced original-input equivalents. Keep those equivalents separate from measured physical stocks, auxiliary mass and retained completed products; define and verify the conversion when composition changes, or retain a blocking reconciliation gap. Trace original portions so internal feed, completed output and transformation losses are not removed twice from the status ledger. A completed-input treatment supplier still uses evidenced completed_input/S, with the compatible positive supplier reference S (R_s where so named), then original Q once; actual-feed quantity is not a new supplier denominator or a completed treatment claim. Resources actually used on unfinished work remain recorded to the original cohort and reconciled against later supplier coverage, without omission or duplicate posting. Historical in-process stock can complete with zero new feed; a completed-sub-batch whole-cycle balance may be used only with an explicitly isolated sub-batch, matching inputs/outputs and evidenced zero process opening/closing, separately from the interval ledger. | Weighed waste/asset; generation cohort; three custody stocks and interfaces; actual completion/auxiliary/output records; supplier reference and scenario version; physical processing control volume and common interval; actual_feed with dates and original-lot links; separately completed original input; physical process opening/closing including WIP and held treated products/residues; actual auxiliary/other physical inputs and outputs; original-input pending equivalents and evidenced conversion; unfinished-work resources; once-only supplier-stage coverage | Separate dispatched kg/Q_c, completed kg/Q_c, pending stocks and actual treatment vector/Q_c without duplicate transformations | ghg-product-2011 |
| `calc_refrigerant` | hfc134a_release | Released kg = opening charge+actual additions+imports−closing charge−recovered/exported mass−other documented contained outputs; close species-specific balance with uncertainty and allocate only uncovered releases | Identified fluid/equipment; service scales; recovery logs; actual transfers; driver and Q | kg HFC-134a/Q_c; other species separately measured | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_hr_scope | Full HR category | Declare actual strata and all delivery modes, sample/workforce/role/site coverage, jurisdiction, review and limitations. Historical CPC never verifies current legal compliance. | Contract; function-coverage matrix; qualified review; lawful access register; accepted deliverables |
| dq_units | Every inventory row | Verify physical/service identity, exact unit/property and supplier reference; count support alone cannot prove service identity. Unresolved UUIDs/reference relationships remain disclosed. | Official full objects; unit chain; supplier scope; actual measurement method |
| dq_intervals | All events, assets and stock | Match intervals and cohorts; retain native quantities, source-event identities, posted/remaining vector, all beneficiaries, failed/idle/WIP and original Q. No silent zero for unsupported historical data. | Meter/usage logs; complete asset/stock ledgers; dated decisions and reconciliation |
| dq_waste | Every actual waste route | Verify generating responsibility, custody stages, actual operator/technology/completion, transformed mass balance and supplier overlap. Pending/scenarios cannot be actuals. | Weighing; manifests; actual receipts/completion; output/residue records; scenario replacement/delta log |
| dq_boundaries | Supporting resources and suppliers | Check facility/capital/component, utilities, cloud, survey/data, transport and retention/deletion completeness. Add atomic process-owned rows for actual omitted duties; evidence gaps are not non-applicability. | Process-owner scope and coverage audit; supplier full references; exclusion evidence and uncertainty |
| dq_privacy | HR foreground records | Use authorized protected originals; publish only appropriate aggregated non-identifying data while retaining inspectable lawful evidence. No invented personal data or asserted compliance. | Actual responsible owner; access/consent basis; protected audit trail; publication disclosure review |

### Synthetic non-unit examples

These are mathematical examples only, not empirical factors, service sizes, stock rates or prescribed technology. All quantities and environmental vectors below are synthetic. Example intervals are independent unless explicitly linked; units never convert between native items and vector kg CO2.

1. In one declared commission-to-support interval [t0,t1], Q=2 equivalent accepted assignments. Disjoint electricity meters total 24 kWh: evidence 6, design 8, dialogue 4, support 4 and delivery including scheduled support 2. All 24 kWh is attributable to this cohort, including failed/reworked tasks; there is no second landlord/cloud-covered entry. Input 24×3.6=86.4 MJ, normalized 43.2 MJ/Item(s); row values are respectively 10.8, 14.4, 7.2, 7.2 and 3.6 MJ/Item(s), summing 43.2. Output 2/2=1 Item(s). If actual future support differs, settle one versioned delta against original Q=2, not a new output.

2. An actual reusable asset example starts with N0=1 Item(s), supplier R=1 Item(s), B0=100 kg CO2 vector component, C0=1000 device-hour. Before current interval, 200 h and immutable postings 0.2 Item(s)/20 kg CO2 leave Nrem=0.8, Brem=80, Crem=800 h. Current interval consumes 200 h: successful work 100 h, failed work 50 h, attributable idle support 50 h; shares are 0.1/0.05/0.05 Item(s) and 10/5/5 kg CO2. All current 200 h support the Q=2 cohort, so native inventory is 0.2/2=0.1 Item(s)/Item(s) and vector 20/2=10 kg CO2/Item(s). Historical 0.2/20 plus current 0.2/20 plus remaining 0.6/60 closes original 1/100, with 600 h remaining. A prospective evidence-based revision of remaining capacity to 300 h retains 0.6/60 and all past postings unchanged. No retirement occurs in this example; later retirement must settle every residual to original beneficiaries by the retirement rule, rather than silently delete the remaining 0.6/60.

3. For one paper lot during [t0,t1] with Q=2, opening 10 kg plus receipts 4 kg = consumed 6 kg + irreversible unused loss 1 kg + closing usable stock 7 kg. Consumed paper contains 5 kg retained delivered reports and 1 kg generated waste; unused loss adds 1 kg waste, hence generation G=2 kg. Suppose the unposted carried upstream vector is uniformly 2 kg CO2/kg with no prior manufacture/consumption posting: opening vector 20 plus receipts 8 = consumed 12 + loss 2 + closing 14 kg CO2. Native consumed/lost input is 7/2=3.5 kg/Item(s); vector is 14/2=7 kg CO2/Item(s). This is not a physical emission at the office. A previously posted upstream portion would be excluded only before current vector booking; full physical consumed/lost mass is unchanged. A full purchase vector cannot also be added; physical stock cards are not independently expanded when carried-vector accounting is selected.

4. Link that new G=2 kg to an older paper cohort with Qold=4 and producer opening stock 1 kg. During [t0,t1], old/new balances remain separate: producer old 1+0−1=0 and new 0+2−1.5=0.5 kg; transit old 0+1−1=0 and new 0+1.5−1=0.5 kg; operator old 0+1−1=0 and new 0+1−0.5=0.5 kg. Thus total dispatch=2.5, receipt=2 and completed input T=1.5 kg, including old 1 and new 0.5 kg. Synthetic dry mechanical sorting with no auxiliary mass or internal change produces 1.2 kg recovered paper and 0.3 kg secondary residue; 1.5=1.2+0.3, not 1.5 minus both treated input and outputs. Residue remains a separate downstream duty; this is not proof of recycling credit or absence of real operator emissions. Actual completed operator burden of 3 kg CO2/kg gives old 3/4=0.75 and new 1.5/2=0.75 kg CO2/Item(s). New dispatch input to custody is 1.5/2=0.75 kg waste/Item(s), whereas new completed input is 0.5/2=0.25 kg/Item(s); these are distinct stages. If old posted scenario was 4 kg CO2 for its 1 kg, record replacement to 3 or one delta −1 kg CO2 (−0.25 per old Item(s)), never both. No delta is charged to new Q=2. New pending stocks total 1.5 kg across producer/transit/operator, with one future-treatment scenario per cohort version; actual 0.5 kg must not also stay pending.

5. Separate supplier-reference example, independent of examples 1–4: Q=4 equivalent accepted assignments comprise three compatible subcontracted assignments and one internally delivered assignment. Subcontract native N=3 Item(s), supplier R_s=2 Item(s) and B_s=12 kg CO2 per those 2 Item(s). The hr_subcontract native card is 3/4=0.75 Item(s)/Item(s), not 3/2; the separate vector is (3/2)×12/4=4.5 kg CO2/Item(s). Complete subcontract event B0=18 kg CO2; 18/4=4.5, with no second supplier expansion or Q division. In the same example's independent paper-treatment event, G=D=Rec=T=6 kg with zero opening/closing producer/transit/operator stocks; dry sorting outputs 5 kg recovered and 1 kg residue, so completion 6=5+1. Paper supplier R_s=4 kg completed and B_s=20 kg CO2 per those 4 kg. paper_recycling native amount is T/Q=6/4=1.5 kg/Item(s); separate vector (6/4)×20/4=7.5 kg CO2/Item(s), with complete treatment event B0=30 kg CO2. Dispatched paper_waste is separately 6/4=1.5 kg/Item(s) at its custody stage, not an additional treatment vector. Residue still has its own pending downstream duty; no direct elementary emission or recovery credit is invented.

6. Mixed-stock example, independent of prior examples, with Q=2 and explicit source-event/sub-lot tags. Paper lot A has physical opening 4 kg, no receipt, consumed 3, irreversible unused loss 0.5 and closing 0.5 kg. Its original N0=U0=4 kg and complete B0=8 kg CO2; historical manufacture posting A_prior records U_prior=2 kg/B_prior=4 kg CO2 to prior recipient c_old, Qold=4, under the documented historical acquisition-recognition basis (4/4=1 kg CO2 per old Item(s)), while all 4 kg physical stock remained at current opening. Tagged posted physical sub-lot A_p=2 kg is now consumed; unposted A_u=2 kg gives consumption 1, loss 0.5, closing 0.5 kg. Thus current physical input is 3.5 kg, while U_current=1.5 kg/B_current=3 kg CO2 and U_remaining=0.5 kg/B_remaining=1 kg CO2; 4=2+1.5+0.5 and 8=4+3+1. Neither the 2 kg posted manufacture equivalent nor its 4 kg CO2 is subtracted from actual physical consumption. Paper lot B receives 6 kg with N0=U0=6 and B0=18 kg CO2, no prior posting; consume 2, lose 0.5, close 3.5 kg. Its U_current=2.5/B_current=7.5 and U_remaining=3.5/B_remaining=10.5; 6=0+2.5+3.5 and 18=0+7.5+10.5. Across both lots, physical 4+6=5 consumed+1 loss+4 closing; full native paper amount 6/2=3 kg/Item(s). Consumed 5 consists of retained reports 4 and generated waste 1; unused loss adds 1, so total paper waste generation=2 kg, with later custody/treatment still separately recorded. Upstream requirement equivalents conserve 10=2 prior+4 current+4 remaining, and vectors conserve 26=4 prior+10.5 current+11.5 remaining kg CO2. Under carried_vector mode, book only current 10.5/2=5.25 kg CO2/Item(s); do not expand the 6 kg physical card or the carried 10.5 again. Alternative unposted_supplier_requirement mode uses each lot's U_current with its own R_s/B_s (A: R_s=1 kg,B_s=2 kg CO2; B: R_s=1 kg,B_s=3 kg CO2), producing the same 1.5×2+2.5×3=10.5 kg CO2 once, never as an additional vector.

The same Q=2 mixed-stock pattern applies explicitly to toner, not only paper. Toner C has original/physical opening N0=U0=1 kg, B0=10 kg CO2 and historical posting U_prior=0.4/B_prior=4 kg CO2 with source event C_mfg, posting C_prior and prior recipient c_old/Qold=4 under the same documented historical recognition basis (4/4=1 kg CO2 per old Item(s)). These are immutable premises, not a new authorization of that historical allocation. Physical posted sub-lot 0.4 kg is still present at opening and is consumed together with 0.1 unposted kg; unposted loss 0.1 and closing 0.4 kg give physical 1=0.5+0.1+0.4. Current U=0.2/B=2; remaining U=0.4/B=4, so 1=0.4+0.2+0.4 and 10=4+2+4. Toner D receives 0.5 kg with N0=U0=0.5,B0=10 kg CO2 and no prior posting; consume 0.2, lose 0.05, close 0.25 kg. Current U=0.25/B=5 and remaining U=0.25/B=5. Across C/D, physical 1+0.5=0.7 consumed+0.15 loss+0.65 closing; native toner (0.7+0.15)/2=0.425 kg/Item(s). Upstream U conserves 1.5=0.4 prior+0.45 current+0.65 remaining and B conserves 20=4 prior+7 current+9 remaining. Current carried vector is 7/2=3.5 kg CO2/Item(s). Alternative supplier mode uses C R_s=1 kg/B_s=10 kg CO2 and D R_s=1 kg/B_s=20 kg CO2, giving 0.2×10+0.25×20=7 once. Historical postings never delete 0.4 kg physical consumption; no loss is omitted and neither upstream mode duplicates the other. All paper/toner rates and postings in this example are synthetic ledger premises, not actual emission factors.

7. Finite digital duties example, independent of all earlier examples: acceptance A_Q2 has original cohort c2, Q=2 and no later output. Delivery owner O_delivery coordinates three bounded duties, each performed by hr_delivery through cp_electricity_delivery; the example supplier covers electricity only and no overlapping cloud activity. For each source event, supplier R_s=10 MJ and B_s=2 kg CO2 per 10 MJ, converted from native kWh at 3.6 MJ/kWh. Duty d_support/source ev_support spans [t1,t2], status pending with scenario sc_support v1 and posting p_support_v1: 4 kWh=14.4 MJ, expanded complete event 2.88 kg CO2. Duty d_retention/source ev_retention spans [t2,t3], pending sc_retention v1/posting p_retention_v1: 6 kWh=21.6 MJ/4.32 kg CO2. Duty d_deletion/source ev_deletion spans [t3,t4], pending sc_deletion v1/posting p_deletion_v1: 1 kWh=3.6 MJ/0.72 kg CO2. All record owner, interval, native/canonical units, original c2/Q=2, supplier reference and scenario evidence. Initial forecast-inclusive projection totals 11 kWh=39.6 MJ/7.92 kg CO2, or 19.8 MJ and 3.96 kg CO2 per Item(s); none is yet measured actual.

At t2, actual support evidence m_support_v2 records 3 kWh=10.8 MJ and complete event 2.16 kg CO2 for the same d_support/ev_support/c2, actual interval [t1,t2], completed status, owner O_delivery and actual version v2. Prior posting p_support_v1 explicitly carries 4 kWh/14.4 MJ/2.88 kg CO2/Q=2. Choose replacement under unique settlement key (d_support,ev_support,c2,v2): mark p_support_v1 superseded and activate p_support_v2 with 3 kWh/10.8 MJ/2.16 kg CO2. The mathematically equivalent alternative is one delta −1 kWh/−3.6 MJ/−0.72 kg CO2 against p_support_v1, not both replacement and delta. Per original Item(s) the delta is −1.8 MJ/−0.36 kg CO2; it is a forecast correction, not physical removal or a new acceptance. Actual-only inventory now reports support 10.8/2=5.4 MJ/Item(s) and 2.16/2=1.08 kg CO2/Item(s). Retention/deletion remain pending at 7 kWh=25.2 MJ/5.04 kg CO2, or 12.6 MJ/2.52 kg CO2 per Item(s). Active full-duty actual-plus-pending projection therefore totals 10 kWh=36 MJ/7.2 kg CO2, or 18 MJ/3.6 kg CO2 per Item(s), with completed and pending portions explicitly separate. Original Q stays 2 and output remains 2/2=1 Item(s). Preserve all retired/pending/actual event versions and their unique posting IDs; no full original support scenario or separate delta remains active after replacement.


### Unused stock transfer arithmetic illustration

This is a synthetic case, not an empirical default. A paper lot with already-finalized manufacture opens10 kg, has no receipts, consumption or irreversible loss, returns2 kg unused to its supplier and closes8 kg. The physical equation is10=transfer_out2+closing8, not consumption2. Its finalized manufacture stays historical with no new manufacture or automatic credit. In a separate lot the same transfer could carry native-equivalent2 kg or an already-expanded vector (4,-0.4) in its own coordinate units: transfer that representation once with the portion and record receiving evidence; current consumption/loss postings remain0. The original remainder is the traced transferred portion plus local closing, not local closing alone.

### Cross-period process-stock arithmetic

Synthetic cases, not empirical defaults: period A has actual feed2 kg, completion0, no auxiliaries or outputs, and process opening0/closing2; physical0+2=2. Period B has process opening2, actual feed0, completion2, products leaving2 and closing0; physical2+0=2. The operator original-input pending ledger separately moves2 to completed2. It must not count completion2 as new physical feed. A measured completed-input supplier with S=2 kg has one call in period B, zero completed-service calls in A; actual resources of A remain recorded with original responsibility and reconciled against later covered stages.

If independently evidenced unfinished physical stock5 kg contains original-input pending equivalent2 kg plus auxiliary material3 kg, do not replace the original-input status by physical5 or invent a universal conversion. Preserve both ledgers and their evidence. A missing conversion is a gap.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_reference` | Require complete HR functional/coverage/quality/duration qualifiers and verified acceptance, Q>0 and exactly one normalized output; reject hours, salary, headcount, unaccepted proposals or predicted HR results as output. Separate incompatible assignments and bundled execution duties. | un-cpc3-2025; ghg-product-2011 |
| `validate_inventory` | Each actual duty/resource has atomic identity, process-owned protocol, raw unit and same-period driver. Reject unsupported supplier R, missing jurisdiction/evidence boundaries, double normalization, overlapping supplier coverage, and falsely zero missing data. Verify stock and asset component source histories, N/B conservation and original-Q postings. | ghg-product-2011 |
| `validate_residual` | Close all three material/cohort custody balances and actual-feed physical process balance and separate original-input completion/pending ledger; distinguish receipt from actual completion and scenarios from actuals. Require operator route evidence, original generating Q, no duplicate supplier-covered releases, unique replacement/delta and explicit unfinished downstream duties. No automatic lifetime allocation of current treatment. Verify each finite-duty/source-event register, prior posting quantity/vector, original Q and unique actual replacement or delta; pending versions are not completed activity. | ghg-product-2011 |
| `validate_readiness` | Unresolved flow/support UUIDs, unmeasured actual resources, unverified supplier boundaries/capacities and current legal evidence stay explicit review gaps. A structural parser or measurement pass cannot establish scientific approval, actual site data, legal compliance or publication readiness. | un-cpc3-2025; ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground HR consulting assignment inventory for declared functions, sites, interval and original Q; no approval implied |
| downstream_use | secondary_dataset; background_dataset when compatible scope and evidence are independently qualified |
| allowed_use | Model the declared accepted HR consulting service with matched input references and disclosed future duties |
| excluded_use | Current legal compliance certification; payroll/recruitment/training execution proxy without qualification; employee/person footprint; automatic productivity or avoided-emission credit; generic unqualified HR-service factor |
| required_metadata | Full required qualifiers; reference identity gaps; cohort acceptance; source units/versions; all process/supplier/asset/stock boundaries; event allocation; custody/original Q; future-duty scenario and true-up versions |
| required_quality_disclosure | Coverage and exclusions; uncertainty; failed/idle/unfinished work; unresolved identities; missing actual measurements, current jurisdiction evidence and supplier histories; candidate method limitations |
| update_trigger | Changed service function/coverage/jurisdiction, supplier/reference/unit/technology, actual acceptance or support, asset/capacity/stock history, waste route/completion or new verified evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp.413–415, parent 83/831/8311 and complete 83113 plus adjacent 83117; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full HR category scope and distinction from business process management; classification only, not current labour law, LCA factor or approval |
| ghg-product-2011 | official_guidance | WRI/WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard (2011), PDF pp.30,33,38,44,64–65 (printed28,31,36,42,62–63); https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General function/magnitude/quality/duration, reference flow, boundary disclosure and subdivision/allocation principles only; GHG scope, no universal consulting factors, full-impact compliance claim, numerical defaults or approval of authored detailed protocols |
