---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.life-insurance-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Life insurance services

## 1. Scope and Applicability

This PCR covers individually underwritten, single-life, fixed-term, level-benefit protection issued by Aviva Life & Pensions UK Limited through its UK retail direct online Life Insurance Plan channel. Use the issued policy schedule and applicable terms. The insurer delivers protection for a stated amount during a specified term, with one lump sum on an eligible death or accelerated on qualifying terminal illness. Terminal-illness acceleration draws on the same cover. Under these terms, an accepted claim ends the policy. For the exposure denominator, the death of the sole covered life ends physical risk even if the death claim remains open. The in-scope policy has no maturity payment, savings component, or cash-in value. Use a configuration without activated pre-inception house-purchase cover or additional contractual protection. [Sources: `aviva-life-plan-terms`; `aviva-life-plan-direct`; `aviva-direct-distribution`]

CPC 3.0 subclass 71311 also contains group and savings or maturity-paying life cover, so the mapped scope is narrower. This method excludes such cover, joint lives, whole-life contracts, indexed/increasing or decreasing benefits, separately sold accidental-death or critical-illness cover, pension and annuity production, reinsurance and stand-alone investment and intermediary outputs. Retain the insurer's own attributable casework and disclose separable third-party offerings, including non-contractual wellbeing support. [Sources: `unsd-cpc3-life`; `aviva-life-plan-terms`; `aviva-life-plan-direct`; `aviva-direct-distribution`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.life-insurance-services |
| classification_refs | CPC 3.0 71311 (narrower candidate) |
| covered_products | UK direct online retail single-life, individually underwritten fixed-term level life protection with the same-benefit terminal-illness acceleration |
| excluded_products | Group and joint-life, whole-life, changing-benefit, savings or maturity cover, separate accidental-death and critical-illness products, activated pre-inception cover, additional contractual protection, pensions, reinsurance, standalone investment and intermediation |
| representative_product | One in-force single-life policy-day equivalent of the declared level-benefit term stratum |
| production_route | Insurer underwriting and issue, in-force maintenance, expiry or other closure, and handling notified death or terminal-illness claims |
| market_state | Actual in-force direct insurance cover confirmed by the insurer's contract and dated status records |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Underwrite and provide the specified level-benefit term life protection for one covered life under one policy |
| How much | One in-force policy-day equivalent, calculated from the observed exposure of the declared stratum |
| How well | The issued terms and schedule establish the eligible benefit, selected level cover, one insured life and effective dates |
| How long or cycle | One UK local calendar day equivalent of evidenced coverage of a living insured person, with evidenced intraday changes apportioned by covered fractions |
| reference_flow_link | `life_cover_day` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | In-force single-life level term protection policy-day equivalent |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | insurer and applicable terms edition; UK direct online retail channel; single-life individually underwritten contract; level benefit amount and currency or declared band with actual limits and distribution; contractual term or declared term band with actual limits and distribution; elapsed policy duration mix; insured risk or underwriting mix in aggregates; effective contractual status and evidence and timing precision for the exposure cutoff; death and terminal-illness triggers; reporting period and UK local date convention; actual claims workload and backlog; geography and resource allocation boundaries |

