---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.general-liability-insurance-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# U.S. primary occurrence-based commercial general liability insurance services

## 1. Scope and Applicability

Model one actual effective term of independently attributable direct, primary, occurrence-based commercial general liability (CGL) coverage written by a U.S. insurer for a named business insured. The covered function is to assume and administer the insured's liability for eligible third-party bodily injury or physical property damage arising from commercial premises, operations or products, including covered-claim handling and defense as provided under the contract. CPC 3.0 subclass 71335 also covers other forms of general liability such as pollution and malpractice. This PCR is narrower. Exclude specialized pollution or professional liability, claims-made cover, standalone excess and umbrella, and mixed portfolios whose eligible component cannot be attributed. Motor vehicle liability (71331), marine, aviation and other transport liability (71332), freight loss cover (71333), first-party property damage or loss (71334), and ceded general liability reinsurance (71435) are separate services. [Source: `unsd-cpc3-general-liability-2025`]

The U.S. District Court records that Continental Casualty Company insured Tasq Technology, Inc. as named insured under primary CGL policy GL 138201604 beginning March 31, 2001, with the end stated only as 2002. In June 2001 a worker employed by another company suffered fatal injuries in a warehouse forklift incident at Tasq's premises. The underlying action alleged negligence and strict liability. The case describes commercial premises and product liability handled under the primary CGL policy. The forklift identifies the incident setting. Use the actual insuring agreement to determine the insurance category. Continental appointed counsel, handled claims in distinct files, and funded the settlement with USD 1 million from the Tasq primary policy and USD 2.5 million from its separately documented umbrella. [Source: `us-caed-continental-findings-2014`]

The findings describe Crown's potential additional-insured coverage for the underlying action. The later order describes Crown as an additional insured on the Tasq policy and orders St. Paul, which issued a separate general liability policy to Crown, to reimburse a share of Continental's umbrella payment. Count coverage for the named insured as one term, including any additional-insured coverage under the same original policy. The orders document the original payments and a reimbursement order. They do not establish receipt of reimbursement, the exact primary expiry date or any operational inventory quantities. Use the study insurer's policy, claim and resource records for those inputs. [Sources: `us-caed-continental-findings-2014`, `us-caed-continental-order-2015`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.general-liability-insurance-services |
| classification_refs | CPC 3.0 71335; narrower U.S. direct primary occurrence-based CGL for commercial third-party injury or property damage |
| covered_products | One actual effective term of independently attributable primary occurrence-based CGL for a named business insured, including eligible claims work where performed |
| excluded_products | Motor and specialized transport liability, cargo loss, first-party property loss, specialist pollution and professional liability, claims-made cover, umbrella and excess layers, ceded reinsurance, standalone brokerage, loss adjustment or legal services, premium finance and investment |
| representative_product | One verified effective term of direct primary occurrence-based CGL for an identified business and covered commercial premises, operations or products |
| production_route | Assess the risk and bind coverage → administer the policy in force → perform and reconcile any attributable primary claim and defense work through closure or the study cutoff |
| market_state | Bound coverage actually in force over the documented interval, with any applicable claim operations attributed to the originating term |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Assume and administer the named business insured's eligible commercial third-party bodily injury or physical property damage liability under one direct primary occurrence-based CGL policy |
| How much | One documented effective term of the eligible primary cover for the named business insured |
| How well | Demonstrate actual attachment, eligible risk and territory, occurrence trigger, agreed limits, deductible or retention, relevant endorsements and exclusions, defense responsibility and any observed claim status |
| How long or cycle | Count the continuous effective term from inception to expiry or earlier termination. Include attributable underwriting before inception, and subsequent handling linked to eligible occurrences, through documented closure or the disclosed study cutoff. |
| reference_flow_link | `primary_cgl_term` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Effective term of primary occurrence-based commercial general liability coverage |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | carrier and pseudonymous policy and named-insured keys; exact effective start and end with time basis and termination status; primary layer and direct policy relationship; insured premises or operations or products and territorial scope; occurrence trigger and covered-claim defense conditions; liability limits and deductible or retention with currency; material endorsements; exclusions and additional-insured status; servicing sites and supplier arrangements; claim work status and observation cutoff |

