---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.environmental-consulting-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Environmental consulting services

## 1. Scope and Applicability

This category covers environmental consulting across providers, clients and delivery methods: contamination identification and site/source/nature/extent assessments; public-safety and health-risk assessments for proposed or existing projects; ecological and economic assessments of human or natural environmental changes; environmental compliance audits; site-remediation planning; critical evaluation of environmental studies and possible regulator responses; advice on ecologically sustainable land, forest, water, gas, oil, mineral, wildlife and other natural-resource management; waste minimization, transport, handling, disposal and recycling advice; public/private environmental policy development and implementation advice; and other environmental consulting n.e.c. [un-cpc-3-2025]. Do not restrict this category to carbon accounting, an audit, a desk study, one provider or a specific contaminant.

Separate consulting/planning from carrying out remediation, operating waste transport/treatment, executing engineering construction/design, standalone laboratory testing and independent research/development. Actually commissioned sampling, laboratory analysis, field observation, travel and computation that support the consulting deliverable are attributable inputs, whether performed internally or procured. Their actual resource boundaries must be represented. The conditional examples below are not a universal bill of materials or limit on category coverage. No current legal limit, mandatory analytical method, contamination threshold or default environmental benefit is prescribed here.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.environmental-consulting-services |
| classification_refs | CPC 3.0 83931 |
| covered_products | The complete environmental consulting functions in section 1, including their actual supporting work and finite contractual duties |
| excluded_products | Actual remediation and waste-operation outputs; independent engineering, laboratory-testing, research/development and other scientific consulting outputs when separately commissioned |
| representative_product | One accepted environmental consulting package of a declared functional stratum; no standard site area, fee, contaminant or staffing level |
| production_route | Scope and existing-evidence review; conditional field/lab investigation; assessment/audit/advice/planning/evaluation; quality review and delivery; finite contracted correction/support; actual residual handling |
| market_state | Delivered professional advice with specified subject, extent, quality, reporting period and remaining duties |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One specified environmental consulting function and deliverable, with intended decision/use |
| How much | One accepted package; declare actual sites/area/sampling/analytical/policy scope as relevant and collect original cohort Q compatible accepted packages |
| How well | Actual contractual evidence requirements, quality/uncertainty, scope, deliverable version, review and acceptance criteria; an audit opinion is not regulatory approval |
| How long or cycle | Declared investigation/reporting period, delivery date and finite contractual correction/support deadline; no assumed indefinite benefit or device life |
| reference_flow_link | service_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specified environmental consulting service package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | functional stratum; subject and intended decision/use; actual site and geographic and temporal scope; measured extent and sampling/analysis boundary when applicable; deliverable version and quality and uncertainty and acceptance; actual provider/subcontractor responsibilities; reporting and delivery period; finite duties and deadline; original cohort ID and Q; existing-stock and asset and supplier inclusions |

The reference product UUID is unresolved. Count support does not identify a consulting service. Only packages with compatible function, extent, quality, duration and duties may share Q; fee or hours alone are not a functional unit. [ghg-product-2011, chapter 6.]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | service_output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference output is 1. Collect finite positive original Q and ID. Keep cohort-native quantities until calc_total performs the single final division. |
| m_energy | delivery_electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Meter kWh; 1 kWh=3.6 MJ. Validated W*h/1000 gives kWh before conversion. Record actual supplier reference S and energy scope. |
| m_stock | paper_input; paper_waste | Mass | kg | Measure unprinted paper mass on one dry/gross basis with moisture basis disclosed. No sheet-count/area-to-mass default. Printed ink-bearing paper is a distinct flow. |
| m_resource | laptop_input; host_input; network_input; rail_input; lead_lab_input | Actual row property | Item(s); vCPU*h; GB; passenger*km; analysis | Each listed unit belongs only to its corresponding atomic row, in order. Supplier S must have the same property AND unit and compatible function/configuration and scope. GB definition is declared; no assumed byte conversion. |
| m_reporting_interface | all inventory rows and owned protocols | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Collection protocol raw_fields retain original cohort ID and original Q; protocol unit is the exchange numerator physical unit. The exchange protocols’ per-reference aggregation_rule applies only to separately stored derived display a_display=a_cohort/Q_original and does not relabel raw collection as normalized data. Original aggregation operations remain verbatim in the same-ID collection_method, original amount instructions remain verbatim in the same-row mandatory description, and every original rule, row scope, operand and guard remains mandatory. The primary accounting order is unchanged: collect and allocate native cohort quantities, expand only eligible upstream input q_native/S, post direct/carried/own-prior vectors once each, then divide original Q only once at the end. Never feed display records back as native quantities or divide Q twice; reference output stays one and nonexchange events stay nonexchange. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Actual contract/brief, supplied studies and site condition, existing sample/stock/assets and their immutable histories at service entry |
| starting_condition_role | Disclosed inherited state; not a manufacturing reset or a zero-burden assumption |
| product_classification_scope | Full environmental consulting across functions/providers; actual operational remediation/treatment is a different output |
| recursive_input_rule | Purchased same-category consulting is one compatible supplier input with nonoverlapping contracted scope; subdivide own work and do not create an endless second consulting output |
| upstream_dataset_requirement | Actual product/function, property AND unit, supplier S AND inclusions, geography AND time, and process AND supplier boundaries must match; unresolved compatibility blocks expansion |
| disclosure | Distinguish consulting delivery from client intervention life cycle, internal/procured supporting work, historical/native/carried stages, actual/pending duties and each known gap |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| b_scope | Apply full section-1 scope. UN evidence supports classification only; a field/lab/desk modality does not define the category. Split actual contracted responsibilities without duplicate supplier and own-resource inventories. | `un-cpc-3-2025` |
| b_resources | Include attributable scoping, information acquisition, actual field/lab/travel, assessment, meetings, quality review, delivery and finite contracted correction resources. Hardware, hosting, network and office/field resources remain actual responsibilities even with no new purchase. Audit each as absent, already included, finalized, native, carried or unresolved. | `ghg-product-2011` |
| b_limits | This service-delivery inventory does not establish contamination removal, achieved compliance, avoided disease, ecosystem improvement, client fuel savings or intervention credits. Client implementation requires a separate goal/scope-appropriate study; avoided-impact claims require explicit justified counterfactual assessment. Capital/overhead inclusion and the detailed guarded accounting below are disclosed candidate policy, not a claim that GHG Protocol requires every capital item or prescribes these algorithms. | `ghg-product-2011` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_delivery | Scope, review, consulting production, acceptance and finite internal support | required | Actual consulting obligations | Own resources and accepted consulting output | service_output |
| p_field | Supporting site investigation, laboratory analysis and travel | conditional | Actual commissioned supporting work | Actual internal resources or nonoverlapping supplier inputs | service_output |
| p_waste | Residual custody and actual completed route | conditional | Actual new or historical waste and completed treatment | Original generating responsibility; downstream gaps disclosed | service_output |