Use formal `Item(s)` when exporting the verified group. The counted item is one defined protection exposure equivalent. Policy documents, premium instalments and paid claims serve as evidence or descriptors. A day-equivalent measures cover delivered in one declared stratum and does not establish equivalence across benefit, term, underwriting or duration strata.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `covered_day_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Sum evidenced eligible exposure fractions by distinct policy and day using cp_exposure, with one item for a full UK local day. Use documented effective-date conventions for contractual dates and separately preserve the evidence and precision of death timing. |
| `operational_quantities` | office_electricity, office_gas, office_water | Recorded physical property | Source physical unit | Preserve metered quantities and trace any conversion to its supplier factor. Billing amounts and reported emissions are separate from the physical exchanges. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Eligible applications enter the insurer's underwriting queue after separate distribution or introduction. Link in-force operations to the issued schedule and effective cover records. |
| starting_condition_role | foreground_start |
| product_classification_scope | Direct insurer output for the declared single-life level fixed-term protection stratum |
| recursive_input_rule | Count bought insurer-delivery support once under its actual function, contract and provider boundary. Record separately supplied services and do not recurse into nominal cover, reinsurance or financed assets. |
| upstream_dataset_requirement | Actual utility, building and IT supply and maintenance, communications, and any insurer-procured examination or claims evidence service. Disclose uncovered upstream and end-of-life burdens. |
| disclosure | State organizational and supplier boundaries, product editions, cover strata, period and status rules, claims workload and lag, shared costs or resources, screened exclusions and unresolved data. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_underwrite` | Include insurer screening, underwriting and issue work for the eligible stratum. Capture applications that are declined, withdrawn, or pending as well as issued cases in the observed workload. Include a procured underwriting examination where documented. Distinguish the UK digital distributor's own output from the insurer's work, including where the insurer serves the distributor under a separate arrangement. | aviva-life-plan-direct; aviva-direct-distribution |
| `boundary_service` | Include insurer policy records, binding and communication, premium collection administration, policy changes, cancellation, lapse and expiry processing. Use mutually exclusive exposure intervals within one policy and split them at effective stratum or coverage changes. Treat any reinstatement as evidenced coverage and track a separate policy independently. Preserve contract termination and administrative status as distinct from the covered-life exposure cutoff. | aviva-life-plan-terms; aviva-life-plan-servicing |
| `boundary_claim` | Include notification, proof and beneficiary entitlement checks, assessment and settlement administration, and closure for eligible claim workloads. Include pending, declined, withdrawn and reopened claims and earlier cover periods with work performed within the reporting period. Keep post-death handling as observed insurer workload. For terminal-illness acceleration while the insured life is living, use the documented effective cover end under the applicable terms. The diagnosis and report dates describe the claim and alone establish no cover end. | aviva-life-plan-terms; aviva-life-plan-claims; aviva-life-claims-observed |
| `boundary_transfers` | Record premiums, refunds and claim payments as financial transfers outside the environmental inventory while retaining attributable processing work. Exclude reserve balances, insured values, financed assets, the insured person's underlying medical treatment and estates or beneficiary spending. Exclude production of reinsurance, pensions, standalone intermediation, investments and non-contractual wellbeing services. Document purchased support directly used for insurer delivery and identify shared interfaces before allocation. | aviva-life-plan-terms; aviva-direct-distribution; aviva-life-plan-direct |
| `boundary_resources` | Screen actual handling sites, remote work, shared policy systems, hosting, communication, facilities and supplier resources through retirement or treatment as attributable. Include material exchanges individually on physical or documented service bases. Report unsupported activities as data gaps. Group reporting establishes example record types, with no stratum activity quantities. | aviva-operations-reporting |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| underwrite | Underwrite applications and issue cover | required | Insurer delivery workload for the stratum, including work on applications that do not result in issue | foreground_production | per reference flow |
| administer | Maintain and close the in-force policy book | required | Insurer maintains the eligible policy book and processes actual transactions and closures | foreground_production | per reference flow |
| claims | Handle death or accelerated terminal-illness claims | conditional | Claim work occurred for the stratum in the period, including work on unresolved, unsuccessful or earlier claims | foreground_production | per reference flow |
| support | Provide attributable insurer operating resources | required | Direct and shared operating resources identified for underwriting, maintenance or claims | foreground_production | per reference flow |

### Process: Underwrite applications and issue cover (`underwrite`)

#### Inputs

##### Product flows

###### Insurer-procured underwriting medical examination (`underwriting_exam`)

Record one examination service when the insurer commissions and receives it for assessment. Link appointment completion and the supplier contract to the application. Inventory a distinct procured test separately where it is outside the examination service coverage.

- Selected flow: Insurer-procured underwriting medical examination service
- Flow property / unit: Number of items / item
- Amount rule: Attributed recorded examination services per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_exam`
- Sources: `aviva-life-plan-direct`

### Process: Maintain and close the in-force policy book (`administer`)

#### Outputs

##### Product flows

###### Delivered level-term protection exposure (`life_cover_day`)

Use the issue and status ledger together with covered-life event evidence to establish exposure. Count evidenced coverage of the living insured person whether or not claim work occurred, under the declared stratum and day convention.

- Selected flow: In-force single-life level term protection policy-day equivalent
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_exposure`
- Sources: `aviva-life-plan-terms`; `aviva-life-plan-servicing`

