---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.deposit-services-to-business-and-institutional-depositors
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Analyzed demand-deposit account service for local government institutions

## 1. Scope and Applicability

This PCR covers a commercial deposit-taking institution holding funds on demand for a state or local public institution, maintaining the institution's operating checking account, and closing a full monthly cycle with an account analysis that reconciles charges and balance-based earnings credit. The covered service includes ordinary ledger maintenance, standing access and account controls, essential balance and statement reporting, and the provider's review and correction of the account analysis. The customer is the public depositor. The provider is the institution that owes the deposit and performs or procures the account operations.

CPC 3.0 class 7112 includes demand, notice and term deposits, account administration, and checking services. Subclass 71121 covers large businesses and institutional customers, including governments. This PCR covers only the analyzed state or local government demand-deposit route. Household deposits, savings and term deposits, central-bank services, lending and separately assessed overdraft credit, investment pools and sweeps into securities, brokerage, currency handling and safe custody of valuables are outside this method. The bank's basic ledger posting of funds received or withdrawn remains within the account boundary. Separately supplied ACH or wire initiation and clearing, lockbox or merchant services, formal bill collection, optional reconciliation and premium reporting are separate activities even when billed together. The depositor's payroll, purchasing, public services and use of funds lie outside the provider gate. Source `unsd-cpc3-71121`.

The Texas Comptroller documented Chase Bank maintaining Clear Creek ISD checking accounts under a compensating-balance agreement effective September 1, 1999, initially through August 31, 2001 and extended through August 31, 2003. The bank analyzed and settled charges monthly against an earnings credit. Exhibits 6-5 and 6-6 distinguish the deposit arrangement from investment sweeps and optional services. Exhibit 6-7 assumes a USD 2 million average balance and calculates a TexPool opportunity-cost difference. Those figures cannot establish a single account's collected balance, invoiced fee, or physical inventory. Source `texas-clear-creek-deposits-2003`.

The Orange County Comptroller’s FY2024 annual investment report confirms Wells Fargo’s agreement for banking services started July 1, 2019 and was extended through June 30, 2025. It reports actual transaction and checking accounts and distinguishes ordinary account analysis and statements from lockbox services, investment sweeps and electronic funds transfers. Source `orange-fy2024-depository`.

The delivered example `county-eft-jul24` uses one Orange County, Florida, Office of the Comptroller billing account in the Wells Fargo July 2024 client analysis, Attachment A, printed bank folios 23–24 of 89. One account-maintenance charge of USD 6.00 appears at quantity one. The balance and analysis summaries show a USD 43,365.12 average collected and investable balance, a 2.50% earnings credit rate, a USD 91.82 earnings allowance, USD 225.78 in analyzed charges, zero fee-based charges and USD 133.96 due. Across the bundled statement, USD 225.78 minus USD 91.82 equals USD 133.96. Other analyzed lines total USD 219.78, including basic ledger postings and separately priced ACH, wire and ancillary work. Classify those lines by the underlying activity. Use the residual charge for statement reconciliation only. The bank statement identifies July 2024 as the service period, August 9 as the scheduled invoicing date, and August 15 as the printed statement date. The schedule does not establish invoice delivery or payment. The statement does not independently substantiate daily ledger cutoffs, applicable account terms, contractual receipt, or physical inventory. These public financial records anchor the reference gate and service separation. Collect the actual study records before producing a foreground result. Sources `orange-wf-jul2024-analysis` and `orange-rfp-y24-1111`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.deposit-services-to-business-and-institutional-depositors |
| classification_refs | CPC 3.0 71121, Deposit services to business and institutional depositors (narrower scope) |
| covered_products | Commercial depository maintenance of a demand-deposit checking account for a state or local public institution with balance-based earnings credit and closed monthly account analysis |
| excluded_products | Household and other deposit products, central banking, credit, investment and custody, separately supplied payments and treasury services, specialist cash handling and collection, and depositor operations |
| representative_product | One reconciled monthly cycle of analyzed local-government demand-deposit account service |
| production_route | Begin with one operating account → maintain balance and account access → deliver basic statements → close and reconcile monthly account analysis |
| market_state | Demand-deposit account maintained through the complete declared period with an issued and reconcilable account analysis |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Hold the public institution's funds on demand, maintain its active checking account and deliver the monthly analysis of charges, earnings allowance and settlement position |
| How much | One account over one complete consecutive monthly statement cycle |
| How well | Match the account, period and applicable terms. Check availability and ordinary statement access, ledger and collected-balance bases, service lines, eligible credit and the correct closing amount due or surplus. Record exceptions and corrected statement versions. |
| How long or cycle | From the documented opening cutoff through closing ledger cutoff, with attributable statement preparation, delivery and correction for that cycle. Separately record the planned invoice, observed delivery and any settlement dates. |
| reference_flow_link | `closed_account_month` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Closed analyzed local-government demand-deposit account-month |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Bank and authorized public depositor roles; restricted audit account key; account type and interest-bearing status; exact period with local time zone and posting cutoffs; availability and statement delivery scope; ledger and collected-balance bases; earnings-credit eligibility with effective rate and day count; minimum or carryover terms; included and excluded services; charge and credit and settlement evidence; correction and dispute status; operator and supplier and site coverage |