### Process: Consulting production and delivery (`p_delivery`)

#### Inputs

##### Product flows

###### Electricity, alternating current (`delivery_electricity`)

Actual local computing, lighting and attributable office/field/support loads only; separate supplier-included remote energy and nonoverlapping meter intervals.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Cohort-native E from cp_power; calc_power and calc_total. Keep E before any Q division.

This row must execute calculation rules `calc_power`, `calc_pool`, `calc_total` under owned protocol `cp_power`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_power`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_delivery_electricity)
  - Upper: max(H_delivery_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for delivery_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Laptop computer (`laptop_input`)

Actual laptop serial AND model/configuration used for this service and finite internal work; no one-device mass or default lifetime. Other device types require their own atomic cards.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Eligible native manufacturing D only under calc_asset; carried draw posts directly; finalized physical use makes zero new supplier calls.

This row must execute calculation rules `calc_asset`, `calc_total` under owned protocol `cp_laptop`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_laptop`
- Sources: `ghg-product-2011`

###### Remote virtual CPU compute service (`host_input`)

Only actual remote compute of declared CPU, memory, storage, location and service scope. Audit energy, hardware and network inclusions individually; storage-only service is a separate gap/card.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Actual allocated cohort-native vCPU-hours q_host; calc_pool then calc_total with compatible S.

This row must execute calculation rules `calc_pool`, `calc_total` under owned protocol `cp_host`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Remote virtual CPU compute service
- Flow property / unit: Compute time / vCPU*h
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_host`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_host_input)
  - Upper: max(H_host_input)
  - Unit: vCPU*h
  - Basis: Per reference flow, independently screened by qa_matched_records for host_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Fixed-line IP data transfer service (`network_input`)

Only actual fixed-line transfer with declared byte convention, direction, access/core scope and hardware/energy inclusions. Mobile transmission requires a distinct card if present.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Actual cohort-native fixed-line GB q_network from cp_network; calc_pool and calc_total.

This row must execute calculation rules `calc_pool`, `calc_total` under owned protocol `cp_network`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Fixed-line IP data transfer service
- Flow property / unit: Data transfer / GB
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_network`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_network_input)
  - Upper: max(H_network_input)
  - Unit: GB
  - Basis: Per reference flow, independently screened by qa_matched_records for network_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Unprinted uncoated chemical-pulp-based office paper (`paper_input`)

Conditional actual unprinted stock use/discard. Chemical-pulp-based does not prescribe a pulp fraction. Printed output, toner, whole cartridge/housing and ink-bearing waste need separate identities and gross/component records; they are not represented by this unprinted card.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Only eligible native useful use plus process spoilage plus irreversible unused loss from cp_paper; calc_stock and calc_total.

This row must execute calculation rules `calc_stock`, `calc_total` under owned protocol `cp_paper`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability. The carried-paper operation is also mandatory: classify every actual useful/spoiled/irreversibly lost original physical portion by its exclusive native/carried/finalized manufacturing state. Only that consumed/lost portion’s pre-existing attributable vector may enter the actual consuming beneficiary/current reporting cohort, while unused closing/transfer physical quantity and vector remain attached to their original portions; no new early finalization by relabeling stock. Retain the original source-portion lineage and existing historical beneficiary IDs/Q; never import other cohorts’ already-finalized histories into the current reporting cohort. Execute the complete calc_stock carried-portion guards, mapping and residual/transfer operation through cp_paper. Unknown mapping/basis/history prevents complete branch/cumulative totals. Preserve already-finalized still-stocked histories and the measured unprinted-paper mass/moisture basis.

- Selected flow: Unprinted uncoated chemical-pulp-based office paper
- Flow property / unit: Mass / kg
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again. The mandatory description and this row’s named protocol additionally bind actual carried consumed/lost original paper portions to only their existing attributable vector and retained/transfer physical and vector balances; carried vectors never become a second native physical input or supplier call. Unknown portion attribution prevents a complete result.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_paper`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_input)
  - Upper: max(H_paper_input)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Specified environmental consulting service package (`service_output`)

Reference product identity remains unresolved; acceptance denotes the contracted service output, not environmental-law compliance or successful remediation.

- Selected flow: Specified environmental consulting service package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Generic (`generic`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

##### Waste flows

###### Uncontaminated unprinted uncoated office paper waste (`paper_waste`)

Only measured uncontaminated unprinted paper waste. Printed/contaminated paper is distinct. Waste designation is an actual fate decision; archived/returned usable stock is not waste generation.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Actual newly waste-designated unprinted mass G only; historical opening waste is not generated again. Output makes zero supplier calls.

This row must execute calculation rules `calc_waste` under owned protocol `cp_paper_waste`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Uncontaminated unprinted uncoated office paper waste
- Flow property / unit: Mass / kg
- Amount rule: Derived reference-flow waste-generation display a_display=G/Q_original, using the original generating cohort Q_original; this output makes zero upstream supplier calls. Native cohort G and custody operations follow this row’s mandatory description and owned protocol; never feed the display back into native accounting or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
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

### Process: Supporting investigation and travel (`p_field`)

#### Inputs

##### Product flows

###### Passenger transport by electric rail (`rail_input`)

Conditional actual project travel by electric rail. No generic travel factor. Other modes, freight, lodging and internally operated vehicles need their own specific cards and actual records.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Actual attributable passenger-distance q_rail; calc_total using compatible supplier S.

This row must execute calculation rules `calc_pool`, `calc_total` under owned protocol `cp_rail`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Passenger transport by electric rail
- Flow property / unit: Transport service / passenger*km
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_rail`
- Sources: `ghg-product-2011`

