---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.portfolio-management-services-except-pension-funds
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Portfolio management services except pension funds

## 1. Scope and Applicability

This PCR covers fee-based discretionary management of a predominantly cash-equity portfolio for one registered open-end mutual fund, over one reconciled management month. The investment manager has authority to determine allocations, select and monitor securities, direct trades when warranted, and explain results to the fund or its authorized oversight function. The manager's research used for those decisions, risk and mandate monitoring, exception resolution and portfolio reporting are part of the delivered service. An actual decision to retain positions may qualify when monitoring and reporting substantiate service delivery. A transaction count alone cannot establish it. [Sources: `dodge-cox-advisory-agreement-2022`, `dodge-cox-prospectus-2025`]

The historical case is Dodge & Cox supplying Dodge & Cox Funds on behalf of the Dodge & Cox Stock Fund. The signed May 2022 agreement names the Fund in Schedule A, confers discretionary authority and reporting duties, and provides for a separate advisory fee. The Trustees voted on June 11, 2025 to continue it from July 1, 2025, covering the December 2025 close. The May 2025 prospectus identifies the U.S. Equity Investment Committee and the stock mandate. The audited 2025 N-CSR records USD 465,334,685 in annual investment advisory fees separately from USD 67,711,173 and USD 24,311,249 in administrative fees for Classes I and X. Note 3 describes daily advisory accrual and monthly payment. The December 31 audited portfolio reports 99.3% common stocks as a share of net assets, and Note 7 records USD 23,140,392,038 in actual annual purchases and USD 22,885,911,493 in sales of securities other than short-term securities. The fund's separate December Form NPORT-P identifies the same fund series (S000011202), the two share classes and one set of period-end holdings. These records establish an operating mandate and a December closing portfolio. An individual month's fee, cash settlement, workload and physical resource amounts require separate evidence. The June 10, 2026 renewal records continued oversight and describes shared staffing across strategies and products. It is a later decision. [Sources: `dodge-cox-advisory-agreement-2022`, `dodge-cox-prospectus-2025`, `dodge-cox-renewal-2025`, `dodge-cox-stock-fund-2025`, `dodge-cox-december-portfolio-2025`, `dodge-cox-renewal-2026`]

CPC 3.0 71530 includes fee- or commission-based discretionary management of portfolios of others, including funds and trusts. This PCR covers the narrower service of discretionary management of a registered open-end mutual fund whose strategy is predominantly direct cash equity. Incidental cash reserves and the manager's work on ancillary instruments supporting the same mandate stay in scope when evidenced. Exclude pension-fund management (71640), recommendations without authority to act for the client (such as 71591), brokerage charged for execution (71521), independent clearing and settlement (71523), custody (71542), separately provided fund and shareholder administration, and management of a fund's retirement-plan investors. A retirement plan's holding of a fund share does not change the recipient of the advisory mandate. [Sources: `unsd-cpc3-71530`, `dodge-cox-advisory-agreement-2022`, `dodge-cox-admin-agreement-2022`, `dodge-cox-prospectus-2025`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.portfolio-management-services-except-pension-funds |
| classification_refs | CPC 3.0 71530 (narrower) |
| covered_products | Separately identifiable fee-based discretionary management of a predominantly cash-equity portfolio for a registered open-end mutual fund |
| excluded_products | Pension mandates, materially different investment strategies, advice-only engagements, external brokerage and clearing, custody, transfer agency, and separate fund or shareholder administration |
| representative_product | One completed and reconciled management month for one managed fund portfolio across its share classes |
| production_route | In-force mandate, documented investment decisions and their follow-up, monitoring and exception work, portfolio reporting and fund-month reconciliation |
| market_state | Delivered portfolio-management service supplied by an identified investment manager to a fund |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver discretionary portfolio management for one registered open-end mutual fund with a predominantly cash-equity mandate |
| How much | One unique fund-month across all classes sharing the same managed portfolio |
| How well | Verify an in-force mandate, actual monitoring and decision records, order instructions where applicable, evidence of portfolio oversight or reporting and a reconciled advisory fee ledger for the same fund-month |
| How long or cycle | One complete contractual monthly accrual interval, with evidence of closing review and reconciled final postings linked back to that interval |
| reference_flow_link | `managed_fund_month` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed discretionary cash-equity mutual fund management service for one fund-month |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | legal manager and fund series; signed mandate and effective dates; registered open-end fund and predominant direct cash-equity strategy; class-to-portfolio coverage; monthly interval and time zone; fund oversight or reporting evidence; advisory fee basis and reconciliation status; included activities and operating and supplier geographies |