Count a covered principal account once each month. A separate sweep or pass-through account qualifies only if it independently meets this complete service definition. A composite invoice can support reconciliation across accounts but does not establish a monthly output for each member. A corrected copy does not add an output. Exclude partial or unreconciled cycles from the denominator and retain their attributable workload in the audited resource pool with its disposition.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_account_count | reference product | Number of items | Item(s) | Count unique qualifying account and cycle pairs. Match every inventory row and its underlying resource observation to the same reference basis. |
| m_electricity | operating_electricity | Energy | kWh | Keep the meter boundary, supply and time interval. Divide measured MJ by 3.6 to obtain kWh. Reconcile shared resources before normalization. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A commercial depository holds one demand-deposit account for an eligible state or local public institution at the opening cutoff of a full statement cycle under stated terms |
| starting_condition_role | Capture standing access, ledger and account control, essential deposit-account records, earnings analysis, completion delivery and corrections for the declared cycle |
| product_classification_scope | Analyzed government-institution demand-deposit account service within CPC 3.0 subclass 71121 |
| recursive_input_rule | Treat contracted completion of the same account service as one provider output. Identify the subcontractor portion by the same account and cycle key and use either a matched upstream service dataset or its disaggregated resources. |
| upstream_dataset_requirement | Match actual ledger and statement computing services, storage and networks, printing, dispatch, facilities, equipment manufacture and end-of-life to region, time, technology, operation and ownership boundaries. Reconcile any embodied and operating layers already included by suppliers. |
| disclosure | Document channel, obligation and cutoffs, shared account and supplier resources, excluded functions, unassigned amounts and basis, and resource coverage for required capacity, access control and failed or corrected work |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_account_operation | account_maintenance | Include core posting, balance computation, access control, routine availability and essential account records. Include the deposit ledger entry for an externally processed transaction while assigning the separable initiating, clearing or collection operation to its own service. | unsd-cpc3-71121; orange-wf-jul2024-analysis; orange-fy2024-depository; texas-clear-creek-deposits-2003 |
| b_close | monthly_analysis | Include the routine statement and analyzed billing close, reconciled credit and applicable corrections. Attribute later printing, dispatch or correction to the cycle served. Include default verification attributable to maintaining the account. Treat enhanced reconciliation and extra reports as distinct when independently supplied. | orange-wf-jul2024-analysis; orange-rfp-y24-1111; texas-clear-creek-deposits-2003 |
| b_separable | adjacent financial services | Separate the loan book, liquidity placements, investment custody, overdraft credit, clearing, unrelated compliance or client spending using activity evidence. Examine overlapping use of treasury platforms and provider or customer records so the same physical work is counted once. Treat deposit principal, interest, earnings credits, compensation and settlement amounts as audit fields. | unsd-cpc3-71121; orange-wf-jul2024-analysis; orange-fy2024-depository; texas-clear-creek-deposits-2003 |
| b_resources | operating_support | Include attributable provider and supplier computing, network, storage, facilities and equipment over their applicable life cycles and physical dispatch if used. Screen actual sites for cooling water, refrigerant emissions, backup fuel, hardware retirement and route-specific transport, and document each material exchange separately. | itu-l1410; ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| account_maintenance | Hold and maintain the institutional demand deposit | required | Declared and operating account through a complete monthly cycle | Obligations, ledger posting, daily balances, account controls and routine access | per reference flow |
| monthly_analysis | Reconcile and issue the monthly account analysis | required | Issued analysis with an evidenced statement-period closure and applicable earnings-credit reconciliation | Reference output and correction or exception disposition | per reference flow |
| operating_support | Provide and inventory the attributable operating resources | required | Bank and supplier operations required by the two service processes | Direct and shared physical exchanges booked once by resource boundary | per reference flow |

