---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-property-insurance-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Residential building escape-of-water insurance on a cash-settlement basis

## 1. Scope and Applicability

This PCR covers direct first-party insurance that transfers the risk of physical damage to one declared residential building from an insured escape of water. The direct insurer underwrites and keeps the cover in force for the insured household or property interest. The model covers cash settlement for qualifying damage, together with documented terms with no claims and terms on which claims are declined or withdrawn. The cover is delivered throughout the effective term even when the insurer makes no payment. A quote, application or unbound offer delivers no cover.

The covered peril, building interest and insurer's duties must be distinguishable in the actual schedule, wording and endorsements. A multi-peril buildings policy may be used only if activities and resources can be attributed to the in-scope service. External flood, other perils, contents, third-party liability, motor, commercial transport and freight, insurer-arranged physical reinstatement, assumed or ceded reinsurance, and catastrophic aggregate or portfolio risk protection fall outside this model. Separately supplied brokerage, stand-alone adjusting, emergency attendance and building repairs are separate products. A supplier's actual commissioned handling work can be an attributable input to the insurer's service.

In FOS decision DRN-5882499, Aviva Insurance Limited was the direct insurer of Mr and Mrs L's building when an escape of water in October 2023 damaged the property. The record reports that Aviva paid around £14,000 for the flooring portion and that the insureds' own contractor repaired the flooring at a cost below what Aviva had paid them. The decision required £750 for distress and inconvenience and no further reinstatement payment. It gives an accept-or-reject deadline of 14 November 2025 [fos-drn-5882499]. The £36,000–£38,000 plus VAT quotes and the potential insurer-arranged repair concern alternative work. They do not measure the repair that occurred. The record establishes the cash route and the roles. It leaves the full claim ledger, policy dates and endorsements, repair quantities, administrative activity volumes and payment of the additional compensation unconfirmed. Aviva's April 2024 Online and Premium wording separately identifies the parties, schedule-dependent building cover, an insured escape-of-water clause, and modes of settlement. Its edition postdates the October 2023 event and its application to the complaint is unverified [aviva-home-wording-2024].

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-property-insurance-services |
| classification_refs | Narrower than CPC 3.0 71334 Other property insurance services. The subclass covers underwriting against property loss or damage outside the motor, commercial transport and freight subclasses and also includes non-commercial vessels and aircraft and specified boiler and machinery risk. This PCR restricts the property, peril, direct insurer's role and delivery route. |
| covered_products | Direct first-party residential building escape-of-water cover, with cash settlement for covered damage where due and the corresponding no-claim or nonpayment operations. |
| excluded_products | External flood and other perils; contents; third-party liability; motor, marine, aviation and freight cover; insurer-arranged reinstatement; separately contracted repairs and professional services; reinsurance and catastrophic aggregate products. |
| representative_product | A delivered effective term of direct residential building escape-of-water insurance on a cash-settlement basis. |
| production_route | Bind and administer cover, maintain in-force records and process any in-scope loss from the effective term through the declared claims cutoff. |
| market_state | Actual insurance in force for a documented residential interest and peril under an evidenced schedule, wording and amendment history. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Direct first-party cover against physical damage to one declared residential building from an insured escape of water, with cash settlement for qualifying damage. |
| How much | 1 eligible delivered building cover term. A change or payment instalment within a term does not create another term. |
| How well | The insurer bears the defined risk and administers the cover and any claim under the evidenced terms, limits, excess and exclusions. |
| How long or cycle | Actual effective interval from initial or renewal cover commencement to expiry or earlier termination, with claim handling and necessary recordkeeping attributed from actual policy-related activity through a disclosed follow-up cutoff. |
| reference_flow_link | delivered_cover |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered residential building escape-of-water cash-settlement cover term |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | insurer_and_insured_interest; jurisdiction_and_building_scope; wording_schedule_and_endorsement_versions; insured_peril_limits_excess_and_exclusions; effective_start_end_and_cancellation; settlement_route; comparable_term_cohort_and_N; claims_follow_up_cutoff_and_open_claims; allocation_keys; supplier_coverage_and_gaps |

