---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-non-life-insurance-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# After-the-event legal expenses insurance for one known civil dispute

## 1. Scope and Applicability

This PCR covers the direct insurer's issue and delivery of after-the-event (ATE) legal expenses cover to a policyholder for one specifically identified civil dispute already known when cover becomes effective. The policy transfers a defined risk of legal expenses, such as covered disbursements or adverse costs, over an evidenced effective interval. The underlying dispute may still be in pre-action work at inception. The reference unit includes bona fide in-force policies with no claim, a refused or withdrawn claim, or a reimbursed claim. Apply the actual wording, covered cost heads and any changes in scope. Estimates, unbound applications and pending offers do not enter the delivered-policy count. This PCR concerns the inventory of the insurance service and its attributable supplier inputs.

In the UK Financial Ombudsman Service's DRN4560389 decision, a solicitor already instructed by the policyholder arranged Bastion Insurance Co. Ltd's ATE cover for a specified civil claim. The cover addressed eligible disbursements and costs owed to the opponent. The insured's own solicitor fee was under a separate conditional fee arrangement. Bastion initially applied emergency restrictions, subsequently lifted those restrictions, paid the expense of a specialist report and initially refused the adverse costs. The ombudsman's final decision required Bastion to meet the claim under the policy. The decision distinguishes the solicitor's role in setting up cover from the subsequent role as the policyholder's independent representative. It does not verify the exact effective interval, the amount and recipient of the report payment, eventual execution of the final award, or foreground resource use. Treat the report payment as evidence of a claim payment and require commissioning records to establish a purchased insurer service [fos-drn4560389]. The FOS product guidance separately explains case-specific ATE risk screening and updates when the case risk changes [fos-legal-expenses].

CPC 3.0 subclass 71339 includes other legal expenses underwriting and additional types of insurance. This PCR limits the product to direct, single-dispute ATE cover. Before-the-event cover, multi-dispute or inseparable package cover, general liability against damages, mortgage, fidelity, title and miscellaneous financial loss insurance, and reinsurance lie outside the model. Independent civil legal representation, brokerage and stand-alone claims adjustment are separate products. When procured to deliver the covered insurance, verified placement, risk assessment and delegated administration may be attributable supplier inputs [unsd-cpc3-71339, fos-legal-expenses].

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-non-life-insurance-services |
| classification_refs | Narrower than CPC 3.0 71339 Other non-life insurance services. The subclass includes legal expenses underwriting alongside mortgage, fidelity, title and other non-life risks. This PCR limits scope to direct ATE underwriting for a single known civil dispute. |
| covered_products | Effective direct ATE insurance cover for defined disbursements or adverse costs from pursuing or defending one identified, pre-existing civil dispute. |
| excluded_products | Before-the-event cover, inseparable packages, other non-life underwriting, general liability, reinsurance, and separately supplied civil representation, brokerage or adjustment. |
| representative_product | One delivered direct ATE legal expenses policy for one known civil dispute, over its evidenced effective interval with separately disclosed claims follow-up. |
| production_route | Screen and bind the identified risk, administer effective cover and documented changes, then handle any policy-related claim through a disclosed observation cutoff. |
| market_state | The insurer's commitment has become effective for the documented policyholder and identified dispute under an evidenced policy schedule and wording. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Direct case-specific ATE insurance cover granted by a risk-bearing insurer to a policyholder for specified legal expenses related to one known civil dispute. |
| How much | 1 delivered eligible policy for one identified dispute. Endorsements, changes in litigation stage, premium instalments and claims against the same contract generate no additional policy count. |
| How well | Identified insurer bears the expense risk within the evidenced covered cost heads, conditions, limits, excess and exclusions. |
| How long or cycle | The actual effective cover interval, from commencement to the evidenced expiry or earlier termination, with separately disclosed contract-attributable placement work and claims follow-up through a common cutoff. |
| reference_flow_link | delivered_ate_policy |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered direct ATE legal expenses policy for one known civil dispute |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | direct_insurer_and_policyholder_role; jurisdiction_and_dispute_class; known_dispute_key_and_policy_key; wording_schedule_and_endorsements; covered_cost_heads_limits_excess_and_exclusions; effective_start_and_end; claim_cutoff_and_open_cases; cohort_definition_and_N; distribution_and_handling_responsibility; allocation_and_supplier_gaps |

