---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.individual-pension-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Individual pension services

## 1. Scope and Applicability

This PCR covers Aviva Life & Pensions UK Limited's direct provision of a single-life, level immediate retirement pension annuity to an individual using an accepted one-time application of that individual's existing Aviva pension savings, with no pension commencement lump sum. Income is due monthly in arrears during the covered life, with no guaranteed payment period or continuing survivor income. Use the provider's issued policy terms and payment history for the study cohort. Separately identify any value-protection or other lump-sum benefit and separate the workload for that feature. Where a material separate benefit cannot be isolated, the policy belongs outside the comparable cohort. [Sources: `fos-drn3672400`, `unsd-cpc3-pension`]

Financial Ombudsman decision DRN-3672400 records that an individual held Aviva pension savings and returned the selection without a commencement lump sum, and that Aviva put the annuity into payment in April 2020 (p. 1). The decision describes the single-life, level, monthly-in-arrears quotation without a guarantee period and the individual's actual monthly rather than annual income basis (p. 2; see also p. 4). Unaccepted quotations, hypothetical annual payments, and an earlier rate table are different terms. The decision establishes an actual service route. To construct an inventory, confirm the exact issued terms, funding and first eligible full service interval with contemporaneous policy and ledger records. The decision alone supplies neither the detailed payment schedule and death provisions nor activity amounts or rates for modelling. [Source: `fos-drn3672400`]

The applicable category concerns the supplier underwriting regular income to an individual. Separate individual pension accumulation and discretionary drawdown, group retirement schemes, life coverage paying on death or maturity, stand-alone pension fund management or administration, portfolio management, trusts, advice and brokerage. Provider work to establish and service its own annuity remains in scope where those functions are required for the delivered income. Aviva's general servicing materials identify live service channels and tasks; the records for the study period establish which tasks and terms applied historically. [Sources: `unsd-cpc3-pension`, `aviva-annuity-servicing`, `fos-drn3672400`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.individual-pension-services |
| classification_refs | CPC 3.0 71312, narrower scope for individual pension annuity underwriting and regular income service |
| covered_products | Direct individual single-life level immediate pension income from one application of existing Aviva pension savings, with monthly payment in arrears, no commencement lump sum, no guarantee period and no continuing survivor income |
| excluded_products | Group pensions, stand-alone pension savings, drawdown, death or maturity protection, joint-life or escalating annuities, separately provided pension fund management and administration, financial advice and brokerage |
| representative_product | One completed contractual monthly pension income service interval for one eligible annuitant |
| production_route | Confirm election and funding, issue the annuity, service the policy and reconcile arrears payments, and process cessation and cases attributable to the annuity |
| market_state | Issued, funded direct retirement income service with evidenced full monthly intervals |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Aviva's underwritten monthly life-contingent retirement income service to one eligible individual |
| How much | One completed full contractual monthly income service interval on one issued eligible policy |
| How well | Verify issued terms and continuous eligibility through the full interval, with the corresponding arrears installment settled and reconciled as of the declared evidence cutoff |
| How long or cycle | One full contractual monthly interval assigned by its scheduled close to the declared reporting period |
| reference_flow_link | `annuity_month` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed individual immediate pension annuity service month |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Issuing legal entity and product cohort; issued terms version and funding route; single covered life and level gross income; no commencement lump sum, guarantee period or continuing survivor income; any separately accounted benefit; monthly arrears convention, currency and delivery channel; reporting period, time convention and evidence cutoff; interval eligibility and settlement criteria; observed issue, routine and closure workload mix; delivery and supplier geography |

