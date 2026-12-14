---
pcr_id: pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-scientific-and-technical-consulting-services-n-e-c
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Other scientific and technical consulting services n.e.c.

## 1. Scope and Applicability

This candidate covers residual scientific and technical advice delivered by any qualified provider, including mathematicians and statisticians. It includes formulation of a scientific question, assessment of assumptions, selection and interpretation of analytical methods, uncertainty advice and communication of findings when their actual function is consulting. Computational, observational/field-assisted and office/interview routes are functional strata, not separate category limits. A provider profession, software package, fee, staff-hour or number of files does not establish equivalent service output. [unsd-cpc3-2025]

Separate independent research and development (division 81), engineering advice/design (833), environmental consulting (83931), market research/polling (83940), data compilation and client-data processing/hosting according to their actual product. Mathematical or statistical work is not automatically R&D; routine data processing is not automatically scientific advice. Purchased processing or laboratory work may be an input to an advisory assignment without changing the consulting output. Client implementation, client operations and claimed avoided impacts require a separate goal/scope and, for intervention claims, justified counterfactual assessment. This PCR supplies no current regulatory threshold, efficacy guarantee, universal equipment lifetime or empirical intensity.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.professional-technical-and-business-services-except-research-developmen-146375cf.other-scientific-and-technical-consulting-services-n-e-c |
| classification_refs | CPC 3.0 83939 |
| covered_products | Residual cross-provider scientific and technical advice; mathematical and statistical consulting |
| excluded_products | Independent R&D; engineering; environmental consulting; market research; standalone data processing; implementation |
| representative_product | A qualified advisory assignment answering a declared scientific question; an illustration, not the category limit |
| production_route | Question definition → evidence/method assessment → actual analytical/field work → interpretation → qualified delivery → finite contractual follow-up |
| market_state | Delivered advice with declared acceptance criteria and period |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide a scientific or technical advisory answer for a specified subject and intended use |
| How much | One qualified advisory assignment |
| How well | Declared question, evidence coverage, method/version, validity conditions, uncertainty and acceptance criteria; qualification verified by delivery records |
| How long or cycle | Declared collection and delivery interval plus finite contractual correction/follow-up deadline; no perpetual support |
| reference_flow_link | reference_advice |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Qualified scientific and technical advisory assignment |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | subject and intended use; advisory question and output boundary; method and version; evidence coverage and quality; uncertainty and validity conditions; deliverable and acceptance criteria; collection/delivery interval; finite follow-up scope and deadline; cohort ID and original qualified Q; resource inclusions and gaps |

Q is the finite positive number of equivalent qualified assignments in the original reporting cohort. Heterogeneous duties/quality/periods must be subdivided or supported by a disclosed functional equivalence model. Count support establishes the unit only, not a consulting flow identity. Keep original Q for later corrections, actual waste treatment and finite duties. Declare the qualifiers in dataset metadata.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference output | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Reference amount is 1 Item(s); count qualified equivalents and retain original Q. |
| electricity_conversion | electricity input | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Measured kWh × 3.6 = MJ. Power-time integral sum(W × h)/1000 gives kWh before conversion. |
| single_basis | all cohort inputs | compatible native property | row native unit | Allocate cohort-native q, expand eligible upstream input q/S once, add direct/carried/prior vectors once, divide original Q once. Display q/Q only as derived reporting, never as another input. |
| m_reporting_interface | all inventory rows and owned protocols | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Raw collection always remains cohort quantity tied to original cohort ID and original Q_original; protocol unit is the exchange numerator physical unit. For exchange rows a_cohort is the eligible cohort physical numerator resulting from the original calculations and guards; a_display=a_cohort/Q_original is a separately stored derived per-reference display, and aggregation_rule declares only this display record’s final denominator without relabelling raw cohort quantities as normalized data. Original amount instructions remain verbatim in the same-row mandatory description; complete original aggregation operations remain verbatim in the same-ID mandatory collection_method. Every original calculation-table rule, exact scope, operand, output and guard remains mandatory. Primary accounting is unchanged: collect and allocate native cohort quantities, expand only eligible upstream input q_native/S, post direct/carried/this-reporting-cohort prior environmental vectors once each, then divide original Q once only in calc_total. Never feed derived displays back into supplier expansion or divide them by Q again; reference output remains fixed at one; cp_followup remains a nonexchange event with its original method and resource links. The finite denominator check does not establish complex algorithm correctness, scientific applicability or UUID identity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Declared client question, available evidence and actual provider resource state at assignment start |
| starting_condition_role | Foreground collection entry, not a burden-free cut-off |
| product_classification_scope | Residual scientific/technical consulting, including mathematics and statistics |
| recursive_input_rule | Subcontracted same-category advice is a separate specific supplier input; do not recurse indefinitely or add its already included resources |
| upstream_dataset_requirement | Verified compatible supplier S with property and unit, geography and time, actual process and supplier inclusions; unresolved supplier remains a gap |
| disclosure | Resource boundary, stocks/assets/history, all beneficiaries, field/computing/office route, pending duties/waste and exclusions |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_resources | all assignments | Include attributable problem framing, analysis, failed trials/rework, meetings, reporting and finite duties. Reconcile actual computing, host, network, office energy/capital and field resources. Absence, supplier-included, already finalized and unresolved are distinct states; no-new-purchase is not absence. | ghg-product-2011; gsf-sci-1-1-0 |
| boundary_routes | conditional routes | Cards are bounded exemplars. Actual travel mode, instrument, sample container, laboratory method, water grade, heat, refrigerant, chemical, printed paper/ink waste or subcontract advice require their own atomic card and owned operands before a complete result. Do not silently map an unrepresented route to the desktop or unprinted paper examples. Client activity outcomes remain outside this advisory production result. | ghg-product-2011 |
| boundary_waste | waste and finite duties | Generation, onsite storage, transit, operator receipt and actual completion are separate. Opening waste retains original generating cohort ID/Q; no regenerated manufacture. Actual treatment uses original Q and compatible completed-input S; receipt alone is not completion. Pending scenarios never join actual-only totals. No automatic asset-lifetime share for operating waste. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_advice | Scientific advisory production | required | All assignments; resource routes conditionally present | foreground | reference_advice |
| p_field | Attributable field visit | conditional | Actual attributable visit; rail card only for actual rail | foreground | Original Q |
| p_waste | Waste custody and actual treatment | conditional | Actual newly designated/opening waste; exact route required | foreground | Original generating Q |

