---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.architectural-advisory-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Architectural advisory services

## 1. Scope and Applicability

This PCR covers independently supplied advice, studies and reports on architectural matters, together with architectural expert-witness services giving informed testimony before courts or administrative bodies by a person recognized as qualified through architectural experience, training, skill or knowledge. It applies across firms, independent practitioners, institutions and remote/on-site/hybrid delivery, not one brand or one report format. Distinguish (A) independent advice/study/report and (B) architectural expert testimony, retaining actual evidence preparation, site inquiry, hearing activity and finite duties. Classification is not a finding of legal authorization in any jurisdiction. [un-cpc3-2025]

Advice bundled with other architectural services for a specific residential, non-residential or historic-restoration project is excluded here and classified with that project service (83212/83213/83214). Urban/rural/site master planning and landscape architecture are distinct categories. This service does not automatically include constructing or operating the client building, legal representation, future client savings, or the lifetime impact of a recommended design. [un-cpc3-2025]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.architectural-advisory-services |
| classification_refs | CPC 3.0 83211 |
| covered_products | Independent architectural advice; architectural studies and reports; qualified architectural expert-witness testimony before courts or administrative bodies. |
| excluded_products | Project-bundled residential/non-residential/historic-restoration architectural services; urban/rural/site master planning; landscape architectural services; client construction/operation. |
| representative_product | One accepted independent commission with a declared functional stratum, evidence scope, quality and finite responsibility. |
| production_route | Commission agreement → architectural evidence/site inquiry → analysis/model/study → report/advice or expert testimony → acceptance and finite clarification/retention → actual resource and waste settlement. Stages depend on actual contract. |
| market_state | Contracted professional advisory or expert-witness service; no universal hours, price, project area, case outcome or resource intensity. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the declared independent architectural advice/study/report or qualified architectural expert testimony. |
| How much | One accepted complete commission for the defined question, subject/building, evidence coverage and deliverable or testimony package; equivalent accepted cohort Q is finite and positive. |
| How well | Meet declared evidence traceability, analytical/technical review and acceptance criteria; for testimony record expert recognition, proceedings, actual attendance/testimony and limitations. No guaranteed legal or design outcome. |
| How long or cycle | Declared commission start/end, evidence date, hearing schedule where applicable and finite clarification/retention duty period; incomplete duties remain separately pending. |
| reference_flow_link | advisory_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Independent architectural advisory service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | independent/bundled scope decision; functional stratum and question; client/case/building and evidence coverage/date; actual survey/site scope; analysis/model/trial scope; expert recognition and court/administrative body when testimony applies; actual hearing/testimony/delivery scope; quality/acceptance criteria; start/end and finite follow-up/retention duties; remote/on-site route and geography; providers and client-provided resources; original Q and equivalence criteria; supplier/asset/stock boundaries and histories; waste fates, pending work, exclusions and uncertainty |

Declare every required qualifier in the dataset metadata or equivalent process/reference notes. Count-property and unit-group UUIDs support only the count basis, not service identity; the service flow UUID remains unresolved. Do not compare unlike strata, evidence depths, responsibility periods or hearing scope solely because both are called one commission. Hours, page count, fees and building area may describe workload but are not interchangeable outputs. [ghg-product-2011]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| service_basis | advisory_service | Number of items | Item(s) | Reference output is 1 Item(s). Attribute native totals before supplier expansion; normalize once by original finite Q>0 of equivalent accepted commissions. |
| electricity_units | analysis_electricity; hearing_electricity; followup_electricity | Net calorific value | MJ | Measured W×h/1000 gives kWh; measured kWh×3.6 gives MJ. Keep stage intervals disjoint and use compatible delivered-electricity supplier scope; energy property does not establish a service identity. |
| native_supplier | all inventory rows | Native row property | Card native unit | Retain q_native and supplier S in identical units/configuration/boundary. q_native/S is dimensionless; a carried environmental vector is not q_native. Only eligible upstream inputs expand; outputs remain outputs. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Independent architectural question, agreed evidence access and commission/case scope at intake; client buildings and records are subjects/information, not an imported physical construction inventory. |
| starting_condition_role | Service production intake, including actual attributable evidence acquisition and previously posted resource histories. |
| product_classification_scope | Complete independently supplied architectural advice/studies/reports and architectural expert testimony, across providers; project-bundled services remain distinct. |
| recursive_input_rule | Separately purchased independent architectural work remains a scoped upstream service input with its own compatible reference; retain supplier scope rather than recursively rebuilding or erasing it. |
| upstream_dataset_requirement | Verified native references, configuration and included stages for actual products/services and unposted asset portions; carried vectors retain original units/history. Missing compatibility is a gap. |
| disclosure | Declared partial advisory-service production inventory through acceptance, finite duties and evidenced resource/waste events. It is not a whole-building or whole-client lifecycle claim; downstream unverified waste fates and pending duties are separately disclosed. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_function | declared service and resources | Full independent architectural advice, studies and reports and qualified architectural testimony before courts or administrative bodies are in scope, across providers and delivery media. Include actual architectural evidence acquisition, site inquiry, analytical models/trials, expert preparation, hearing attendance/testimony, delivery, rework and finite contracted follow-up. Service strata and responsibility determine applicability. The exemplar rows do not limit the category. | un-cpc3-2025; ghg-product-2011 |
| boundary_bundle | declared service and resources | Advice bundled with other architectural services for specific residential, non-residential or historic-restoration projects belongs under the corresponding project category, not this independent service. Urban/rural/site planning and landscape architectural testimony are distinct. A client building, project budget or land/floor area is a qualifier; it does not automatically import construction, building operation, legal representation or avoided client impacts. Include client-provided resources only for actual attributable service work and reconcile providers. | un-cpc3-2025; ghg-product-2011 |
| boundary_complete | declared service and resources | Screen actual travel modes/accommodation, staff workplaces, computing/storage/networks/software, site instruments, physical models/tests, paper/toner/binding, utilities, equipment and each waste/emission. Add one specific atomic card and owned process protocol for every actual material unrepresented exchange; an absent card is a gap, not zero. Direct species-specific emissions need measured/modelled species and fate evidence; outputs never call suppliers. No standard amount, empirical range, default lifetime, disposal route or insignificance threshold is inferred. | un-cpc3-2025; ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p01 | Commission definition, architectural evidence and site inquiry | required | Actual stage; each card applies only when its exchange occurs. | Foreground service stage | One accepted commission; original Q ledger |
| p02 | Independent architectural analysis, studies and reports | required | Actual stage; each card applies only when its exchange occurs. | Foreground service stage | One accepted commission; original Q ledger |
| p03 | Qualified testimony, advisory delivery and acceptance | required | Actual stage; each card applies only when its exchange occurs. | Foreground service stage | One accepted commission; original Q ledger |
| p04 | Finite follow-up, resource history and waste-event settlement | required | Actual stage; each card applies only when its exchange occurs. | Foreground service stage | One accepted commission; original Q ledger |