The unit group has reference unit `Item(s)`. Each item counts the delivered service for one fund portfolio over one reconciled month. Share classes, portfolio sleeves under the same mandate, securities, order fills, and transaction or statement counts do not increase that count. For a foreground dataset, declare the required qualifiers in metadata or an auditable equivalent.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_fund_month` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count each unique eligible fund portfolio and complete reconciled management month once using cp_close. Join multiple classes and internal teams to that same count. Report a partial or unreconciled month separately. |
| `retain_units` | foreground exchanges | Observed physical property or metered service quantity | Documented unit | Keep energy, material, waste and supplier usage in evidence-matched units. Use monthly advisory charges, securities values, asset balances and ordinary financial cash flows only as contextual or reconciliation records. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A registered open-end fund has a dated, in-force discretionary mandate and a documented opening portfolio and agreed investment constraints for the declared month. |
| starting_condition_role | foreground_start |
| product_classification_scope | Discretionary service for one predominantly cash-equity fund portfolio, from opening mandate and holdings through period close |
| recursive_input_rule | The opening securities and cash positions are record inputs. For any purchased service substantively delivering part of the mandate, identify its recipient, task and distinct resource coverage and include equivalent work once in the overall unit. A shared internal team or subcontractor does not create a second reference output. |
| upstream_dataset_requirement | Link evidenced compatible supply for electricity, equipment, purchased digital services and consumables, and treatment of attributable waste as applicable. Specify service or facility boundary and actual region and period before linkage. |
| disclosure | Declare supplier and recipient, mandate and share-class scope, operating and supplier sites, decision and reporting evidence, monthly accrual and cutoff, consumed supplier services, separated activities, and material coverage gaps. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_decision` | Include investment research demonstrably used by the mandate, portfolio construction, asset selection, risk checks, rebalance and hold decisions, manager-side order instructions and portfolio-level compliance and exceptions needed to deliver them. Link instructions and review outcomes to the retained records without pulling in intermediary execution, clearing, settlement or safekeeping. | dodge-cox-advisory-agreement-2022; dodge-cox-prospectus-2025; unsd-cpc3-71530 |
| `boundary_close` | Include actual manager-side review and reporting to the fund and reconciliation of the in-scope service for the month. Use holdings and confirmations from the separate fund accountant or custodian as corroboration when applicable. Include the manager's work to read and reconcile them. Attribute delayed close work to the underlying month once. | dodge-cox-advisory-agreement-2022; dodge-cox-stock-fund-2025; dodge-cox-renewal-2025 |
| `boundary_separate` | Separate class-specific administration, fund accounting and transfer agency, subscriptions and redemptions processing, distribution, advisory work outside this mandate, and research produced for separate products. Split common staff, files and systems by evidenced use. A provider name or combined expense caption alone cannot assign work to the mandate. | dodge-cox-admin-agreement-2022; dodge-cox-stock-fund-2025; dodge-cox-renewal-2026 |
| `boundary_positions` | Treat securities, notional exposures, cash reserves, net assets, turnover, fees, dividends, distributions and returns as financial evidence or descriptors. The operations of owned or financed issuers, their products and financed emissions lie outside the service inventory. | unsd-cpc3-71530; dodge-cox-stock-fund-2025; ghgp-product |
| `boundary_resources` | Include attributable workplace, endpoint, data and compute resources, other demonstrated upstream services and physical supplies, and attributable waste treatment. Use actual staff and supplier locations. Screen site and provider inventories for omitted material resources and repeated coverage. | dodge-cox-renewal-2026; ghgp-product |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| mandate_delivery | Discretionary management and fund-month close | required | Actual effective mandate with a complete, evidenced month | foreground service | managed_fund_month |
| operating_support | Attributable site and supplier resources | required | Screen actual manager and provider operations for each eligible month | foreground and upstream supply | per reference flow |

### Process: Discretionary management and fund-month close (`mandate_delivery`)

Keep a dated chain from current documented opening holdings and mandate to portfolio reviews, instructions or recorded hold decisions, corrections and close. Tie the portfolio oversight artifact or reporting evidence to the actual fund and interval. Use the official reporting frequency, which can differ from the month-end accounting cadence.