### Process: Scientific advisory production (`p_advice`)

#### Inputs

##### Product flows

###### Attributable electricity (`electricity`)

Cohort q_e=3.6 × assigned kWh including actual finite-event intervals; cp_power. No second division by Q.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Cohort q_e=3.6 × assigned kWh including actual finite-event intervals; cp_power. No second division by Q.

This row must execute original calculation rules `calc_power`, `calc_total` under owned protocol `cp_power`; every original calculation-table exact scope, operand, unit and output remains mandatory. These are ordinary cohort-numerator and total accounting rules, not item-to-mass conversion; the finite measurement check does not automatically verify complex formulas, guards, history or scientific applicability.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Energy `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Raw quantities and guards follow this same row’s mandatory description and owned protocol; never feed the separately stored display back into native supplier expansion or divide Q again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: ghg-product-2011; gsf-sci-1-1-0
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_electricity)
  - Upper: max(H_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Desktop computer manufacture draw (`desktop`)

Only eligible unexpanded cohort-native D=R × d/C calls a compatible desktop manufacturing supplier. Physical stock-to-asset movement is not a complete draw. Carried vectors post directly and generate zero new calls.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Only eligible unexpanded cohort-native D=R × d/C calls a compatible desktop manufacturing supplier. Physical stock-to-asset movement is not a complete draw. Carried vectors post directly and generate zero new calls.

This row must execute original calculation rules `calc_asset`, `calc_total` under owned protocol `cp_desktop`; every original calculation-table exact scope, operand, unit and output remains mandatory. These are ordinary cohort-numerator and total accounting rules, not item-to-mass conversion; the finite measurement check does not automatically verify complex formulas, guards, history or scientific applicability.

- Selected flow: Desktop computer with chassis CPU memory and storage; display excluded
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Raw quantities and guards follow this same row’s mandatory description and owned protocol; never feed the separately stored display back into native supplier expansion or divide Q again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_desktop`
- Sources: ghg-product-2011; gsf-sci-1-1-0

###### Purchased VM hosting (`hosting`)

Cohort reserved vCPU*h for actual analysis and finite duties with complete configuration and supplier inclusions. Unit alone does not prove equivalent hosting.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Cohort reserved vCPU*h for actual analysis and finite duties with complete configuration and supplier inclusions. Unit alone does not prove equivalent hosting.

This row must execute original calculation rules `calc_total` under owned protocol `cp_hosting`; every original calculation-table exact scope, operand, unit and output remains mandatory. These are ordinary cohort-numerator and total accounting rules, not item-to-mass conversion; the finite measurement check does not automatically verify complex formulas, guards, history or scientific applicability.

- Selected flow: x86 virtual-machine hosting with declared vCPU memory storage and availability
- Flow property / unit: Allocated vCPU-time / vCPU*h
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Raw quantities and guards follow this same row’s mandatory description and owned protocol; never feed the separately stored display back into native supplier expansion or divide Q again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: gsf-sci-1-1-0

###### Purchased network transfer (`network`)

Actual cohort transferred GB at declared end points; declare decimal GB and exclusions; no duplicate host-inclusive transfer.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Actual cohort transferred GB at declared end points; declare decimal GB and exclusions; no duplicate host-inclusive transfer.

This row must execute original calculation rules `calc_total` under owned protocol `cp_network`; every original calculation-table exact scope, operand, unit and output remains mandatory. These are ordinary cohort-numerator and total accounting rules, not item-to-mass conversion; the finite measurement check does not automatically verify complex formulas, guards, history or scientific applicability.

- Selected flow: Fibre-optic fixed-network data transfer service
- Flow property / unit: Transferred data / GB
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Raw quantities and guards follow this same row’s mandatory description and owned protocol; never feed the separately stored display back into native supplier expansion or divide Q again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_network`
- Sources: gsf-sci-1-1-0

###### Unprinted office paper stock use (`paper`)

Eligible manufacture q_p includes useful use, process spoilage and irreversible unused loss on paper-substrate kg basis, after separating finalized/carried portions. No assumed pulp fraction or ink mass.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Eligible manufacture q_p includes useful use, process spoilage and irreversible unused loss on paper-substrate kg basis, after separating finalized/carried portions. No assumed pulp fraction or ink mass.

This row must execute original calculation rules `calc_stock`, `calc_total` under owned protocol `cp_paper`; every original calculation-table exact scope, operand, unit and output remains mandatory. These are ordinary cohort-numerator and total accounting rules, not item-to-mass conversion; the finite measurement check does not automatically verify complex formulas, guards, history or scientific applicability.

Consumed carried-paper linkage for this row: execute the complete calc_stock carried branch through cp_paper, linking each measured useful/spoiled/irreversibly lost quantity to its original manufacturing subportion and unchanged quantity/signed-vector basis. Only that actual subportion existing D_V may post now; retain remaining source M/V or move it through matched paired transfers. Unused balances cannot be relabelled into premature whole-lot finalization. M and m are compatible paper-substrate kg, never ink or gross waste mass; unknown or untrustworthy splits require methodology review and no complete branch claim.

- Selected flow: Uncoated woodfree chemical-pulp-based office paper
- Flow property / unit: Mass / kg
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Raw quantities and guards follow this same row’s mandatory description and owned protocol; never feed the separately stored display back into native supplier expansion or divide Q again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper)
  - Upper: max(H_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Product flows

###### Qualified advisory output (`reference_advice`)

1 Item(s)

- Selected flow: Qualified scientific and technical advisory assignment
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_delivery`
- Sources: ghg-product-2011; unsd-cpc3-2025