### Process: Hold and maintain the institutional demand deposit (`account_maintenance`)

Keep agreement version, account eligibility, opening and closing book records, daily collected balances, access and core posting evidence under the same restricted audit key. Preserve reversed and corrected entries and distinguish balance availability from ledger posting. Use `cp_account_ledger`.

### Process: Reconcile and issue the monthly account analysis (`monthly_analysis`)

#### Outputs

##### Product flows

###### Closed analyzed local-government demand-deposit account-month (`closed_account_month`)

The provider issues the account analysis for the completed period. Match the analysis to the ledger statement, permitted credit and applicable terms, and retain the record of delivery and exceptions. A positive billed amount is not required. Where payment forms part of the study claim, trace it as a distinct event using the invoice or debit record and the depositor's payment or ledger record.

- Selected flow: Closed analyzed local-government demand-deposit account-month
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_monthly_close`
- Sources: `orange-wf-jul2024-analysis`; `texas-clear-creek-deposits-2003`; `unsd-cpc3-71121`

### Process: Provide and inventory the attributable operating resources (`operating_support`)

#### Inputs

##### Product flows

###### Purchased electricity supplied to the operating sites (`operating_electricity`)

Collect electricity for the bank ledger, statements, access and relevant facility support, including each host layer whose power is absent from upstream service inventories. Match each exchange to the actual supply site and equipment. Keep any overlapping meter or supplier coverage explicit.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered electricity per reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `itu-l1410`; `ghg-product-standard`

###### Bank statement printing paper (`statement_paper`)

Apply where the provider or its contractor uses paper for routine statements or corrections. Collect the actual consumed paper by grade and period and attribute its mass to the delivered accounts. Verify absence for an electronic-only delivery route before marking paper inapplicable.

- Selected flow: Uncoated printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable consumed mass per reference flow when this grade is used.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ghg-product-standard`

#### Outputs

##### Waste flows

###### Discarded uncoated statement paper at the provider (`discarded_statement_paper`)

Use measured outbound waste or a supported print-room mass balance for the provider's rejects and discarded reprints. Trace the actual receiving treatment route. The statement reaching the client marks the delivery boundary.