The formal export unit is `Item(s)`. A currency amount, asset balance, policy in force at month-end, bank instruction or number of bank posting lines is insufficient to establish the reference service.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `eligible_months` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each unique eligible full policy interval once using cp_month and count_intervals. Use the scheduled interval close, while retaining the actual settlement date for reconciliation. |
| `physical_units` | environmental inventory | Measured physical property or documented operational service unit | Source unit or justified conversion | Retain documented physical or operational units for exchanges. Keep funding, payout, withholding and fee totals in the reconciliation ledger. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The individual's existing Aviva pension funding is available for the selected annuity and the relevant Aviva annuity function receives the retirement income election. |
| starting_condition_role | foreground_start |
| product_classification_scope | Aviva's own direct underwriting and operation of the defined in-payment individual pension annuity |
| recursive_input_rule | Trace necessary bought support to its actual delivered function and supplier boundary. Treat the opening and outgoing funds as financial ledger events. |
| upstream_dataset_requirement | Cover attributable operations and support including actual electricity supply, computing equipment, hosting, communication media, purchased execution services and waste treatment where material. |
| disclosure | Report the operational perimeter, period, cohort, functions and supplier handoffs, excluded financial activities, coverage gaps, phase workload and allocation. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_issue` | Include attributable in-period Aviva work on options specific to the cohort, acceptance, funding reconciliation, contractual checks, issuance and first payroll setup. Record the interface to the existing savings ledger; separate prior accumulation, investment, account servicing and any independent recommendation. Count only delivered intervals under count_intervals. | fos-drn3672400; unsd-cpc3-pension |
| `boundary_service` | Include actual annuity payroll, authorization, settlement reconciliation, policy and payee maintenance, provider communications, and correction work. For banking, distinguish the provider's instruction and reconciliation, its contracted execution service where material, and unrelated recipient banking and use of income. | fos-drn3672400; aviva-annuity-servicing |
| `boundary_close` | Use the contractual date and status to end eligibility. Include attributable provider work on death notices, entitlement checks, final arrears, overpayment and cessation, and policy-specific disputes. Track the date of death or effective cessation separately from notification, work, decision and financial settlement. Attribute work by its actual date, including earlier events handled this period and pending or reopened cases with work. Separately record the work for any death-contingent protection. | aviva-annuity-servicing; fos-drn3672400 |
| `boundary_finance` | Keep applied savings, actuarial reserves, investment returns, pension income, tax withholding, refunds and fees as financial descriptors. Include attributable labour and physical or purchased resources for their processing. Exclude investee and other financed activities, the recipient's use of funds and stand-alone asset management. | fos-drn3672400; unsd-cpc3-pension; ghgp-product |
| `boundary_support` | Screen premises and remote service work, owned equipment and its end of life, bought digital capacity, carrier and paper services, utilities, travel, cooling, water and wastes. Record each actual material exchange separately with supply and disposition evidence. Reconcile supplier packages against owned work, electricity and hardware before linking upstream datasets. | aviva-annuity-servicing; ghgp-product |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| issue | Verify election and funding and establish annuity | conditional | Attributable application, eligibility, funding or issue work occurred in the reporting period | foreground_production | per reference flow |
| payment | Maintain annuity and process scheduled arrears | required | Include reported eligible policy intervals and attributable maintenance, execution and exception workload | foreground_production | per reference flow |
| closure | Process status changes ending entitlement and related cases | conditional | Eligible annuity cessation, final arrears, recovery or dispute work occurred in the reporting period | foreground_production | per reference flow |
| support | Supply attributable service operations | required | Account for actual workplace and supplier resources serving the reported functions | foreground_production | per reference flow |

### Process: Verify election and funding and establish annuity (`issue`)

Use cp_issue for provider acceptance and settlement of the funding interface, including eligible-route attempts and exceptions. Record the actual starting and funding events without counting an application, offer or funding posting as a delivered service interval.

### Process: Maintain annuity and process scheduled arrears (`payment`)

#### Inputs

##### Product flows

###### Contracted transfer execution (`payment_execution`)

Include attributable external payment execution purchased for the annuity where observed and material. Count supplier-recorded executed transfers at the agreed boundary, including identifiable retries where the execution service was delivered. The fixed reference of one complete service interval remains independent of the number of execution messages and transfers.

- Selected flow: Contracted bank transfer execution for annuity payments
- Flow property / unit: Number of items / item
- Amount rule: Attributed supplier-recorded executed transfers per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_execution`
- Sources: `ghgp-product`

#### Outputs

##### Product flows

