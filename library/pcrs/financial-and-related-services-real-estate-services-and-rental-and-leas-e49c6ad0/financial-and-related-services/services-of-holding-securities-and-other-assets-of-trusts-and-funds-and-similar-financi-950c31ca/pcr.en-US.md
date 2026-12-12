---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.services-of-holding-securities-and-other-assets-of-trusts-and-funds-and-similar-financi-950c31ca
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Annual securities holding and reporting by a passive index-replicating unit investment trust

## 1. Scope and Applicability

Use this PCR for a legally separate unit investment trust that pools and holds listed equity securities on behalf of its beneficial unitholders under a passive replication mandate for a named external index. The service comprises ongoing holding, operation under the stated rules and delivery of one independently audited annual financial report. The trust is the providing entity. The trustee acts for the trust, and beneficial unitholders receive the pooled holding and report. CPC 3.0 subclass 71702 covers entities organized to pool securities or other financial assets on behalf of shareholders or beneficiaries without managing the assets. This method covers the narrower annual service of a passive equity index-replicating unit investment trust. Include only rules-based adjustments that maintain the holding mandate, including documented changes required by the index, corporate actions or trust terms. Trustee judgment about execution or documented exceptions stays within this boundary only where the governing rules constrain the purpose to maintaining or administering the holding. Exclude discretionary security selection and portfolio management, controlling interests in subsidiaries under CPC 71701, and stand-alone bank custody, brokerage, exchange trading, underwriting, distribution and investment advice as reference products. Sources `unsd-cpc3-trust-holding-2025` and `sec-spdr-us-prospectus-2026`.

In the audited case, State Street SPDR S&P 500 ETF Trust held listed equities during its fiscal year from 1 October 2025 through 30 September 2026. The Schedule of Investments and Statement of Assets and Liabilities show the closing holdings. The Statements of Operations and of Changes in Net Assets record activity for the completed year, including incurred trustee expenses and trust-level activity in shares of beneficial interest. Note 6 separately records securities received and delivered in kind and securities purchased and sold. The actual transactions verify activity within the trust. The public totals do not tie each purchase or sale to a specific trigger. The US prospectus dated 26 January 2026 documents non-discretionary index-conforming adjustments and the trust's book-entry beneficial ownership. The FY2026 filing identifies State Street Global Advisors Trust Company as trustee and its parent, State Street Bank and Trust Company, as delegated custodian, transfer agent and accounting and administrative provider paid by the trustee. PricewaterhouseCoopers LLP signed the independent financial audit on 24 November 2026. Its report is addressed to the trustee and unitholders and includes confirmation procedures for holdings. This case establishes one completed operating and financial reporting cycle. It supplies no physical resource amounts, activity-level provider data or environmental audit. Sources `sec-spdr-fy2026-audited-report` and `sec-spdr-us-prospectus-2026`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.services-of-holding-securities-and-other-assets-of-trusts-and-funds-and-similar-financi-950c31ca |
| classification_refs | CPC 3.0 71702, narrower association |
| covered_products | Pooled listed-equity holding and audited annual reporting for beneficial unitholders by a separate passive index-replicating unit investment trust |
| excluded_products | Discretionary investment management, controlling-interest holding companies, provider custody and brokerage as reference products, independent advice, underwriting, marketing and secondary-market intermediation |
| representative_product | One documented full fiscal year of holding by one passive equity index-replicating unit investment trust with the corresponding signed and issued independent financial audit and annual report |
| production_route | Maintain segregated trust holdings and records → process necessary mandate-bound changes → reconcile, audit and issue the annual report |
| market_state | Completed ongoing holding service for the trust's beneficial unitholders with an issued annual report |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Hold a pooled portfolio of listed securities under one qualifying passive trust mandate and deliver audited annual reporting to its beneficial unitholders |
| How much | One completed full fiscal-year holding and reporting cycle for one identified trust |
| How well | Verify actual holdings and reporting scope, absence of discretionary management, reconciliation of opening and closing records, and a signed independent audit and issued annual report for the same trust and period |
| How long or cycle | From the opening of the full fiscal year through its close, with attributable work to complete the corresponding audit and issue that year's annual report included with the same cycle |
| reference_flow_link | `trust_annual_holding` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Audited annual passive unit investment trust holding and reporting cycle |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | trust legal and reporting identifiers, governing jurisdiction and mandate edition, named index and permitted adjustment scope, asset scope and beneficial ownership structure, trustee and delegated provider roles, fiscal start and end and date convention, signed audit date and annual report issue evidence, delivery sites and provider coverage, material omissions and observation cutoff |