###### Laboratory determination of lead concentration in soil (`lead_lab_input`)

One conditional purchased laboratory function, not all laboratory testing. Record accreditation/method/quality relevant to the contract without prescribing current legal thresholds. Other analytes/matrices/methods, field sampling and sample custody require separate exact resources or named gaps.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Actual accepted lead-in-soil analyses q_lab of matched method, preparation and sample basis; calc_total with compatible S.

This row must execute calculation rules `calc_total` under owned protocol `cp_lab`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Laboratory determination of lead concentration in soil
- Flow property / unit: Analysis count / analysis
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_lab`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_lead_lab_input)
  - Upper: max(H_lead_lab_input)
  - Unit: analysis
  - Basis: Per reference flow, independently screened by qa_matched_records for lead_lab_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Actual residual handling (`p_waste`)

#### Inputs

##### Product flows

###### Mechanical dry shredding of uncontaminated unprinted office paper (`paper_shredding_input`)

Conditional operator-confirmed dry mechanical shredding only, from accepted clean input to shredded paper at operator gate. Supplier includes declared operation energy/equipment/handling; no pulping, deinking, incineration, landfill, yield or recycling credit is assumed. Downstream recovery/disposal and transport outside that scope remain separately required gaps until evidenced.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Actual newly completed input T matching original generating cohort and Q; calc_waste and calc_total with compatible completed-input S.

This row must execute calculation rules `calc_waste`, `calc_total` under owned protocol `cp_treatment`; every original calculation-table scope and operand remains mandatory. These are ordinary cohort-numerator accounting and guard rules, not item-to-mass conversion; the finite measurement check does not automatically verify these complex formulas or scientific applicability.

- Selected flow: Mechanical dry shredding of uncontaminated unprinted office paper
- Flow property / unit: Completed input mass / kg
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Native quantities and guards follow this row’s mandatory description and owned protocol; never feed the display back into native supplier expansion or divide Q again.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment`
- Sources: `ghg-product-2011`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_shredding_input)
  - Upper: max(H_paper_shredding_input)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_shredding_input
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| a_pool | Prefer actual subdivision/exclusive metering. Otherwise use evidenced physical causal drivers: finite nonnegative w_j for all beneficiaries, including failed/rework/idle responsibility assigned to responsible final cohorts; finite positive W=sum(w_j) for a positive pool B; q_j=B*w_j/W. Known-zero B bypasses division after validating states; unknown is not zero. Explain any nonphysical fallback and sensitivity. No zero-output intermediate account is a final sink. | `ghg-product-2011` |
| a_asset | Each original manufacturing stage/portion is exclusively native-unexpanded, already expanded carried V, or finalized history. Validate finite nonnegative N0,R,C,d, 0<=R<=N0, 0<=d<=C, reconciled original parent/serial/beneficiary ID/Q/posting histories, and each finite signed V component before every branch. d=0 preserves R,V,C/history without division, including C=0. Positive d requires C>0. Native D=R*d/C and R_next=R-D; carried D_V=V*d/C and V_next=V-D_V; C_next=C-d. Known-zero burden/vector bypasses division after guards but positive physical use still reduces C. Only eligible D calls compatible input supplier q_native/S. Carried/finalized physical movements make no new manufacture calls. Preserve reporting-cohort prior vectors once; another cohort history never moves here. | `ghg-product-2011` |
| a_residual | A prospective capacity revision changes C only with dated technical evidence, preserving N0,R,all V and finalized history; never revalue the past. Retirement assigns remaining native R or carried V once to evidenced responsible final cohorts. A stock-to-reusable transfer preserves original parent/serial, physical quantity mapping and one remaining account, with guarded actual draw rather than full manufacture on commissioning. Physical useful use, spoilage and irreversible unused loss are distinct and manufacture portions cannot be omitted. | `ghg-product-2011` |
| a_once | Allocate cohort-native quantities before expanding eligible upstream product/service INPUTS only: q_native/S with finite positive compatible S, then add carried/direct and reporting-cohort prior vectors once, then divide original finite positive Q once. Supplier S is not carried V. Reference output is fixed one; direct emissions and waste-generation outputs make zero supplier calls. Do not claim automatic displacement or recycling credit. Detailed asset/stock/event/custody rules are authored candidate controls informed by general principles, not externally supplied empirical factors. | `ghg-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | p_delivery | accepted reference output | contract and acceptance register | current reporting cohort ID and original Q; source and interval ownership; functional stratum; subject and use; site and extent and period; field/lab/policy scope; deliverable version; quality and uncertainty and review; accepted count; responsibilities; finite deadline | Reconcile signed contract, versioned report and acceptance | Item(s) | each package/version | full original cohort including finite duties | all actual providers | Count only compatible accepted outputs as Q; do not treat fee/hours as function | contract, report and acceptance crosslinks |
| cp_power | p_delivery | delivery_electricity | meter and activity log |current reporting cohort ID and original Q; source and interval ownership; meter ID/readings and kWh; power W and hours if modeled; calibration; each task interval; all-beneficiary drivers/units/total or exclusive-use proof; failure/idle/rework responsibility; actual supplier S and property AND unit and geography AND time and inclusions; local/remote exclusions; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Calibrated submeter, reconciled facility meter; measured power-time model only if documented Original cohort aggregation operation (mandatory, retained verbatim): Convert and allocate once; exclude only proven supplier-included energy; unknown remains gap The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_power`, `calc_pool`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | kWh; W; h; MJ; driver unit | per interval/task | delivery and finite event intervals | actual office/field sites | per reference flow | meter certificates, logs and supplier boundary |
| cp_laptop | p_delivery | laptop_input | serial asset stage register |current reporting cohort ID and original Q; source and interval ownership; serial AND model; CPU/memory/storage/peripherals; actual count and stock-to-asset quantity mapping/parent; N0,R,C,d and capacity unit; historical beneficiary IDs/Q and quantities/vectors and basis and unique keys; original reference version; native/carried/finalized portions; signed V component identities/order/units; revision/retirement reason and responsible cohorts; supplier S and property AND unit and geography AND time and inclusions; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Trace original acquisition/manufacture stages and measured actual utilization intervals; collect capacity evidence, never default mass/life Original cohort aggregation operation (mandatory, retained verbatim): Guard calc_asset before every branch; transfer without cloning burden; preserve histories The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_asset`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | Item(s); h; component units | each draw/revision/retirement | original stage through residual settlement | actual laptop and all beneficiaries | per reference flow | asset ledger, serial records, utilization and supplier evidence |
| cp_host | p_delivery | host_input | provider usage register |current reporting cohort ID and original Q; source and interval ownership; provider/region; vCPU-hours; CPU type/count; memory; storage type/capacity/time; task intervals; complete all-beneficiary drivers/units/total or exclusive-use proof; failed/idle/rework responsibility; S and property AND unit and geography AND time; energy/hardware/network inclusions separately; original native/carried/finalized history if owned; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Read provider detailed usage and contract; owned hosting needs serial resource stages and cp_laptop-equivalent guards Original cohort aggregation operation (mandatory, retained verbatim): Allocate raw quantity once; separate included hardware/energy/network without omission The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_pool`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | vCPU*h; driver unit | per task/invoice | all actual event and delivery intervals | actual host regions | per reference flow | usage export and contract scope |
| cp_network | p_delivery | network_input | network transfer register |current reporting cohort ID and original Q; source and interval ownership; transfer bytes/GB convention; access technology; direction; source/destination; task/time; actual access/core and energy/hardware scope; complete all-beneficiary drivers/units/total or exclusive-use proof; failed/idle/rework responsibility; S and property AND unit and geography AND time and inclusions; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Meter actual transfer and reconcile provider scope; no file-size-only network assumption Original cohort aggregation operation (mandatory, retained verbatim): Allocate only nonoverlapping actual segments; included segments make no second call The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_pool`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | GB; driver unit | per task/period | delivery and finite event intervals | actual network segments | per reference flow | traffic records and supplier inclusions |
| cp_paper | p_delivery | paper_input | batch physical and manufacture ledger |current reporting cohort ID and original Q; source and interval ownership; paper grade and lot; dry/gross/moisture basis; opening A0 and incoming I and useful U and process spoilage P and irreversible unused loss L and closing A1; actual destinations/fates; finite signed measured J_stock and each individual adjustment amount and sign on the same mass and moisture basis as A0/I/U/P/L/A1; each adjustment source AND destination AND direction AND time; original lot AND cohort ID AND original Q; paired parent AND segment record IDs and unique adjustment posting key; mutually exclusive base-movement-versus-adjustment classification; links to unchanged original native/carried/finalized manufacturing histories; native/carried/finalized disjoint portions and prior beneficiary ID/Q/key/basis; signed vector components; supplier S and property AND unit and geography AND time and inclusions; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version; original manufacturing subportion ID and exclusive native/carried/finalized state for each actual useful/spoiled/irreversibly lost physical draw; carried source remaining physical M and actual basis/unit; immutable original quantity-to-vector basis and ordered signed V with component identities/units; homogeneous proportional-draw evidence or original specific-portion vector map; per-beneficiary actual m and original cohort ID/Q and unique posting key; all-beneficiary disjoint draw total; D_V and M_next/V_next; retained closing and paired transfer quantity/vector states; source/destination debit-credit links; mapping/history/unit review gap |Weigh matched unprinted paper lots; reconcile acquisition, actual withdrawal, return and discard Original cohort aggregation operation (mandatory, retained verbatim): A1=A0+I-U-P-L+J_stock; J_stock is the once-only sum of individually measured signed adjustments; expand only eligible native manufacture U+P+L; adjustments and carried/finalized physical movements make zero new manufacture supplier calls; preserve unchanged original histories The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_stock`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. Execute the full carried-stock branch of calc_stock on each original physical subportion: bind actual useful/spoiled/irreversibly lost m to only its existing attributable V, preserve retained M_next/V_next, and reconcile all beneficiaries and paired quantity/vector transfers. Validate homogeneous guards or the evidenced specific-portion map; unknown mapping/history/units and unexplained zero-quantity residual require methodology review, never whole-lot premature finalization or a complete result. Retain the original unprinted-paper mass/moisture basis and individually measured J_stock pairing; never duplicate a physical adjustment as a consumption draw. | kg | each movement and closing | original stock lot through actual residual | actual office and all benefiting cohorts | per reference flow | scale checks, stock cards and original posting history |
| cp_rail | p_field | rail_input | actual travel register |current reporting cohort ID and original Q; source and interval ownership; traveler count; electric rail mode; origin/destination; actual passenger-km; date and project purpose; shared-trip complete all-beneficiary drivers/units/total or exclusive-use proof; failure/rework responsibility; S and property AND unit and geography AND time and inclusions; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Reconcile actual journey evidence and route distance; cancelled booking is not travel Original cohort aggregation operation (mandatory, retained verbatim): Attribute actual service quantity once; separate other modes and lodging The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_pool`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | passenger*km; driver unit | per journey | actual commissioned journeys | actual rail route | per reference flow | tickets, actual itinerary and supplier reference |
| cp_lab | p_field | lead_lab_input | accepted analytical service register |current reporting cohort ID and original Q; source and interval ownership; sample IDs and soil matrix; lead analyte; method and preparation; detection/reporting limit and uncertainty; accepted/repeated/failed analysis counts and responsible cohorts; custody timestamps; actual procurement/own-resource split; S and property AND unit and geography AND time; sample preparation/instrument/consumables/waste/transport inclusions individually; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Reconcile lab scope, chain of custody and accepted results; collect actual quality criteria Original cohort aggregation operation (mandatory, retained verbatim): Expand only nonoverlapping actual accepted-input service basis; account failed/repeated obligations explicitly The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | analysis | each analysis | full relevant study and repeats | actual laboratory and sample origin | per reference flow | signed laboratory report and supplier scope; no assumed regulatory threshold |
| cp_paper_waste | p_delivery | paper_waste | generation and custody register |current reporting cohort ID and original Q; source and interval ownership; original generating cohort ID and Q; waste parent and segment IDs; unprinted/clean identity and moisture/gross basis; new designation G; onsite/transit/operator opening and closing; dispatch D and receipt H and actual completion T; signed adjustment at each compartment; source AND destination AND direction AND time and paired IDs; base-versus-adjustment classification; unknown fate; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Weigh at each actual custody boundary and pair dispatch/receipt/return records; do not infer treatment from receipt Original cohort aggregation operation (mandatory, retained verbatim): Use calc_waste separately for each original cohort; existing waste not generated again The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_waste` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | kg | each generation/movement/close | original generation through completion | onsite, transit and actual operator | per reference flow | weighbridge, custody and paired signed transfer evidence |
| cp_treatment | p_waste | paper_shredding_input | completed treatment register |current reporting cohort ID and original Q; source and interval ownership; original generating cohort ID and Q; matching parent/segment IDs; clean unprinted input basis; operator and dry-shredding technology; actual newly completed T; completion date; matched pending version/scope and forecast; unique incremental settlement key; S and property AND unit and geography AND time and inclusions; separated output identities/mass/fates; downstream transport/recovery/disposal gaps; each custody opening and signed paired adjustment; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Obtain completion evidence rather than invoice/receipt only; verify exact input and route; no default output yield Original cohort aggregation operation (mandatory, retained verbatim): Replace matched forecast for only its remaining scope; never redispatch already received waste; no duplicate call The aggregation column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; this protocol unit remains the physical numerator unit. Raw a_cohort is not divided by Q before collection or supplier expansion; `calc_waste`, `calc_total` and their original exact scopes are mandatory. Only eligible native inputs expand q_native/S; add direct, carried and reporting-cohort prior vectors before the single final original-Q division; never re-enter the derived display into that operation as a native quantity. | kg completed input | each incremental completion | original waste through actual completion | actual shredding operator entry/exit | per reference flow | completion certificate, operator scope and versioned reconciliation |
| cp_event | p_delivery | finite internal correction/support event; nonexchange | event obligation register | current reporting cohort ID and original Q; source and interval ownership; original beneficiary cohort ID and Q; contract duty and deadline; task ID/version; actual/pending scope; matched forecast version and incremental completion; unique once-only settlement key; actual power/laptop/host/network intervals and performing protocols cp_power/cp_laptop/cp_host/cp_network; actual absence/included/finalized/native/carried/gap state for each resource | Link actual internal task logs to performing resource protocols; procured support is a different actual supplier input | event register (nonexchange) | each obligation/version/completion | contractual finite deadline and actual settlement | actual performing team/resources | Forecast pending scope explicitly; replace matched incremental scope once; never substitute a purchased session for internal work or allocate by durable lifetime | contract, task logs, actual resource records and settlement keys |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_power | delivery_electricity | E_MJ=3.6*E_kWh; validated power alternative E_kWh=sum(P_W*t_h)/1000; allocate under calc_pool before expansion | meter readings; P_W; t_h; calibration; all-beneficiary drivers; source ownership; original cohort ID; Q | cohort-native MJ | `ghg-product-2011` |
| calc_pool | host_input; network_input; rail_input; shared electricity | q_j=B*w_j/W; validate finite B>=0 and finite w_j>=0; W=sum(w_j)>0 for B>0; known-zero bypass after guards; unresolved drivers block. Include actual failure/rework/idle final responsibility. | B; w_j; W; driver units; all beneficiaries; exclusive-use evidence; failure responsibility; original cohort ID; Q | cohort-native row unit | `ghg-product-2011` |
| calc_asset | laptop_input | Apply a_asset guards first. d=0: preserve all. Positive d: native D=R*d/C; R_next=R-D; carried D_V=V*d/C; V_next=V-D_V; C_next=C-d. Native and carried are mutually exclusive stage branches. Finalized use has zero new calls, while own cohort prior vector is retained. | N0; R; C; d; V; component identities and units; serial and parent mapping; beneficiary ID and original Q; original histories and posting keys; supplier S and inclusions; prospective revision or retirement responsibility | native D in Item(s) OR signed carried component vector and conserved residuals | `ghg-product-2011` |
| calc_stock | paper_input | Validate finite nonnegative A0,I,U,P,L,A1 and disjoint physical/manufacture portions, finite signed J_stock and carried components before use. A1=A0+I-U-P-L+J_stock; signed measured external/paired adjustments J_stock are distinct from base movements. Native q=eligible portions of U+P+L; carried posts vector directly; finalized portions make zero new calls. Unknown fate remains gap, not air. For each actual useful-use, process-spoilage and irreversible-unused-loss draw, first identify its original lot/manufacturing subportion and mutually exclusive native, carried or already-finalized physical portion. Keep the native rule above and immutable earlier finalized histories. For a carried source portion record remaining physical quantity M on the same measured mass/component/moisture basis, its finite signed ordered vector V with component identities/units and immutable original quantity/vector basis, each actual attributed draw m and all beneficiaries, original cohort IDs/Q and unique posting keys. Only the pre-existing vector attributable to the actual carried consumed/lost portion enters that beneficiary; no new posting may finalize unused closing or transferred stock merely by relabeling it, while already-finalized still-stocked history stays unchanged. For an evidenced homogeneous original portion whose unchanged quantity/vector basis supports proportional drawing, validate finite M,m>=0 and m<=M before every branch. Valid m=0 preserves M,V without division, even M=0; unexplained residual V at M=0 requires methodology review, never a zero-result inference. Positive m requires M>0: D_V=(m/M)*V componentwise; M_next=M-m; V_next=V-D_V. Zero V still decrements M for valid positive m. Reconcile disjoint useful/spoiled/lost draws and all beneficiaries sequentially; their summed m cannot exceed source M or duplicate V. Signed environmental components are not nonnegative physical quantities. An evidenced heterogeneous/specific-portion map may instead draw exactly the existing vector of the actual consumed/lost original subportion and retain its physical/vector remainder; never impose averaging across incompatible paper grades/moisture bases or substitute gross printed material mass. Missing trustworthy portion mapping, incompatible units or inconsistent histories is a methodology-review gap preventing a complete branch/cumulative result. Paired returns/transfers move matched quantity and attributable vector by source debit/destination credit, retaining original portion lineage/basis and unique keys, with zero manufacture calls, no cloned vector and no supplier re-expansion of V. Consumable M is physical stock, not freely revisable asset capacity C; prospective C-only revisions cannot dilute consumable burdens. Keep calc_asset unchanged and normalize original Q once only under calc_total. This branch uses only the original measured unprinted uncoated-paper grade and compatible dry/gross/moisture basis; no sheet/area-to-mass default, gross printed ink-bearing substitute or forced averaging of different paper grades/moisture bases. Preserve the individual source/destination/direction/time, original cohort ID/Q, parent/segment and unique-key evidence for J_stock. A paired stock adjustment carries matching quantity and attributable vector between source and destination without a second U/P/L draw or supplier call; physical loss must have its actual original portion and fate/gap identified once, never silently zeroed. Keep actual printing/toner/housing and independent laboratory/sampling scopes unchanged. | A0; I; U; P; L; A1; J_stock; mass basis; native carried finalized portions; original lot and beneficiary ID and Q; prior key and vector basis; supplier S and inclusions; original paper manufacturing subportion/state; M and m on same actual basis; ordered finite signed V/component units and immutable quantity/vector basis; homogeneous evidence or original specific-portion vector map; all-beneficiary disjoint draws and original ID/Q and posting keys; paired transfer quantity/vector; review gaps | cohort-native kg and separate physical closing/immutable history; attributable carried D_V; retained physical M_next and vector V_next; paired quantity/vector adjustments; explicit methodology-review state | `ghg-product-2011` |
| calc_waste | paper_waste; paper_shredding_input | O1=O0+G-D+J_O; Z1=Z0+D-H+J_Z; P1=P0+H-T+J_P. Validate every compartment finite nonnegative. Internal paired source debit/destination credit cancels; external measured losses/returns stay explicit. Opening/return/transfer is not new G or T. Only actual completed T calls compatible completed-input supplier. | O0; Z0; P0; G; D; H; T; J_O; J_Z; J_P; original generating cohort ID; original Q; parent and segment IDs; source destination direction time; paired base or adjustment classification; completion evidence; pending version and scope; incremental settlement key; supplier S and inclusions | new generation kg; three separate closings; actual new completion kg and remaining pending scope | `ghg-product-2011` |
| calc_event | finite internal duties | For each finite obligation preserve original ID/Q/deadline/version. Replace only matching remaining forecast scope with actual incremental completion keyed once. Actual resources use their own guarded protocols; no event exchange or durable-lifetime fraction. | original beneficiary ID; Q; duty; deadline; task version; matched forecast; pending scope; actual incremental completion; unique key; actual performing power laptop host network intervals and states | versioned actual/pending resource quantities with no duplicate settlement | `ghg-product-2011` |
| calc_total | service_output and eligible upstream inputs | For component k: E_cohort_k=sum((q_native_j/S_j)*E_supplier_j_k)+sum(V_draw_k)+E_direct_k+E_prior_reporting_k; E_ref_k=E_cohort_k/Q once. Validate finite positive compatible S_j and Q and signed finite vectors. Waste generation and direct outputs are not supplier calls. All q are cohort-native, never predivided by Q. | q_native_j; S_j; E_supplier_j_k; V_draw_k; E_direct_k; E_prior_reporting_k; original cohort ID; Q; component identities order and units; unique posting keys; supplier versions and inclusions | component vector per one reference package; distinguish incremental new contribution from cumulative known cohort total | `ghg-product-2011` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | reference and scope | Declare every required qualifier. Match actual functional stratum, environmental question, extent, geography/time, quality/uncertainty, acceptance and finite obligations. Identify actual legal edition only if a concrete study claims regulatory compliance. | contract, accepted report and provenance |
| dq_resources | all rows and events | Resolve actual local hardware, hosting and network individually, even without purchase; document supplier inclusions or finalized history rather than assume absence. Field sampling, analytes/matrices, travel modes, building services and chemistry routes need exact atomic rows and owned protocols or named unresolved gaps. | resource inclusion matrix and actual usage records |
| dq_history | stock, assets, waste and finite obligations | Preserve original parent/stage/serial/cohort ID/Q, historical supplier version, quantity/vector component basis and unique posting key. Equal numeric Q alone never proves same cohort. Unknown past vector/beneficiary makes the full cumulative total unavailable. | immutable original stage/posting and paired transfer records |
| dq_limits | all results | No default staff hours, site area, contamination threshold, empirical factor, asset life, paper recipe, waste fate or intervention benefit. Report pending/scenario separately from actual and state unrepresented necessary routes. | original evidence and explicit gap/sensitivity register |