###### Completed individual pension income interval (`annuity_month`)

Reconcile the issued policy, dated interval status and arrears posting to establish one eligible completed full interval.

- Selected flow: Completed individual immediate pension annuity service month
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_month`
- Sources: `fos-drn3672400`; `unsd-cpc3-pension`

### Process: Process status changes ending entitlement and related cases (`closure`)

Use cp_closure for effective cessation, final reconciliation, corrections and claim or dispute work retained by the provider. Count service only where cp_month establishes a completed eligible interval. Retain separately disclosed partial or unresolved cycles and their workload.

### Process: Supply attributable service operations (`support`)

#### Inputs

##### Product flows

###### Purchased workplace electricity (`office_electricity`)

Include metered or supplier-recorded electricity for attributable provider work and owned systems where used. Document the site and load boundary and leave electricity included in a bought service within that service.

- Selected flow: Grid electricity delivered to provider workplaces
- Flow property / unit: Energy / kWh
- Amount rule: Attributed purchased grid electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_electricity`
- Sources: `ghgp-product`

###### Purchased compute hosting (`hosted_compute`)

Include the provider's attributable contracted compute activity where the supplier records virtual CPU usage. Identify region, period, and what facilities, energy or equipment the supplier includes.

- Selected flow: Hosted virtual CPU computing for annuity service
- Flow property / unit: Compute usage / vCPU-hour
- Amount rule: Attributed metered hosted compute usage per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hosting`
- Sources: `ghgp-product`

###### Office copying paper (`office_paper`)

Include attributable paper withdrawn for the covered work where used. Use mass or convert actual sheet counts using verified sheet area and grammage.

- Selected flow: Office copying paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed paper consumption per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper`
- Sources: `aviva-annuity-servicing`; `ghgp-product`

#### Outputs

##### Waste flows

###### Collected office wastepaper (`waste_paper`)

Include actual separately collected office wastepaper attributable to covered work where observed. Link its destination and treatment, including any contracted secure destruction.