Retain actual duration and case stage at inception. Include early termination only when the effective interval is proven. Report materially unlike policies or periods separately. Keep coverage end and claims follow-up cutoff as distinct dates, and identify unresolved coverage dates or claims as gaps. Use pseudonymous keys for the case, policy and claim and retain supporting records under access control.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_effective_policy | delivered_ate_policy | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Deduplicate by insurer, policy and case. Count once when there is an evidenced effective interval for the case-specific contract. Track policy days, claims, premium and coverage limit in separate fields. |
| retain_physical_units | ate_delivery, ate_claim_handling | Native property of each attributable exchange | Compatible native unit | Preserve meter electricity, device supply, contracted storage usage and delivered opinions in their respective documented units. Record compatible conversions before normalization by the same eligible policy count. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One civil dispute is already known and identified when the direct insurer's case-specific ATE cover becomes effective. |
| starting_condition_role | The known dispute identifies the risk and evidences initial scope. Include attributable intake, risk screening and binding workload preceding the effective interval. |
| product_classification_scope | Direct underwriting and delivery of ATE cover for specified legal expenses of the declared civil dispute. |
| recursive_input_rule | Link procured service and resource inputs only for the actual attributable stage or function. Include an overlapping burden through one record. |
| upstream_dataset_requirement | Match actual supplier role, delivery boundary, geography, period, technology and exchange unit. Establish actual coverage of equipment, energy, travel and disposal; disclose missing material supplier coverage. |
| disclosure | Declare scope, effective dates and stages, follow-up cutoff, open claims, shared resource drivers, supplier boundaries, and separated claim money and activity ledgers. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_direct_ate_scope | ate_delivery | Verify the party that accepted the risk, the policyholder, the identified known dispute, and cover in force under the actual schedule, wording and endorsements. Include the insurer's attributable intake, screening, binding, changes, servicing, expiry and records work. Count the known dispute as risk context and exclude its prior causes and the cost of creating the legal dispute from the insurance inventory. | unsd-cpc3-71339, fos-legal-expenses, fos-drn4560389 |
| track_linked_claim_work | ate_claim_handling | Where there is actual work, trace notification, review, decisions, transfers, recoveries, refusals, withdrawals, complaints, reopenings and file closure to the originating policy through the declared cutoff. Use matched maturity for comparisons and disclose material work expected beyond cutoff. Keep in-force policies with no claim in the policy denominator and document any later observed work separately. | fos-drn4560389, fos-legal-expenses, ghg-product-2011 |
| separate_procurement_and_indemnity | ate_claim_handling | Maintain separate records for premiums, reserves, indemnity including direct payments on the insured's behalf, adverse costs, recoveries and compensation. Attribute actual processing activity. Include a supplier opinion only for an evidenced commission and accepted work for the insurer or its appointed handler to evaluate the risk or coverage. A payment for work commissioned by the insured or the insured's representative does not establish such a commission. Exclude the insured's separate litigation, medical care and the opponent's legal service. | fos-drn4560389, fos-legal-expenses |
| account_supplier_functions_once | ate_delivery, ate_claim_handling | Map documented duties to each party before inventory. Attribute a solicitor's placement work performed for the insurer and its subsequent policy-related submissions only where the function and resource share are evidenced. Keep civil representation separate, including when the same solicitor performs both functions. Reconcile outsourced assessment, hosting and premises datasets to avoid overlapping electricity, infrastructure or travel. | unsd-cpc3-71339, fos-drn4560389, ghg-product-2011 |

## 6. Process Inventory Structure

Apply the collection protocols below to supporting records. Resolve the matching native exchange before attaching a flow UUID or binding a protocol to an inventory row. Capture all other material attributable inputs and outputs as verified atomic rows. Check placement suppliers, separately supplied adjusting, office heat, case communications and postage, claim staff travel, IT infrastructure and replacement, equipment end-of-life, office waste treatment and direct emissions against the actual activity and supplier boundary. For generated waste or onsite emissions, identify each actual waste stream or emitted species and use the matched unit and treatment or emission context. Use zero only for confirmed absence.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| ate_delivery | Screen, bind and administer case-specific ATE cover | required | Documented delivery by the risk-bearing insurer or a supplier acting within an evidenced delegation. | Foreground insurer service from placement through cover administration and attributable retention | delivered_ate_policy |
| ate_claim_handling | Handle actual claims against case-specific ATE cover | conditional | Document an actual policy-linked notification, coverage review, transaction or continuing claims duty before the follow-up cutoff. | Attributable conditional activity including documented supplier handling | delivered_ate_policy |

### Process: Screen, bind and administer case-specific ATE cover (`ate_delivery`)

#### Inputs

##### Product flows

###### Office electricity delivered at the meter (`office_electricity`)

Attribute office power to actual work at the relevant meter. Use the same meter population when allocating shared electricity and remove any amount represented by a premises service dataset.

- Selected flow: Office electricity delivered at the meter
- Flow property / unit: Energy / kWh
- Amount rule: Divide attributable metered kWh by the count of eligible policies. Use the actual supply geography and voltage.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: ghg-product-2011

###### Hosted object storage for electronic case files (`hosted_storage`)

Represent a separately procured object storage service where provider records identify capacity-time, geography, configuration and scope of operation. Use separate rows for distinct material service types. Link provider operation and capital coverage only once.