### Process: Attributable field visit (`p_field`)

#### Inputs

##### Product flows

###### Rail passenger travel (`rail`)

Actual attributable passenger-km by leg; only when mode evidence confirms electric intercity rail. Other modes require distinct cards.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Actual attributable passenger-km by leg; only when mode evidence confirms electric intercity rail. Other modes require distinct cards.

This row must execute original calculation rules `calc_total` under owned protocol `cp_rail`; every original calculation-table exact scope, operand, unit and output remains mandatory. These are ordinary cohort-numerator and total accounting rules, not item-to-mass conversion; the finite measurement check does not automatically verify complex formulas, guards, history or scientific applicability.

- Selected flow: Intercity electric passenger-rail transport service
- Flow property / unit: Passenger distance / passenger*km
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Raw quantities and guards follow this same row’s mandatory description and owned protocol; never feed the separately stored display back into native supplier expansion or divide Q again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_rail`
- Sources: ghg-product-2011

### Process: Waste custody and actual treatment (`p_waste`)

#### Inputs

##### Product flows

###### Completed dry paper shredding (`paper_shredding`)

Actual completed clean unprinted paper kg; conditional screened dry shredding from accepted input to separated paper shreds/fines, no pulping or inferred recycling credit. Custody and downstream shreds/fines fate remain separately disclosed. Compatible supplier S is completed-input kg.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Actual completed clean unprinted paper kg; conditional screened dry shredding from accepted input to separated paper shreds/fines, no pulping or inferred recycling credit. Custody and downstream shreds/fines fate remain separately disclosed. Compatible supplier S is completed-input kg.

This row must execute original calculation rules `calc_custody`, `calc_total` under owned protocol `cp_shredding`; every original calculation-table exact scope, operand, unit and output remains mandatory. These are ordinary cohort-numerator and total accounting rules, not item-to-mass conversion; the finite measurement check does not automatically verify complex formulas, guards, history or scientific applicability.

- Selected flow: Dry mechanical shredding service for clean unprinted office paper
- Flow property / unit: Completed input mass / kg
- Amount rule: Derived per-reference exchange display a_display=a_cohort/Q_original, where a_cohort is only this card’s eligible cohort physical numerator; carried environmental vectors post directly and do not become this physical input. Raw quantities and guards follow this same row’s mandatory description and owned protocol; never feed the separately stored display back into native supplier expansion or divide Q again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_shredding`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_paper_shredding)
  - Upper: max(H_paper_shredding)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for paper_shredding
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Newly discarded unprinted paper (`unprinted_paper_waste`)

Newly waste-designated gross clean unprinted paper only, with original cohort; opening waste/returns are not new generation. No supplier calls from waste output. Printed paper and mixed waste are distinct unresolved identities/routes.

Original cohort quantity and guard instruction (mandatory, retained verbatim): Newly waste-designated gross clean unprinted paper only, with original cohort; opening waste/returns are not new generation. No supplier calls from waste output. Printed paper and mixed waste are distinct unresolved identities/routes.

This row must execute original calculation rules `calc_custody` under owned protocol `cp_waste`; every original calculation-table exact scope, operand, unit and output remains mandatory. These are ordinary cohort-numerator and total accounting rules, not item-to-mass conversion; the finite measurement check does not automatically verify complex formulas, guards, history or scientific applicability.