- Selected flow: Separately collected office wastepaper
- Flow property / unit: Mass / kg
- Amount rule: Attributed wastepaper delivered for documented treatment per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste_paper`
- Sources: `ghgp-product`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocate_direct` | Separate functions by legal operator, phase, site, meter, system or purchase contract. Assign traceable activity directly and reconcile the service split with the savings function, executing bank or other supplier. Separate any work for a distinct value-protection or other benefit. | fos-drn3672400; ghgp-product |
| `allocate_phases` | Allocate each shared pool using the measured driver for that phase, such as handling time for issue and exceptions, comparable transactions for uniform scheduled batch operations, billed usage for hosting, and evidenced occupancy or metered load for facilities. Use eligible activity over all activities served by that pool in the same period. Attribute equipment supply and end of life using the documented working-life service share. Retain uncovered residual, driver coverage and material sensitivity. Rates, financial values and assets do not supply causal drivers. | ghgp-product |
| `allocate_period` | Retain attributable issue, routine and closure activity actually performed in the reporting period, including relevant unsuccessful attempts and prior-interval repairs. Report the phase mix and resource shares. Split each shared case or system only with supporting evidence and count each workload once. A period with only startup or closure work and no positive D has separate disclosed workload and no per-interval result. No assumed lifetime amortization is used. | fos-drn3672400; aviva-annuity-servicing; ghgp-product |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_month | payment | annuity_month | Approved issue schedule, policy status, payroll and settlement ledgers | Pseudonymous policy and interval keys; issued terms version; effective dates and timestamps; funding and benefit flags; schedule start and close; status and death or cessation effective date; expected and actual installment, settlement and correction keys; evidence cutoff | Match issued terms and status history to the interval and payroll, reconcile gross due to net and withholding and to the settled posting, and log stubs, returns, reversals and unresolved cases separately. | item | Each due cycle and period close | Declared period by interval close, with preceding status evidence and evidence cutoff declared | Annuitant cohort and responsible provider systems | per reference flow | Versioned terms, dated eligibility evidence and reconciled payroll and settlement register |
| cp_issue | issue | Issue workload | Application, funding and setup logs | Pseudonymous case and policy keys; selected terms; single funding event and accepted basis; timestamps, milestones, attempts and task minutes | Match election to funding and issue records. Keep offered terms separate and count actual task activity in the reporting period. | task minute | Per event and period close | Declared activity period | Responsible provider and contracted functions | per reference flow | Versioned election, funding and setup records |
| cp_service | payment | Routine payroll and maintenance workload | Servicing history and batch control reports | Policy and batch keys; execution and reconciliation timestamps; updates, worker time, batch volumes and rework | Match service work to the stated cohort. Isolate routine work and separately trace returns, exceptions, and cross-period rework. | task minute or comparable batch operation count | Per event and period close | Declared activity period | Responsible maintenance and payroll functions | per reference flow | Matched logs, batch control and tasks |
| cp_closure | closure | Cessation and dispute workload | Status, entitlement and case records | Pseudonymous case and policy keys; effective event and notice dates; actual task, work date and minutes; ongoing, closed or reopened status; final arrears or recovery link; separate benefit flags | Verify effective termination with the original terms and status evidence. Match actual in-period work to responsible function and cases. Reconcile opening cases, new or reopened cases, closures and ending cases. | task minute | Per event and period close | Declared activity period, retaining earlier effective events and evidence cutoff | Provider servicing and documented contracted functions | per reference flow | Dated effective record, task evidence and case reconciliation |
| cp_execution | payment | payment_execution | Payment order and supplier execution register | Order and execution keys, supplier, delivery geography, date and execution status; cohort share and included service scope | Reconcile actual execution records by supplier and reporting period. Verify whether reversals and retries incurred separate execution work. | item | Each run and period close | Declared activity period | Actual execution provider | per reference flow | Matched supplier run and service evidence |
| cp_electricity | support | office_electricity | Site meter and supplier records | Meter, site, billing interval, kWh, covered loads and allocation driver | Align recorded site consumption with the reporting period and applied allocation. Exclude electricity already included in a bought service. | kWh | Meter or billing period | Declared activity period | Actual provider workplace and owned systems | per reference flow | Meter and supply evidence and allocation record |
| cp_hosting | support | hosted_compute | Hosting contract and resource usage records | Workload tag, region, period, vCPU-hours, included service scope and attribution | Reconcile actual billed usage to the service. Record included hardware, facility energy and responsibility. | vCPU-hour | Meter or billing period | Declared activity period | Actual hosting region | per reference flow | Matched supplier contract and usage log |
| cp_paper | support | office_paper | Paper withdrawal and issue records | Site, period, paper mass or sheets, dimensions and grammage; allocation driver | Use recorded consumption and document any mass conversion. Distinguish inventory withdrawals and purchases. | kg | Each withdrawal or inventory reconciliation | Declared activity period | Actual use sites | per reference flow | Traceable stock records and conversion evidence |
| cp_waste_paper | support | waste_paper | Weighing or waste collection record | Site, date, wastepaper mass, treatment and allocation evidence | Reconcile recorded load and documented disposition. Trace any lag between generation and collection. | kg | Per collection and period reconciliation | Declared activity period and reported lag | Actual collection site | per reference flow | Dated collection and treatment documentation |

### Calculation Rules