### Synthetic arithmetic checks (not empirical defaults)

All numbers below are invented checks of candidate bookkeeping. Scalar component X is an explicitly abstract environmental inventory component, unit xU; it is not CO2 or an environmental factor. Synthetic supplier references are E1:10 MJ electricity gives 2 xU; L1:2 Item(s) laptop gives 100 xU; P1:5 kg unprinted paper gives 15 xU; H1:4 vCPU*h gives 8 xU; N1:2 GB fixed-line transfer gives 1 xU; T1:3 kg completed dry-shredding input gives 6 xU. Each reference scope is fixed only for this example and includes its declared nonoverlapping supplier resources. No rail/lab/printing/field sampling is present in this synthetic desk-assessment branch; actual other functions require their actual rows.

Original reporting cohort EC1 has Q=2 compatible packages. Its laptop original stage LA1 has N0=1 Item(s), 0.1 finalized to another cohort H0/Q=1/key H0-LA1 with 5 xU, and 0.1 previously finalized to EC1/Q=2/key EC1-LA1-prior with 5 xU; both historic postings used the same expressly synthetic L1 reference above, retained unchanged. Thus R=0.8, C=80 h, actual new d=20 h yields D=0.2 Item(s), R_next=0.6 and C_next=60 h; new supplier call D/2=0.1 gives 10 xU. EC1 cumulative laptop contribution is prior 5 plus new 10=15 xU; H0's 5 stays H0's. Current reference adoption does not revalue a historical post. If past quantity/reference/vector is unknown, this cumulative EC1 total is unavailable.

