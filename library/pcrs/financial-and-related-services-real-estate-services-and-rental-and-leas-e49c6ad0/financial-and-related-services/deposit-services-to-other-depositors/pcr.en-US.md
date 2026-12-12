---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.deposit-services-to-other-depositors
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Digital easy-access deposit account service for individual depositors

## 1. Scope and Applicability

This PCR covers continuing operation by the deposit-taking bank of an existing, funded, sole-holder, non-business, GBP easy-access savings account in the United Kingdom. The representative route is the Marcus Online Savings Account provided by Goldman Sachs International Bank (GSIB). The route uses web or app access and electronic transfers with a verified, same-holder UK personal current account. Cover months with and without customer-initiated transfers if the service was delivered. Cash, paper cheques, paper correspondence, card/ATM activity, branch operations, and transfers to other savings products are outside this route. Bank terms permit some non-electronic exceptions; eligibility depends on actual account, channel and service records for the period. Apply this PCR to another provider only with equivalent terms, service evidence and system boundaries. [Sources: `gsib-marcus-terms-2026`, `gsib-marcus-account-records`, `boe-pra-deposit-takers`]

UNSD CPC 3.0 explanatory notes put demand, notice and term deposits, account administration, certain cheque services, transfers between accounts and customer documents in class 7112 (p. 381). Subclass 71122 (p. 382) covers those services for depositors other than corporate and institutional depositors. The adjacent 71121 covers large business and institutional customers including governments and directs deposits of individuals to 71122. Classify by the account holder, use and deposit contract, regardless of app branding or channel. The mapped scope is narrower than CPC 3.0 subclass 71122. Exclusions at p. 382 include customer currency and coin handling (85400) and collection of negotiable instruments on a collection basis or assigned receivables (85912). Loans, managed investment funds, securities custody, e-money wallets and stand-alone payment or clearing products are outside the PCR. A wallet provider's safeguarding account at a bank does not establish that each wallet customer holds an individual deposit at that bank. [Sources: `unsd-cpc3-notes-7112`, `unsd-cpc3-table-7112`, `fca-e-money-safeguarding`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.deposit-services-to-other-depositors |
| classification_refs | CPC 3.0 71122, narrower association |
| covered_products | Continuing digital GBP easy-access savings deposit account administration for one individual non-business holder at a UK deposit-taking bank |
| excluded_products | Business or institutional accounts, joint accounts, current accounts, notice or term deposits, tax-wrapped accounts, cash/cheque/card/branch routes, lending, managed funds, e-money wallets, stand-alone transfer and clearing services |
| representative_product | One accepted operating month of a sole-holder GSIB Marcus Online Savings Account on the verified linked-current-account transfer route |
| production_route | Existing funded account → continuous ledger and access operation → actual servicing and linked-account transfers when applicable → reconciled month with customer-facing readout and delivery evidence |
| market_state | Operating bank deposit with a closed, verified service month under the applicable account terms |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver continuing account keeping, digital access to the balance and transaction history, and the ability to submit permitted linked-account transfer instructions |
| How much | One qualifying existing account for one complete closed calendar month |
| How well | Contract-defined access and servicing, reconciled ledger and customer-facing history, recorded outcomes or status for instructions, and evidence that the output was available to the holder |
| How long or cycle | From local midnight on the first day of the month up to, but excluding, local midnight on the first day of the next month, using the Europe/London time zone |
| reference_flow_link | `accepted_account_month` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered individual digital easy-access deposit account month |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Legal deposit taker, applicable agreement and jurisdiction, sole individual non-business holder and GBP product type, opening eligibility and linked-account status, full month and time zone, digital and transfer channel scope, activity and incident profile, annual-statement due status, customer-output checks, resource period and provider boundaries |