- Selected flow: Discarded uncoated printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable discarded mass per reference flow when this waste arises.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_print_waste`
- Sources: `ghg-product-standard`

Screen attributable hardware and hosting/network supply, heating, additional cooling, standby fuel, refrigerant leakage, water, envelopes, toner, collection, transport and end-of-life. Create individual measured and identified flows when material and inside the boundary. Unresolved material quantities or exchange identities remain coverage gaps until the underlying records and matching flows are available.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | shared account and transaction operations | Assign dedicated resources directly to the operation served. Subdivide separately supplied payment and treasury workloads and core deposit account posting before assigning shared platform energy and assets. Reconcile the separated totals to measured evidence and retain unassigned material amounts explicitly. | ghg-product-standard; orange-wf-jul2024-analysis |
| a_causal | shared physical resources | For unavoidable shared processes use a measured cause of each resource. Use instrumented processing time or storage occupancy for the corresponding compute or storage pool, reserved attributable load for idle capacity, and measured occupied time or area where it explains facility use. Document numerator and complete driver population for the pool and interval, and test sensitivity to plausible changes. Use equal shares per eligible account-month only for materially homogeneous dedicated baseline work evidenced by the operator. | ghg-product-standard; itu-l1410 |
| a_no_finance | balances and charges | Use financial records only to reconcile custody, scope, service delivery and settlement. Deposit principal, earnings credit, interest, waived fees, billed revenue and payment volume in currency provide no physical allocation basis. Track operational transaction counts only within an evidenced matching activity driver. | orange-wf-jul2024-analysis; texas-clear-creek-deposits-2003; ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_account_ledger | account_maintenance | ledger evidence | Deposit agreement, ledger and ordinary bank statement | Restricted account key, depositor class, institution and terms, dates and time zone, opening and closing ledger balances, daily posted credits and debits, reversals, float, available and collected balances, allocation of transaction roles | Link authenticated bank and depositor records through an audit key and reconcile opening balance, movements and closing balance at the agreed cutoff. Cross-check the eligible credit base against the analysis. | USD | daily and at close | Entire statement cycle, with correction links | Depository and institutional account | per reference flow | Signed terms or approved equivalent and access-controlled reconciled ledger extract |
| cp_monthly_close | monthly_analysis | closed_account_month | Issued statement, charge detail and delivery record | Pseudonymous account and cycle key, service and issue dates, service prices and quantities, credit base and rate, earned and applied credit, fee categories, payable or surplus, planned invoice, delivery and disputes | Join the posted account activity, ordinary bank statement and issued analysis. Reconcile line items, classify separable work, record any invoice or receipt when required, and count the final eligible version once. | Item(s) | monthly and on correction | Complete cycle plus attributable closing work and corrections | Depository bank and its closing supplier | per reference flow | Redacted analysis, statement version and recipient evidence or bank delivery log, fee reconciliation, exception dispositions |
| cp_electricity | operating_support | operating_electricity | Meter, hosting telemetry and site energy ledger | Site and supply identity, interval readings, grid conditions, scope, measured workload share, equipment or host assignments, included overhead, uncovered intervals | Prefer direct measurement. Reconcile operator and supplier readings and document processing, access, standby and report resources using task records and attributable load with the complete meter-coverage population. | kWh | metering interval and at service closure | Matching operating and closure intervals plus disclosed shared asset observation period | All actual bank and supplier locations supporting the service | per reference flow | Meter evidence, energy reconciliation, workload coverage and supplier boundary |
| cp_paper | operating_support | statement_paper | Print-system evidence and material record | Consumption by grade, weighed mass or sheet stock mass, jobs and pages, reprints, stand-alone premium reports and cutoff | Reconcile consumed paper to print jobs and verified grades. Attribute only routine statement and correction work and separate downstream disposal. | kg | print job and monthly stock reconciliation | Matched service-period print activity including later issues and reprints | Actual bank or printing supplier site | per reference flow | Paper grade, issue logs, purchase or stock evidence and documented mass conversion |
| cp_print_waste | operating_support | discarded_statement_paper | Disposal weight, print reject log and treatment record | Waste grade, weight, collection or treatment route, rejects and reprints, source job link | Use direct disposal weights or allocate verified waste by measured reject mass to the eligible statements and reconcile to the site outlet. | kg | disposal collection and monthly reconciliation | Attributable cycle and waste pickup, with lag disclosed | Bank or contracted print room and its waste handoff | per reference flow | Waste transfer and treatment records, weight or reconciled paper mass balance |
| cp_asset_capacity | operating_support | ICT and facilities workload evidence | Asset register, provisioning records and telemetry | Asset and site, service period, run time, storage occupancy, reserved capacity and standby, equipment use share, service life and retirement route, supplier operating and embodied coverage | Link the account-service jobs to the same interval and asset or supplier boundary. Match life-cycle data to each physical asset, prorate manufacture and retirement to evidenced use, and separate distinct host and network layers. | h and GB·h as separate activity measures | activity interval and asset change | Matching production, account closing and documented asset-life periods | Bank sites, hosting and network providers supporting the service | per reference flow | Versioned register, service logs, measured usage shares, supplier scope and asset-life support |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_balance_rollforward | account_maintenance | Closing ledger balance equals opening ledger balance plus posted credits less posted debits, including signed reversals and adjustments exactly once. Reconcile the collected and eligible bases separately using the actual account terms and recorded availability. | cp_account_ledger | Reconciled balance basis and explained exceptions | orange-wf-jul2024-analysis; orange-rfp-y24-1111 |
| c_billing_close | monthly_analysis | Reconcile the billed amount from eligible analyzed charges, earned and applied allowance, non-offsettable fees and documented adjustments. Use actual cycle day count, rate segments, eligible balance, rounding and any carryover in the study agreement. Keep monetary interest and scheduled invoice separate from recognized and paid amounts. | cp_account_ledger; cp_monthly_close | Reconciled monthly analysis with distinct financial statuses | orange-wf-jul2024-analysis; texas-clear-creek-deposits-2003; orange-rfp-y24-1111 |
| c_physical_intensity | operating_support | Assign direct resources and the evidenced share of each shared resource pool to this service, then divide attributable quantities by the count of qualifying account-months for the matching profile and period. Reconcile the whole pool and disclose unassigned resources. With no qualified output, retain burdens and report the period as unable to yield a service intensity. | cp_monthly_close; cp_electricity; cp_paper; cp_print_waste; cp_asset_capacity | Attributable physical inventory per reference flow | ghg-product-standard; itu-l1410 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_delivery | reference product | Demonstrate an account actually held during a full cycle, statement issuance, consistent ledger and credit evidence and the applicable service scope. Record adjustments against the original cycle and document the outcome of any material exceptions. | Approved account terms, ledger statement, actual issued analysis, source versions and exception evidence |
| dq_account_privacy | financial and customer evidence | Use a pseudonymous audit key with a restricted source crosswalk. Remove live account numbers, routing details, individual payer data and credentials from shared outputs. | Redacted evidence and controlled linkage for independent review |
| dq_resources | material resource layers | Evidence representative actual physical quantities and activity data by site and supplier, and reconcile charging periods to the physical workload. Disclose unsupported exchanges, missing coverage and uncertainty. | Meter/workload/capacity reconciliation, asset life and retirement records, supplier and physical delivery evidence as applicable |
| dq_comparability | comparative use | Match cycle duration, account and statement obligations, service channel, workload, service availability, retained records and modeled layers. Document exclusions and changes affecting the comparison. | Defined service profile and sensitivity and completeness evidence |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_count | closed_account_month | Require one complete active-account cycle with a bank-side statement, auditable eligible balance and fee analysis. Reject duplicates, composite-only records, partial cycles and mere account offers as countable outputs. | orange-wf-jul2024-analysis; unsd-cpc3-71121 |
| v_billing | monthly_analysis | Reconcile charges, applied allowance, payable amount and their supporting dates within the documented rounding convention. Record a separate invoice, debit or payment only where actually evidenced. Investigate unexplained differences. | orange-wf-jul2024-analysis; orange-rfp-y24-1111; texas-clear-creek-deposits-2003 |
| v_scope | all inventory rows | Trace supplier and operation responsibility at account and billing cutoffs. Verify ancillary work is excluded from the core account footprint and embedded resources are counted once. Keep balances, deposits, credit, interest and fees outside physical exchanges. | unsd-cpc3-71121; orange-wf-jul2024-analysis; ghg-product-standard |
| v_coverage | operating_support | Reconcile the time and site coverage, counted units and actual resource evidence for each material layer. Unresolved material flow identity, quantity or boundary prevents a complete inventory claim. Record evidence for any not-applicable determination. | ghg-product-standard; itu-l1410 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Provider-gate life-cycle inventory of one closed analyzed state or local institution demand-deposit account-month, with upstream resource coverage |
| downstream_use | Account-maintenance service input to a matching public procurement or service study |
| allowed_use | Matching analyzed-account service profile with documented completeness, allocation and comparable calendar, service and delivery coverage |
| excluded_use | Valuation of money, portfolio or financed emissions, full treasury or clearing services, electronic payment or transaction footprints, retail deposits, and comparisons using monetary volume alone |
| required_metadata | Pseudonymous account scope, terms and qualifiers, dates and cutoffs, core and separately supplied services, site and supplier scope, allocation evidence, observed output count and inventory coverage |
| required_quality_disclosure | Distinguish actual delivery, planned invoice and verified payment, report uncaptured physical burdens and unknowns, justify any allocation and disclose uncertainty |
| update_trigger | Change to deposit product, recipient, service delivery and separation, banking/hosting route, ledger or billing cutoff, resource coverage or allocation |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71121 | official_guidance | [UNSD Central Product Classification Version 3.0 explanatory notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=382), class 7112 and subclass 71121, PDF pages 381–382 | Institutional deposit service scope, inclusion of governments and separation of household deposits and specialized collections |
| texas-clear-creek-deposits-2003 | official_guidance | [Texas Comptroller, Clear Creek ISD School Performance Review, May 2003](https://lbb.texas.gov/Documents/Publications/School_Performance_Review/SPR/clearcreek/ClearCreek.pdf#page=266), Chapter 6, PDF pages 264–268, Exhibits 6-5 to 6-7 and 6-7 footnotes | Actual contract dates, depository and recurring account analysis, earnings-credit and fee relationship, optional services and modeled comparison limitation |
| orange-wf-jul2024-analysis | dataset | [Wells Fargo July 2024 client analysis statements, Orange County RFP Y24-1111 Attachment A, reproduced text of the bank records](https://govtribe.com/file/government-file/attachment-a-wells-fargo-aa-statements-july-2024-dot-pdf-1#text-version), Office of the Comptroller relationship summary and service detail, printed folios 23–24 of 89 | Actual single-account service month, rate, allowance, fees, due amount, invoicing schedule and separately billed services |
| orange-fy2024-depository | official_guidance | [Orange County Comptroller FY2024 Annual Investment Report](https://www.occompt.com/ArchiveCenter/ViewFile/Item/1874#page=28), Section X, printed pages 24–26 | Actual Wells Fargo agreement term and renewal, transaction and checking accounts, statements and account analysis, and separation of sweeps, lockbox and electronic funds transfer |
| orange-rfp-y24-1111 | official_guidance | [Orange County procurement RFP Y24-1111-MM](https://media.governmentnavigator.com/media/bid/1742418553_2025-03-19_Y24-1111_%28Bid_Document%29.pdf#page=32), Section 3, Account Analysis and Earnings Credit, and [Orange County legislative file 25-1429](https://occompt.legistar.com/LegislationDetail.aspx?GUID=06DB03D6-5B28-46F1-8437-82882DDFA8C6&ID=7723204&Options=&Search=) | Provenance of the attachment and requirements for a later procurement, independent of the July 2024 contract terms |
| ghg-product-standard | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/product-standard), chapters 7–9 | Resource boundary, data quality, subdivision and physical allocation |
| itu-l1410 | standard | [ITU-T L.1410, Environmental life-cycle assessment of ICT goods, networks and services](https://www.itu.int/rec/T-REC-L.1410/en) | Coverage of operating and embodied ICT layers and allocation of shared service resources |