Required qualifiers must be declared in the foreground package. Count at most one qualifying term for each unique building, insurance contract and effective interval. Retain actual durations and stratify short, cancelled or atypical delivered intervals where their function is materially different. Renewal counts as a new term only when new cover took effect. Counts include documented no-claim terms. Terms whose insured service never commenced are excluded from the denominator. Define a common claims cutoff for the cohort, record observation lag from term expiry or early termination, and report unresolved outcomes separately. Match follow-up maturity or test its effect before comparing cohorts. Where insurer-arranged reinstatement occurs, segment the route using evidenced responsibility and workload, or hold the mixed cohort if the service cannot be separated.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_delivered_term | delivered_cover | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one evidenced in-force term for one declared building as the reference. Maintain distinct fields for effective days, claims, payments, insured value and physical activity quantities. |
| match_native_numerators | insurance_delivery | Actual flow-specific property | Actual native compatible unit | Keep meter electricity, compute consumption and completed assessment counts in their respective collection units. Document any conversion before dividing by the same cohort count. Money and elapsed days provide no conversion to physical flows. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Insurer underwrites a recorded residential risk for one declared building and grants cover under an identified schedule and wording. |
| starting_condition_role | The contract establishes the risk and service gate. Attribute the actual quotation, underwriting and binding workload supporting delivered terms, including their documented share of unsuccessful underwriting within the activity pool. |
| product_classification_scope | Direct first-party residential building cover for physical damage from insured escape of water and cash settlement where due. |
| recursive_input_rule | Match a procured handling service to its documented stage or task only. An included supplier service replaces the same separately modelled burdens. |
| upstream_dataset_requirement | Match supplier responsibility and actual service or physical flow, unit, geography, technology, period, use and life-cycle coverage. Model missing material stages with defensible data or disclose incompleteness. |
| disclosure | Document term and claim cohorts, follow-up and open claims, supplier coverage, shared-resource allocation, and the separate financial and repair ledgers. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| match_in_force_scope | insurance_delivery | Verify the responsible direct insurer, covered building and peril against the actual effective contract. If a multi-peril or composite policy cannot be separated with traceable contract and resource evidence, withhold a narrow result. | unsd-cpc3-71334, aviva-home-wording-2024 |
| complete_term_and_tail | insurance_delivery | Include evidenced administration, servicing and record retention for all delivered in-scope terms. Trace notifications, assessment, adjudication, settlement administration, refusal, withdrawal, complaint and reopening duties to the originating terms, within the justified follow-up cutoff. Reconcile pending cases and disclose any material unobserved tail. A verified no-claim term still bears its administration and shared support. | aviva-home-wording-2024, fos-drn-5882499, ghg-product-2011 |
| distinguish_settlement_from_repair | insurance_delivery | Book premiums, excesses, insurer payments, reserves, recoveries and compensation separately in the monetary audit trail. Include actual payment processing and procured claims handling activities. A cash indemnity carries no implied material or energy exchange for the use of funds. Physical reinstatement separately contracted by the insured is a repair service. If the insurer commissions physical reinstatement itself, record that distinct delivery route outside this PCR. | fos-drn-5882499, aviva-home-wording-2024 |
| track_suppliers_once | insurance_delivery | Identify the actual insurer, handler, assessor and IT or premises provider by duty. Include material supplier and in-house activities only over their attributable scope. Verify power, equipment, travel and waste coverage before filling provider gaps as separate inventory entries. | ghg-product-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| insurance_delivery | Underwriting, in-force servicing and claims handling | required | Documented direct insurer delivery for the eligible term cohort. Include actual claim activities when they occur. | Foreground service and attributable supplier work | delivered_cover |

### Process: Underwriting, in-force servicing and claims handling (`insurance_delivery`)

#### Inputs

##### Product flows

###### Purchased electricity at the insurer office meter (`office_electricity`)

Record electricity delivered to the evidenced office meter and assigned to in-scope work, including actual allocated claims work in subsequent periods. Electricity included in a landlord or other provider dataset is reconciled before a separate row is linked.

- Selected flow: Purchased electricity at the insurer office meter
- Flow property / unit: Energy / kWh
- Amount rule: Sum attributable metered electricity and divide by N. Match the office and supply geography, voltage and reporting period.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resource`
- Sources: ghg-product-2011

###### Supplier-provided virtual compute instance time (`hosted_compute`)

Count metered hours of the actual disclosed virtual compute instance class procured for policy or claims workloads. Resolve each materially different class as a separate inventory exchange. Record region, configuration, metering convention and provider coverage.

- Selected flow: Supplier-provided virtual compute instance time
- Flow property / unit: Time / h
- Amount rule: Divide attributable measured hours for the verified instance class by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resource`
- Sources: ghg-product-2011

###### Insurer-commissioned building-damage assessment (`purchased_assessment`)

Include when a supplier actually delivers a building-damage assessment under an insurer or delegated handler commission. Evidence the assessment handoff and its effect on the insurer's claim handling. An unaccepted repair offer alone establishes no completed assessment.