The unit alias item denotes one native Item(s). Count each trust-year once regardless of the number of unitholders, shares of beneficial interest, transactions, portfolio accounts, report copies or report amendments. A partial or unaudited interval is outside the method. Match service function, mandate, reporting quality, period and inventory boundary before comparing cycles. Asset scale may be disclosed for interpretation.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count exactly one distinct trust and completed full fiscal year with its signed financial audit and issued annual report. Attribute post-close work needed for that report to the original trust-year. |
| `electricity_energy` | trustee electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Keep the native reading and supply scope. Convert attributable kWh to MJ exactly using 1 kWh = 3.6 MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An operating unit investment trust has an identifiable opening portfolio, beneficial interests and a governing passive mandate for a full fiscal reporting year |
| starting_condition_role | The opening register, preceding closing reconciliation and governing mandate establish the cohort and its prior balance |
| product_classification_scope | Pooled listed-equity holding for the trust's own beneficial unitholders, completed with audited annual reporting |
| recursive_input_rule | Carry forward opening securities and book balances as accounting context. Exclude the previous trust-year service and underlying securities as inventory inputs. Attach separately attributable supplier work once through its matched inventory or its resolved resource exchanges. |
| upstream_dataset_requirement | Match actual electricity delivery points and provider geography, interval and supplied tasks. Include material upstream goods, equipment use, utilities, services and waste treatment for the included operations. |
| disclosure | Trust and fiscal dates, permitted adjustment scope, attributable post-close work, roles and sites, financial context exclusions, supplier overlaps, gaps and observation cutoff |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_trust_delivery` | trust and trustee | Include attributable holding oversight, segregated record maintenance, reconciliation, administration of trust asset events and investor reporting for the fiscal interval. Include preparation, financial audit and issue of that year's annual report through evidenced delivery. Assign post-close work by the fiscal year served. Exclude establishment and liquidation of the trust and general marketing and distribution. | `sec-spdr-fy2026-audited-report`, `sec-spdr-us-prospectus-2026` |
| `boundary_passive_processing` | mandate-bound trust work | Include actual work to implement a verified index, corporate-action or trust-rule trigger and trust-side booking or reconciliation of necessary in-kind and cash movements. Document the rule and the linked event or raise an unresolved scope gap. Exclude discretionary selection, authorized participants' own sourcing and hedging, investor trading and advice, investee production and lifecycle effects, and bank custody or brokerage supplied to unrelated accounts. | `unsd-cpc3-trust-holding-2025`, `sec-spdr-us-prospectus-2026`, `sec-spdr-fy2026-audited-report` |
| `boundary_financial_ledger` | trust accounting records | Use securities, distributions, net asset values, unit and trade volumes, transaction consideration and fees to reconcile holdings or document contractual context. Exclude them as inventory exchanges, physical quantities or factors for allocating physical work. | `sec-spdr-fy2026-audited-report` |
| `boundary_provider_scope` | actual delivery chain | Screen trustee and supplier work for material electricity, computing and hosting, facilities, equipment, supplies, travel and waste. Resolve actual resource exchanges or the matching purchased service once per supplier and task interval. Separately justified omissions require an explicit coverage statement. | `sec-spdr-fy2026-audited-report`, `ghg-protocol-product-2011` |

## 6. Process Inventory Structure

The trustee electricity row covers attributable trustee operations across all stages. Preserve stage tags in its records. Capture outsourced tasks under their documented supplier scope, and reconcile the full task register with the trustee's own metered boundary. For any additional material exchange, add a separate atomic row using `cp_other_resources`, including supporting work for a conforming adjustment where observed. Separate each electricity supply, other utility, fuel, material, device, transport service, waste or direct emission by actual flow and unit. If an in-scope provider covers several tasks inseparably but supplies a verified inventory for the attributable holding work as a whole, link that evidence once as one identifiable purchased delivery. Where in-scope work cannot be isolated from unrelated services, mark the unresolved coverage.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `hold` | Trust holding and account operations | required | Actual segregated pooled holding, ongoing oversight, custody and accounting for the identified fiscal year | foreground operations | per declared reference flow |
| `conform` | Mandate-bound event processing | conditional | Actual conformity work or trust-side processing of qualifying transactions under documented trust rules | foreground support | per declared reference flow |
| `report` | Annual reconciliation, audit and report issue | required | Close the trust accounts and issue the annual report with an independent financial audit for the same fiscal interval | foreground completion | per declared reference flow |

### Process: Trust holding and account operations (`hold`)

#### Inputs

##### Product flows

###### Trustee operations electricity (`trustee_electricity`)

Include actual electricity serving trustee work for this trust-year, including attributable closing work after fiscal end. Split by actual supply and keep a record of tasks already covered by external inventories.

- Selected flow: Alternating current
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Convert measured or causally allocated electricity once per meter and supply interval. Reconcile the attributable fraction to the measured total.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trustee_power`
- Sources: `ghg-protocol-product-2011`