Include each bound and effective primary coverage term once. Coverage may be delivered without a claim. Exclude quotes or policies canceled before taking effect. Count a renewal with a new effective term separately. Endorsements, covered sites or products, additional insureds, occurrence files, payments and years of follow-up do not create extra service outputs. Disclose material coverage changes within a term and retain the actual duration for comparison.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_primary_term` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count one verified carrier–policy–named-insured–effective-term record for the scoped primary cover. Verify effective dates against the bound policy and administration register. Policy-day duration, claim counts, exposure measures and currency amounts are separate qualifiers or ledger fields. |
| `measure_comparable_terms` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Pool terms only with evidenced comparability of duration, covered liability, exposure, limits, defense terms, servicing route and claim observation windows. Keep partial or materially different terms separate. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified business risk is submitted for primary occurrence-based commercial liability coverage. Include attributable underwriting from risk intake through binding of eligible cover. |
| starting_condition_role | The insured's exposure submission establishes the risk to assess. The actual policy and status register establish inception, scope and effective end. |
| product_classification_scope | U.S. direct primary occurrence-based cover for independently attributable commercial third-party bodily injury or physical property damage, a narrower part of CPC 3.0 subclass 71335 |
| recursive_input_rule | Use the insured's premises, operations, products and incident records as risk and linkage evidence. For material purchased inputs to the insurer's operation, link a matching supplier inventory once or build it from verified constituent records. |
| upstream_dataset_requirement | Match actual power supply, office and IT resources, travel, supplies, commissioned claim-support services and waste treatment to the observed provider, region, time and system boundary where material. |
| disclosure | Identify coverage trigger, term and primary layer, included activities and exclusions, locations, operating providers and boundaries, resource allocation and material gaps, and claim observation end and completeness. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_direct_cover` | eligible underwriting and servicing | Include attributable risk assessment, terms and binding, endorsements, record maintenance and service close-out for the actual primary cover. Verify the covered risk and separability from motor, transport, first-party property, professional and pollution cover, excess or umbrella, reinsurance, separately sold brokerage and premium finance. | `unsd-cpc3-general-liability-2025`, `us-caed-continental-findings-2014` |
| `boundary_claim_origin` | original occurrence and later service | Include actual insurer intake, review, investigation, defense coordination and settlement administration only where attributable to the primary cover. Link eligible work to the occurrence term even when reported or handled later. Reconcile defense under reservation, reopened files and unresolved cases. Record through closure or disclose the cutoff and outstanding scope. Independently purchased defense or adjustment under the insurer's contractual delivery is an upstream service input. Independent advice, work supplied to other parties and separate disputes between insurers on contributions or umbrella recourse are outside the primary term boundary. | `us-caed-continental-findings-2014`, `us-caed-continental-order-2015` |
| `boundary_ledger_and_incident` | accounting and physical service | Keep premium, limits, reserves, deductible or retention, claim payments and recoveries on the contractual ledger. Exclude incident injury, insured operations, defective products, repairs, medical treatment, replacement and remediation from the insurance operating inventory. Payment or reimbursement alone does not establish a delivered operating input or the responsibility for its production. | `unsd-cpc3-general-liability-2025`, `us-caed-continental-findings-2014`, `us-caed-continental-order-2015` |
| `boundary_resources` | own and purchased activity | Screen office utilities, data hosting, communications, IT and office assets, supplies, travel and waste where material, including linked manufacture, use and end-of-life shares. Reconcile direct and shared operating records against supplier delivery boundaries before linking background data. | `jrc-ilcd-detailed-guidance-2010` |

## 6. Process Inventory Structure

