---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.bookkeeping-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Outsourced month-end ledger posting and bank reconciliation

## 1. Scope and Applicability

This PCR covers a standalone, recurring electronic bookkeeping service purchased from a provider for one legal entity, one agreed electronic ledger and one monthly accounting period. The customer supplies transaction details and supporting records, access to the ledger and bank statements, and decisions needed to resolve exceptions. The provider checks the records, classifies and posts in-scope transactions, reconciles the agreed bank accounts against their statements, records actual corrections or approved timing items, and hands over the updated register and reconciliation evidence for customer acceptance. Start with an established ledger and a traceable opening balance. [Sources: `unsd-cpc3-bookkeeping`, `intuit-monthly-bookkeeping`, `intuit-bank-reconcile`]

The provider's reconciliation and the customer's acceptance are service completion checks. Independent financial audit or other assurance, separate compilation or review of financial statements, bookkeeping for tax returns, tax filing, payroll calculation or payroll ledgers, execution of payments or transfers, collections, general management bundles, initial setup and separately commissioned historical cleanup are outside this scope. Recording an already-executed payment or transfer as an agreed business transaction is in scope. A larger contract may supply records for this PCR only if the bookkeeping output is independently specified and accepted and its resource use can be separated from the other services. [Sources: `unsd-cpc3-bookkeeping`, `intuit-monthly-bookkeeping`, `fidelis-service-agreement`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.bookkeeping-services |
| classification_refs | CPC 3.0 82222, narrower |
| covered_products | Recurring standalone outsourced electronic posting and bank reconciliation for one entity, one ledger and one monthly accounting period |
| excluded_products | Independent audit or assurance, financial-statement compilation or review, tax-return bookkeeping and filing, payroll, payment execution, collections, general management bundles, setup and separate historical cleanup |
| representative_product | Accepted electronic month-end transaction register with evidence of reconciliation for the agreed bank accounts |
| production_route | Receive records and opening position → classify and post → reconcile and resolve exceptions → deliver and obtain acceptance |
| market_state | Completed outsourced service with the accepted electronic ledger version and linked reconciliation evidence delivered |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one reconciled electronic month-end bookkeeping close |
| How much | One accepted and delivered close for one legal entity, one ledger and one monthly accounting period |
| How well | All in-scope records accounted for, bank reconciliations signed off against source statements, every residual timing item or other permitted exception supported and dispositioned under the agreed criteria, delivered version identified |
| How long or cycle | One declared monthly accounting period and its actual service activity through the later of acceptance and first agreed electronic delivery completion |
| reference_flow_link | `accepted_month_end_close` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted monthly electronic ledger posting and bank reconciliation service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | pseudonymous legal entity and ledger IDs, ledger platform and work mode, period start and end and ledger currency, in-scope transaction types and unique source transaction count with counting rule, agreed bank account count and statement coverage, starting ledger and opening-balance status, agreed acceptance and exception criteria, actual adjustment and exception status, rework and completion dates, accepted delivery version and sign-off, provider and customer activity split, work and hosting locations and supplier coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `close_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each accepted and delivered entity–ledger–period key once using cp_close. Drafts, exports, accounts, individual postings, rework and rejected closes add no output. A corrected version supersedes the prior version for the same key. |
| `transaction_count` | comparison and workload evidence | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each distinct in-scope source transaction once under the declared rule for feeds and manual records. Keep transaction count, posted line count, bank account count, exception count and labor hours separate. |
| `electricity_units` | work_electricity | Energy | kWh | Record attributable measured electricity in kWh. When the selected upstream dataset uses MJ, convert kWh × 3.6 and retain the same service denominator. |
| `hosting_basis` | hosted_ledger_service | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Use a provider-inventory unit for one tenant service over one declared calendar month, with actual tenant activity and coverage reconciled. A billed seat, workspace login, data volume or fee on its own does not measure the embodied or operating inventory. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Established electronic ledger, traceable opening balances, agreed statement coverage and customer-supplied records or bank feed for the current period |
| starting_condition_role | foreground_start |
| product_classification_scope | Standalone recurring electronic posting and reconciliation, through acceptance and first agreed delivery for one monthly ledger close |
| recursive_input_rule | Earlier ledger versions and opening balances are starting records. Keep prior-period bookkeeping outside the current service, trace any brought-forward burdens required by a wider study to their own inventory, and count current-period corrections belonging to the current close once. |
| upstream_dataset_requirement | Verified electricity by supply region and type, device manufacturing and applicable hosting, network, support and additional resource inventories, each matched to the actual usage and declared upstream boundary |
| disclosure | Actual service activity window, posting and reconciliation workload, acceptance and delivery, shared resource allocation, provider and customer responsibilities, hosting coverage, cutoffs and missing data |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_operations` | Include receipt, validation and import of supplied records, classification and posting, matching against bank statements, exception queries, authorised corrections, repeated checks, handover and the agreed customer acceptance work. Attach attributable work to the target accounting period even when performed in a later calendar month, through the later recorded acceptance or first agreed delivery endpoint. Earlier source-document generation and later ledger use or retention fall outside the boundary. | `intuit-monthly-bookkeeping` `intuit-bank-reconcile` `fidelis-service-agreement` |
| `boundary_products` | Keep standalone posting and reconciliation separate from other contract services. Bank statements, transaction amounts, settlements, payroll payments, service fees and wages enter solely as evidence or monetary records. | `unsd-cpc3-bookkeeping` `intuit-monthly-bookkeeping` |
| `boundary_resources` | Include attributable office and home-work electricity, devices, hosted operation and relevant network use and direct supporting activity, covering provider work and customer work integral to this close. Record additional actual utilities, travel, consumables, wastes and direct releases as separate atomic exchanges where applicable, with documented significance and exclusions. Supplier-covered electricity and device or network inventories enter once. | `itu-ict-lca-2024` `ghgp-product-standard` |

## 6. Process Inventory Structure

Track intake, posting, reconciliation, correction and acceptance with task and version records within one foreground close process. Transfers between these steps and the supporting statements, register copies and exception records are internal or evidence artifacts. Screen each premises, device and supplier boundary. A foreground direct elementary release requires a specific measured or otherwise evidenced exchange and receiving compartment.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| monthly_close | Post transactions and reconcile the monthly electronic ledger | required | Record actual intake, posting, reconciliation, exception handling, delivery and acceptance for the specified close | foreground_production | per declared reference flow |

### Process: Post transactions and reconcile the monthly electronic ledger (`monthly_close`)

#### Inputs

##### Product flows

###### Work electricity (`work_electricity`)

Attributable electricity for endpoint use, lighting, electrical climate control and office support for the included activities. Retain separate measured-device and premises components and reconcile any nested meters. Use a separate row for each distinct electricity supply when sites or supplies differ.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable electricity per declared reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `itu-ict-lca-2024`

###### Laptop manufacture share (`laptop_share`)

Conditional on actual laptop use. Link the identified model's production inventory and enter only its attributable manufacturing share. Model other actual device types separately and account for operating electricity under work_electricity.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable fraction of one laptop manufacturing inventory per declared reference flow from cp_asset.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_asset`
- Sources: `itu-ict-lca-2024`

###### Hosted ledger application (`hosted_ledger_service`)

Conditional on actual use of an external hosted ledger application. Include the attributable share of the identified tenant service, with provider resource coverage verified for processing, storage, backups and data center overhead within the service activity window. For a self-hosted route, itemize the actual on-site equipment and operation instead.

- Selected flow: Hosted electronic ledger application service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable fraction of the declared tenant-month inventory per declared reference flow from cp_host.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_host`
- Sources: `itu-ict-lca-2024`

###### External internet access (`access_service`)

Conditional on actual access network use outside the coverage of the hosted ledger and foreground equipment inventories. Link the device-to-provider access segment to supplier inventory using its documented activity basis. The example time unit applies to an access-time-based inventory. For a supplier inventory on a different verified basis, use the matching unit and demonstrate the link.

- Selected flow: Internet access service
- Flow property / unit: Access time / h
- Amount rule: Attributable access hours per declared reference flow from cp_access.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_access`
- Sources: `itu-ict-lca-2024`

#### Outputs

##### Product flows

###### Accepted monthly close (`accepted_month_end_close`)

The output is the completed service evidenced by the delivered, accepted register version with linked bank reconciliations, adjustments and exception dispositions. Multiple account reports, copies or versions do not create additional outputs.

- Selected flow: Accepted monthly electronic ledger posting and bank reconciliation service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per declared reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_close`
- Sources: `intuit-monthly-bookkeeping` `intuit-bank-reconcile` `fidelis-service-agreement`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocation_shared_work` | Prefer direct metering or subdivision by task, service and premises. For shared electricity, first subtract verified directly metered loads inside the same meter boundary. Allocate the remaining measured resources only among users of that resource in the same site and interval, using a demonstrated driver such as measured workstation load and engagement time, or occupied seat-hours for shared lighting. Labor hours can represent a resource driver only when occupancy or use records support the relationship. Record idle and unassigned shares and reconcile to the meter total. | `ghgp-product-standard` `itu-ict-lca-2024` |
| `allocation_asset` | Use a persistent asset ledger across all services and reporting periods. Attribute laptop manufacture using logged device activity and an evidenced total service activity over its useful life, or distribute an evidenced manufacturing share already assigned to the observation interval using that interval's total activity. Track prior, current and remaining shares. If using a forecast lifetime, disclose assumptions, test sensitivity and reconcile to updated lifetime or retirement records. Never restart the lifecycle denominator for a new month or assign more than one full inventory per asset. | `ghgp-product-standard` `itu-ict-lca-2024` |
| `allocation_host_network` | Prefer the provider's metered tenant inventory. Otherwise use matching-period physical activity and total resource-pool records for each material component, such as compute activity for computing and capacity-time for storage. Allocate access network inventory on a verified time or traffic basis. Disclose shared overhead and uncertainty. Reconcile supplier scopes and allocate each underlying inventory once, including overlap with an upstream service or customer-side device inventory. | `itu-ict-lca-2024` `ghgp-product-standard` |
| `allocation_close` | Assign queries, rejected attempts and rework linked to an accepted close to its key. Count an ultimately rejected key as zero accepted outputs and disclose its resource use separately. If pooling genuinely shared work across comparable closes, retain the effort attributable to failed jobs in the shared pool and explain the allocation without counting that share again. Distinct tax, payroll, audit, payment and financial-statement outputs remain separate. Report inseparable bundles as outside applicability. | `ghgp-product-standard` `unsd-cpc3-bookkeeping` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_close | monthly_close | accepted_month_end_close | Linked scope, posting and acceptance records | entity and ledger keys, period and currency, requested scope, source transactions and posting IDs, opening balances, account statements and reconciled balances, timing and exception identifiers and dispositions, adjustments and approvals, version history, rework, sign-off and delivery timestamps | Cross-check the delivered version against scope, ledger and statements. Retain restricted source evidence and expose traceable pseudonymous keys or summaries. Count one unique accepted delivered key. | item | each close, with actual resubmissions | from receipt through the later of acceptance and first agreed delivery completion | customer and supplier roles | per declared reference flow | approved and delivered version, reconciliation evidence for every agreed account, disposition and rework records |
| cp_electricity | monthly_close | work_electricity | Meter and work ledger | site and interval, supply and voltage, meter hierarchy and kWh, measured endpoint loads, occupancy, task key and use hours, standby and unassigned loads, supplier coverage | Read interval meters or integrate measured, state-specific endpoint power over recorded operating time. Reconcile direct and shared resource use to the same underlying interval and source records. | kWh | each affected meter or task interval | actual service intervals, including close work outside calendar month-end | provider premises and integral customer-side work sites | per declared reference flow | meter evidence, task and occupancy logs, coverage and reconciliation checks |
| cp_asset | monthly_close | laptop_share | Device activity and asset ledger | asset ID and model, production inventory, task and total use hours, lifetime evidence, observation-interval share, prior and remaining allocations | Match task activity and the selected equipment inventory to the same asset. Use a supported lifetime activity denominator, or a previously evidenced interval share and same-interval use total. Maintain the cumulative ledger. | item | each device and usage interval | includes all actual close work and reconciles across asset life | provider and integral customer work sites | per declared reference flow | asset register, comparable production dataset, cumulative share reconciliation |
| cp_host | monthly_close | hosted_ledger_service | Supplier scope, tenant activity and resource records | tenant ID, dates, processing activity, storage capacity-time and backups, region, total pool activity, data-center overhead, supplier inventory unit and coverage | Match actual tenant usage and component allocation to the reported resource pool and time window, then attribute the provider tenant-month inventory to the target close. Reconcile use spanning several resource months to the one accounting-period key. | item | each affected supplier service interval | actual hosting attributable through the later recorded endpoint | declared hosting provider and region | per declared reference flow | provider inventory and scope, usage and allocation records, data-gap disclosure |
| cp_access | monthly_close | access_service | Access activity and supplier coverage records | access route and technology, dates, usage hours or measured traffic, geography and supplier inventory basis, separate host and on-site coverage | Match actual usage to the supplier inventory basis. Use elapsed attributable access time for the time-based row and reconcile overlapping sessions. Record missing provider information explicitly. | h | each affected access interval | actual usage through the later recorded endpoint | provider or customer access segments outside other inventories | per declared reference flow | access activity records, supplier boundary, unit reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `electricity_attribution` | work_electricity | Add directly metered activity and allocated shared electricity over the included intervals. Shared kWh equals residual meter kWh multiplied by close driver divided by total driver for that resource, site and interval. Where integrating measured device loads, calculate kWh as watts × elapsed hours ÷ 1000 and reconcile against any covering meter. | cp_electricity, time logs, meter hierarchy | attributable kWh per declared reference flow | `itu-ict-lca-2024` `ghgp-product-standard` |
| `asset_attribution` | laptop_share | Divide logged task-use hours by evidenced lifetime use hours. If using a supported interval share, multiply that share by close use hours divided by total use hours of that same device and interval. Sum allocated fractions by matching device inventory, without exceeding one lifetime share per device. | cp_asset, lifetime or interval records | attributable laptop item fraction per declared reference flow | `itu-ict-lca-2024` `ghgp-product-standard` |
| `supplier_attribution` | hosted_ledger_service, access_service | Match supplier activity by resource component and interval, reconcile the tenant and provider coverage, and assign the attributable tenant service fraction or access activity to the close. When component shares differ, preserve the supplier's component breakdown rather than applying one unsupported fraction. | cp_host, cp_access, supplier scope and activity records | attributed supplier exchange amount per declared reference flow | `itu-ict-lca-2024` |
| `close_normalization` | all inventory rows | Attribute actual exchanges to the specified accepted close. Where reporting a group of comparable closes, divide each attributed exchange total by the positive count of unique accepted and delivered keys after grouping by equivalent stated scope. | cp_close, attributable inventory totals, scope and workload records | exchange amount per declared reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_completion` | accepted_month_end_close | Preserve lineage from source records and authorised adjustments to the actual accepted and delivered output. Reconcile reported differences to evidenced timing items or approved adjustments under the agreed criteria. Record actual exceptions, resolution and rework, or confirm their absence from records. | cp_close, signed or otherwise recorded acceptance, statement and ledger trace |
| `quality_comparability` | accepted_month_end_close | Compare only closes with equivalent account-period coverage, posting and reconciliation scope, workload and complexity, starting data condition, acceptance criteria and infrastructure coverage. Report actual quantities and exception workload along with limitations. | cp_close, scope and work records, supplier coverage |
| `quality_resources` | all inventory rows | Check temporal, geographic and technological fit. Track omissions, unexplained or zero denominators, incomplete supplier boundaries and lack of measurements as gaps with sensitivity where feasible. Treat verified absence separately from unknown activity. | cp_electricity, cp_asset, cp_host, cp_access and documented completeness reconciliation |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_service_scope` | Require an identifiable standalone deliverable with one entity, one ledger and one monthly period. Reject a fee-only record, payment execution, payroll, financial-statement preparation, tax services and inseparable broader work as the declared output. | `unsd-cpc3-bookkeeping` `intuit-monthly-bookkeeping` |
| `validate_acceptance` | Require 1 item linked to accepted_month_end_close and verify the accepted version matches the delivered version. Check source-to-posting trace, all agreed statements and account reconciliations, authorization and disposition of actual exceptions, adjustment lineage and rework completeness. Do not count a close with unexplained discrepancies outside agreed acceptance criteria. Reject duplicate keys or double-counted revisions. | `intuit-bank-reconcile` `fidelis-service-agreement` |
| `validate_resource_match` | Match resource amounts, allocation drivers and denominators by site, asset or supplier and actual interval before rolling up to the accounting period. Check shares, nested meter boundaries and supplier overlap. Flag incompatible or missing units, unsupported lifetime or hosting shares and data gaps. Do not claim a complete life-cycle inventory with unresolved material gaps. | `ghgp-product-standard` `itu-ict-lca-2024` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Outsourced electronic bookkeeping service inventory |
| downstream_use | Background service input under a declared purchasing or service-production scenario |
| allowed_use | Model a comparable standalone outsourced monthly posting and reconciliation service with equivalent scope, workload, acceptance criteria and infrastructure coverage |
| excluded_use | All bookkeeping or management service bundles, audit and assurance, payroll, preparation of financial statements, expenditure-based footprinting, client ledger audit or tax compliance claims |
| required_metadata | All reference qualifiers, provider and customer coverage, time window, tracked output version and local units, scope and allocation records |
| required_quality_disclosure | Missing supplier, measured or upstream information, exclusions, exceptions and rework coverage, allocation sensitivity, remaining comparability limits |
| update_trigger | Changes to ledger, accounting scope, customer responsibility, location, platform, hosting, material workload or acceptance criteria |

## 11. Data Sources

| source_id | type | reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-bookkeeping | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 412, subclasses 82210, 82221, 82222 and 82223. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=412 | Classification of recording and classifying business transactions and distinction from audit, financial-statement preparation, tax-return bookkeeping and payroll. No environmental quantities. |
| intuit-monthly-bookkeeping | handbook | Intuit QuickBooks, Learn about the Intuit Experts bookkeeping service, sections on Full Service bookkeeping and customer responsibilities. https://quickbooks.intuit.com/learn-support/en-us/help-article/new-subscriptions/learn-quickbooks-live-bookkeeping-service/L5lZiwlRS_US_en_US | Real recurring electronic provider workflow and customer-supplied records, including boundaries with cleanup, payment, tax and payroll. One provider example. |
| intuit-bank-reconcile | handbook | Intuit QuickBooks, Learn the reconcile workflow in QuickBooks Online, workflow and next steps. https://quickbooks.intuit.com/learn-support/en-us/help-article/reconciliation-reports/learn-reconcile-workflow-quickbooks/L8ZibUuVE_US_en_US | Statement matching, opening and ending balances, timing items, adjustments and correction of prior reconciliation. Product-specific example, no required platform or automatic matching. |
| fidelis-service-agreement | literature | Fidelis Insurance Holdings and Shelf Holdco II, Inter-Group Services Agreement, 20 December 2022, Exhibit 10.9, Technical Accounting service schedule, pp. 47–49. https://www.sec.gov/Archives/edgar/data/1636639/000119312523164477/d377320dex109.htm | Actual provider and recipient duties for reconciliations, explanations of exceptions and sign-off. A broader accounting contract that supports the workflow, without establishing scope equivalence. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Boundary, collection and subdivision before allocation, with physical relationships and documented allocation. A greenhouse-gas inventory method, without sector coefficients. |
| itu-ict-lca-2024 | standard | ITU-T L.1410 (11/2024), clauses 7.2.3.5 and 7.3.3.9 and Annex E. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT service boundaries, device and network use, data centers and supplier allocation. No default workload, energy, lifetime or hosting factor for bookkeeping. |