- Selected flow: Hosted object storage for electronic case files
- Flow property / unit: Storage capacity-time / GB-month
- Amount rule: Divide attributable metered storage capacity-time for the evidenced service configuration by the count of eligible policies. Disclose GB or GiB and the provider's time convention.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: ghg-product-2011

###### Laptop supplied to the insurer (`office_laptop`)

Represent the attributable production and delivery of a documented laptop. Allocate lifetime use by the device's actual work share, retaining device supply, operation and disposal as separate boundaries.

- Selected flow: Laptop supplied to the insurer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Divide the sum of attributable lifetime-use shares of delivered laptops by the count of eligible policies.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: ghg-product-2011

#### Outputs

##### Product flows

###### Delivered ATE policy for one known dispute (`delivered_ate_policy`)

The insurer has delivered the counted service once cover took effect for the recorded dispute. Record the policy from the effective-cover register and attribute the actual workload and relevant claims tail to that policy.

- Selected flow: Delivered direct ATE legal expenses policy for one known civil dispute
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: fos-drn4560389, fos-legal-expenses, ghg-product-2011

### Process: Handle actual claims against case-specific ATE cover (`ate_claim_handling`)

#### Inputs

##### Product flows

###### Commissioned independent legal opinion for coverage assessment (`insurer_risk_opinion`)

Record each delivered independent opinion commissioned by the insurer or its appointed handler for its own coverage assessment. Verify the mandate and actual handoff. The report expense paid under the historical policy is evidence of the claims-payment route and does not establish this inventory row.