Use each flow card when the exchange occurs. Add one named exchange per additional material flow established through `cp_other_resources`, with its own precise name, measured unit, support-boundary reference and protocol link. Keep missing data distinct from confirmed absence. Resource presence and magnitude must come from the actual study delivery route.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `underwrite` | Primary CGL underwriting and binding | required | Assess the business risk and document the eligible primary policy that actually takes effect | foreground preparation | per reference flow |
| `maintain` | Primary CGL coverage administration | required | Maintain the effective policy, including applicable endorsements and close-out, and reconcile delivery of the effective term | foreground delivery | per reference flow |
| `handle_claim` | Attributable primary claim and defense operations | conditional | Actual work linked to an occurrence in the covered term, including later eligible claim or defense work | foreground support | per reference flow |

### Process: Primary CGL underwriting and binding (`underwrite`)

#### Inputs

##### Product flows

###### Electricity for underwriting (`underwrite_power`)

Include the metered or supportably allocated electricity for risk review, documentation and binding. Reconcile shared site or hosted service power.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured or supportably allocated electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_underwrite_power`
- Sources: `jrc-ilcd-detailed-guidance-2010`

### Process: Primary CGL coverage administration (`maintain`)

#### Inputs

##### Product flows

###### Electricity for in-force servicing (`maintain_power`)

Include actual electricity attributable to insurer staff and systems maintaining policies and processing changes. Reconcile overlap with underwriting, claim operations and any hosted inventory.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured or supportably allocated electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_maintain_power`
- Sources: `jrc-ilcd-detailed-guidance-2010`

###### Paper for physical policy records (`policy_copy_paper`)

Include uncoated copy paper when used for this term. Reconcile purchase and use records with stock changes where applicable.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Record-supported attributable paper mass per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_policy_paper`
- Sources: `jrc-ilcd-detailed-guidance-2010`

#### Outputs

##### Product flows

###### Delivered primary liability coverage (`primary_cgl_term`)

Count the eligible effective primary coverage term with verified policy identity and scope. Maintain claims status against the same term.

- Selected flow: Effective term of primary occurrence-based commercial general liability coverage
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `product_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_primary_term`
- Sources: `unsd-cpc3-general-liability-2025`, `us-caed-continental-findings-2014`

##### Waste flows

###### Discarded policy copy paper (`policy_paper_waste`)

Record copy paper sent out for waste treatment once, with the actual treatment route. Separate retained archived paper from discards.

- Selected flow: Waste office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Measured or record-supported attributable discarded mass per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_policy_paper`
- Sources: `jrc-ilcd-detailed-guidance-2010`

### Process: Attributable primary claim and defense operations (`handle_claim`)

#### Inputs

##### Product flows

###### Electricity for claim operations (`claim_power`)

Include actual insurer electricity for linked claim review, defense coordination, payment administration and file closure including after the effective coverage term.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Measured or supportably allocated electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_claim_power`
- Sources: `jrc-ilcd-detailed-guidance-2010`

###### Purchased defense counsel work (`retained_defense`)

Include contracted counsel services actually delivered as part of the insurer's attributable defense obligation. Separate tasks already included in supplier data and advice work commissioned for another party or another delivery.

- Selected flow: Contracted civil liability defense counsel service
- Flow property / unit: Time / h
- Amount rule: Documented hours of eligible defense work per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_defense`
- Sources: `us-caed-continental-findings-2014`, `jrc-ilcd-detailed-guidance-2010`

###### Purchased liability claim adjustment (`retained_adjustment`)

Include separately commissioned adjustment when the insurer received documented claim-specific work to perform the primary service. Keep any operating activities already included in this input out of other rows.