Count only a month with no opening, closing, product conversion or account-level suspension out of service. The bank must verify the entire service period and account status, closing ledger reconciliation, holder access to the balance and history, customer-visible outcomes or statuses for instructions where applicable, and delivery of any statement due in the period. Retain measured availability, outage and recovery, and acceptance against documented service requirements. A complete history and availability record is required even with zero customer-initiated activity. Download or login by the customer is unnecessary if the bank verifies delivery to the account. The monthly modelling cutoff is separate from the contractual annual statement and the product's interest-posting cycle. [Sources: `gsib-marcus-terms-2026`, `gsib-marcus-account-records`, `gsib-marcus-product`]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `same_service_month` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one output for each accepted account and full calendar month. Count each pair once. Keep partial, closed-out or failed account-months separate. |
| `same_resource_period` | operating inventory | Physical property applicable to each exchange | Declared row unit | Match resource readings, service logs and denominator to the same period and resource pool. Disclose the allocation from a larger facility or supplier period using observed coverage. Unreconciled periods require review. |
| `monetary_records_only` | account ledger and bank financial reports | Monetary control fields | GBP where amounts are used | Reconcile opening and closing ledger positions using posted transfers, interest and adjustments. Principal, balance, interest, cash value, fees, bank revenue and statistical measures of intermediation are control or reporting fields outside the physical inventory. Their amounts provide no physical quantities or allocation weights. |
| `service_driver_units` | shared systems and clearing records | Relevant observed driver | Declared activity unit | Record the unit and definition of each driver. A transfer value, instruction count, CPU hour or storage capacity alone provides no physical energy or emission quantity. Reconcile observed drivers to measured or provider-verified exchange totals. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An existing funded eligible account and verified personal linked current account at period start, with balance, prior status and installed serving systems documented |
| starting_condition_role | foreground_start |
| product_classification_scope | The deposit taker's qualifying ongoing digital account month within a subset of CPC 3.0 71122 |
| recursive_input_rule | Carry relevant period inventory of upstream purchased services once. Use opening ledger state for financial reconciliation without importing prior account months as inputs. |
| upstream_dataset_requirement | Obtain inventories for actual electricity supply, serving assets and material purchased hosting, communications and transfer clearing. Match supplier scope, period, location and unit. Disclose unavailable or overlapping links. |
| disclosure | Declare bank and contracted operations, jurisdictions and measured sites, service period, cohorts, channel and activity limits, asset scope, measured availability, supplier boundaries and exclusions |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_operation` | full service month | Include bank ledger availability, authentication, storage, backup, security and ongoing account support. Include actual transaction checks, bank-side postings, daily balance and interest processing, reversals, reconciliations, incident recovery and customer-facing history or statements due during the period. Retain planned and unplanned service interruptions. Opening, onboarding and final closure are separate services. | gsib-marcus-terms-2026, gsib-marcus-account-records |
| `boundary_channels` | qualifying route and service period | Screen terms, account channel flags, exceptions, bank activity and vendor records for cash, paper cheque, card/ATM, branch, printed delivery and transfers to other savings products. Segregate those routes and their resources. If channel or material resource separation is unresolved, withhold the route-specific result. Supplier contracts and interface records must establish whether any external clearing is used. Carry the verified upstream share of the material clearing actually serving this deposit route. The linked account's general operation, unrelated payment services and independently supplied clearing outputs are separate products. | unsd-cpc3-notes-7112, gsib-marcus-terms-2026 |
| `boundary_real_resources` | operator and providers | Include traceable workplace and server site energy, hosting/network service, served asset shares and material physical exchanges supporting the period, including standby and redundancy. Screen fuel, cooling, refrigerant losses, equipment replacement, water, waste and any material back-office printing or work travel attributable to the digital service. Add separate records for each actual attributable flow consistent with the selected route. Require affirmative evidence for absence and disclose upstream gaps. |  |
| `boundary_funds` | financial perimeter | Treat balances and transfers as ledger state or financial activity. Exclude acquisition or use of funds by savers, loans, investments and other downstream financed activities, the customer's general-purpose devices and access network, and the linked bank's independent service. Keep provider-side digital serving and communications needed for delivery. | unsd-cpc3-notes-7112, fca-e-money-safeguarding |

## 6. Process Inventory Structure

One foreground inventory comprises the applicable operations below. The flow cards identify candidate atomic exchanges. Check actual electricity supply and provider configurations and retain the identity and conditions of every additional exchange. Record any verified elementary release by species and receiving compartment. Upstream utility emissions stay with their upstream supply unless the bank generates or releases them directly. Missing evidence for a material exchange leaves the inventory incomplete.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| platform | Operate available deposit platform | required | Ongoing core ledger, access, data retention, backup and security serving the eligible cohort | foreground_production | per reference flow |
| posting | Process and reconcile deposit activity | required | Period ledger and interest operations always; electronic transfers, rejects and returns when recorded | foreground_production | per reference flow |
| delivery | Serve holder access and complete the month | required | Customer-visible balance, history and incident support, statement when due, and verification of delivered month | foreground_production | per reference flow |

### Process: Operate available deposit platform (`platform`)

#### Inputs

##### Product flows

###### Operator site grid electricity (`platform_electricity`)

Use interval meters for bank-operated digital infrastructure and its attributable support load. Record actual supply geography and voltage. Preserve standby and redundant capacity in the assigned pool.

- Selected flow: Grid-supplied alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Allocated measured platform electricity.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_platform_power`
- Sources:

###### Hosted virtual compute service (`hosted_compute`)

Conditional on recorded purchased virtual compute. Retain the contracted compute configuration and provider interval, do not re-enter power already included in its inventory. Record purchased storage and data transmission separately if outside that provider service boundary.

- Selected flow: Hosted virtual CPU service
- Flow property / unit: Time / h
- Amount rule: Allocated provider-recorded virtual CPU hours for the declared configuration.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hosted_compute`
- Sources:

#### Outputs

##### Waste flows

###### Retired server sent to treatment (`retired_server`)

Conditional on actual attributable server retirement and waste dispatch. Use a settlement or handoff record and mass evidence for the specific server waste stream, including and flag if treatment is already in an upstream asset dataset.

- Selected flow: Discarded compute server
- Flow property / unit: Mass / kg
- Amount rule: Attributed measured mass of the server waste dispatched.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_server_waste`
- Sources:

### Process: Process and reconcile deposit activity (`posting`)

#### Inputs

##### Product flows

###### Purchased linked-account transfer clearing (`transfer_clearing`)

Conditional on purchased clearing used for this route. Validate each provider's service unit and count only accepted units recorded under its scope. Use separate data for any distinct payment interface that provides a material service.

- Selected flow: Electronic bank transfer clearing service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Allocated provider-recorded clearing items for eligible linked-account instructions.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_clearing`
- Sources: `gsib-marcus-terms-2026`

### Process: Serve holder access and complete the month (`delivery`)

#### Inputs

##### Product flows

###### Account servicing workplace electricity (`delivery_electricity`)

Use disjoint meters or a reconciled allocation of the serving workplace and any bank-operated digital delivery power outside the platform pool. Include exception support attributable to otherwise eligible service months.

- Selected flow: Grid-supplied alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Allocated measured electricity for holder delivery and support.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_delivery_power`
- Sources:

#### Outputs

##### Product flows

###### Delivered and verified account month (`accepted_account_month`)

Release the service output after reconciling the closed month and verifying the holder-facing balance and history, applicable instruction outcomes, availability records and any annual statement due.