EC1 power pool is measured 50 MJ, all-beneficiary driver total 25 h with EC1 18 h (including its failed/rework/idle responsibility) and other beneficiary 7 h. Thus EC1 E=36 MJ, other=14 MJ, conserved 50; EC1 contribution=36/10*2=7.2 xU. H1 uses actual EC1 2 vCPU*h giving 4 xU; N1 actual 4 GB gives 2 xU. All local laptop/hardware, local electricity, hosting and network boundaries are nonoverlapping in this synthetic declaration, including the finite task below.

Unprinted stock lot PA1 assigned originally to EC1/Q=2 has A0=4 kg plus I=1, U=2, process spoilage P=0.5 and irreversible unused discard L=0.5, A1=2 kg; 4+1-2-0.5-0.5=2. This branch's whole 3 kg used/spoiled/lost is eligible native manufacture (none prior/carried), giving 3/5*15=9 xU; remaining 2 kg burden stays its original stock account. The useful 2 kg leaves as usable unprinted material, not newly discarded waste. P+L=1 kg is actual clean unprinted new waste G; no air emission is inferred.

A separate historic paper lot PA0 had 0.9 kg already physically consumed and waste-designated for EC1/Q=2, with finalized key EC1-PA0-prior and vector 2.7 xU under the same synthetic P1 reference; retain that history once, with zero new manufacture calls. Same original EC1/Q=2 waste has measured historic openings O0=0.4 kg onsite, Z0=0.2 transit, P0=0.3 operator pending (original custody history, already generated; no new manufacture). With G=1, D=1.1, H=1.0, T=0.8 kg and zero adjustments, O1=0.3, Z1=0.3, P1=0.5 kg. Total opening 0.9+new1=actual completed0.8+closing1.1. Supplier T1 newly completed 0.8/3 gives 1.6 xU to original EC1; remaining booked completion forecast v1 of 1.1 kg remains a scenario, not actual. Final incremental settlement takes D_add=0.3 from onsite, H_add=0.6 (existing transit0.3 plus new dispatch0.3), T_add=1.1 (existing operator0.5 plus receipt0.6); all closings zero. The material already received is never dispatched again. Unique key EC1-T-final replaces matching remaining v1 forecast only, adds 1.1/3*6=2.2 xU, retaining prior actual1.6 once. Dry shredded output downstream is unresolved; these figures close input custody only, not downstream environmental coverage.