### Process: Handle death or accelerated terminal-illness claims (`claims`)

#### Inputs

##### Product flows

###### Insurer-procured treating consultant report (`consultant_report`)

Record a completed treating consultant report when requested and purchased by the insurer for one case. Use supplier evidence to distinguish a report from a separately supplied examination and avoid double counting.

- Selected flow: Insurer-procured treating consultant report service for a life claim
- Flow property / unit: Number of items / item
- Amount rule: Attributed received reports per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_reports`
- Sources: `aviva-life-plan-terms`; `aviva-life-plan-claims`

### Process: Provide attributable insurer operating resources (`support`)

#### Inputs

##### Product flows

###### Purchased office grid electricity (`office_electricity`)

Attribute actual purchased electricity for insurer workplaces and their equipment. Separate procurement attributes from physical kWh and reconcile purchased power, local generation and electricity already included by suppliers.

- Selected flow: UK grid electricity supplied to insurer workplaces
- Flow property / unit: Energy / kWh
- Amount rule: Attributed metered electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_electricity`
- Sources: `aviva-operations-reporting`

###### Purchased workplace natural gas (`office_gas`)

Include only reconciled natural gas use of workplaces that serve in-scope insurer work. Use actual supplier energy records or documented metered-volume conversion. Do not add internal heat as another purchased input.

- Selected flow: Natural gas supplied to insurer workplaces
- Flow property / unit: Energy / kWh
- Amount rule: Attributed supplier-recorded fuel energy per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_gas`
- Sources: `aviva-operations-reporting`

###### Purchased workplace tap water (`office_water`)

Include actual metered or supplier-recorded tap-water intake for the in-scope workplace share. Treat wastewater as a separate measured or evidenced exchange.

- Selected flow: Tap water supplied to insurer workplaces
- Flow property / unit: Volume / m3
- Amount rule: Attributed recorded tap water per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_water`
- Sources: `aviva-operations-reporting`