###### Purchased securities custody (`securities_custody`)

Use this row when custody of the trust's actual holdings can be isolated within the provider's delivery by account, tasks and interval. Check overlap with bank accounting, transfer agency and related service scopes.

- Selected flow: Trust securities custody service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Count the identified custody delivery for the provider coverage interval. If a matching delivery is shared, use its verified attributable resource share with the declared provider unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_custody`
- Sources: `sec-spdr-fy2026-audited-report`, `sec-spdr-us-prospectus-2026`

###### Purchased trust accounting (`trust_recordkeeping`)

Use this row for separately documented delegated accounting. Tie it to the actual trust ledger and resource coverage. Inventory separately evidenced transfer agency or applicable filing work as its own service only when excluded from the accounting supplier inventory.

- Selected flow: Trust accounting service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Count the identified accounting delivery during the provider coverage interval. If a matching delivery is shared, use its verified attributable resource share with the declared provider unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_accounting`
- Sources: `sec-spdr-fy2026-audited-report`

### Process: Mandate-bound event processing (`conform`)

Document actual qualifying operational work under `cp_mandate_events`. Attribute physical resources through their observed trustee or supplier exchange. Reuse the measured scope only once. The transaction records themselves remain in the reconciliation ledger.

### Process: Annual reconciliation, audit and report issue (`report`)

#### Inputs

##### Product flows

###### Purchased independent audit of annual financial statements (`financial_statement_audit`)

Include the provider's verified work for the signed financial audit of the declared trust-year. Separate unrelated audit work and trustee preparation.