### Process: Commission definition, architectural evidence and site inquiry (`p01`)

#### Inputs

##### Product flows

###### Actual site or hearing rail travel (`rail`)

Conditional on actual rail journeys to inspect architectural evidence or attend proceedings. Separate cancelled tickets from performed journeys; other travel modes require their own atomic cards and protocols.

Mandatory quantity derivation and state restrictions: Sum evidenced passenger-distance legs assigned by cp_rail and calc_pool, then divide by original Q once; no ticket-price conversion.

- Selected flow: Intercity passenger railway transport service
- Flow property / unit: Passenger distance / person km
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rail`
- Sources: `ghg-product-2011`

###### Purchased building measurement survey (`survey`)

Conditional on an accepted external laser measurement survey for the declared building, survey coverage and accuracy. A supplier package includes its stated travel and instruments; do not add those components again. Client floor area is metadata unless a compatible supplier reference expressly uses it.

Mandatory quantity derivation and state restrictions: Accepted survey packages attributed to this cohort by cp_survey; calc_expand uses the same configured package and supplier S; divide by Q once.

- Selected flow: Building laser measurement survey service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_survey`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_survey)
  - Upper: max(H_survey)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for survey
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

##### Elementary flows

### Process: Independent architectural analysis, studies and reports (`p02`)

#### Inputs

##### Product flows

###### Office and local analysis electricity (`analysis_electricity`)

Measured local computing, printing, lighting and evidenced shared facility electricity. Exclude electricity already within purchased survey/cloud service scope; separately disclose heat, water, cooling and facility asset gaps.