- Selected flow: Contracted commercial liability claim adjustment service
- Flow property / unit: Time / h
- Amount rule: Documented hours of eligible external adjustment work per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_adjustment`
- Sources: `jrc-ilcd-detailed-guidance-2010`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_then_shared` | shared offices, systems and suppliers | Assign traceable resources directly first. Form homogeneous pools with valid site, period and provider boundaries and an observed causal driver for each pool. Use active workstation hours for comparable loads or metered compute time for comparable jobs only when the relationship is evidenced. Include every serviced activity in the driver denominator, including other cover and unsuccessful sales work using that pool. Document assigned shares, excluded activities and residuals. An unresolved material share makes the inventory incomplete. | `jrc-ilcd-detailed-guidance-2010` |
| `allocate_claim_by_work` | claims crossing coverage layers, parties or periods | Assign actual task hours or separately metered delivery to the relevant occurrence term and layer. Split work performed for multiple layers or parties using documented workload or verified coverage-specific tasks, including cases with multiple defense files or providers. The court's settlement allocation, relative fault and reimbursement percentages convey no operating allocation fractions. | `us-caed-continental-findings-2014`, `us-caed-continental-order-2015`, `jrc-ilcd-detailed-guidance-2010` |
| `allocate_avoid_duplication` | insurance cash flows and purchased services | Cover, endorsements and covered defense obligations are components of this one service output. Use no cash-flow allocation proxy based on premium, indemnity, insured value, reserves or recovery. Deduplicate own inventory and purchased activity, including counsel or adjustment hours, travel, IT and energy already represented by the provider inventory. | `us-caed-continental-order-2015`, `jrc-ilcd-detailed-guidance-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_primary_term` | maintain | reference output | bound policy and insurer register | pseudonymous insurer/policy/named-insured keys; effective timestamps; status; trigger; layer; exposure; terms; endorsements; defense responsibility | Match declarations, insuring agreement and endorsements to administrative status and effective-end records. Verify actual attachment. Count one reconciled primary term per reference flow with renewals counted separately. | Item(s) | at bind, change and expiry or early termination | continuous effective term | insurer and eligible insured operations | per reference flow | linked policy snapshots, status history and non-duplicated key |
| `cp_underwrite_power` | underwrite | electricity input | meter, utility bill and workload records | supply, site, times, kWh, task driver and pool denominator | Map metered resources to tasks for eligible insurance binding. Document the division of shared loads. Reconcile attributable measured electricity per reference flow without duplicating hosted or shared loads. | kWh | each monitored period | risk intake through binding | actual underwriting sites and matched supply | per reference flow | meter log, supply bill, task attribution and reconciliation |
| `cp_maintain_power` | maintain | electricity input | meter, utility bill and workload records | supply, site, dates, kWh, policy tasks and full driver pool | Match site or workload records to policy servicing, endorsements and term close-out. Reconcile attributable measured electricity per reference flow separately from claims and underwriting. | kWh | each monitored period | active term and recorded administration close-out | sites maintaining the policy and matched supply | per reference flow | meter period, relevant tasks and matched full site or compute pool |
| `cp_policy_paper` | maintain | paper input and discarded-paper output | stock, purchase, use and waste records | stock movement, item specification, used mass, discarded mass, destination and term linkage | Reconcile stock and issue records, weighing or documented paper mass and applicable handler tickets. Sum use and discard separately per reference flow. Verify retained stock and exclude double-counted purchases. | kg | on stock issue and waste transfer | records attributed to the term and tracked discard | relevant insurer office and waste handler | per reference flow | paper specifications, measured mass or stock reconciliation and disposal documentation |
| `cp_claim_link` | handle_claim | occurrence and operational linkage | claim and task register reconciled to policy and ledger | occurrence and report timestamps; originating term and layer; claimant and episode keys; activity, provider, hours; payment category; closure, reopen or cutoff status | Match occurrence and coverage determination, claim task record and contract ledger. Mark potential or disputed coverage and distinguish independently procured activities. | case links and h of work | per notice, task, reopening and close-out or cutoff | originating term and follow-up through cutoff | insurer, identified claim and providers | Consolidate aliases and duplicate notices for one occurrence. Assign actual tasks once to the proper term and layer, with no separate output for each case. | coverage decision, claims log, operational attribution and closure or open-file reconciliation |
| `cp_claim_power` | handle_claim | electricity input | meter and claim workload log | site, supply, activity timestamp, kWh, measured driver and its full pool | Link measured claim operation loads to actual task periods using `cp_claim_link`. Sum eligible attributable electricity per reference flow while deduplicating supplier data. | kWh | each monitored period | attributable case activity through cutoff including post-term | actual handling sites and supply | per reference flow | matched meter, pool and case records |
| `cp_defense` | handle_claim | purchased defense service input | mandate and provider work record | commissioning party, engagement, case, time and task, defense role, travel and service boundary | Verify defense assignment and itemized hours with provider delivery and boundaries. Distinguish own fees, another party's advice and merely reimbursed activity. Sum eligible hours per reference flow with distinct task boundaries where several insureds or layers share work. | h | per recorded task or invoice with work detail | eligible defense services through cutoff | identified counsel offices and delivery sites | per reference flow | assignment, suitable time entries, dated case output and supplier inventory scope |
| `cp_adjustment` | handle_claim | purchased adjustment service input | provider assignment, report and work record | commissioning party, case, dates, work and hours, report acceptance and provider inventory scope | Match insurer instructions, actual delivered adjustment and itemized work. Verify delivery boundary and distinguish separately supplied advice and compensation. Sum eligible hours per reference flow and remove work already represented in linked supplier rows. | h | per assignment and verified work record | eligible adjustment during the observed claims window | identified adjuster and service sites | per reference flow | engagement, report and corroborated attributable activities |
| `cp_other_resources` | maintain | additional material exchange screening across stages | site, asset, travel or supplier inventory | stage, location, period, specific flow, amount, unit, driver and upstream boundary or reason for absence | Reconcile site logs, trips, provider inventories, assets and maintenance or disposal records. Open one flow card per confirmed material exchange. Sum attributable amounts per reference flow by stage and physical exchange with documented shared-resource attribution. | native unit for each exchange | at activity or reporting intervals | all included stages and observed follow-up | sites and supplier systems used for the eligible service | per reference flow | primary records or representative supplier inventories, gaps and materiality rationale |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_term_reference` | all material exchanges | Sum separately attributable quantities of each exchange across the stages and observed claim work linked to the term. Normalize to one verified term. For a comparable cohort only, divide reconciled totals by the positive count of distinct verified terms. An unverified or empty denominator produces no per-term result. | verified policy register; occurrence and task links; attributable quantity of each exchange; comparable cohort key; observation cutoff | quantity of each exchange per reference flow in its native unit | `us-caed-continental-findings-2014`, `jrc-ilcd-detailed-guidance-2010` |
| `calculate_shared_share` | residual shared operational resources | Multiply the observed resource total by the attributable measured driver divided by the full measured driver for the same resource, population, site and period. Use a positive full driver and reconcile all assigned shares plus any documented residual to the original total before term normalization. | measured pool quantity; attributable driver; full pool driver; reconciliation | attributable quantity of the recorded exchange in its unit | `jrc-ilcd-detailed-guidance-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_effective_cover` | coverage and denominator | Verify policy terms, attachment, primary layer and independence of the scoped component. Preserve exact time and applicable local time basis from insurer records. | authenticated policy declarations and status history, coverage form and attributable service key |
| `quality_claim_cutoff` | origin term and conditional claim work | Preserve reporting delays, reopened work, open claims, provider obligations and observation cutoff. A no-claim term requires a register reconciliation through the declared cutoff. | dated claim-register reconciliation, policy and task links, documented absent, completed, open or disputed state |
| `quality_resource_trace` | direct, shared and outsourced exchanges | Require native units, recorded actual or causally allocated amounts and representative supplier boundaries. Track missing material flows and double-count risks with an explicit completeness outcome. | meter and workload reconciliation, supplier data or activity records, coverage and quality disclosures |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_primary_term` | policy reference and qualification | Require an independently attributable issued and effective U.S. direct primary occurrence-based CGL term, exact effective dates, in-scope third-party risk and the one-item reference key. Reject inseparable mixed coverage and duplicate counting of additional insureds, endorsements or occurrences. | `unsd-cpc3-general-liability-2025`, `us-caed-continental-findings-2014` |
| `validate_claim_link` | claim handling, coverage layer and exclusion | Reconcile occurrences and work to the effective primary term. Check open or cutoff status, identities, layer and provider split, actual service acceptance and cases with absent records. Keep court settlement and contribution allocations in the ledger and outside physical resource allocations. | `us-caed-continental-findings-2014`, `us-caed-continental-order-2015` |
| `validate_resources` | material inventory and comparative use | Check measured units, per-term denominator, actual upstream supplier links, causal shared drivers and reconciliation. Flag material gaps as incomplete. Permit pooling or comparative reuse only after checking coverage, exposure, claim window and delivery-route comparability. | `jrc-ilcd-detailed-guidance-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Attributable operating inventory for procurement or use of documented direct primary U.S. occurrence-based commercial general liability coverage |
| allowed_use | Apply as one term for materially comparable coverage, risk, duration, claim maturity and service delivery, with disclosed matching and completeness evidence. |
| excluded_use | Insurance adequacy, pricing, legal or underwriting advice, actual liability-loss footprint, financial impact, blanket portfolio inference and direct substitution for first-party, claims-made, excess or reinsurance services |
| required_metadata | All reference qualifiers, insurer and provider system boundaries, measured resource units and normalization, treatment of open or absent claims, allocation and distinct monetary ledger disclosures |
| required_quality_disclosure | Meter and supplier coverage, task attribution, confirmed no-claim or actual cutoff basis, unresolved case work, exclusions, unmeasured material inputs and representativeness by site and observed interval |
| update_trigger | Material change in form or insured exposure, defense responsibility, delivery route or outsourcing, observation maturity or inventory boundary, or new records that resolve an earlier material gap |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-general-liability-2025` | official_guidance | [UN Statistics Division CPC Ver. 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), 30 June 2025, p. 386, group 7133 and subclasses 71331–71335, and p. 388, subclass 71435 | Scope of underwriting, adjoining liability and property services, and the narrower occurrence-based primary commercial boundary |
| `us-caed-continental-findings-2014` | official_guidance | [U.S. District Court, E.D. Cal., Continental Casualty Co. v. St. Paul Surplus Lines Ins. Co., No. 2:07-cv-01744, ECF 270](https://www.govinfo.gov/content/pkg/USCOURTS-caed-2_07-cv-01744/pdf/USCOURTS-caed-2_07-cv-01744-25.pdf), 17 September 2014, findings 3–5 pp. 2–3, 47–51 pp. 8–9, 65 and 71–85 pp. 12–15, 94–96 pp. 16–17, and conclusions 22–25 pp. 28–29 | Actual primary insurer, named insured and occurrence, date limits of the primary record, two different layers, separate defense and claim files, actual settlement and limited additional-insured finding |
| `us-caed-continental-order-2015` | official_guidance | [U.S. District Court, E.D. Cal., Continental Casualty Co. v. St. Paul Surplus Lines Ins. Co., No. 2:07-cv-01744, ECF 289](https://www.govinfo.gov/content/pkg/USCOURTS-caed-2_07-cv-01744/pdf/USCOURTS-caed-2_07-cv-01744-29.pdf), 19 June 2015, pp. 1–2 and 5–6 | Additional-insured characterization in the later order, distinction between payments under Continental's primary and umbrella policies, and the separate court-ordered umbrella reimbursement |
| `jrc-ilcd-detailed-guidance-2010` | handbook | [European Commission JRC, ILCD Handbook Detailed Guidance, JRC48157](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157), March 2010, §§7.9.2, 7.9.3.2 and 9.3.2 | Subdivision, physical causality and completeness in life-cycle inventory. Resource-specific drivers and amounts require study evidence. |