#### Outputs

##### Product flows

###### Reconciled discretionary fund management month (`managed_fund_month`)

Release one reference item for the same fund, mandate and month evidenced by the activity records and financial close.

- Selected flow: Completed discretionary cash-equity mutual fund management service for one fund-month
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_close`
- Sources: `dodge-cox-advisory-agreement-2022`; `dodge-cox-stock-fund-2025`

### Process: Attributable site and supplier resources (`operating_support`)

The cards identify candidate exchanges to verify against the actual service route. Where materially present, add individual cards with evidence for each substance or service, including purchased heat, each fuel, refrigerant loss and direct emission, delivered water, paper or other consumables, and each documented waste and treatment route. Split provider infrastructure, networking or storage when material and outside an already modelled purchased service. Require reason and source for an absent pathway. Keep material unmeasured or unlinked pathways incomplete.

#### Inputs

##### Product flows

###### Imported office electricity (`office_electricity`)

Use metered imported kWh for the actual delivery and voltage, with grid region and coverage. Share the measured workplace load using evidenced occupancy or segregated load, including directly powered hardware once.

- Selected flow: Grid electricity delivered to the manager workplace
- Flow property / unit: Energy / kWh
- Amount rule: Attributable imported kWh
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_electricity`
- Sources: `ghgp-product`

###### Purchased equity-market data feed (`market_data_feed`)

Record this purchased service when its contract and usage show data actually supplied to the mandate. Use supported feed-months when applicable, with observed beneficiary usage to split shared access. An entitlement by itself is not evidence of use.

- Selected flow: Electronic equity-market data feed service
- Flow property / unit: Number of items / item
- Amount rule: Attributable purchased feed-months on the verified supplier unit basis
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_market_data`
- Sources: `ghgp-product`

###### Purchased virtual machine computing (`hosted_compute`)

For material hosted virtual machine work actually used by the mandate, match tagged usage and data center region. Trace bundled hardware and power through the supplier inventory once.

- Selected flow: Hosted virtual machine computing service
- Flow property / unit: Computing time / vCPU-hour
- Amount rule: Attributable metered vCPU-hours where this is the verified supply unit
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_compute`
- Sources: `ghgp-product`

###### Production share of an owned notebook computer (`owned_laptop`)

Allocate the manufacturing inventory through evidenced service lifetime and relative usage. Capture electricity for use in the relevant site or energy pathway once.

- Selected flow: Notebook computer
- Flow property / unit: Number of items / item
- Amount rule: Attributable fraction of the manufactured notebook computer
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_laptop`
- Sources: `ghgp-product`

###### Purchased uncoated copy paper (`office_paper`)

Record observed consumption for analysis or management reporting where present. Convert sheets to mass using actual dimensions and grammage.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable consumed paper mass
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper`
- Sources: `ghgp-product`

#### Outputs

##### Waste flows

###### Separated waste copy paper (`waste_copy_paper`)

Use documented mass handed to the receiving operator and the applicable route. Include shredding and further treatment only once for a bundled route.