For each collected setting, add separate rows for material observed suppliers or physical exchanges outside these examples. Check hosting and telecommunications records, equipment stock and retirement, office materials and treatment records, and combustion emissions if there is on-site fuel use. Treat acquisitions, emissions and wastes as distinct exchanges and reconcile double counting against the selected background boundaries.

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocation_trace` | Trace jointly recorded work to the insurer's underwriting, servicing and claims queues by case, policy or documented workload identifier. Assign a rejected, withdrawn or pending application to the requested eligible stratum when known. Use evidenced queue effort to attribute unresolved mixed application work and report the residual. Use the reporting period as the activity basis and include work incurred even where the output policy never starts or has since closed. | aviva-life-plan-terms; aviva-life-plan-claims; aviva-direct-distribution |
| `allocation_shared` | Subdivide where possible. For each remaining shared pool, use a causal measured driver such as metered IT energy or measured workload use for IT, and recorded occupancy or handling time for supported workplace use. Validate that the denominator covers all comparable uses of the pool, including services outside the stratum. Report quantities, shares, unexplained residuals and sensitivity to uncertain workload shares. | aviva-operations-reporting |
| `allocation_claims` | Charge all actual insurer claims workload to the supported strata by linked work or evidenced handling effort. Do not use benefit payout, paid-claim counts, premium or aggregate acceptance rates as shares of resource use. Retain the observable backlog, late reports and prior-cover casework. | aviva-life-plan-terms; aviva-life-plan-claims; aviva-life-claims-observed |
| `allocation_no_financial_credits` | Keep payment administration in the insurer's delivery work. Benefit cash, premiums, refunds, the insured amount, reserves and investments carry no co-product credit or allocation denominator. Identify intermediation and other distinct group services at the functional handoff and reconcile shared service or supplier burdens once. | aviva-life-plan-terms; aviva-direct-distribution |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_exposure | administer | life_cover_day | issued schedule, effective policy status history and verified covered-life event records | pseudonymous policy key; product edition and channel; one life flag; cover amount, currency and effective term; status effective intervals; amendments, lapses and reinstatements; death event with source and timing precision; claim acceptance date; effective contractual end and cause, including terminal-illness acceleration; administrative close date; recorded and effective times of corrections | Check death evidence against the insured-life link and record its date or time at the available precision. Keep the accepted-claim date, contractual end and administrative close distinct from exposure cutoff. Apply exposure_total to the dated interval ledger. For date-only events use a documented contractual or record convention only where it establishes the relevant boundary. Preserve any fraction that cannot be verified as unresolved. | item | effective event, reconcile monthly and at period close | opening book, transactions in period, closing book and corrections | eligible insurer book | per reference flow | versioned status ledger, verified event provenance and precision, contract date convention and opening-to-closing interval reconciliation |
| cp_intake | underwrite | underwriting workload | application queue and issuance ledger | pseudonymous application key; requested stratum; activity timestamp; handler or system effort; disposition; resulting policy key if issued | Join intake and work logs, retain every disposition, distinguish underwriting from introduction, and reconcile booked work to case logs by activity date. | case and recorded work minutes | event, reconcile monthly | opening work in progress to closing work in progress, by activity date | insurer underwriting queues and contracted tasks | per reference flow | event ledger and issue to policy reconciliation |
| cp_service | administer | policy maintenance and closure workload | servicing and status event ledger | pseudonymous policy key; task and date; work time; premium administration event; change, expiry, lapse, cancellation or other exit | Join online, phone and back office events and trace effective status separately from task time. Aggregate work by activity date and qualifying policy stratum. | task and recorded work minutes | event, reconcile monthly | reporting period and opening or closing unresolved tasks | insurer servicing queues and contracted tasks | per reference flow | unique transaction identifiers, status history and workload reconciliation |
| cp_claims | claims | case workload and outcome mix | claim register, task logs and decision or settlement log | pseudonymous case and policy keys; event, notification, decision and activity dates; death or terminal illness; work time; state, outcome, reopening and backlog flags | Join claim intake, verification, decision, payment processing and closure activities to the stratum documented for the event under assessment. For disputed coverage, use the documented case assignment for work only and retain unresolved links separately. Keep all dispositions and work performed after the insured person's death or effective coverage end, by actual activity date. Reconcile opening cases, new and reopened cases, closed cases and ending backlog. | case and recorded work minutes | event, reconcile monthly and at period close | work date in reporting period, with original cover/event dates and later backlog updates retained across periods | insurer claims queues and contracted tasks | per reference flow | de-duplicated case histories and dated workload, opening/closing and late-report reconciliation |
| cp_exam | underwrite | underwriting_exam | supplier completed-order register | application key; examination type; delivery date; supplier boundary; delivered count | Join fulfilled insurer commissions to the underwriting queue. Reconcile reports and tests included by the examination supplier. | item | each completed order | reporting period by service delivery date | insurer-procured examinations | per reference flow | fulfilled order, invoice and case link |
| cp_reports | claims | consultant_report | supplier report receipt log | claim key; report type; receipt date; supplier boundary; delivered count | Join reports received through claims to their order and case, including unsettled cases, and exclude duplicate invoice lines and copies of the same report. | item | receipt | reporting period by service receipt date | insurer-procured treating consultant reports | per reference flow | matching request, receipt and case link |
| cp_electricity | support | office_electricity | meter and utility or landlord records | site and meter; reading interval; imported kWh; included uses; attribution activity | Reconcile meter and billing periods to supported tasks. Match dedicated circuits first and allocate shared use from evidenced work or occupancy. | kWh | meter and bill interval | reporting period | insurer delivery sites | per reference flow | meter or supplier records, coverage and allocation ledger |
| cp_gas | support | office_gas | meter and gas supplier records | site and meter; interval; gas kWh or metered volume and supplier conversion; included uses; attribution activity | Use reconciled supplier energy or convert metered volume using the stated supplier basis, then apportion qualifying use. | kWh | meter and bill interval | reporting period | insurer delivery sites actually using natural gas | per reference flow | supplier bill, consumption basis and allocation ledger |
| cp_water | support | office_water | meter, water supplier or landlord records | site and meter; interval; tap water volume; included uses; attribution activity | Reconcile measured water quantities and assign site shares based on observed users or eligible activities. | m3 | meter and bill interval | reporting period | insurer delivery sites receiving tap water | per reference flow | meter or supplier records and allocation ledger |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `exposure_total` | life_cover_day | D is the sum of evidenced fractions over distinct policy-day records in the same period and stratum. The numerator of each fraction is eligible contract time while the insured person is alive, bounded by the earlier of evidenced death and effective contractual cover end. A pending or rejected claim and later administrative closure cannot extend exposure past evidenced death. Divide proved eligible time by the actual length of that UK local day. Clip to the observation period and use non-overlapping intervals that include their start and exclude their end. Reconcile duplicate or conflicting history before summing, preserve gaps, and split reclassified time once at the evidenced change. For death known only by date, count earlier eligible time supported by records, leave any unresolved fraction on that date unassigned, and exclude later dates. For less precise or conflicting event evidence, count only the verified portions and flag affected D as incomplete when the uncertainty changes exposure. Do not impute midnight, a full or half day, or numerical bounds without supporting evidence. A distinct policy has its own interval. | cp_exposure | D covered policy-day equivalents | aviva-life-plan-terms |
| `period_normalization` | foreground inventory | For each actual input or elementary exchange, sum directly traced quantities and the quantity of each shared pool times its eligible activity share. Use positive, reconciled D for the same stratum and period to normalize that attributable total. Retain observed workload and report the numerator and denominator coverage even when uncertain cutoff evidence prevents a complete per-day point estimate. | cp_exposure; cp_intake; cp_service; cp_claims; cp_exam; cp_reports; cp_electricity; cp_gas; cp_water | each exchange amount per reference flow | aviva-operations-reporting |
| `claims_workload` | claims | Report case counts by trigger and state and retain workload performed in the period. For observed workload intensity, divide dated claims work minutes by positive, reconciled D for the same period and stratum. For the claims share of insurer handling, divide claims minutes by the sum of underwriting, servicing and claims handling minutes when those records provide comparable and complete measures of effort. Reconcile opening pending plus new and reopened cases with closures and ending pending. Claim workload intensity is a period descriptor; it does not estimate the probability of a claim or lifetime workload. | cp_intake; cp_service; cp_claims; cp_exposure | workload minutes per reference flow, unique case/status totals and observed claims handling share | aviva-life-plan-terms; aviva-life-plan-claims; aviva-life-claims-observed |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_exposure | reference and denominator | Audit the policy status, evidence of death and contractual cover end separately against the versioned schedule and linked event records. Keep prior values, correction source, recorded date and retroactive effective date. Rebuild affected intervals, strata and period denominators with a versioned reconciliation, keeping claims work tied to its actual activity dates. Retain unresolved portions and disclose when they prevent a complete result. | authorized pseudonymized versioned interval ledger, contract records, event provenance and correction reconciliation |
| dq_casework | application, servicing and claims workloads | Report source coverage, duplicate resolution and unresolved joins. Preserve all case outcomes and pre-period claim events with in-period work. Disclose activity shifts and closing backlog, and test representativeness across observed periods if work is sparse or materially lags cover. | complete queue extracts, work logs, backlog bridge, activity-to-stratum crosswalk and period comparison |
| dq_resource | applied quantities and suppliers | Use site physical records and functional supplier records. Document time, geography, driver and non-overlap, with residual or missing shares. An unverified exchange stays unresolved, while a supported absence may be zero. | protected meter, invoice, usage, asset and waste records plus allocation ledger |
| dq_privacy | data handling | Export qualifying aggregate descriptors and activity totals. Keep policy, medical and claimant identifiers and case records in access-controlled source systems. | documented aggregation, provenance and access controls |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_product` | Check the issuing entity, channel, one insured life, individually underwritten level term, terms edition, benefit, duration, single terminal payment and excluded add-ons against the issue and status evidence. Require a declared cover stratum before normalization. | aviva-life-plan-terms; aviva-life-plan-direct; aviva-direct-distribution |
| `validate_exposure` | Reconcile covered policy-day fractions and positive D against the effective contract, the sole covered life's verified event timing and the reporting cutoffs. Reject any exposure after evidenced death or an earlier effective contractual end, duplicate or conflicting intervals, and unverified reinstatement. For living-person terminal-illness acceleration verify the documented effective cover end separately from diagnosis, notice and administrative processing. Check unresolved timing and retroactive corrections against historical records and require a complete cutoff basis for a complete period point estimate. | aviva-life-plan-terms; aviva-life-plan-servicing; aviva-life-plan-claims |
| `validate_workload` | Reconcile intake and servicing work and the full claims backlog bridge. Detect selection by successful issue, paid claim, or case closure. Preserve the unpaid, denied, reopened and unresolved casework, true observed zero with complete records, and unknown amounts when coverage is incomplete. | aviva-life-plan-terms; aviva-life-plan-claims; aviva-life-claims-observed |
| `validate_resources` | Verify physical quantities and actual denominators, supplier boundaries and shared-pool totals. Require material pathways and unresolved gaps to be documented. Reject pooled published claims or corporate consumption as stratum inputs and financial transfers as physical inventory or environmental offsets. | aviva-operations-reporting; aviva-life-claims-observed |
| `validate_use` | Use the per-day result within the declared cover and operating stratum. Require separate equivalence evidence for comparisons or time extrapolation and publish no verified Tiangong reference product identity until a matching service record is established. | unsd-cpc3-life; aviva-life-plan-terms |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Observed-period attributional insurer-delivery inventory per equivalent day of covered single-life level term protection |
| downstream_use | Insurance operations inventory for the declared term, benefit and workload stratum |
| allowed_use | Operations modelling with matched product conditions, channel, observed-period workload and stated upstream coverage |
| excluded_use | Price, insured value or payout proxy, lifetime or forecast claim modelling without evidence, all-life-insurance generalization, financed-emissions or reinsurance accounting, loss or health benefits |
| required_metadata | Terms edition, underwriting and product strata, insurer and channel, date convention, contractual-end and actual exposure cutoff method with timing precision and correction policy, D, activities and outcomes including end backlog, included facilities and services, and approved reference product identity for linked export |
| required_quality_disclosure | Source record coverage, actual versus estimated quantities, unmatched cases, activity lag, shared allocation drivers, unverified identities and gaps, sensitivity and other limits to comparison |
| update_trigger | Change in product terms or coverage status convention, provider or channel split, underlying reporting period or workload, suppliers or allocation, or verified flow identity |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-life | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 384, subclass 71311](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=384) | Life underwriting boundary, broader individual/group and protection/savings scope, and accidental-death exclusion |
| aviva-life-plan-terms | standard | [Aviva Life Insurance Plan Policy Conditions, DA03011 05/2023, pp. 1–4 and 6](https://static.aviva.io/content/dam/document-library/adviser/individualprotection/da03011c.pdf) | Schedule, level cover, benefit and terminal-illness terms, protection closure, changes, claims proof, premium and cancellation administration |
| aviva-life-plan-direct | extension_guidance | [Aviva Life Insurance Plan UK direct product page, Important documents and Life insurance FAQs](https://www.aviva.co.uk/insurance/life-products/life-insurance/) | Direct route, single-life selection, individual assessment and possible medical examination, no savings, treatment of non-contractual wellbeing services |
| aviva-direct-distribution | standard | [Aviva About our services and costs, GN14004 10/2026, sections 1–5 and provider names](https://static.aviva.io/content/dam/document-library/adviser/general/gn14004c.pdf) | Legal entities and distinct sale, underwriting, commission and shared customer-contact functions |
| aviva-life-plan-servicing | extension_guidance | [Aviva Managing your life insurance policy, Update your details, Change or review your cover and Thinking of leaving us](https://www.aviva.co.uk/help-and-support/managing-your-policy/life-insurance/) | Servicing routes, changes and cancellation workflow |
| aviva-life-plan-claims | extension_guidance | [Aviva Contact us about your life insurance, Manage your policy or make a claim](https://www.aviva.co.uk/help-and-support/life-cover-and-protection/life-insurance/) | Death and terminal-illness notice inputs, online and phone initiation, insurer service channels |
| aviva-life-claims-observed | dataset | [Aviva Paying out when you need it, Life cover claims and footnote 1, 2025 claims](https://www.aviva.co.uk/insurance/life-products/life-insurance/knowledge-centre/paying-out-when-you-need-it/) | Real claims and unfavorable outcomes across a broader portfolio. No term/single-life/channel denominator, rate or default imported. |
| aviva-operations-reporting | handbook | [Aviva plc Reporting Criteria 2025, pp. 4, 6–8, operational data sources and scope](https://static.aviva.io/content/dam/aviva-corporate/documents/investors/pdfs/reports/2025/reporting-criteria-2025.pdf) | Actual environmental data record types and reporting boundaries. Group consumption is not an insurer stratum quantity. |