A separate paired-return challenge, not added to base totals: parent WR1/segment WR1-r, original EC1/Q=2, operator0.2 kg returns to onsite via transit. At departure J_P=-0.2 and J_Z=+0.2; operator0 and transit0.2. At arrival J_Z=-0.2 and J_O=+0.2; transit0, onsite0.2. Timestamped paired source/destination/direction records show each nonnegative compartment. G=D=H=T=0 in this adjustment-only example; no manufacture, generation or treatment is created.

Finite EC1 internal correction F1 has a synthetic contractual deadline 30 days after delivery and two disjoint task increments. Its versioned remaining forecast for increment f2 is 4 MJ local electricity, 2 h LA1 draw, 0.5 vCPU*h hosting, 0.2 GB network. Actual f2 completes with exactly these quantities and unique key EC1-F1-f2; replace that remaining forecast once. These actual resources are INCLUDED within the above EC1 36 MJ, d20 h, 2 vCPU*h and 4 GB, with separate intervals; they are not added again. Existing laptop is native-accounted, hosting includes remote hardware/energy, fixed-line supplier includes its own network hardware/energy, and local electricity excludes those supplier-included loads. No new equipment purchase is needed; none of these actual resources is declared absent. Before f2, the other measured tasks including f1 use local power32 MJ, laptop18 h, hosting1.5 vCPU*h and network3.8 GB. The guarded LA1 first draw18 h changes R0.8/C80 to R0.62/C62 (D0.18); f2 d2 then changes R0.62/C62 to R0.6/C60 (D0.02), totaling D0.2. Earlier f1 actual remains once. Pending uncompleted scope stays versioned and uncertain; internal correction is not a purchased support session.