- Selected flow: Waste office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable waste copy paper mass
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste_paper`
- Sources: `ghgp-product`

###### Discarded notebook computer (`discarded_laptop`)

Model documented discarded equipment, with treatment attributed consistently across the corresponding service life and without an additional current-month charge for the same end-of-life quantity. Document any reuse route separately.

- Selected flow: Waste notebook computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable discarded notebook computer mass
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste_laptop`
- Sources: `ghgp-product`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocate_direct` | Subdivide and attribute resources by actual task, provider, location and interval first. Use tagged meters and job records where available. Include actual decision reviews, exceptions and rework within the applicable month. Count output across all classes sharing the pool. | dodge-cox-advisory-agreement-2022; dodge-cox-renewal-2026; ghgp-product |
| `allocate_pool` | For each remaining pool, use a causal activity driver and reconcile the whole denominator. Use observed task minutes for shared decision and research work, metered workload for compute, occupancy or measured load for shared premises where supported, and usage time over the evidenced service life for owned devices. Include unrelated funds, research products and separate administrative work in the pool denominator where they draw from it. Document and test uncertain material shares. Do not use assets, investment fees, revenue or transaction value as operating drivers. | dodge-cox-renewal-2026; ghgp-product |
| `allocate_once` | Assign purchased services with a documented boundary and usage share. Count provider hardware, electricity and other burdens once where embedded. Separate on-premises endpoint electricity from cloud energy and reconcile asset production, projected service life and actual retirement treatment. Financial positions and gain are not co-products. | ghgp-product; dodge-cox-stock-fund-2025 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_close | mandate_delivery | managed_fund_month | mandate, operational close, and oversight records | fund series, mandate ID and version, all share classes, period and time zone, close and oversight dates, decision and holdings cross-references, activity changes and approval or review status | Match a signed effective mandate and opening and closing portfolio to actual decision and monitoring logs. Reconcile same-fund closing exception and oversight records including evidence of delivery or receipt where required by the mandate. Compare filings on a consistent accounting basis and resolve material differences using the authorized close records. | item | each accounting month and revision | full accrual month and linked close work | manager and fund records | per reference flow | dated mandate, workflow trace, reconciled fund close and manager reporting evidence |
| cp_work | mandate_delivery | operating workload | decision, order and review logs, task and system usage | dates, site, fund and team, task type, hold or action, versions, exception status, actual minutes or tagged system usage, shared activity population | Match manager instructions and decisions to actual records. Reconcile material reruns and unattributed shared time. Tag separate administration, execution and other funds, and record work dated after close against its actual service month. | task minute or metered activity unit | per task or usage interval | full month and linked close | actual manager teams, work sites and material contractors | per reference flow | work log, role map, closed task or supported pending exception, verified pool denominator |
| cp_fee | mandate_delivery | advisory fee evidence | advisory ledger, fund payable and settlement records | daily accrual, applicable rate and basis, reversals and waivers, opening and closing payable, dated settlements, adjustments and separate administration entries | Match authorized fund and manager records by fund, contract and month. Bridge accrual, recognized payable and actual settlement, allowing documented due and payment dates in different intervals. Keep reimbursements and separately charged work identifiable. | recorded currency | daily accrual and monthly close or settlement | month, prior balance and linked posted settlements or corrections | manager and fund finance records | per reference flow | reconciled accrual journal, ledger tie-out and settlement record or recorded payable |
| cp_electricity | operating_support | office_electricity | meter and utility or landlord record | site, meter, start and end dates, delivered kWh, grid and voltage, covered loads, fund-month driver and full meter population | Tie the actual meter and billing dates to work sites and reconcile allocated kWh to the metered quantity, including premises shared with other funds. | kWh | site metering or billing interval | whole month and linked closing work | observed workplace meter locations | per reference flow | meter or billing line and load allocation |
| cp_market_data | operating_support | market_data_feed | supplier terms, access logs and task links | supplier and region, feed entitlement and service month, coverage, actual tagged data access and all beneficiaries | Reconcile technically distinct purchased feeds to observed mandate use. Split a shared feed with a verified usage measure and confirm included infrastructure. If the provider uses another metered unit, document the compatible service exchange and use that unit instead. | item for a verified feed-month | supplier month and access event | whole month and linked closing work | manager work locations and supplier service region | per reference flow | service scope, consumption log and documented allocations |
| cp_compute | operating_support | hosted_compute | hosting contract and usage meter | provider, region, workload and task tags, interval, metered virtual processor time and included infrastructure | Reconcile fund workload and provider meter, separate shared workloads by metered activity, and identify compute already included in another purchased service. Where the metered service is different, use its actual separately evidenced exchange and unit. | vCPU-hour | provider usage period | whole month and linked closing work | actual data center or documented supplier region | per reference flow | provider usage record and infrastructure boundary |
| cp_laptop | operating_support | owned_laptop | asset register and usage records | asset model and serial key, ownership, deployment and retirement dates or supported service life, usage and total lifetime activity | Verify technology and asset history. Attribute the month according to the share of evidenced lifetime use, distinguishing manufacture from in-use electricity. Update forecast service life when actual evidence changes. | item | asset entry, monthly use and retirement | whole month and linked closing work | actual asset deployment site and equipment supply geography | per reference flow | asset and usage register, justified lifetime and production-dataset scope |
| cp_paper | operating_support | office_paper | stock and issue records | site, dates, paper grade, mass or sheet count, area, grammage and actual use | Reconcile stock movements to task usage. Verify the conversion, and distinguish separately contracted print supply. | kg | stock or issue interval | whole month and linked closing work | actual office and supplier regions | per reference flow | usage reconciliation and product specification |
| cp_waste_paper | operating_support | waste_copy_paper | waste handoff and treatment records | site, dates, paper stream mass, collector, treatment facility and route, allocation basis | Reconcile recipient and measured amount to actual collection. Split other streams and document paper treatment and coverage. | kg | handoff and accounting month | whole month and linked closing work | actual handoff and treatment sites | per reference flow | handoff and downstream treatment evidence |
| cp_waste_laptop | operating_support | discarded_laptop | asset disposition and waste handoff | asset key and model, status, actual waste mass or documented equipment weight, handoff date, reuse or disposal route, life and workload allocation | Join the retired asset to treatment or handoff evidence and tie shares to modelled lifetime use. Distinguish actual reuse from disposal and trace treatment coverage once. | kg | disposition and review at month close | whole month and linked closing work | actual asset disposition and handler locations | per reference flow | asset record and verified destination |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `fund_month_count` | management output | Count one qualifying key defined by fund series, managed portfolio and complete contractual month under an effective mandate. Merge class, order and confirmed trade records into the same key. Exclude duplicate, partial or materially unreconciled units from any complete published result. An evidenced hold decision still qualifies when all other conditions hold. | cp_close; cp_work; cp_fee | positive count of reconciled fund-months | dodge-cox-advisory-agreement-2022; dodge-cox-stock-fund-2025 |
| `pool_quantities` | foreground exchanges | For each exchange and eligible key, add direct quantity to each shared physical pool quantity multiplied by the key's driver divided by the driver sum for all activities served by that pool. Verify disjoint pool boundaries and that attribution sums back to the whole. For an explicitly declared comparable group, sum all attributable quantities and divide by its positive reconciled fund-month count. Preserve original exchange units. | cp_close; cp_work; cp_electricity; cp_market_data; cp_compute; cp_laptop; cp_paper; cp_waste_paper; cp_waste_laptop | quantity of each exchange per reference flow | dodge-cox-renewal-2026; ghgp-product |
| `reconcile_fee` | advisory activity and financial evidence | Reconcile closing advisory payable to opening advisory payable plus actual daily advisory accruals and signed fee adjustments, less advisory settlements, with any other differences separately supported. A verified adjustment or waiver does not create or cancel a delivered month. Keep financial amounts outside the physical inventory and never derive a monthly payment from an annual sum. | cp_fee; cp_close | verified monthly service fee and settlement status | dodge-cox-advisory-agreement-2022; dodge-cox-stock-fund-2025 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_mandate | delivered fund-month | Preserve original mandate dates, fund, class-to-portfolio identity, discretion and the in-force version. Reconcile opening and closing positions, actual decisions or evidence of an active hold, oversight records, accounting periods and fee adjustments. | authorized manager and fund records across the same period |
| dq_operations | operating geography and upstream resource attribution | Verify actual sites, task and provider usage, meter boundary and dates, equipment use period, and the full population sharing a pool. Use local or supplier-matched background per exchange. Disclose model scope, material gaps and uncertainty. | rosters, meters, contracts and usage records, site and supplier boundaries, asset and treatment evidence |
| dq_trace | private commercial and portfolio records | Retain auditable evidence keys and versions under access controls. Publish aggregated service descriptors and activity coverage without account identifiers or restricted order and position details. | traceable source register and redaction record |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_scope` | Verify a registered open-end fund, eligible cash-equity strategy and actual delegated investment authority. Trace a dated mandate to manager decisions within the same declared monthly interval. Reject an advice-only letter, pension mandate or standalone custody or execution record as the reference service. | unsd-cpc3-71530; dodge-cox-advisory-agreement-2022; dodge-cox-prospectus-2025 |
| `validate_close` | Match actual manager work, closing oversight evidence and separate advisory fee reconciliation to the same fund-month. Flag unresolved material differences. Count one unique portfolio-month across classes and prevent distinct billing dates, cash transfers, class reports or split trades from increasing the count. Reject an annual aggregate divided by twelve as a monthly fee, cash or activity observation. | dodge-cox-stock-fund-2025; dodge-cox-renewal-2025 |
| `validate_inventory` | Reconcile direct and allocated resources, periods, units, actual locations and shared pool drivers. Catch leased and owned or provider overlap, duplicated treatment and unsupported zeros. A missing material amount, method, flow identity or supplier boundary keeps linked inventory incomplete. | dodge-cox-renewal-2026; ghgp-product |
| `validate_use` | Verify declared mandate, strategy, period, decision workflow and operations compatibility. Reject use as financed-emissions data, per-dollar investment performance, a class administration factor or a generic factor for every portfolio-management service. | unsd-cpc3-71530; dodge-cox-stock-fund-2025; ghgp-product |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional manager operations inventory for one reconciled discretionary cash-equity fund-month |
| downstream_use | secondary_dataset or background_dataset for separately modelled eligible purchased portfolio-management operations |
| allowed_use | Match one complete management month with a comparable strategy, mandate, service and resource boundary |
| excluded_use | Financed emissions, fund performance, trading or custody, shareholder administration, separate retirement mandates, or substitution across materially different strategies and operating geographies |
| required_metadata | Fund type, mandate, fee and portfolio unit and reporting cadence, period, strategy and included work, provider roles, geography and allocation basis |
| required_quality_disclosure | Observed versus allocated activity, missing or estimated coverage, provider boundaries, monthly reconciliation, and adverse effects of pooling on comparability |
| update_trigger | Material change in mandate, portfolio route, discretion or reporting, fee separation, delivery sites, supplier infrastructure, or evidence supporting inventory or allocation |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71530 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 390, subclass 71530](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=390) | CPC scope, examples and explicit exclusion of pension management, advice-only and brokerage |
| dodge-cox-advisory-agreement-2022 | dataset | [Dodge & Cox Funds, executed May 1, 2022 Investment Advisory Agreement, SEC Exhibit 99(d)(1), §§1–4, 6 and Schedule A](https://www.sec.gov/Archives/edgar/data/29440/000119312522127924/d246662dex99d1.htm) | Named fund and supplier, delegated authority, reporting, fee and trade-instruction boundary |
| dodge-cox-admin-agreement-2022 | dataset | [Dodge & Cox Funds, May 1, 2022 Administrative and Shareholder Services Agreement, SEC Exhibit 99(d)(2), §§1–4 and Annexes A–C](https://www.sec.gov/Archives/edgar/data/29440/000119312522127924/d246662dex99d2.htm) | Separate administration and shareholder services, including service and provider roles |
| dodge-cox-prospectus-2025 | dataset | [Dodge & Cox Funds, May 1, 2025 prospectus and SAI, Stock Fund Principal Investment Strategies and Fund Management, SAI Investment Advisory Services](https://www.sec.gov/Archives/edgar/data/29440/000119312525107950/d44849d497.htm) | Named equity committee, disclosed mandate, permitted ancillary instruments, share classes and fee separation |
| dodge-cox-renewal-2025 | dataset | [Dodge & Cox Funds N-CSR, June 30, 2025, Item 7(a), Stock Fund, Board Approval of Investment Advisory Agreement](https://www.sec.gov/Archives/edgar/data/29440/000114554925055956/8dde668d05e2be6.htm) | June 11, 2025 vote continuing the agreement from July 1, 2025 |
| dodge-cox-stock-fund-2025 | dataset | [Dodge & Cox Funds N-CSR, December 31, 2025, Item 7(a), Stock Fund audited statements pp. 1–5 and Notes 1, 3 and 7](https://www.sec.gov/Archives/edgar/data/29440/000002944026000002/8de7a3fff0d1081.htm) | Actual portfolio, annual advisory and separate administration expenses, fee cadence and realized aggregate trading activity |
| dodge-cox-december-portfolio-2025 | dataset | [Dodge & Cox Stock Fund NPORT-P, December 31, 2025, accession 0001193125-26-080198, series and class header, Parts A and C](https://www.sec.gov/Archives/edgar/data/29440/000119312526080198/primary_doc.xml) | Same fund series and share classes, one month-end portfolio, corroboration of actual delivered period conditions |
| dodge-cox-renewal-2026 | dataset | [Dodge & Cox Funds N-CSR, June 30, 2026, Item 7(a), Stock Fund, Board Approval of Investment Advisory Agreement, pp. 12–13](https://www.sec.gov/Archives/edgar/data/29440/000002944026000005/8df07b5f1c23edd.htm) | June 10, 2026 continuation vote, disclosed shared operations and lack of management cost accounting by fund |
| ghgp-product | standard | [WRI and WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 6–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Unit of analysis, resource boundary, activity records and allocation |