- Selected flow: Clean unprinted uncoated woodfree office paper waste
- Flow property / unit: Mass / kg
- Amount rule: Derived per-reference waste-generation display a_display=a_cohort/Q_original, where a_cohort is newly generated waste of the original generating cohort; retain its original cohort ID and Q_original. This output makes zero supplier calls. Raw cohort quantity and custody operations follow this same row’s mandatory description and owned protocol; never feed the separately stored display back into native accounting or divide Q again.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: ghg-product-2011
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_unprinted_paper_waste)
  - Upper: max(H_unprinted_paper_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for unprinted_paper_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_pool | shared resources | Subdivide first. For a positive shared pool record complete finite nonnegative all-beneficiary drivers w_j and positive total W; q_j=pool × w_j/W. Known-zero pool bypasses division after validating state; unknown is not zero. Include failed, idle, rework and abandoned tasks through their evidenced responsible output cohorts or disclose an unresolved gap; zero-output intermediate accounts are not final sinks. Physical causality is preferred; fees alone are not equivalent function. | ghg-product-2011 |
| allocation_assets | reusable assets and their stock-to-asset commissioning | For reusable assets and their stock-to-reusable-asset commissioning only; consumables such as paper are excluded. Preserve original parent/serial stage N0, remaining native R, capacity C, actual draw d and immutable posting history. Validate finite nonnegative N0/R/C/d, R≤N0 and d≤C, reconciled finalized portions and finite signed V before every branch. Valid d=0 preserves R/V/C/history even at C=0. Positive d requires C>0. Mutually exclusive native D=R×d/C with R_next=R-D, or carried D_V=V×d/C with V_next=V-D_V; C_next=C-d. Known-zero burden bypasses division after validation but positive use decrements capacity. Supplier S is distinct from V. | ghg-product-2011; gsf-sci-1-1-0 |
| allocation_history | history revisions and retirement | Manufacture portions are mutually exclusive finalized, eligible unexpanded native, or expanded carried. Finalized physical movement makes zero new calls; reporting-cohort prior vector is retained once with beneficiary ID/original Q/posting key/basis. Missing prior basis blocks cumulative total. For reusable assets only, capacity revision changes prospective C alone and preserves N0/R/every V/history; no cloning R at commissioning. Consumable paper follows calc_stock: no independently revisable capacity C applies, and remaining eligible native manufacture R decreases one-for-one by actual eligible q_p on the same substrate mass basis after original-lot and manufacture-state reconciliation. Reusable-asset retirement settles remaining R or V to actual responsible output cohorts or records unresolved responsibility; never both settle and reuse the same residual. | ghg-product-2011 |
| allocation_expansion | input expansion and final total | Eligible upstream product/service INPUT only: finite native q≥0 divided once by finite positive compatible supplier S, multiplied by its environmental vector E_supplier_j. Add direct elementary, carried and reporting-cohort prior vectors once, then divide original Q once. Reference output and waste generation make zero supplier calls. Internal finite follow-up is a nonexchange event linked to actual performing resource rows; no fictitious purchased support exchange. | ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_delivery | p_advice | reference output | Primary activity and history | current reporting cohort ID; original Q; source and interval ownership; actual process and supplier inclusions; property and unit; geography and time; unique posting key; subject and use; question; method/version; evidence coverage; quality and uncertainty; deliverable acceptance; qualified equivalent count; original cohort ID/Q; failure/rework links | Contract and qualified delivery register | Item(s) | Each event and reconciliation period | Actual dated interval through duty deadline | Performing site and supplier boundary | Freeze original positive Q; subdivide heterogeneous duties | Acceptance evidence and equivalence justification |
| cp_power | p_advice | electricity | Primary activity and history |current reporting cohort ID; original Q; source and interval ownership; actual process and supplier inclusions; property and unit; geography and time; unique posting key; meter serial/calibration; start/end readings kWh; dated W/h integration if modelled; actual task/event intervals; all-beneficiary measured driver values/units/total including failed/idle/rework; host/network/office inclusive exclusions; finite positive compatible supplier S and dataset version; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Calibrated submeter or traceable power-time model linked to performing task Original cohort aggregation operation (mandatory, retained verbatim): Allocate measured pool before ×3.6; no host-inclusive duplication The aggregation_rule column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; protocol unit remains the physical numerator unit, and raw a_cohort is not divided by Q before collection or supplier expansion. `calc_power`, `calc_total` and their original exact scopes, operands and guards are mandatory; expand only eligible upstream native input q_native/S, add direct/carried/this-reporting-cohort prior vectors once each, then divide the final environmental vector by original Q once. Never feed display records back as native quantities or divide them by Q a second time. | kWh; MJ | Each event and reconciliation period | Actual dated interval through duty deadline | Performing site and supplier boundary | per reference flow | Meter uncertainty/model validation and complete beneficiary ledger |
| cp_desktop | p_advice | desktop manufacture | Primary activity and history |current reporting cohort ID; original Q; source and interval ownership; actual process and supplier inclusions; property and unit; geography and time; unique posting key; serial and model; CPU; memory; storage; chassis/included components; excluded display; original stage/parent IDs; stock-to-asset quantity link; N0/R/C/d units; finalized quantities with beneficiary ID/Q/posting/vector/reference basis; V component identities/units; prior capacity revisions; time/resource shares including finite events; complete all-beneficiary capacity driver values/units/total with failed/idle/rework responsibility; retirement responsibility; finite positive compatible supplier S and dataset version; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Asset registry plus actual reservation/use logs and immutable original-stage history Original cohort aggregation operation (mandatory, retained verbatim): Guard state then mutually exclusive native/carried draw; preserve residual The aggregation_rule column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; protocol unit remains the physical numerator unit, and raw a_cohort is not divided by Q before collection or supplier expansion. `calc_asset`, `calc_total` and their original exact scopes, operands and guards are mandatory; expand only eligible upstream native input q_native/S, add direct/carried/this-reporting-cohort prior vectors once each, then divide the final environmental vector by original Q once. Never feed display records back as native quantities or divide them by Q a second time. | Item(s); h | Each event and reconciliation period | Actual dated interval through duty deadline | Performing site and supplier boundary | per reference flow | Supplier component match and stage conservation; no empirical lifetime invented |
| cp_hosting | p_advice | VM hosting | Primary activity and history |current reporting cohort ID; original Q; source and interval ownership; actual process and supplier inclusions; property and unit; geography and time; unique posting key; VM architecture; vCPU count; RAM; storage capacity/type; availability; reservation interval; actual task/event ID; reserved vCPU*h; energy/hardware/network/cooling included separately; all-beneficiary reservation driver values/units/total; finite positive compatible supplier S and dataset version; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Provider reservation/telemetry records and configuration-matched supplier Original cohort aggregation operation (mandatory, retained verbatim): Allocate reserved capacity; deduct overlapping inclusive resources by boundary, not arbitrary credits The aggregation_rule column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; protocol unit remains the physical numerator unit, and raw a_cohort is not divided by Q before collection or supplier expansion. `calc_total` and their original exact scopes, operands and guards are mandatory; expand only eligible upstream native input q_native/S, add direct/carried/this-reporting-cohort prior vectors once each, then divide the final environmental vector by original Q once. Never feed display records back as native quantities or divide them by Q a second time. | vCPU*h | Each event and reconciliation period | Actual dated interval through duty deadline | Performing site and supplier boundary | per reference flow | Resource inclusions explicitly enumerated; no default PUE |
| cp_network | p_advice | fibre transfer | Primary activity and history |current reporting cohort ID; original Q; source and interval ownership; actual process and supplier inclusions; property and unit; geography and time; unique posting key; endpoints; network technology; decimal byte counts; upload/download ownership; actual task/event intervals; duplicate caching/host inclusions; all-beneficiary traffic driver values/units/total; finite positive compatible supplier S and dataset version; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Endpoint counters reconciled to provider boundary Original cohort aggregation operation (mandatory, retained verbatim): bytes/10^9; attribute once to cohort The aggregation_rule column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; protocol unit remains the physical numerator unit, and raw a_cohort is not divided by Q before collection or supplier expansion. `calc_total` and their original exact scopes, operands and guards are mandatory; expand only eligible upstream native input q_native/S, add direct/carried/this-reporting-cohort prior vectors once each, then divide the final environmental vector by original Q once. Never feed display records back as native quantities or divide them by Q a second time. | GB | Each event and reconciliation period | Actual dated interval through duty deadline | Performing site and supplier boundary | per reference flow | Supplier technology and transfer boundary match |
| cp_paper | p_advice | unprinted paper stock | Primary activity and history |current reporting cohort ID; original Q; source and interval ownership; actual process and supplier inclusions; property and unit; geography and time; unique posting key; grade; measured composition if used; lot ID; reconciled remaining eligible native manufacture R and original-lot receipt/return/transfer/adjustment history; actual eligible native q_p and native R_next on the same substrate mass basis; opening physical stock; historically physically consumed amount separately from finalized manufacture; new receipts; useful use; process spoilage; irreversible unused loss; closing stock; measured paired returns/transfers; each portion native/finalized/carried original beneficiary ID/Q/posting/vector basis; finite positive compatible supplier S and dataset version; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version; carried source/subportion IDs and unchanged original physical quantity/vector/reference basis; remaining M in paper-substrate kg; finite signed ordered V with component identities and units; disjoint m_use/m_spoil/m_loss by actual manufacturing subportion; all beneficiary original cohort IDs/Q and unique draw keys; homogeneous evidence or exact heterogeneous subportion-vector map; M_next/V_next; retained/paired-transfer quantity and vector; source/destination/direction/time/parent/segment keys; finite/zero/overdraw/mapping review evidence |Weigh unprinted stock; lot and manufacture-stage reconciliation Original cohort aggregation operation (mandatory, retained verbatim): Opening+receipts+signed transfers=use+spoilage+irreversible loss+closing; compatible substrate basis; reconcile original-lot native receipts/returns/transfers/adjustments and mutually exclusive manufacture states before the draw; validate finite 0<=q_p<=R and reduce R_next=R-q_p one-for-one; no independent service-capacity C or C-only revision applies to consumable paper The aggregation_rule column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; protocol unit remains the physical numerator unit, and raw a_cohort is not divided by Q before collection or supplier expansion. `calc_stock`, `calc_total` and their original exact scopes, operands and guards are mandatory; expand only eligible upstream native input q_native/S, add direct/carried/this-reporting-cohort prior vectors once each, then divide the final environmental vector by original Q once. Never feed display records back as native quantities or divide them by Q a second time.  Weigh and trace each actual consumed/lost physical subportion against its original manufacture vector. Execute calc_stock M/m guards, homogeneous componentwise draw or evidenced heterogeneous map, all-beneficiary disjoint draws, M_next/V_next and paired returns/transfers. Unused retained/transferred quantities cannot be newly finalized to the current cohort; preserve original finalized history and require methodology review for missing maps, never zero or desktop C substitution. | kg | Each event and reconciliation period | Actual dated interval through duty deadline | Performing site and supplier boundary | per reference flow | Calibrated scale; no unknown printed ink fraction |
| cp_rail | p_field | electric rail travel | Primary activity and history |current reporting cohort ID; original Q; source and interval ownership; actual process and supplier inclusions; property and unit; geography and time; unique posting key; actual electric rail mode; each dated origin/destination leg; passenger count; measured route km; joint visit all-beneficiary driver values/units/total; failed/cancelled visit resource responsibility; finite positive compatible supplier S and dataset version; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Ticket and actual journey trace; no fee-to-distance conversion Original cohort aggregation operation (mandatory, retained verbatim): Sum actual passengers × leg km then allocate justified joint purposes The aggregation_rule column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; protocol unit remains the physical numerator unit, and raw a_cohort is not divided by Q before collection or supplier expansion. `calc_total` and their original exact scopes, operands and guards are mandatory; expand only eligible upstream native input q_native/S, add direct/carried/this-reporting-cohort prior vectors once each, then divide the final environmental vector by original Q once. Never feed display records back as native quantities or divide them by Q a second time. | passenger*km | Each event and reconciliation period | Actual dated interval through duty deadline | Performing site and supplier boundary | per reference flow | Actual journey and supplier mode boundary |
| cp_waste | p_waste | unprinted paper waste custody | Primary activity and history |current reporting cohort ID; original Q; source and interval ownership; actual process and supplier inclusions; property and unit; geography and time; unique posting key; original generating cohort ID/Q; clean unprinted grade; gross newly discarded kg; dated onsite/transit/operator opening kg; dispatch; receipt; actual completion; each measured signed adjustment with source/destination/direction/time/parent and segment IDs; exclusive base versus adjustment; unknown fates; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Weigh each custody crossing with paired source/destination record Original cohort aggregation operation (mandatory, retained verbatim): Three independent nonnegative compartments; no regeneration on opening/return The aggregation_rule column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; protocol unit remains the physical numerator unit, and raw a_cohort is not divided by Q before collection or supplier expansion. `calc_custody` and their original exact scopes, operands and guards are mandatory; expand only eligible upstream native input q_native/S, add direct/carried/this-reporting-cohort prior vectors once each, then divide the final environmental vector by original Q once. Never feed display records back as native quantities or divide them by Q a second time. | kg | Each event and reconciliation period | Actual dated interval through duty deadline | Performing site and supplier boundary | per reference flow | Calibrated scale; original cohort lineage; unknown fate remains gap |
| cp_shredding | p_waste | completed dry shredding | Primary activity and history |current reporting cohort ID; original Q; source and interval ownership; actual process and supplier inclusions; property and unit; geography and time; unique posting key; original generating cohort ID/Q; actual operator and dry technology; clean unprinted acceptance; completed-input kg; completion time/certificate; separated shreds/fines measurements and fates; matched pending version/scope; incremental settlement key; downstream unresolved routes; finite positive compatible supplier S and dataset version; native cohort numerator a_cohort and original field/calculation provenance; separately stored derived display a_display and original Q_original and generation version |Operator actual completion record, not custody receipt Original cohort aggregation operation (mandatory, retained verbatim): Expand actual completed input only; replace matched pending scope or post versioned delta once The aggregation_rule column declares only the final reference-flow denominator of separately stored derived a_display=a_cohort/Q_original; protocol unit remains the physical numerator unit, and raw a_cohort is not divided by Q before collection or supplier expansion. `calc_custody`, `calc_total` and their original exact scopes, operands and guards are mandatory; expand only eligible upstream native input q_native/S, add direct/carried/this-reporting-cohort prior vectors once each, then divide the final environmental vector by original Q once. Never feed display records back as native quantities or divide them by Q a second time. | kg | Each event and reconciliation period | Actual dated interval through duty deadline | Performing site and supplier boundary | per reference flow | Single technology/boundary match and downstream fate disclosure |
| cp_followup | p_advice | nonexchange finite internal event | Primary activity and history | current reporting cohort ID; original Q; source and interval ownership; actual process and supplier inclusions; property and unit; geography and time; unique posting key; event ID; contract deadline; original cohort ID/Q; performing p_advice; promised/actual scope; status/version; matched forecast; pending scope; completion time; unique once-only settlement key; actual power interval cp_power; actual desktop d/C/history cp_desktop; actual VM reservations cp_hosting; actual network GB cp_network; absence/inclusion/finalized/gap state for each resource | Task log linked to performing resource protocols, not purchased sessions | event register; h | Each event and reconciliation period | Actual dated interval through duty deadline | Performing site and supplier boundary | Actual resources replace matched forecast scope incrementally once; event itself makes zero supplier calls | Complete finite resource and pending-scope audit |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_power | electricity | q_e=3.6 × sum(assigned_kWh); measured exclusive intervals or guarded pool allocation; W*h/1000=kWh. | meter_start; meter_end; W; h; w_j; W_total; cohort_ID; Q; supplier_S; inclusive_boundary | Cohort-native MJ | ghg-product-2011 |
| calc_asset | desktop | After all finite guards: d=0 no division; positive d needs C>0; native D=R*d/C or carried D_V=V*d/C; decrement C by d; preserve prior history. Revision C→C_new preserves every other account. | N0; R; C; d; V; history; supplier_S; cohort_ID; Q | Eligible native Item(s) or signed vector; residual capacity and burden | ghg-product-2011; gsf-sci-1-1-0 |
| calc_stock | paper | opening+receipts+signed_adjustments=use+spoilage+unused_loss+closing; native q_p=eligible use+eligible spoilage+eligible unused_loss; after original-lot and manufacture-state reconciliation validate finite 0<=q_p<=R on the same substrate mass basis and set R_next=R-q_p one-for-one; paper has no independent service-capacity C and no C-only revision; carried vectors separately; physical finalized portions generate zero new manufacture. Carried paper branch: before posting, classify each actual useful-use, process-spoilage and irreversible-unused-loss physical subportion by original lot/manufacture portion and exclusive native/carried/finalized state. Bind each carried source portion to remaining physical M in paper-substrate kg, its finite signed ordered V with component identities/units and unchanged original quantity/vector/reference basis, original beneficiary/cohort/Q and unique posting keys. Record disjoint actual beneficiary draws m=m_use+m_spoil+m_loss and retained/transfer states. Only the existing vector attributable to the actual consumed/lost original subportion may enter the current cohort; a current posting cannot finalize unused closing or transfer balances by relabelling. Original already-finalized still-stocked histories remain unchanged. Validate finite nonnegative M,m and m<=M with compatible basis and reconciled history before any draw; signed V is not a nonnegative physical count. For an evidenced homogeneous original portion supporting proportional drawing, m=0 preserves M,V without division even at M=0; positive m requires M>0. Componentwise D_V=(m/M)*V, M_next=M-m, V_next=V-D_V; known zero V still decrements M for valid positive m. All beneficiaries have disjoint source-portion draws whose sum cannot exceed available M or duplicate V. Alternatively an evidenced heterogeneous/specific-portion map draws exactly the existing vector of the actual consumed/lost original subportion and retains its physical/vector remainder, without imposing a mass average. Missing trustworthy mapping, incompatible units, inconsistent histories or M=0 with unexplained residual V requires methodology review and prevents a complete result for this branch, never a zero result. Paired returns/transfers debit source and credit destination with the same matched physical quantity/vector, original portion lineage and basis, parent/segment IDs and unique keys; no supplier re-expansion, manufacturing call or cloned V. Physical consumable M cannot be revised as desktop service capacity C. Post eligible D_V directly once in calc_total, which alone divides original Q once; actual waste generation and treatment remain separate. | opening; receipts; signed_adjustments; use; spoilage; unused_loss; closing; stage_history; original_lot_ID; native_history_adjustments; remaining_native_R; eligible_native_q_p; native_R_next; cohort_ID; Q; carried source-portion ID; M and substrate-kg unit; ordered V and original basis; m_use/m_spoil/m_loss; all-beneficiary draw ledger; homogeneous evidence or heterogeneous map; M_next; V_next; paired transfers; methodology-review status | Cohort-native paper kg, remaining native manufacture R_next and physical balance, direct D_V, each carried-source M_next/V_next and explicit review gaps | ghg-product-2011 |
| calc_custody | waste compartments | onsite_close=onsite_open+generation-dispatch+adj_onsite; transit_close=transit_open+dispatch-receipt+adj_transit; operator_close=operator_open+receipt-completion+adj_operator. Record measured signed adjustments separately; paired internal transfers cancel, external unknown fates remain gaps. | onsite_open; transit_open; operator_open; generation; dispatch; receipt; completion; adj_onsite; adj_transit; adj_operator; original_cohort_ID; original_Q | Separate nonnegative custody kg and actual completed kg | ghg-product-2011 |
| calc_total | cohort environmental result | B=sum(q_native_j/S_j × E_supplier_j)+B_direct+B_carried+B_prior; result=B/Q. S_j finite positive and compatible; Q finite positive. q_native_j excludes outputs, carried vectors, finalized manufacture and scenario duties. | q_native_j; S_j; E_supplier_j; B_direct; B_carried; B_prior; Q; cohort_ID; settlement_keys | Environmental vector per 1 reference flow | ghg-product-2011 |
| calc_followup | finite internal events | Keep actual resources and pending resource forecast separate. Incremental actual completion replaces only matching pending scope; no cumulative actual total is inserted again after partial completion. Preserve original event/cohort/Q and unique key. | event_ID; original_cohort_ID; original_Q; deadline; resource_rows; actual_intervals; version; matched_forecast; pending_scope; completion; settlement_key | Actual-only contribution and separate pending scope | ghg-product-2011 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_identity | all rows | Match actual physical/service identity and supplier S with unit, geography, time and inclusions. Missing UUID/support is unresolved, not a proxy chosen by units. | Full supplier object, measured records and identity audit |
| quality_history | original stages | Prior beneficiary ID/Q, posting key, quantity/vector/reference basis and remaining stage reconcile. Unknown history blocks cumulative total; incremental subtotal stays labelled. | Immutable original ledgers and receipts |
| quality_complete | actual resource routes | All actual office/compute/host/network/field and finite duties enumerated with inclusion or exact gap; no empirical factors inferred from examples. Direct emissions require actual species/compartment/matched concentration-volume-time and attribution; fossil CO2 additionally needs fossil carbon origin and fate, not copied formulas. | Row-specific resource logs, calibration and gap register |

### Synthetic arithmetic challenge (not factors or defaults)

All following numbers, suppliers and histories are synthetic, not observed intensities. Base scalar X denotes one abstract environmental component with unit UX throughout, including each supplier vector and total. Cohort A has original Q=2 equivalent qualified assignments. Supplier E values below are synthetic vectors for their explicitly stated S; they are not emissions factors verified by the sources. No direct elementary emission is invented. These synthetic current resource intervals are exclusively attributable to A; there is no shared idle/rework pool in this branch, and future capacity remains reserved in the residual account.

Desktop serial D-A has original N0=1 Item(s), native R=0.6 Item(s), C=60 h and prior finalized 0.4 Item(s) assigned to different cohort H, original Q_H=4, posting H-D-1, synthetic historical supplier S_H=2 Item(s), E_H=100 UX, hence prior 20 UX belongs to H only. Current supplier S=2 Item(s), E=100 UX. Actual d=12 h comprises 10 h analysis and 2 h internal follow-up, D=0.12 Item(s), R_next=0.48, C_next=48 h, new A manufacture contribution=6 UX; 0.4+0.12+0.48=1. A has no prior postings in this base. Commissioning did not consume 1 Item(s).

Cohort A’s unprinted paper lot stage P-A has original native manufacture N0=R=1 kg; actual eligible q_p=0.30 kg reduces native R one-for-one to R_next=0.70 kg on the same substrate mass basis. Consumable paper has no independent service-capacity C. It has 1 kg opening physical unexpanded stock, no receipts or transfers, useful use 0.20 kg, spoilage 0.05 kg, irreversible unused loss 0.05 kg and 0.70 kg closing: 1=0.20+0.05+0.05+0.70. Eligible native q_p=0.30 kg, supplier S=2 kg/E=4 UX →0.60 UX. Newly discarded clean unprinted paper is 0.10 kg (spoilage+unused loss); the useful 0.20 kg is archived nonwaste and is not waste generation. Printed/ink-bearing material is absent in this synthetic route only. No air fate is inferred.

A uses 0.80 kWh main work plus actual internal event F-A 0.20 kWh=1.00 kWh=3.60 MJ; supplier S=10 MJ/E=5 UX →1.80 UX. F-A is a finite correction due at declared synthetic day 30, version f1 forecast 0.40 kWh, replaced by f2 actual completion on synthetic day25 for the same one correction using 0.20 kWh under key A-F-A-final; pending scope becomes zero. Its 2 h desktop use is in d=12 h, its 0.5 vCPU*h is in total hosting 2 vCPU*h (S=4 vCPU*h/E=8 UX →4 UX), its 0.02 GB is in network total 0.10 GB (S=1 GB/E=2 UX →0.20 UX). Hosting supplier includes remote electricity, hardware and cooling; network supplier includes carrier infrastructure and energy. Local power excludes these. Local router infrastructure is supplier-included in this synthetic service boundary, not declared absent because no device was bought. No display, rail visit or other field resource exists in this synthetic route; real occurrence is a gap until carded. No purchased support session is added.

Waste A opens all compartments at zero. Generate 0.10 kg, dispatch 0.08, receive 0.06, complete 0.04: onsite=0.02, transit=0.02, operator pending=0.02 kg. Actual dry-shredding supplier S=0.20 kg completed input/E=1 UX →0.20 UX. Pending 0.06 kg carries separate forecast 0.30 UX, not an actual posting. Initial actual A subtotal=6+0.60+1.80+4+0.20+0.20=12.80 UX, divided once by Q=2 →6.40 UX/reference, with treatment pending and downstream shreds/fines routes still unresolved. Later dispatch only remaining onsite 0.02, receive remaining transit 0.04, complete remaining operator input 0.06: each compartment closes zero; do not redispatch received material. Key A-W-final posts only incremental 0.30 UX and replaces matched pending version. Final represented A subtotal=13.10 UX/Q2=6.55 UX/reference. This is a represented subtotal, not complete disposal: actual shreds/fines quantities and downstream fate are a gap. Actual completion of shredding does not establish recycling.

Isolated return challenge branches from the initial 0.02/0.02/0.02 kg state, not from the final state: operator returns 0.01 kg to onsite. Parent RT-A and segments departure RT-A-1/arrival RT-A-2 record operator debit -0.01 and transit-return credit +0.01, then transit-return debit -0.01 and onsite credit +0.01. Compartments become onsite 0.03, ordinary transit 0.02, operator 0.01, return transit 0; total 0.06 kg. No new generation, manufacture or completion; do not pool this alternate challenge into the base final numbers. Separately opening old waste O with Q_O=3 may receive actual later treatment under its own key, never A/Q2.

Independent carried alternative, not additive to the base desktop: original serial D-V N0=1 Item(s), all manufacture expanded, eligible native R=0. Original ordered vector is (20 UX, -3 UY) with component order [X abstract environmental component in UX; Y distinct abstract environmental component in UY]. Historical finalized (8 UX,-1 UY) belongs to cohort H/Q_H4/key H-V-1 and remaining V=(12 UX,-2 UY), C=60 h. A d=12 h draws (2.4 UX,-0.4 UY), leaving (9.6 UX,-1.6 UY), C48; conservation holds per component and there is zero new manufacture call. A prospective C48→96 revision preserves all vectors and history; subsequent d24 draws (2.4 UX,-0.4 UY), leaves (7.2 UX,-1.2 UY), C72. An alternative immediate retirement at C48 settles (9.6 UX,-1.6 UY) to evidenced responsible cohorts and cannot be combined with later continued use. If prior reporting-cohort postings or their supplier basis were unknown, no cumulative cohort total could be claimed.

Separate carried-paper challenge P is explicitly synthetic authored-policy arithmetic, not added to the base A subtotal of 6.55 UX/reference. An evidenced homogeneous unprinted source portion has M=1 kg paper substrate, native R=0 and original already-expanded ordered V=(10 xU,-2 yU); X and Y are distinct abstract environmental components with units xU and yU, not paper masses, CO2 or measured factors. P/Q=2 actually uses m=0.25 kg, with zero spoilage/irreversible unused loss and identified source/subportion/key P-draw-1: D_V=(2.5 xU,-0.5 yU), retained M_next=0.75 kg and V_next=(7.5 xU,-1.5 yU), zero new supplier calls. Posting all V to P and merely relabelling the unused 0.75 kg as current finalized manufacture is inadmissible; only the original subportion actually used now may be newly finalized. A separate later paired-transfer challenge debits 0.25 kg and matching vector (2.5 xU,-0.5 yU) from that remainder and credits the destination with the same original basis/portion and parent/segment keys; source retains 0.50 kg/V=(5 xU,-1 yU), without manufacture or cloning. m=0 preserves accounts without division; V=0 with valid positive m still decrements M. Overdraw m>M, M=0 with unexplained V, incompatible unit/history or heterogeneous paper without a trustworthy map requires methodology review, never zero or a default mass average. This does not change native R-q, desktop C policy, original archived-nonwaste/waste-treatment examples or any old synthetic number; actual paper fates still require separate evidence.

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validation_reference | reference and qualification | Require all ten qualifiers, original finite positive Q, one fixed reference output and declared equivalent quality/duties. | ghg-product-2011 |
| validation_ledger | all quantities and resources | Check native/carried/finalized exclusivity, finite guards, cohort beneficiary histories, capacity conservation, shared-pool closure, stock loss and event-resource inclusion. No silent gap-to-zero conversion; preserve manual-review findings. | ghg-product-2011 |
| validation_settlement | waste and later duties | Check all three custody openings and nonnegative balances, signed paired adjustments, original ID/Q, completed-input S, matched pending scope and unique incremental keys. Do not use fees, receipt or booking as physical completion. | ghg-product-2011 |
| validation_limits | result use | One final original-Q normalization; verified projection does not approve methodology. Missing actual routes, supplier identity, history or fate limit completeness and comparison. Synthetic examples never supply measured defaults. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | Qualified scientific/technical consulting input with compatible function and boundaries |
| allowed_use | Disclosed candidate guidance and bounded represented subtotals with explicit gaps |
| excluded_use | Universal per-fee comparison; unqualified engineering/R&D/environmental identity; complete-treatment or client-benefit claims from partial evidence |
| required_metadata | All ten qualifiers; cohort ID/Q; route/site/time; actual process/supplier inclusions; source versions; histories; posting keys |
| required_quality_disclosure | Measured/modelled boundary; uncertainty; unresolved UUID/support; absent versus included/finalized/gap resources; pending scope and downstream fate |
| update_trigger | Changed question/quality/duties/configuration/supplier boundary; actual follow-up/treatment; capacity revision or newly verified evidence |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Complete parent83/839/8393 and leaf83939 with neighbors: scope identity only, no LCA factors or allocation authority. |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapter6 pp28/31; chapter7 pp36/42; chapter9 pp62–63. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | General GHG functional-service, attribution, disclosure and physical-allocation principles. The guarded ledgers, finite event/custody settlement and chosen partial-service boundary are explicitly authored candidate policy requiring review, not source-prescribed all-impact service rules or current law. |
| gsf-sci-1-1-0 | standard | Green Software Foundation, Software Carbon Intensity Specification, version1.1.0, retained specification. https://sci.greensoftware.foundation/ | Actual computing resource-boundary, reserved energy and hardware time/resource-share concepts only. GHG software scope; no universal life, provider factors, consulting identity or treatment technology evidence; illustrative source numbers not adopted. |