- Selected flow: Delivered individual digital easy-access deposit account month
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_account_month`
- Sources: `gsib-marcus-terms-2026`, `gsib-marcus-account-records`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_separate` | resource pools and provider services | Submeter or directly trace dedicated activity first. Keep hosting, clearing, platform and service centre scopes distinct and reconcile them to source totals. Include serving asset manufacture and disposal only once using measured capacity use over evidenced service life and matching supplier boundaries. |  |
| `allocation_capacity` | continuing capacity and shared resources | Split idle and availability pools from event-driven work where evidence supports it. For comparable persistent account loads, use the supported cohort’s serviced account-days as a share of total serviced account-days in the comparable resource pool. Include other served account types and partial months in the full pool whenever they draw the same capacity. Where reserved capacity differs, use measured reserved resource shares, such as storage occupancy over time, including recovery capacity. Allocate event work by measured compute time or handling time, and clearing by provider-verified units of equivalent service; include retries, rejections and recoveries in the workload where attributable. Validate that the chosen driver tracks the resource and keep rejected or out-of-scope output and resource shares visible. |  |
| `allocation_output` | complete months and financial entries | For a declared cohort, divide the attributed physical exchange total for the cohort's accepted accounts and work, including their attributable overhead and remediation, by the count of accepted account-months. Disclose excluded workload shares with their physical totals. An unresolved material common pool or empty accepted denominator leaves the result unavailable. Deposit balances, deposits and withdrawals, interest and revenue do not form physical co-products or allocation keys. Separately identified clearing and other independently supplied services retain independent product boundaries. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_platform_power | platform | platform_electricity | Meter and workload capacity logs | Site, meter, start and end readings, supply attributes, downtime or standby, scope and workloads | Match overlapping readings and hosting boundaries to month, reconcile standby and shared facility pools | kWh | Interval readings and monthly close | Same closed calendar month, with measured linkage for any broader meter period | Bank-operated digital infrastructure and allocated support | per reference flow | Meter reconciliation, capacity split and overlap check |
| cp_hosted_compute | platform | hosted_compute | Supplier usage and configuration report | Provider facility scope, service configuration, workload key, available and used compute, units, inclusions | Reconcile supplier totals and contract boundary to operator work and separately modelled utility pools | h | Continuous usage and monthly close | Closed month with site coverage and attributable idle share | Actual hosting sites and contracted service boundary | per reference flow | Supplier report, resource units, boundary match and inventory lineage |
| cp_server_waste | platform | retired_server | Asset retirement and waste records | Asset type, dispatch date, measured mass, destination, service pool, upstream disposal scope | Trace actual dispatch and service share to asset register and treatment record | kg | Per dispatch and monthly reconciliation | Closed month | Facilities holding serving assets and verified treatment handoff | per reference flow | Matched dispatch and treatment receipt with allocation basis |
| cp_clearing | posting | transfer_clearing | Provider reconciliation and transfer event records | Service identifier, event reference, channel, status, time, provider unit, reversal and period link | Join bank instructions and provider events. Deduplicate statuses, retain retries as actual work, and reconcile cross-period handoffs | item | Per event and monthly close | Closed month for service use, with traceable cross-period exceptions | Deposit institution’s actual provider and interface scope | per reference flow | Provider reconciliation, route evidence and contractual scope |
| cp_delivery_power | delivery | delivery_electricity | Serving site meter and work logs | Meter, interval, delivery workload, channel, locations, platform overlap, outages | Reconcile eligible delivery resource share using meters and work records. Separate workload from separately metered platform electricity | kWh | Interval data and monthly close | Closed month with measured linkage for any broader meter period | Bank workplaces and delivery systems serving the cohort | per reference flow | Meter, time records and overlap audit |
| cp_account_month | delivery | accepted_account_month | Linked eligibility, ledger, delivery, incident and statement records | Pseudonymous account-month key, holder and product flags, linked-account status, opening/closing states, posted dates and statuses, access evidence, interruptions, statement schedule and delivery | Freeze dated scope and verify closed reconciled ledger and availability of customer outputs under documented period acceptance criteria. Match issued annual statements only when due, except documented exceptions requiring resolution | item | Daily or event logs and monthly close | Entire Europe/London month, with cutoff checks on either side | Eligible bank cohort and all actual serving sites/providers | per reference flow | Signed or controlled period close, traceable holder-facing comparison, data minimisation and explicit rejected claims |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `monthly_output_count` | accepted_account_month | Deduplicate qualifying account-month keys after full-period eligibility and delivery checks. Retain completed count and distinct excluded sums. | cp_account_month | Accepted account-month count | gsib-marcus-terms-2026, gsib-marcus-account-records |
| `ledger_control` | posting | Closing posted balance = opening posted balance + posted inbound principal − posted outbound principal + posted interest + signed adjustments. Reverse using the original event link. Monitor in-flight items separately. Match bank-side work to its operation interval and the ledger posting to its posting date. | Ledger snapshots, posting and reconciliation records | Reconciled customer-facing ledger and documented exceptions | gsib-marcus-terms-2026 |
| `pool_assignment` | operating inventory | For each coherent measured pool, sum dedicated exchanges and shared period exchanges multiplied by evidenced eligible shares. Divide by the accepted account-month count for that cohort and period. Document the full population and each applied driver. | Meter and supplier quantities, scope and driver totals, accepted account-month count | Quantity of each exchange per reference flow |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `cohort_closure` | all processes | Join work records and denominators by cutoffs, registry snapshots and stable pseudonymous keys. Reconcile transfers in transit, returns, anomalies and exceptional non-digital routes. | Cohort selection reasons, ledger closure, interface records and exception register |
| `resource_coverage` | each resource pool | Trace each material exchange and its overlap checks, preserve source units and disclose coverage, meter gaps, supplier uncertainty, pooling and split assumptions. Treat an unexplained missing activity as unknown. | Site and vendor inventory, physical ledger, boundary reconciliation, gap report |
| `availability_quality` | delivered output | Use versioned terms and actual digital access, incident/recovery, output and annual statement records. Record degraded periods and criteria used to accept or exclude them. Protect customer identifiers and financial detail by controlled inspection and aggregated inventory release. | Terms revision, service logs and closure evidence |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_identity` | product scope | Require deposit contract and provider, sole non-business account, eligible product and same-holder linked route. Reject managed funds, a wallet balance, business or institutional deposits and mixed periods with unresolved channel activity. | unsd-cpc3-notes-7112, boe-pra-deposit-takers, gsib-marcus-terms-2026, fca-e-money-safeguarding |
| `validate_delivery` | account-month denominator | Require exact opening and closing timestamps, eligible state across the month and balance/history available to the holder. Reconcile applicable instructions and verify statements due and incident closure or recorded acceptance. Reject duplicate pairs, incomplete periods and unverified service delivery. An evidenced zero-transaction month can qualify. | gsib-marcus-terms-2026, gsib-marcus-account-records |
| `validate_physical` | inventory and allocation | Trace matter and energy to physical records and procured services to contracted identifiable outputs. Verify resource and supplier period, complete allocation, non-overlap, and upstream versus foreground. Block use of financial amounts as inventory exchanges or weights and reject any asserted complete inventory with unresolved material gaps. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset once a method and concrete inventory have passed the applicable review |
| downstream_use | Period-matched LCA modelling of delivered individual digital easy-access savings account services for a comparable bank route |
| allowed_use | Declared bank/region, platform and provider scopes, account mix, activity, time and quality, with substantiated comparability |
| excluded_use | Account origination, closing or lifetime; other account types and channels; per currency or per payment claims; wallet and clearing output; managed assets or financed impacts |
| required_metadata | Reference qualifiers, terms version, clock and covered month, eligible and accepted cohort counts, provider boundaries and allocation drivers |
| required_quality_disclosure | Service incidents, availability, incomplete periods, resource coverage, allocation and supplier uncertainty, exclusions and unresolved data |
| update_trigger | Changed account terms, product or channel, shared infrastructure, charging or clearing contract, geography, cohort mix or acceptance rules |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-7112 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 381–382](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=381) | Parent class 7112, individual versus business/institutional subclass boundary and exclusions |
| unsd-cpc3-table-7112 | official_guidance | [UNSD CPC Version 3.0 Structure and Explanatory Notes, 23 October 2026, CPC3!A3427:D3429](https://unsdsna.azure-api.net/files/pages/cpc/CPC_Ver3_Exp_Notes_2026-10-23_for_Website.xlsx) | Cross-check of parent, adjacent subclass and 71122 notes |
| gsib-marcus-terms-2026 | standard | [Goldman Sachs International Bank, Marcus Account Terms and Conditions, May 2026, Part 1 §§1–5, 19 and Part 2 Online Savings Account §§1–5](https://www.marcus.co.uk/content/dam/mosaic/savings/pdf/Marcus_Terms_and_Conditions_MIAAA_2.0.pdf) | Legal provider, deposit route, transfer channels and exceptions, continued digital delivery and annual statements |
| gsib-marcus-account-records | handbook | [Marcus by Goldman Sachs, Opening an account, account statement and history help](https://www.marcus.co.uk/uk/en/public-site/help/opening-an-account) | Customer-visible annual statement and downloadable transaction history |
| gsib-marcus-product | standard | [Marcus by Goldman Sachs, Online Savings Account summary](https://www.marcus.co.uk/uk/en/savings/online-savings-account) | Easy-access deposit service and posting cycle |
| boe-pra-deposit-takers | official_guidance | [Bank of England, PRA list of UK-incorporated banks authorised to accept deposits, GSIB 124659](https://www.bankofengland.co.uk/prudential-regulation/authorisations/which-firms-does-the-pra-regulate) | Verification of the legal deposit-taking entity |
| fca-e-money-safeguarding | official_guidance | [FCA, Safeguarding requirements for payment and e-money institutions](https://www.fca.org.uk/firms/emi-payment-institutions-safeguarding-requirements) | Safeguarded funds for payments and e-money as a distinct activity |

The classification and public product sources establish applicability and customer-service steps. The numerical inventory and service assurance require actual bank and supplier records.