The represented initial EC1 cumulative component is 5 prior laptop+2.7 prior PA0+10 new laptop+7.2 power+9 paper+4 host+2 network+1.6 actual treatment=41.5 xU. Incremental newly represented is 33.8 xU. Single final division by original Q2 gives 20.75 xU/package. After the final T increment, cumulative 43.7 xU/2=21.85 xU/package. Neither subtotal claims the unresolved downstream shreddate route is covered.

Alternative capacity branches, excluded from those totals: after the native draw, evidence revises C60 to C120 h, preserving N0=1, finalized0.4 Item(s) and R0.6. Later actual d30 attributed to synthetic EC2/Q1/key LA1-next yields D0.15, R0.45, C90, calling L1 once for 7.5 xU. Immediate retirement INSTEAD assumes a separately evidenced synthetic responsibility RC1/Q1/key LA1-retire and assigns remaining0.6 once, calling L1 for 30 xU. Do not retire then reuse. A distinct carried stage CV1 originally contains ordered signed components (X in xU, Y in yU), original vector (100,-20), prior (20,-4) to H0/Q1/key CV1-prior, remaining V=(80,-16), N0=1 Item(s), no eligible native R (R=0), C80 h. A separate synthetic beneficiary CVB/Q2/key CV1-d20 draws d20 h: (20,-4), residual(60,-12), C60; prospective C120 then the same beneficiary CVB/Q2/key CV1-d30 draws d30: (15,-3), residual(45,-9), C90. Original=(prior20,-4)+(draw20,-4)+(draw15,-3)+(residual45,-9). These are separate component identities/units, not supplier S; no supplier manufacture calls occur. Known-zero carried stage ZV1 has N0=1 Item(s), R=0, original expanded vector and remaining V=(0,0) in the same X/Y units, no prior draws, C5 h,d2 h; it remains zero vector and C3 after valid guards. A separate zero-draw native stage ND0 has N0=1 Item(s), finalized0.4 to synthetic H0/Q1/key ND0-prior (20 xU under L1), R0.6,C0 h,d0 h; it preserves history and R with no division; positive d with C0, nonfinite states or negative quantities block. These alternatives neither change EC1's finalized history nor enter its base total.