| rule_id | applies_to | formula_or_rule | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_intervals` | annuity_month | D is the count of distinct eligible policy and contractual interval keys whose scheduled full monthly interval closes in the reporting period. Confirm continuous in-force entitlement over the full interval and the arrears payment settled and reconciled by the evidence cutoff. Apply the issued terms at death or other effective cessation. No opening or final stub, unsupported interval, quote, survivor payment, duplicate, reversed-only or still-unresolved payment completes the reference. If a later verified remittance or reversal changes completeness, revise the affected period with a recorded evidence version. Report split or combined settlement lines against their original intervals. | cp_month; cp_closure | D completed eligible service intervals | fos-drn3672400; aviva-annuity-servicing |
| `normalize_period` | foreground inventory | For each observed exchange, sum directly assigned quantities and each shared pool quantity times its evidenced eligible fraction. Divide that sum by positive reconciled D for the same cohort and reporting period. Preserve the numerator unit and disclose the timing of late settlement and earlier-period casework. Keep unassigned shares and incomplete records visible. A zero denominator or a material unresolved denominator or resource gap blocks a complete result. | cp_month; cp_issue; cp_service; cp_closure; cp_execution; cp_electricity; cp_hosting; cp_paper; cp_waste_paper | Exchange quantities per reference flow | ghgp-product |

### Data Quality Requirements

| requirement_id | applies_to | requirement | evidence |
| --- | --- | --- | --- |
| `quality_contract` | Cohort and denominator | Preserve dated terms, eligibility, exact interval keys, due and settlement reconciliation, documentary cutoff, qualification of any separate benefit and versioned corrections. Use pseudonymous keys and avoid disclosing personal data. | Matched original issue, policy status and settled payroll evidence |
| `quality_operations` | Numerators and allocation | Reconcile all declared sites, functions and supplier boundaries against the reporting period. Document phase and driver coverage, geography, missing material flows, uncertainty and evidence-backed treatment of gaps. | Source and allocation ledger, mapped supplier boundaries, work and resource reconciliation |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_contract` | Confirm the same historical issued annuity configuration, funding route and provider-recipient relationship across records. Reject quotes and product brochures as substitutes for issued policy and observed service evidence. | fos-drn3672400; unsd-cpc3-pension |
| `validate_month` | Reconcile unique full intervals, actual arrears settlement and dated eligibility with the two cutoffs. Exclude stubs, duplicate payment events and intervals without verified entitlement or completion. Explain pending cases, corrections and the balance between due and settled intervals. | fos-drn3672400; aviva-annuity-servicing |
| `validate_boundary` | Check coverage of actual issue, payment maintenance and termination activity, associated material utilities and supplier work, and absence of overlap at savings, execution, other-benefit and asset management boundaries. Verify any reference and inventory exchange identities used in a linked dataset. | unsd-cpc3-pension; aviva-annuity-servicing; ghgp-product |
| `validate_comparison` | Limit comparisons to equivalent benefit terms, reporting periods and evidence coverage, operative phase mix, comparable servicing channels and aligned environmental scope. Record verified exclusions and material data gaps. | ghgp-product |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Period service life-cycle inventory for one completed full contractual individual annuity month |
| downstream_use | Verified operational and upstream environmental inputs to a study of the defined delivered service |
| allowed_use | Period-specific service modelling and comparison of equivalently qualified services with reconciled activities and boundaries |
| excluded_use | Lifetime annuity projection, retirement or rate advice, financed emissions, pension savings management, and death-benefit or group product comparison |
| required_metadata | Cohort, terms, phase mix, funded opening, service and evidence periods, D, site and supplier scope, upstream links and exclusions |
| required_quality_disclosure | Timing, settlement and cutoff conventions, source coverage, unmatched records, remaining gaps, driver shares and sensitivity |
| update_trigger | Change to issued terms, provider or supplier boundaries, calculation inputs or material eligibility, settlement or resource evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| fos-drn3672400 | official_guidance | [Financial Ombudsman Service decision DRN-3672400, pp. 1–2 and 4](https://www.financial-ombudsman.org.uk/decision/DRN-3672400.pdf) | Historical individual application, actual start of payment in April 2020, selected route and distinction from other quoted terms. No inventory quantities or operative policy schedule. |
| unsd-cpc3-pension | standard | [UNSD CPC version 3.0 explanatory notes, 30 June 2025, printed pp. 384–385](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Individual annuity category and adjacent/excluded services. |
| aviva-annuity-servicing | handbook | [Aviva, Manage your annuity policy, service forms and Useful information](https://www.aviva.co.uk/help-and-support/managing-your-policy/retirement/annuities/) | Provider servicing channels, policy amendments, notifications of death and payout administration context. Original terms and provider logs govern the historical period. |
| ghgp-product | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Attribution, system-boundary documentation, data collection and allocation principles. |