Mandatory quantity derivation and state restrictions: cp_analysis_power kWh × 3.6 after causal native allocation by calc_pool; calc_expand then divide by Q once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_analysis_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_analysis_electricity)
  - Upper: max(H_analysis_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for analysis_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased architectural analysis computing (`cloud`)

Only actual remote computation for the declared virtual CPU, memory, operating environment, storage/network inclusion and region. Service-hour is not an MJ flow; do not infer a power rate from hours or add provider-inclusive resources twice.

Mandatory quantity derivation and state restrictions: Provider job logs for the exact configuration, including attributable failed/repeated jobs, allocated before calc_expand with compatible S and normalized by Q once.

- Selected flow: Virtual machine computing service
- Flow property / unit: Configured service duration / h
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cloud`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cloud)
  - Upper: max(H_cloud)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cloud
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reusable analysis computer manufacture share (`desktop`)

System unit only; monitor, peripherals, building and survey instruments require distinct histories/cards when used. Physical possession is nonexpandable inventory. calc_asset identifies only unposted native manufacturing quantity eligible for supplier expansion, or posts the separately carried expanded vector directly.

Mandatory quantity derivation and state restrictions: Native-eligible remaining manufacture share R_native × d/C only under calc_asset; already-expanded B_remaining × d/C is a separate vector posting, never Item(s) or a supplier call. Normalize once by each original beneficiary Q.

- Selected flow: Desktop computer system unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-2011`

###### Printing paper consumed or irreversibly lost (`paper`)

Exact supplied grade and grammage must be documented; woodfree denotes chemical-pulp-based paper, without an assumed universal composition. Separate paper from printer toner, envelopes, binding material and physical models; add actual separate cards and evidence if present.

Mandatory quantity derivation and state restrictions: Stock-identified consumed plus irreversible unused-loss kg assigned by cp_paper and calc_stock; expand only the unposted native-eligible portion. Prior posted manufacture has zero new call; carried vector is posted separately. Divide by original Q once.

- Selected flow: Uncoated woodfree printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Generated paper waste (`paper_waste`)

Generated mass is an output with zero supplier calls. Record stock loss, retained copies, confidential shredding, storage, dispatch and actual downstream fate separately; loss is not automatically an air emission or evidence of recycling.

Mandatory quantity derivation and state restrictions: Actual generated kg assigned to the generating cohort and divided by its immutable original Q; calc_waste reconciles retained stock and custody.

- Selected flow: Waste uncoated printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_generation`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_waste)
  - Upper: max(H_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Qualified testimony, advisory delivery and acceptance (`p03`)

#### Inputs

##### Product flows

###### Actual advisory or testimony delivery electricity (`hearing_electricity`)

Actual local devices and evidenced hearing/meeting facilities for remote or in-person advisory delivery and testimony. Separate preparation p02, travel p01 and later duties p04; supplier-inclusive conferencing resources are not counted again.

Mandatory quantity derivation and state restrictions: cp_delivery_power actual nonoverlapping delivery kWh, allocated by calc_pool, ×3.6 to MJ; compatible calc_expand then divide by original Q once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_delivery_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hearing_electricity)
  - Upper: max(H_hearing_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for hearing_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Accepted reference service output (`advisory_service`)

One accepted independent architectural advisory commission, identified as advice/study/report or qualified expert-witness testimony. Evidence preparation, actual testimony and finite contracted follow-up are part of the declared responsibility, not assumed client construction.

- Selected flow: Independent architectural advisory service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_accept`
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

### Process: Finite follow-up, resource history and waste-event settlement (`p04`)

#### Inputs

##### Product flows

###### Actual finite clarification and retention electricity (`followup_electricity`)

Only internal work and local record retention actually required by a finite contract, case mandate or evidenced professional duty. The event register is not an exchange and purchased support sessions cannot stand in for internal work. Actual cloud storage, return travel or printing requires its own performing-resource row.

Mandatory quantity derivation and state restrictions: cp_followup_power actual matched-event kWh × 3.6, allocated to original cohort; calc_event replaces matched forecasts once and uses original Q, never current-period new commissions.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_followup_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_followup_electricity)
  - Upper: max(H_followup_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for followup_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Completed specific waste operation (`paper_sorting`)

Conditional on evidenced actual dry sorting and baling, from accepted clean-paper input through separated bales and rejects. Includes only operator-declared electricity/equipment/custody stages, not wet pulping, deinking, incineration or landfill. Each different actual technology requires another specific card; transport and ultimate bale/reject destinations remain separate evidenced scopes or explicit gaps. No default yield or displacement credit.

Mandatory quantity derivation and state restrictions: Only completed-input kg with operator completion and output reconciliation divided by generating original Q. calc_expand requires finite positive supplier S on the same completed-input basis; dispatch/receipt alone does not qualify. calc_waste and calc_event prevent duplicate forecast/actual posting.

- Selected flow: Dry sorting and baling service for clean uncoated waste paper
- Flow property / unit: Mass of completed input / kg
- Amount rule: Attributable native exchange quantity in the declared row unit, divided once by the original finite positive homogeneous cohort Q, subject to every derivation, supplier-boundary and state condition in this card description. Expanded environmental vectors are posted only through a separate coordinate ledger, never as this exchange amount.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_sorting)
  - Upper: max(H_paper_sorting)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_sorting
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Physical retired desktop transfer (`desktop_waste`)

Only actual system-unit retirement, separate from historical fractional manufacture postings. Physical retired unit count is an output, not a new upstream manufacture input or an automatically amortized waste duty. Actual dismantling/recovery technology needs its own completed-input service card; absent downstream evidence remains a route gap.