- Selected flow: Insurer-commissioned independent legal opinion for coverage assessment
- Flow property / unit: Number of items / Item(s)
- Amount rule: Divide the verified count of delivered commissioned opinions attributable to the cohort by the same eligible policy count.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: fos-legal-expenses, ghg-product-2011

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_direct_then_allocate | ate_delivery, ate_claim_handling | Trace work and resource quantities to the policy and responsible party first. For each shared pool, allocate by attributable screening or claims work time, measured provider usage, or matched device lifetime work share over the same period and full user population as the underlying quantity. Include documented unsuccessful applications in shared screening workload and allocate their attributable share across delivered policies in the serving pool. Reconcile shares to the whole pool and test material driver sensitivity. | ghg-product-2011 |
| preserve_nonpaying_work | ate_claim_handling | Retain attributed work for declined, withdrawn and open cases. Pool no-claim and claimed policies only with comparable scope or explicitly disclose their mix. Coverage amount, premium and indemnity are money fields. They form neither physical allocation weights nor co-products of the service. | fos-drn4560389, ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_policy | ate_delivery | Effective-cover gate and policy cohort | Bound policy register, schedule and amendments | Pseudonymous policy and case keys, known-dispute evidence, jurisdiction, insurer, covered cost heads, conditions, effective dates, stages and status | Reconcile the policy register with effective contract evidence and match each accepted unique policy to its known case. | Item(s), calendar dates | At binding, change, termination and cohort extract | Defined effective-date cohort, with verified cover intervals | Risk-bearing insurer and evidenced delegated issuer | Count unique eligible policies as N. Count changes and premiums separately. | Redacted schedule and wording, status history and deduplication trace. |
| cp_resources | ate_delivery | Operational input records | Meter invoices, provider telemetry, work logs and asset register | Supplier and site, meter or object storage identifiers, activity dates, quantities, pool totals, staff time, device lifetime use and service scope | Reconcile metered quantities and device supply to records. Assign and allocate same-period resource use by documented function, reconciling supplier scope and avoiding overlaps. | kWh, GB-month or compatible capacity-time, h, Item(s) | Billing, work or usage period and per asset event | Attributable pre-bind, cover administration and record retention periods | Actual insurer sites and procurement providers | per reference flow | Meter bills, provider usage and service-boundary statement, asset and work-use records, shared pool reconciliation. |
| cp_claim | ate_claim_handling | Policy-linked administration and commissions | Claim ledger, work logs, supplier order and accepted deliverable, financial postings | Linked policy and claim keys, notice and status history, staff time, decision, work order assigner and purpose, acceptance, supplier scope, payment and recovery fields, open or reopen date | Match events to the original policy and record actual work. Test direct commission and accepted delivery separately from indemnity. Capture in-house claim power and other supporting resources using the resource method and count them once by function. | h for work, Item(s) for opinions, currency only for financial records | At notification, status, commission, handoff and cutoff | Actual claim events through the declared follow-up cutoff | Responsible insurer, delegated handler and commissioned supplier | per reference flow | Redacted mandate and accepted work, linked work records, open-case schedule and separate verified financial postings. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calculate_cohort | delivered_ate_policy | N is the number of unique eligible policies with an evidenced effective interval for one identified dispute. Divide inventory totals only when N is positive. | Deduplicated eligible policy register and documented effective intervals | N in Item(s) | fos-legal-expenses, ghg-product-2011 |
| normalize_activity | ate_delivery, ate_claim_handling | For each actual exchange, add directly traced quantities and nonoverlapping shared amounts, then divide by N. For each shared pool multiply its quantity by the cohort driver divided by the same-period total driver. Keep each numerator in its own compatible unit. | Traced observations, pool quantities, eligible share drivers, supplier coverage and N | Quantity of each exchange per delivered policy | ghg-product-2011 |
| normalize_opinions | insurer_risk_opinion | Count qualifying commissioned opinions once by order and accepted deliverable. Divide the matched count by N. | Commission records, delivery evidence, policy links and N | Accepted opinions per delivered policy | fos-legal-expenses, ghg-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| assure_scope_and_tail | ate_delivery, ate_claim_handling | Preserve proof of the effective interval, known dispute, contractual scope and insurer responsibility. Reconcile any no-claim, open, refused or withdrawn case, and disclose follow-up maturity. | Redacted policy register, case key, schedule and status histories with cutoff. |
| assure_roles_and_quantities | ate_delivery, ate_claim_handling | Keep procurement purpose, indemnity postings and actual activity data distinct. Document record provenance, affected site and period, shared pool and supplier scope. Withhold a completeness claim if a material amount or exchange identity remains unsupported. | Licensed or redacted service records, telemetry, asset use, supplier support, separate financial ledger and unresolved-gap register. |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_effective_policy | delivered_ate_policy | Require positive N, one known dispute per counted policy, identified direct insurer, confirmed effective interval and material cost heads. Exclude quotes, adverse cost awards, payments and case-stage changes from the policy count. | unsd-cpc3-71339, fos-legal-expenses |
| validate_claim_role_and_cutoff | ate_claim_handling | Trace workload to the policy and declared cutoff. Require evidence that the insurer or its handler commissioned and accepted each linked opinion. Separate awards, actual payment confirmations and the expense records to which reimbursements relate. Disclose evolving, declined or open outcomes and any unobserved tail. | fos-drn4560389, fos-legal-expenses |
| validate_inventory_coverage | ate_delivery, ate_claim_handling | Check actual denominator and resource units, geography, supplier overlap, workload allocation, open stages and material identity or quantity gaps. Treat verified absence separately from unknown values. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional inventory for one delivered case-specific direct ATE legal expenses policy. |
| downstream_use | Model a matching insurer service with comparable jurisdiction, dispute profile, coverage, effective duration, follow-up maturity, delivery route and supplier coverage. |
| allowed_use | Attributable insurance operations and corresponding evidenced upstream inputs for the declared cohort. |
| excluded_use | Full legal proceedings or medical activity, general liability and other insurance cover, monetary coverage as an inventory factor, portfolio insurance-associated emissions, and legal or insurance eligibility determinations. |
| required_metadata | Insurer role, jurisdiction, stage and type of dispute, covered cost heads, conditions, effective dates, cohort size, follow-up cutoff, supplier responsibilities and allocation drivers. |
| required_quality_disclosure | Claim mix and unresolved tail, payment and procurement boundary, site and supplier coverage, allocation sensitivity, and unresolved identities or material amounts. |
| update_trigger | Material change in wording, effective duration, dispute or delivery mix, workflow or supplier scope, follow-up evidence or native flow binding. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71339 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p. 387, subclass 71339. See also 71335, group 714, 71610, 71620 and 82120. [Official explanatory notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=387) | Broader underwriting class and adjacent insurance, adjustment, brokerage and civil representation products. |
| fos-drn4560389 | official_guidance | UK Financial Ombudsman Service, decision DRN4560389, pp. 1–2, background on issued cover, the paid report and refused adverse costs, p. 3 on solicitor roles, and pp. 6–7, final findings and decision with response deadline 18 August 2017. [Final decision](https://www.financial-ombudsman.org.uk/decision/DRN4560389.pdf) | Actual cover, policyholder and insurer roles, the report payment, the distinction between insurer placement and independent legal representation, and decision and evidence limits. |
| fos-legal-expenses | official_guidance | UK Financial Ombudsman Service, Legal expenses insurance, sections After the event policies, Pre-existing events, Reasonable prospects of success and Handling a claim poorly. [Official guidance](https://www.financial-ombudsman.org.uk/businesses/resolving-complaint/complaints-deal/insurance/legal-expenses-insurance) | Case-specific risk selection, notice duties, prospective cover distinction and insurer versus solicitor roles in claims and commissioned opinions. |
| ghg-product-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, October 2011, chapters 6–9 and 13. [Product Standard](https://ghgprotocol.org/product-standard) | Attributable process boundary, primary data, allocation and quality disclosure. |