- Selected flow: Annual trust financial statement audit service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Count one signed audit delivery for the trust-year. If a matching supplier inventory covers several deliveries, link the evidenced resource share for this audit in the provider unit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_financial_audit`
- Sources: `sec-spdr-fy2026-audited-report`

#### Outputs

##### Product flows

###### Audited annual trust holding and reporting (`trust_annual_holding`)

Issue the single service output after verifying the actual full holding interval, signed audit and corresponding report issuance.

- Selected flow: Audited annual passive unit investment trust holding and reporting cycle
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_trust_year`
- Sources: `sec-spdr-fy2026-audited-report`, `sec-spdr-us-prospectus-2026`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_then_causal` | resources shared across trusts, processes or accounting periods | Subdivide and assign dedicated records directly. For the residual shared resource, use a documented physical or operational relationship such as measured occupied equipment time for that equipment or metered compute workload for the relevant infrastructure. Reconcile numerator and denominator against the same provider, equipment, task scope and interval. Test material sensitivity to the choice of driver. Escalate a missing causal basis as a data gap. | `ghg-protocol-product-2011` |
| `allocate_single_service` | trust's fiscal-year output | Annual reporting completes the one holding service. Identify accounts, book-entry units, transfers, fees, holdings, income and distributions as reconciliation or scope evidence. Exclude these entries and their value or count from co-product allocation and electricity or workload allocation. | `sec-spdr-fy2026-audited-report`, `ghg-protocol-product-2011` |
| `allocate_provider_once` | delegated tasks and supplier inventories | Record each supplier and subcontracted task with one inventory owner. For fully matched deliveries choose the supplier inventory or the underlying reconciled resource records. Where more than one source represents a delivery, allocate disjoint tasks or intervals with an explicit coverage reconciliation. | `sec-spdr-fy2026-audited-report`, `ghg-protocol-product-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_trustee_power` | hold | trustee_electricity | meter_and_workload_record | supply identifier, geography, voltage, meter interval, kWh, task and trust-year tags, attributable and total causal activity, excluded supplier coverage | Collect meter data and matched workload records for the same scope. Subdivide dedicated use and reconcile shared use. | kWh recorded and MJ reported | each nonoverlapping supply interval | fiscal year and identifiable same-year close work after fiscal end | actual trustee sites and metered infrastructure | per declared reference flow | meter or utility evidence and task-level activity reconciliation |
| `cp_custody` | hold | securities_custody | provider_delivery_record | provider, segregated trust account key, custody tasks, delivery bounds, count, supply sites, subcontractors, attributable activity, duplicate exclusions | Reconcile custody records and service schedule with provider inventory for actual custody only. | item | each evidenced delivery interval | custody attributable to the trust-year | supplying custody sites and in-scope providers | per declared reference flow | segregated custody ledger, provider scope and an inventory coverage reconciliation |
| `cp_accounting` | hold | trust_recordkeeping | provider_delivery_record | provider, trust ledger key, task scope, count and dates, supplying sites, shared workloads and subcontract coverage | Trace actual ledger services and compare provider boundaries with custody, transfer agency and trustee records. | item | each evidenced delivery interval | accounting for the trust-year through its attributable close | actual supplying accounting sites | per declared reference flow | service schedule, delivery or work evidence and supplier coverage |
| `cp_mandate_events` | conform | mandate-bound processing evidence | trigger_and_task_record | trust-year key, event key, governing trigger, tasks, responsible party, timestamp, processing work, overlap exclusion | Reconcile the recorded index, corporate action or trust-rule trigger to trust records and actual work. Keep counts and financial settlement amounts as control records. | task activity in its native physical unit when measured | each evidenced qualifying event | attributable work within the cycle and corresponding close | trustee and verified suppliers | per declared reference flow | contemporaneous trigger, task record and holding or settlement reconciliation |
| `cp_financial_audit` | report | financial_statement_audit | audit_delivery_record | signing firm, report and period, opinion scope, sign date, completion count, provider tasks, sites, workloads and subcontract coverage | Match the signed audit to the trust statements and actual provider resource data. Separate trustee preparation and audits of other periods or entities. | item | once per completed matching annual audit | attributable audit work through delivery | actual auditor and in-scope supplier sites | per declared reference flow | signed opinion, engagement or delivery scope and supplier inventory |
| `cp_trust_year` | report | trust_annual_holding | fiscal_close_and_publication_record | trust identity, mandate and amendments, fiscal dates, opening and closing reconciliations, audit signature, issue evidence and observation cutoff | Match the governing mandate, period registers and reconciliations to the signed and issued report. Count the distinct trust-year once. | item | once per completed fiscal year | full fiscal year and evidenced corresponding close, audit and issue | trust, trustee, audit firm and issuer records | per declared reference flow | governing and accounting records, signed audit and issued report |
| `cp_other_resources` | hold | additional material atomic exchanges | resource_or_supplier_record | stage, task key, supplier, location, timestamp, atomic exchange, amount, unit, causal share and destination or compartment when needed | Observe or collect actual resources and releases at the contributing stage. Match utility and goods providers and waste routes, recording coverage and deduplication. | native exchange unit | each measurement or delivery interval | attributable work for the trust-year through corresponding report issue | all delivering sites and suppliers | per declared reference flow | measurement or activity record, provider record, equipment use, transport evidence or waste record as applicable |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_trust_year` | trust_annual_holding | Count one qualifying trust-year after matching fiscal, holdings, financial audit and issue evidence. Treat duplicate copies or amendments as evidence of the same output. Exclude partial and unaudited cycles. | `cp_trust_year` | per declared reference flow | `sec-spdr-fy2026-audited-report`, `sec-spdr-us-prospectus-2026` |
| `calc_shared_resource` | trustee or supplier resource | Assign measured dedicated quantities directly. For a residual measured common quantity Q, attribute Q × W_trust / W_total using a substantiated activity driver W in a common unit and matching boundary. Require W_total > 0 and 0 ≤ W_trust ≤ W_total. Reconcile shares across users and count each interval once. | measured resource quantity, documented driver totals and task coverage | attributable quantity in the native resource unit per declared reference flow | `ghg-protocol-product-2011` |
| `calc_trustee_electricity` | trustee_electricity | Sum the justified attributable kWh over disjoint supply intervals and multiply by 3.6 MJ/kWh. Retain separate supply records and reconcile site totals. | `cp_trustee_power`, measured and allocated kWh | MJ per declared reference flow | `ghg-protocol-product-2011` |
| `calc_supplier_scope` | purchased provider exchanges | Link each delivered service in the supplier inventory's verified unit. Use the documented matching delivery directly or scale its physical inventory by the causal resource share. Record any unit conversion and supplier split and reconcile included subtasks. | provider delivery evidence, covered units and activities, supplier inventory and overlaps | attributable supplier inventory per declared reference flow | `sec-spdr-fy2026-audited-report`, `ghg-protocol-product-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_reporting_match` | reference and scope | Verify identity, full fiscal interval, governing edition and actual passive mandate. Distinguish the audited statements from other annual report material. Document report issuance and any audit qualification and resolve its effect on completeness. | governing terms, holding register, reconciliations, signed audit and issued annual report |
| `quality_physical_coverage` | each material exchange | Preserve actual period, site, technology, amount and unit, supply boundary and source. Label measured, causally allocated and unresolved coverage. Distinguish documented absence from an unobserved exchange. | meter records, activity logs, supporting documents and gap register |
| `quality_delivery_reconciliation` | overlapping providers and periods | Reconcile each task to a delivering party, fiscal cohort and one resource record or inventory. Disclose unresolved market-facing activity, coverage gaps and sensitivity. | provider matrix with task and time coverage and exclusion decisions |
| `quality_evidence_limits` | published case and foreground results | The FY2026 public financial disclosures verify trust operations and reporting. Actual work, electricity, material quantities and environmental results require study-specific evidence. A public ratio or financial quantity supplies no physical default or range. | audit scope comparison and study-specific supporting records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_trust_year` | reference and applicability | Reject a complete service claim unless one trust, one full fiscal year, actual passive pooled holding, a matching signed independent financial audit and report issuance are established. Reject a unit denominated in individual ETF shares, creation blocks, trades, currency or holdings value. | `unsd-cpc3-trust-holding-2025`, `sec-spdr-fy2026-audited-report`, `sec-spdr-us-prospectus-2026` |
| `validate_passive_boundary` | foreground scope | Return for scope review if role separation or conformity to a non-discretionary mandate is undocumented. Reject the inclusion of discretionary management, investee production, unrelated bank custody, advice or investor trading in the holding service. | `unsd-cpc3-trust-holding-2025`, `sec-spdr-us-prospectus-2026` |
| `validate_resource_integrity` | inventory, allocation and supplier records | Reject duplicate supplier or metered quantities, overlapping intervals, irreconcilable causal shares, finance-derived resource amounts and unsupported default ranges. Require a stated gap where a material amount, native flow or provider boundary is unresolved. Coverage with a material unresolved gap is incomplete. | `sec-spdr-fy2026-audited-report`, `ghg-protocol-product-2011` |
| `validate_audit_claim` | dataset claims | State the scope of the financial audit and the evidentiary status of the physical inventory separately. Reject a claim of environmental assurance based solely on the trust's audited accounts. | `sec-spdr-fy2026-audited-report` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional foreground service inventory per completed passive unit investment trust fiscal-year holding and reporting cycle |
| downstream_use | Operational lifecycle modelling of equivalent audited passive pooled holding services |
| allowed_use | Characterize attributable operations and compare cycles only with matching service boundary, period, mandate, delivery scope and quality |
| excluded_use | Investment, trading or tax recommendations, investee product or financed-emissions footprints, custody-only or active management profiles, and forecasts from expenses or assets |
| required_metadata | Trust, legal form, mandate, index, fiscal interval, beneficial ownership scope, trustee and provider roles, audit and issue evidence, delivering geography, exchange and allocation basis |
| required_quality_disclosure | Financial audit scope, physical primary data coverage, supplier overlaps and exclusions, unresolved flow identities or quantities, observation cutoff and sensitivity |
| update_trigger | Changes in mandate, discretionary powers, fiscal boundary, trustee or provider coverage, supply system, material operating process, audit evidence or allocation basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-trust-holding-2025 | official_guidance | [UNSD CPC Version 3.0 explanatory notes, 30 June 2025, PDF p. 394, subclasses 71701 and 71702](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=394) | Distinguishes non-managing pooled holding on beneficiaries' behalf from holding controlling equity |
| sec-spdr-fy2026-audited-report | dataset | [State Street SPDR S&P 500 ETF Trust Annual Report, 30 September 2026, SEC accession 0001193125-26-480231](https://www.sec.gov/Archives/edgar/data/884394/000119312526480231/d149828dn30d.htm), printed pp. 1–13, Notes 1 and 4–6, independent auditor's report p. 24 | Documents actual holdings, operating activity and financial close, trustee and delegated roles, completed securities transactions and independent financial audit. Provides financial evidence only. |
| sec-spdr-us-prospectus-2026 | literature | [US prospectus, 26 January 2026, SEC accession 0001193125-26-022775](https://www.sec.gov/Archives/edgar/data/884394/000119312526022775/d77353d497.htm), Summary, Book-Entry-Only System, Portfolio Adjustments, The Trustee and Trust Agreement | Documents passive mandate, beneficiary and provider roles, and limits on trust operations. The Fund Documents section of the [State Street fund page](https://www.ssga.com/us/en/intermediary/etfs/state-street-spdr-sp-500-etf-trust-spy) provides current access. The dated SEC filing identifies the cited edition. |
| ghg-protocol-product-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf), chapters 7–9 | Attributional boundary, primary and supplier data collection, subdivision and causal resource allocation principles. Supplies no trust-specific amount or environmental assertion. |