- Selected flow: Waste desktop computer system unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Actual retired physical units assigned by evidenced event responsibility to original beneficiary cohorts divided by their original Q; zero supplier calls.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset_end`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_desktop_waste)
  - Upper: max(H_desktop_waste)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for desktop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_hierarchy | declared service and resources | Subdivide actual commission stages and direct resource uses first; a report, evidence exhibit and hearing within one commission are not separate reference products. For an unavoidable shared pool, justify a measured causal driver for that resource and period; fees and architectural floor area are not automatic drivers. Retain all beneficiaries, other services, failed/abandoned work and idle capacity. | un-cpc3-2025; ghg-product-2011 |
| allocation_conserve | declared service and resources | Use calc_pool and calc_asset before supplier expansion and Q normalization. Failed/idle portions must reach evidenced responsible output cohorts under a declared causal final redistribution, conserving the total; a zero-output intermediate account cannot be the final sink. If no such relation is supported, preserve and disclose an unresolved gap rather than rescale accepted outputs or call it zero. Signed environmental vector components conserve separately from nonnegative physical quantities. | un-cpc3-2025; ghg-product-2011 |
| allocation_history | declared service and resources | Each original manufacturing stage/portion is exactly one of finalized, native-eligible unexpanded, or carried already-expanded vector. Physical movements of previously posted/carried stock/assets make no new manufacturing call. Asset capacity revisions are prospective on unchanged remaining burden; settlement of retirement residual is once-only to evidenced beneficiaries. Current waste operations and finite follow-up events retain original generating/commission Q and are not automatically lifetime asset shares. No recycling substitution credit is assumed. | un-cpc3-2025; ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

The following operational protocols and conservation equations are authored foreground methods, not empirical intensity claims from UN or GHG Protocol. The GHG source supports service function, transparent boundary and allocation principles only; its carbon-only scope, illustrative exclusions/lifetimes and recycling prescriptions are not blanket all-impact compliance. Collect actual row-specific primary data, exact suppliers, actual assets/stock and causal beneficiaries. Important-flow ranges remain unresolved until compatible evidence exists; no fabricated screening interval replaces collection.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_rail | p01 | rail | Foreground records and history ledger | trip ID; traveller count; actual legs and distance; journey date; inspection/hearing purpose; shared beneficiaries; cancellations; original Q; provider S and inclusions | Reconcile used tickets, attendance/site records and operator distances; multiply actual passengers by leg km; evidence shared-purpose allocation. Mandatory aggregation derivation: Assign native leg totals before supplier expansion; divide by original Q once. | person km | each journey | all relevant journeys including rework | consultant and client-paid attributable journeys | per reference flow | Used-ticket evidence; attendance; no price proxy |
| cp_survey | p01 | survey | Foreground records and history ledger | contract; building; scan coverage; dimensional accuracy; accepted package count; supplier travel/instrument inclusions; acceptance date; beneficiary; original Q; supplier S | Read survey scope and signed acceptance; verify supplier native package basis and component boundary. Mandatory aggregation derivation: Assign equivalent accepted packages; expand with compatible S; normalize once by original Q. | Item(s) | each survey package | commission evidence period | actual external survey provider | per reference flow | Survey deliverable and supplier boundary audit |
| cp_analysis_power | p02 | analysis_electricity | Foreground records and history ledger | meter ID; calibrated kWh start/end; time interval; CPU/device/room usage; shared meter scope; cloud exclusions; direct totals; all beneficiary drivers; idle/failure attribution; original Q; supplier S | Use calibrated electricity submeter readings; where power-time is used record measured watts and hours, integrate W×h/1000 to kWh; reconcile to parent meter and avoid overlapping inclusive suppliers. Mandatory aggregation derivation: Partition nonoverlapping native kWh intervals by calc_pool; convert ×3.6; expand then normalize by original Q once. | kWh; MJ | each metered interval | intake through accepted analysis and attributable rework | declared local workplace and devices | per reference flow | Calibration; parent meter closure; denominator audit |
| cp_cloud | p02 | cloud | Foreground records and history ledger | job ID; region; vCPU count/type; memory GiB; operating environment; start/end; billed actual h; storage/network inclusion; failed/repeated jobs; provider boundary; all beneficiaries; original Q; supplier S | Reconcile configured job telemetry and invoices; verify whether provider includes energy, cooling, hardware, storage and network; split dissimilar configurations. Mandatory aggregation derivation: Allocate native h to full beneficiary set, apply same-configuration S, then divide by original Q once. | h | each job and invoice interval | all architectural analysis jobs including failures | declared provider/configuration | per reference flow | Telemetry/invoice reconciliation; component overlap check |
| cp_asset | p02 | desktop manufacture and nonexchange inventory | Foreground records and history ledger | asset ID; CPU/model; memory; storage capacity; included components; original N0_native; finalized manufacture history; unexpanded R_native; original carried vector B0 and remaining B; original capacity; phase capacities; historical draws and beneficiary original Q; remaining C; actual d; failed/idle use; revision evidence; retirement residual owner | Audit purchase/reuse records and original stage postings before recording physical device movements; use measured task-hours and maintenance/capacity evidence; preserve historical ledgers and prospective revision versions. Mandatory aggregation derivation: Apply calc_asset separately to native remainder and carried vector; physical count is never an additional manufacture exchange; normalize beneficiary postings by their original Q once. | Item(s); h; vector components in original units | each draw, revision and retirement | original manufacture history through final settlement | each actual system unit; all beneficiaries | per reference flow | Original-stage receipt; capacity/draw proof; signed-vector closure; retirement decision |
| cp_paper | p02 | paper stock | Foreground records and history ledger | lot; actual grade; grammage; opening kg; purchases; transfers; printed kg; unused irreversible loss kg; retained kg; closing kg; prior finalized/native/carried state; original manufacture N0/R/B; beneficiary original Q | Weigh with calibrated scales or document actual sheet count×area×grammage conversion; reconcile stock issue, retained copies and losses to the original manufacture ledger and waste lot. Mandatory aggregation derivation: Apply calc_stock before expansion; charge irreversible unused loss to evidenced responsible output cohort, preserve original Q. | kg | each lot movement and period close | opening stock history through consumption/loss | actual paper store, printer and beneficiaries | per reference flow | Scale/grammage trace; stock closure; no repeated manufacture |
| cp_generation | p02 | paper_waste | Foreground records and history ledger | waste lot; generation date; generating paper lot; generated kg; retained copies; storage opening/closing; dispatch kg/date; receipt kg/date; completed kg/date; route; bales/rejects; pending/unknown fate; original Q; common interval start/end; same original input/moisture basis; G/T/O opening and closing; generation; dispatch_G; receipt_O; return_received_G; each other_in/other_out with paired IDs; internal versus external transfers; pre-completion loss amount and evidenced fate; process stock/auxiliary inputs and outputs if relevant; signed unresolved residual; immutable original Q | Weigh generated paper and audit each custody event independently; reconcile paper issue/use/loss and physical retained copies; record missing fate evidence explicitly. Mandatory aggregation derivation: Generated kg remains output only; use calc_waste and original Q, no supplier expansion. Reconcile each dated custody leg using the complete generator/transit/operator equations; pair returns exactly once and retain external transfers and pre-completion losses separately from completed input. Do not infer a species or compartment from a residual, and do not reset original Q when custody or accounting period changes. | kg | each generation/custody event | generation through actual terminal route or disclosed pending state | original generator and named custodians | per reference flow | Weighing; transfer/completion evidence; uncertainty register |
| cp_accept | p03 | reference service and nonexchange work register | Foreground records and history ledger | commission ID; independent/bundled scope decision; advice/study/report or architectural testimony stratum; client/case/building; evidence coverage; expert recognition basis; court/administrative body; hearing dates and actual testimony; quality and acceptance; staff/site/rework/failed activity; cohort Q; finite follow-up/retention mandate and end date; original responsible cohort | Read contract, expert qualification recognition and proceedings/acceptance records; verify separate architectural commission rather than bundled project service; map all actual work events to performing-resource rows. | Item(s) | each acceptance and duty change | commission intake through finite duty closure | all providers and client-supplied attributable resources | Q is finite positive accepted equivalent commissions; output is 1 Item(s); exclude failure from Q but attribute its resources to evidenced responsible outputs or report unresolved gap. | Scope decision; acceptance evidence; hearing records; full denominator register |
| cp_followup_power | p04 | followup_electricity and nonexchange duty events | Foreground records and history ledger | event ID/version; original commission and Q; finite duty scope/end; actual work date; responsible worker/device; measured kWh or W/h; prior pending estimate; partial/final completion; linked actual resource rows; matched forecast replacement key | Reconcile actual internal clarification/case response and retention logs to calibrated local electricity readings; W×h/1000 gives kWh, then ×3.6 gives MJ; preserve unmet duty register without calling it an exchange. Mandatory aggregation derivation: calc_event replaces only matched pending portions once; actual energy uses calc_expand and original Q. Other resources need their own rows/protocols. | kWh; MJ | each partial/final duty event | finite original mandate, including later completion | actual internal performing devices and original beneficiaries | per reference flow | Work evidence; meter closure; unique version and replacement audit |
| cp_treatment | p04 | paper_sorting | Foreground records and history ledger | waste lot; original generator/Q; dispatch; operator receipt; dry sorting/baling technology; included transport/equipment/energy; actual completed-input kg/date; bales kg; rejects kg; measured losses with fate; supplier S completed-input basis; downstream route evidence/gaps; pending/actual version; common interval start/end; same original input/moisture basis; G/T/O opening and closing; generation; dispatch_G; receipt_O; return_received_G; each other_in/other_out with paired IDs; internal versus external transfers; pre-completion loss amount and evidenced fate; process stock/auxiliary inputs and outputs if relevant; signed unresolved residual; immutable original Q | Require operator completion certificate plus input/output weighings and exact supplier boundary; a receipt alone proves custody only. Check downstream transport and treatment independently and retain gaps. Mandatory aggregation derivation: Post actual completed-input quantity to original generating Q; calc_event replaces matched scenario once; calc_waste reconciles destinations without assuming recycling completion. Reconcile each dated custody leg using the complete generator/transit/operator equations; pair returns exactly once and retain external transfers and pre-completion losses separately from completed input. Do not infer a species or compartment from a residual, and do not reset original Q when custody or accounting period changes. | kg | each completion event | original waste cohort until completed or explicit pending | named actual dry sorting/baling operator | per reference flow | Completion/input-output certificates; route and downstream gap disclosure |
| cp_delivery_power | p03 | hearing_electricity | Foreground records and history ledger | commission/hearing ID; actual attendance and duration; device/room meter; measured kWh or W/h; facility boundary; excluded inclusive conference supplier; beneficiary drivers; original Q; supplier S | Reconcile attendance with calibrated delivery-device/facility measurements and exact conferencing scope; measure W and h where power-time integration is used. Mandatory aggregation derivation: Allocate native delivery kWh before ×3.6, supplier expansion and original Q normalization; no overlap with p02/p04. | kWh; MJ | each delivery/hearing | actual delivery and actual testimony intervals | actual local and evidenced shared facility resources | per reference flow | Attendance/meter evidence; stage boundary reconciliation |
| cp_asset_end | p04 | desktop_waste | Foreground records and history ledger | asset serials; actual retired unit count/date; original use/beneficiary Q history; residual manufacture settlement ID; custody and receipt; actual operator/technology/completion or pending route gap | Reconcile serial-based physical retirement and transfer with cp_asset histories; retain actual treatment completion separately; never infer treatment from receipt. Mandatory aggregation derivation: Allocate physical event quantities by evidenced causal responsibility, preserve original Q; do not multiply current treatment by manufacture lifetime shares. | Item(s) | each retirement/custody event | actual retirement through actual route or explicit pending | original asset beneficiaries and named custodians | per reference flow | Serial reconciliation; transfer chain; explicit downstream gap |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_pool | all inventory rows | For a known zero physical pool, validate finite/nonnegative operands then assign zero without division. A positive pool N requires finite nonnegative d_j and D=sum(d_j)>0 across all beneficiaries; N_j=N*d_j/D and sum(N_j)=N. Record direct use separately. Final failed/idle redistribution conserves each pool and must identify actual responsible output cohorts and original Q; absent evidence blocks completeness. | N; d_j; Q | assigned native quantities | ghg-product-2011 |
| calc_expand | all inventory rows | Only eligible upstream product/service INPUT q_native can call a compatible supplier with finite S>0 in the same property/unit/configuration/technology/boundary: vector_total=(q_native/S)*B_supplier. B_supplier is the finite signed environmental vector for S, never a physical quantity. Carried vectors post directly; elementary emissions, waste generation, reference output and nonexpandable physical inventories make zero supplier calls. Allocate first, then sum compatible vectors and normalize once by finite Q>0. | q_native; S; B_supplier; Q | vector per reference flow | ghg-product-2011 |
| calc_asset | desktop | Preserve original N0_native and separate B0 plus all finalized histories. Validate 0<=R_native<=N0_native, original/history/remainder reconciliation, finite nonnegative original/phase/remaining capacities and draws before any bypass. Signed B components are finite and reconcile independently. With valid R_native=0 and B_remaining=0, burden draw is zero without 0/0. Otherwise require finite C>0 and 0<=d<=C. Draw delta_R=R_native*d/C and delta_B=B_remaining*d/C; decrement R, B and C, preserving histories. Never exceed remaining burden/capacity. A zero-capacity positive remainder blocks until evidenced prospective revision or once-only retirement settlement. A revision preserves historical postings and unchanged R/B while changing future C only. Retirement settles all residual to evidenced responsible output cohorts, including causal failure/idle redistribution; physical retired units and actual treatment are separate events. | N0_native; R_native; B0; B_remaining; C; d; original Q | conserved asset native/vector ledger | ghg-product-2011 |
| calc_stock | paper | For each paper lot: opening+purchases+transfers_in=consumed+irreversible_unused_loss+transfers_out+closing, all finite nonnegative kg. Reconcile consumed paper to retained copies, generated waste and evidenced other fates. Preserve manufacture state per portion: finalized causes no new expansion, native-eligible consumed/lost kg can expand once, carried vector transfers its proportional burden once. Include irreversible unused loss in original responsible output cohort even if it never became a report; unknown fate remains a gap, never an inferred air release. Remaining kg and vector/native remainder travel together. | stock lots; manufacture state; original Q | stock and manufacture closure | ghg-product-2011 |
| calc_waste | paper_waste; paper_sorting | For every original waste lot retain its generating cohort and original finite positive Q. Use the same interval [t0,t1) and the same declared material, moisture/composition and input basis throughout the custody ledger. G, T and O denote mutually exclusive generator storage, transit and operator-pending states. dispatch_G counts only G-to-T transfers, receipt_O only T-to-O receipts, and return_received_G only actual T-to-G returns. Direct G-to-O or O-to-G legs use only the paired other_in/other_out terms and never these three dedicated counters. Reconcile G_open+generation+return_received_G+other_in_G=G_close+dispatch_G+other_out_G; T_open+dispatch_G+other_in_T=T_close+receipt_O+return_received_G+other_out_T; O_open+receipt_O+other_in_O=O_close+completed_input+other_out_O. Record each direct receipt, return, reject, cross-custodian transfer and evidenced pre-completion loss explicitly in the appropriate other_in/other_out term, with paired event IDs: an operator return via transit is O other_out/T other_in and then T return_received_G/G return_received_G, not an additional generation or a duplicated direct return. Direct generator-to-operator transfers use paired G other_out/O other_in. Each other_out term distinguishes internal transfers from actual boundary exits and pre-completion losses; retain the specific evidenced fate and continuing original-cohort responsibility for each exit. Sum the three ledgers only after cancelling paired internal transfers: total_open+generation+external_in=total_close+completed_input+external_out+pre_completion_loss. Dispatch/receipt logs are not additional final quantities, returned material is not generated twice, and processing a lot through successive downstream stages does not multiply this ledger completion. All measured stocks/flows must be finite nonnegative; retain each signed unresolved residual separately as a blocking reconciliation gap, never as inferred air, completed treatment or a balancing quantity. completed_input is the actual original input whose specifically named operation completed during this interval, not received quantity, pre-completion loss, or recovered-product yield. Keep treatment-stage physical inputs, water/reagents, process stocks, products, residues and species-specific losses in a separate actual process balance; if partial processing changes the material, retain original-input status equivalents separately from measured physical masses and disclose unresolved conversion. Only cumulative quantities measured from the same evidenced zero-opening lot origin may omit total_open. All custody, completion, scenario replacements and any transferred follow-on duties retain original Q; no unsupported credit or disappearance of burden is allowed.  Waste-generation output remains generation/original Q; only evidenced actual completion invokes a compatible completed-input supplier. Keep treatment products, residues and downstream routes separate; unknown is not zero. | original lot/Q; common interval; G/T/O openings and closings; generation/dispatch/receipt/returns; other inputs/outputs; pre-completion losses and fates; completed input; paired event/version; actual/pending resources | waste event and responsibility closure | ghg-product-2011 |
| calc_event | followup_electricity; paper_sorting | Maintain finite nonexchange duty/event IDs with original commission/generator Q, actual performing resources, pending scope and matching keys. Scenario total=actual completed portions+remaining forecast portions, displayed separately from actual-only total. Partial actual replaces only its matched forecast portion once; final actual removes the final matched forecast, or a versioned delta adjusts the prior posting once. Never add actual to an unchanged full forecast. Internal clarification is represented by actual electricity/work/device records, not a purchased session proxy. No generic durable lifetime obligation amortization. | event IDs; versions; resources; forecast matches; original Q | actual and pending versions without duplicate posting | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_identity | all inventory rows | Preserve one exact atomic identity/grade/configuration, native property and unit; unresolved UUID/support fields remain blank and explicitly disclosed. | Original specifications, full identity responses and support chain |
| quality_coverage | all stages | Cover actual site/trial/model/hearing resources and all providers, including client-furnished attributable resources; preserve distinct temporal boundaries, rework, failure, idle responsibility and finite duties. Missing resources and unverified downstream routes are gaps. | Contract, evidence, proceedings, measurements and event ledger |
| quality_provenance | all calculations | Keep actual, forecast and pending versions separate; preserve original manufacturing histories and Q, supplier S scope, uncertainty, calibration and final causal attribution. A successful arithmetic check does not verify physical facts or approve methodology. | Row-specific primary receipts, version deltas and conservation audit |

### Non-unit synthetic accounting examples

Synthetic arithmetic only; none of the following values, intensities, lives, output yields or allocation relationships is a category default or empirical range. Environmental vectors are illustrated as (kg fossil CO2, kg SO2) except the deliberately signed asset vectors, whose second component is a signed environmental balance. Assume synthetic records establish the stated causal reallocations, configurations and supplier boundaries; real datasets must supply evidence.

Shared electricity: original accepted cohorts A Q_A=4, B Q_B=2. N=90 kWh and drivers (30,15,10,5) for A/B/failed/idle give (45,22.5,15,7.5) kWh. Evidenced final failed redistribution (10,5) and idle redistribution (5,2.5) give A=60, B=30; 60+30=90. Failed/idle accounts close to zero by transfer to actual responsible outputs, not by erasure. At ×3.6, A=216 MJ, B=108 MJ. Compatible supplier S=18 MJ carries B_supplier=(9,0.018); A vector=(108,0.216), B=(54,0.108), total=(162,0.324). Normalize once: A/4=B/2=(27,0.054) per commission. These supplier impacts are synthetic, not measured emission factors.

Asset histories use two distinct, nonoverlapping lots: X has two system units with N0_native=2, prior finalized=0.8, R_native=1.2 and no carried vector. Y has one different system unit with no eligible native quantity, B0=(500,-10), prior posted=(200,-4), B_remaining=(300,-6). For each lot original C=1000 h, historical draw=400 h, current C=600 h. Current draws (A120,B60,failed60,idle60) total300 h include actual finite follow-up usage. X draws 0.6 Item(s), Y draws (150,-3), each leaving C=300 h; residual X=0.6, Y=(150,-3). Causal failed/idle redistribution in 2:1 proportion gives X A=0.4/B=0.2 and Y A=(100,-2)/B=(50,-1). Native X supplier S=2 Item(s), vector=(1000,-20), yields current (300,-6); Y posts carried (150,-3) directly without any supplier call. Normalize each allocation by original Q_A=4/Q_B=2: X native A0.4/4=B0.2/2=0.1 Item(s), X vector A(200,-4)/4=B(100,-2)/2=(50,-1), and Y carried A(100,-2)/4=B(50,-1)/2=(25,-0.5) per commission. Current combined asset vector is therefore (75,-1.5) per A or B commission.

Prospective asset revision changes each remaining C from300 to400 h while preserving X remainder0.6 and Y remainder(150,-3), and every previous posting. The revision adds100 h of prospective capacity, not historical use; at retirement the revised phase closes400 h=used0+expired400. A later evidenced retirement without further use settles residuals once in the same evidenced 2:1 responsibility: X0.4/0.2 and Y(100,-2)/(50,-1). Native closure: 0.8+0.6+0.6=2 Item(s), corresponding manufacturing vectors (400,-8)+(300,-6)+(300,-6)=(1000,-20). Carried closure: (200,-4)+(150,-3)+(150,-3)=(500,-10). Physical retirement is 2+1=3 system units; independently evidenced retirement-event responsibility A2/B1 gives A2/4=B1/2=0.5 waste units per commission. There is no treatment supplier call until actual compatible treatment evidence exists; the electronic-waste route remains unresolved in this example. Invalid negative/unknown history or d>C fails before any zero-burden bypass.

Paper stock A: opening12 kg = finalized-manufacture lot3 + native-eligible lot6 + carried lot3. The carried lot vector is (12,0.06). Actual printed consumption7 kg comprises finalized2/native3/carried2; irreversible unused loss1 kg is from the finalized lot. Closing4 kg comprises native3/carried1. Thus12=7+1+4; printed7=retained copies2+waste5, and generated waste=5+unused loss1=6 kg. No air loss is assumed. Finalized3 kg causes zero new manufacture; eligible3 kg with supplier S=5 kg/vector(10,0.05) expands to(6,0.03). Carried2 kg posts(8,0.04) directly and retains1 kg/(4,0.02). New posted vector=(14,0.07), or(3.5,0.0175) per A commission; remaining native3 kg and carried(4,0.02) persist. Prior finalized manufacture history remains intact and is not charged twice.

Paper waste partial state: prior stock2 kg belongs to historical cohort H with Q_H=2; new A generation6 kg retains Q_A=4. On-site2+6=dispatch7+closing1; dispatch comprises H2/A5. In transit0+7=receipt6+closing1(A); operator0+6=completed5+pending1(A). Completed5 comprises H2/A3, with actual weighed bales4.5/rejects0.5 and no unmeasured physical loss. Current completed-input supplier S=2 kg/vector(4,0.02) produces H(4,0.02)/2=(2,0.01) and A(6,0.03)/4=(1.5,0.0075). New A generation output remains6/4=1.5 kg and makes zero supplier calls. A remaining3 kg (site1/transit1/operator1) is pending, not completed.

Final paper operation: site1 is dispatched, transit1+dispatch1=receipt2, and operator pending1+receipt2=completed3. All custody residues become0; cumulative completed8=H2+A6, bales7.2+rejects0.8=8. Actual later bales2.7/rejects0.3 are synthetic weighings, not a prescribed yield. A initial forecast6 kg becomes partial actual3+pending3 and then final actual6+pending0; the final3 replaces matched pending3 once. A final treatment vector(12,0.06)/4=(3,0.015); H stays(2,0.01) per historical commission. Bales/rejects downstream transport and final recycling/disposal are unverified gaps; sorting completion is not full end-of-life completion and receives no avoided-production credit.

Finite internal clarification for original A: two actual mandated events F1/F2 have an initial synthetic pending electricity forecast10+20=30 kWh. At partial completion F1 measured200 W×60 h/1000=12 kWh replaces only its10 kWh forecast: actual12, pending20, scenario32 kWh. Final F2 measured300 W×60 h/1000=18 kWh replaces20: actual30, pending0. Resources are actual internal device/work/electricity rows; no purchased session is introduced. Original Q_A=4 persists. With the same compatible S=18 MJ/(9,0.018), initial scenario30 kWh gives(13.5,0.027) per commission; partial actual12 gives(5.4,0.0108) and remaining forecast20 gives(9,0.018), scenario(14.4,0.0288). Final actual30 returns(13.5,0.027). These figures represent this electricity component only, separately from the 90 kWh main-stage pool and from actual device manufacture shares above. Missing other duty resources remain explicit gaps rather than assumed zero.

### Custody branch arithmetic illustrations

These are synthetic branch tests, not empirical defaults. In a zero-opening lot, generation10 kg is dispatched10 and received10; the operator completes8 and returns2 through transit to generator storage. Generator: 0+10+2=2+10; transit: 0+10+2=0+10+2; operator: 0+10=0+8+2. Internal legs cancel, giving10=stored2+completed8, not generation12. If the return is still in transit at cutoff, transit closing2 replaces generator closing2, with the same overall10=2+8.

For a separate zero-opening lot, generation10 kg has an independently evidenced pre-completion handling loss1 kg and completed input9 kg, with all pending stocks0: 10=9+1. The loss is not part of the9 kg treatment input or its treatment outputs; retain its specific fate and any unresolved downstream responsibility without claiming an air release or a credit. A separate period with opening pending2 kg and completed2 kg, no new generation and closing0 closes2=2 and keeps its historical original Q.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | declared service and resources | Require independent/bundled scope decision, declared functional stratum, accepted performance/quality and equivalent finite positive Q. Expert-witness datasets must identify qualification-recognition basis, court/administrative body, opinion question, actual testimony and finite case-related duties; missing testimony scope cannot be silently treated as report-only. Building area, fees, pages and work hours are not interchangeable reference outputs. | un-cpc3-2025; ghg-product-2011 |
| validate_conservation | declared service and resources | Check every actual parsed row has one atomic identity, native property/unit, owned protocol and source link. Check calc_pool/asset/stock/event/waste reconciliations, supplier S compatibility, mutually exclusive manufacturing portions, once-only normalization and original Q. Unknown/negative/nonfinite physical operands, unexplained residuals, incompatible suppliers, repeated forecasts or missing final failure/idle attribution block completeness. No source or classification reading establishes scientific approval. | un-cpc3-2025; ghg-product-2011 |
| validate_gaps | declared service and resources | Disclose unresolved service/flow/support identities, missing range evidence, actual unrepresented resources, scope exclusions, downstream bales/rejects routes, pending finite duties and uncertainty. Missing UUIDs never authorize substituting a different flow by unit/name alone. Report actual, scenario and pending scopes separately and preserve manual review; a scenario does not prove actual disposal or future professional work. | un-cpc3-2025; ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Scoped independent architectural advisory-service production dataset. |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Compatible upstream advisory or expert-testimony input when function, evidence depth, quality, finite duty period and included resources match. |
| excluded_use | Whole-building construction/operation impacts; project-bundled service substitution; proof of expert legal qualification, client benefit or avoided-emission credit; comparisons without scope compatibility. |
| required_metadata | All required qualifiers, original Q, strata, providers, supplier references and asset/stock/event history, geographic/temporal boundary, actual/scenario/pending scopes. |
| required_quality_disclosure | Identity/support and range gaps; missing actual cards; measured/proxy uncertainty; scientific-review limitations; exclusions; waste terminal-route and pending-duty status. |
| update_trigger | Contract/stratum or evidence-quality change, actual testimony/duty completion, supplier/configuration change, capacity revision/retirement, stock/waste event or corrected identity/factor. |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Ver. 3.0 Explanatory Notes, updated 30 June 2025, complete PDF419–421 (parent8321, leaf83211 and adjacent exclusions). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Classification scope and independent/bundled boundary; architectural expert testimony included. Historical classification wording, not local legal recognition or inventory/range evidence. Original verified 2026-12-04. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF29–31,33–40,44,62–66 (printed27–29,31–38,42,60–64). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Bounded support for service magnitude/duration/quality, process-map/boundary transparency, allocation hierarchy and disclosure. GHG-only general guidance; no empirical architectural inventory, default lives/cutoffs, mandatory capital exclusion or blanket recycling method adopted. Operational conservation and event equations are authored collection rules. Original verified 2026-12-04. |