Separate synthetic carried-paper challenge, excluded from all EC1 and asset alternatives above: original homogeneous portion CP1 has M=1 kg on its same measured unprinted uncoated-paper mass/moisture basis, native R=0 and already-expanded ordered V=(10 xU,-2 yU), where CP-X [xU] and CP-Y [yU] are distinct abstract signed components, not empirical factors. Actual cohort CP-A/Q=1 uses m=0.25 kg under key CP-draw-1, with no spoilage/loss/receipts: D_V=(2.5,-0.5), M_next=0.75 kg, V_next=(7.5,-1.5), zero new manufacture calls. Posting the whole (10,-2) to CP-A and relabeling the unused 0.75 kg finalized is inadmissible. A paired transfer CP-transfer-1 of 0.25 kg from that remainder moves (2.5,-0.5) by matched source debit/destination credit: source retains 0.50 kg/(5,-1), destination holds 0.25 kg/(2.5,-0.5), and the consumed posting plus both physical/vector remainders conserves the original quantity/vector. These are the same lineage, not a fresh manufacturing stage. Valid zero draw preserves state; a heterogeneous portion without a trustworthy pre-existing vector map or M=0 with unexplained V remains methodology review, not an invented average or zero result.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| v_scope | Reject missing functional/extent/quality/duration/duty qualifiers, unsupported service identity, unqualified legal claims, collapsed consulting versus actual remediation/treatment, and incompatible original cohort denominators. | `un-cpc-3-2025`; `ghg-product-2011` |
| v_resource | Check each atomic identity/property/unit, actual performing-process protocol and supplier inclusions. Empty UUID, unknown driver/history/fate/route or necessary unrepresented resource is a review gap, not zero. Reject duplicate manufacture calls, resource inclusion overlaps and repeated Q normalization. | `ghg-product-2011` |
| v_states | Evaluate finite physical guards before every native/carried/finalized/zero branch; reconcile histories and signed component bases. Check each waste compartment and paired transfer, original generating ID/Q, actual completion, remaining forecast scope and unique settlement key; receipt/payment is not completion. For carried paper verify original physical portion-to-existing-vector attribution for every actual U/P/L draw, guarded M/m, all-beneficiary disjoint totals, retained M_next/V_next and matched source/destination quantity/vector transfers. Reject new early finalization of unused closing/transfer stock. Unknown map, incompatible mass/moisture/component basis, inconsistent history or unexplained V at zero physical stock requires methodology review and prevents complete branch/cumulative results; original already-finalized histories stay unchanged. | `ghg-product-2011` |
| v_completeness | Report checks performed/skipped, represented subtotal versus cumulative known cohort total, pending duties, excluded routes and uncertainty. No full environmental assessment, legal compliance, scientific approval or translation review follows from arithmetic or parser checks. | `ghg-product-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Environmental consulting service-delivery dataset for one declared functional stratum |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Compatible consulting service input with explicit site/decision, extent, quality, duration and contractual duties |
| excluded_use | Automatic remediation/waste-operation dataset, regulatory determination, intervention benefit/avoided-impact credit, or unqualified comparison across functions |
| required_metadata | All reference qualifiers; original cohort/asset/stock/waste/event histories; supplier references and inclusions; source provenance; actual and pending versions |
| required_quality_disclosure | Represented/unknown routes and UUIDs; field/lab/travel scope; capacity/driver uncertainty; original responsible cohorts; necessary gaps; subtotal limitations |
| update_trigger | Changed function/contract/quality, actual resources or supplier boundaries, capacity evidence, new completion/settlement or new identity evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp.413,433–436. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Full environmental-consulting category, parents and neighbors only; no LCA recipe, factors or law thresholds |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapters6,7,9; PDF pp.30–31,33–40,44,62–66. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General service reference/function, attributable processes, declared boundary/exclusions and allocation principles; detailed guarded ledgers and finite events are authored candidate policy, not empirical defaults or whole-standard conformity |