- Selected flow: Insurer-commissioned building-damage assessment
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count accepted assessments attributed to the cohort and divide by N. Check whether supplier travel and other resources are already included.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_claim`
- Sources: fos-drn-5882499, aviva-home-wording-2024, ghg-product-2011

###### Delivered insurer business laptop (`business_laptop`)

Attribute the manufacturing share of documented insurer laptops to the eligible activity using lifetime use evidence. Use separately measured office electricity and link actual uncovered repair or end-of-life treatment once.

- Selected flow: Delivered insurer business laptop
- Flow property / unit: Number of items / Item(s)
- Amount rule: Divide the attributable lifetime-use shares of evidenced devices by N.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_resource`
- Sources: ghg-product-2011

#### Outputs

##### Product flows

###### Delivered cover term (`delivered_cover`)

The output is the evidenced insurer commitment and service delivered for one eligible in-force building term, with its attributable retained duties. The term is one output whether it had multiple claims or none.

- Selected flow: Delivered residential building escape-of-water cash-settlement cover term
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_term`
- Sources: aviva-home-wording-2024, fos-drn-5882499

Add one verified atomic row per actual material exchange beyond these cards. Establish which activities have evidence for postage, printed correspondence, telecommunications, claim travel, premise heat, water, hosted storage, in-house server and network infrastructure, equipment maintenance, replacements and end-of-life, office waste treatment or onsite emissions. Document actual waste streams and elementary species and link appropriate treatment or emission records. Metered or stock data and supplier coverage decide whether an exchange applies and who owns it. Public claim values supply no physical foreground defaults.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| direct_before_shared | insurance_delivery | Assign traced quantities to activities, building term and peril first. For a shared pool, calculate a share from a causal driver over the same period, site and complete user population. Use evidenced processing time or attributable transactions for shared administration, workload for shared compute and matched device lifetime use for capital. Test sensitive drivers and reconcile each pool to all served products. | ghg-product-2011 |
| retain_nonpaying_work | insurance_delivery | Carry attributable assessment, administration and complaint work for refused or withdrawn claims and retain their eligible terms in N. Record in-scope payments and recovery as money and attach actual processing workload to the correct terms. Payments, insurance amounts and protected asset value cannot be used as physical quantities or treated as co-products. | fos-drn-5882499, ghg-product-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_term | insurance_delivery | Reference output and cohort | Policy register, schedule and versioned endorsements | Protected building key, term ID, interest, effective dates and status, limits, deductible, peril, insurer and renewal or cancellation | Reconcile bound contract to in-force register and screen building, peril and delivery scope. Preserve actual dates and retain deduplicated eligible terms. | Item(s) | At bind or change and at cohort close | One declared effective-term cohort and claims cutoff | Insurer book and jurisdiction for the declared building population | Count distinct eligible delivered terms as N. | Redacted policy schedule, wording, status history, cohort reconciliation and effective interval. |
| cp_claim | insurance_delivery | Claims workload and supplier assessments | Claim and complaint logs, service orders, accepted reports and settlement ledger | Term and claim key, loss date, cause, notice, disposition, handling times, open or reopen dates, service completion, responsible repair party, payments and recovery in separate fields | Join claim to the effective term and follow each status to cutoff. Count completed procured assessments from acceptance evidence and identify the party that separately commissioned repair. Deduplicate assessments and attach each quantity and claim status to its originating term before normalization. | Item(s) for assessments, h for handling, currency for financial reconciliation | Per claim, transaction or status change | Term-linked events through matched cutoff | Originating insurer and actual delegated handler or supplier | per reference flow | Linked work order and report, insurer log, financial reconciliation, repair responsibility and open-claim schedule. |
| cp_resource | insurance_delivery | Supporting operational resources and assets | Meter, usage, asset and work records | Site or supplier, activity dates, meter or instance ID, configuration, quantities, pool and all-user workload, device use and lifecycle stage, supplier exclusions | Reconcile quantities to bills, telemetry, accepted supplier evidence and asset use. Trace directly or allocate using same-period all-user driver. Identify any upstream coverage already represented. Keep quantities in the numerator unit, assign directly traced quantities to the cohort and reconcile the allocation. | kWh for electricity, h for compute, Item(s) for laptop supply | Meter or usage cycle, per asset and supplying period | Actual activity periods associated with term cohort through cutoff | Insurer sites and actual supplier locations | per reference flow | Meter data, telemetry or supplier reports, pool totals, allocation trace and overlap check. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| term_count | delivered_cover | N is the count of distinct eligible delivered building terms after matching contract, building and effective interval. Where N is zero there is no per-term result. | cp_term, cp_claim | N in Item(s) | aviva-home-wording-2024 |
| shared_quantity | office_electricity, hosted_compute, purchased_assessment, business_laptop | Attributable quantity is the sum of directly traced quantities and the allocated share of each nonoverlapping pool in the same unit. A pool share is eligible workload divided by measured total workload for that pool. For manufacture use the attributable fraction of evidenced total useful-life workload. | cp_resource, cp_claim, full pool totals and matched workload | Cohort numerator for each flow in its native unit | ghg-product-2011 |
| term_intensity | office_electricity, hosted_compute, purchased_assessment, business_laptop | Divide each reconciled cohort numerator by positive N once. Use the same cohort and cutoff for all physical amounts and supplier activities. | shared_quantity, term_count | Inventory amounts per reference flow | ghg-product-2011 |
| claim_cutoff | insurance_delivery | Record each notified claim's status at the common cutoff, identify open or reopened cases and report follow-up completeness. Test how a materially different tail changes attribution and disclose unsupported residual burden. | cp_claim, cp_term | Claim-status reconciliation and follow-up limitation | fos-drn-5882499, ghg-product-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| in_force_evidence | delivered_cover | Use a verified contract and status history confirming the peril and in-force interval. Do not extrapolate from the historical case to current terms. | Redacted policy, schedule and matched endorsements. |
| cohort_completeness | insurance_delivery | Keep no-claim terms and pending, declined or withdrawn cases visible. Report cutoff and tail limitations before comparing results. | Policy and claim reconciliation with timestamped cohort extract. |
| no_overlap | insurance_delivery | Document actual supplier scope, separate financial postings and repair ownership, and trace direct or shared workloads once. | Responsibility and supplier coverage records, meter basis and allocation reconciliation. |
| unresolved_material_quantity | insurance_delivery | Disclose missing material activities, amounts or verified flow bindings. Withhold a complete result when major duties or numerators remain unsupported. | Activity register, gap and uncertainty statement and reconciliation against actual resources. |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_term_basis | delivered_cover | Require a positive N, unique building terms, evidenced effective dates and wording, known peril and direct insurer, and disclosure of duration, classification boundary and cutoff. Reject conversion of quotes, currencies, claim counts or policy instalments into delivered terms. | unsd-cpc3-71334, aviva-home-wording-2024 |
| validate_claim_and_route | insurance_delivery | Reconcile term and claim keys and separate no-claim terms, nonpaying claims, open cases and cash settlements. Require evidence for actual insurer or supplier activity. Distinguish monetary transfers and separately contracted repairs from the insurer's physical service inputs. | fos-drn-5882499, aviva-home-wording-2024 |
| validate_coverage | insurance_delivery | Check responsibility, workload periods, all-user pools, supplier overlap, source representativeness and actual amounts before claiming complete coverage. A missing amount or current unresolved endpoint is a disclosed gap. Use zero only for verified absence within the assessed scope. | ghg-product-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional foreground product inventory for one delivered eligible building cover term on a cash-settlement basis |
| downstream_use | Compare or link an equivalent direct cover service with matched peril, security and cover conditions, duration, region, claim maturity and method. |
| allowed_use | Insurer service operations and matched upstream support where declared terms and flow quantities are supported. |
| excluded_use | Property reinstatement footprint, external-flood cover, financed or insurance-associated emissions accounting, or a portfolio or whole-policy generic factor. |
| required_metadata | Product scope, insurer and jurisdiction, effective dates and cohort size, cover wording and key limits, route, follow-up cutoff, provider and driver boundaries. |
| required_quality_disclosure | Missing or open claims and their materiality, allocation and sensitivities, identity or resource gaps, financial and repair boundary, supplier and time coverage. |
| update_trigger | Wording, peril, duration, route, cohort maturity, supplier scope, activity evidence or the native flow binding changes materially. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71334 | official_guidance | United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 386, subclass 71334. [Official PDF](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Official broader underwriting scope and neighboring subclasses. |
| fos-drn-5882499 | official_guidance | UK Financial Ombudsman Service, DRN-5882499, pp. 1–3. October 2023 loss, response deadline 14 November 2025. [Final decision](https://www.financial-ombudsman.org.uk/decision/DRN-5882499.pdf) | Actual in-force insurer and insureds, flooring cash settlement and separate actual repair, decision and observation limits. |
| aviva-home-wording-2024 | standard | Aviva Insurance Limited, Aviva Online and Aviva Premium Home Insurance policy wording NHDHG15498 04.2024, printed pp. 3–5, 8–9, 11, 13–14, 28–31. [Policy wording](https://www.online.aviva.co.uk/StaticDocsAV/Home_wording_default_v6.pdf) | Distinct issuer wording for term and schedule, covered peril and settlement functions, claims versus no-claim servicing and cancellation. |
| ghg-product-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, October 2011, chapters 6–9 and 13. [Product Standard](https://ghgprotocol.org/product-standard) | Attributable process boundary, primary data and quality, shared allocation and reporting. |
