---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.factoring-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Factoring services

## 1. Scope and Applicability

This PCR covers the purchase and administration of a current, initially undisputed US domestic wholesale trade invoice by FCC, LLC, doing business as First Capital Western Region, LLC, for Guru Denim, Inc., a subsidiary of True Religion Apparel, Inc. Guru Denim is the seller of the receivable and the recipient of the factoring service. The domestic wholesale customer is the debtor for goods it received. FCC accepts the receivable, takes ownership, and assumes the approved risk of nonpayment solely from the customer's financial inability to pay. An applicable commercial dispute, seller warranty breach or other contractual exception can trigger recourse. The scope uses invoices accepted within written credit approval and bought at a realized positive price discount. [Sources: `fcc-guru-agreement-2004`, `true-religion-2004`]

The signed agreement sets the price at net invoice amount less the factoring commission and transfers title on FCC's acceptance. It gives FCC separate discretion to make demand-payable, interest-bearing advances against already purchased accounts and to withhold reserves. The September 2004 interim filing and audited December 2004 annual accounts report actual domestic invoice purchases and outstanding factored receivables. The interim note reports USD 2,301,888 of outstanding factored receivables at 30 September 2004. The annual note also distinguishes matured funds, assignments in transit and reserves. Those balances describe program activity. Use the FCC arrangement in operation in 2004 as the historical anchor and the authorized invoice and settlement records to verify a study cohort. The public filings provide no individually matched purchase, realized price, debtor clearance or operating quantities. Merchant Factors Corp. succeeded FCC under another agreement and is outside this case. [Sources: `fcc-guru-agreement-2004`, `true-religion-sep-2004`, `true-religion-2004`]

CPC 3.0 71155 covers services related to buying third-party accounts receivable at a discount. This rule covers the narrower purchase of current domestic wholesale goods invoices under this arrangement. Exclude invoices bought at full recourse from inception, export and consumer receivables, buying delinquent claims for recovery, debt collection without purchase, collateral-only lending, credit insurance, securities origination and securitization. Production and sale of the merchandise belong to the underlying goods system. [Sources: `unsd-cpc3-factoring`, `fcc-guru-agreement-2004`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.factoring-services |
| classification_refs | CPC 3.0 71155 (narrower) |
| covered_products | Independent FCC purchase at a realized discount of current, initially undisputed US domestic Guru Denim wholesale goods invoices with written credit approval, including attributable servicing through closure |
| excluded_products | Initially full-recourse purchases, cross-border and consumer invoices, purchases of delinquent debt for recovery, collection without purchase, separate collateral lending or advance origination, credit insurance, securitization and production or sale of the underlying goods |
| representative_product | One eligible, unique purchased invoice reconciled through documented closure within the declared intake cohort |
| production_route | Credit and invoice review, ownership transfer and purchase-price entry, debtor collection and seller-account reconciliation, with credit-loss and commercial-exception work if observed |
| market_state | Completed bilateral purchase by an independent factor with limited seller recourse for specified exceptions |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Buy an eligible domestic wholesale trade invoice at the contracted and realized discount and service it through reconciled closure |
| How much | One unique, eligible purchased invoice in the declared intake cohort |
| How well | Match the seller invoice, evidence of delivered goods and domestic debtor, written credit approval, FCC acceptance and ownership entry, realized net consideration and documented closure with no unexplained balance |
| How long or cycle | From first factor eligibility work on the submitted case through verified closure and seller account reconciliation by the declared cutoff |
| reference_flow_link | `purchased_invoice` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed discounted domestic wholesale invoice purchase service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | legal seller and factor; governing terms and effective dates; domestic wholesale debtor and currency; current and initially undisputed invoice; written approved amount and terms; invoice eligibility and price basis; debt term and face-value band; evidence of effective transfer and positive realized discount; approved credit-risk and contractual recourse regime; intake window and activity cutoff; closure mix; operating and supplier geographies |

The verified unit group exports `Item(s)` as its reference unit. One item counts the service on one invoice. Split remittances, posted credits, invoice versions, purchase batches, reserve movements and individual processing events do not add items.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `unique_invoice` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one item for each unique eligible purchased invoice corroborated through closure by cp_invoice and invoice_count. Preserve the original seller-debtor-invoice key when versions or payments split. |
| `quantity_basis` | foreground resources and waste | Observed physical property or documented supplier service quantity | Documented unit | Quantify each exchange using a measured physical or evidenced supplier activity unit. Keep currency, credit losses and cash balances in the financial ledger. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | FCC opens actionable eligibility or credit review on a domestic wholesale case submitted by Guru Denim. Match a pre-invoice approval to the eventual invoice or closed unsuccessful case. |
| starting_condition_role | foreground_start |
| product_classification_scope | Factor operations for the discounted purchase of credit-approved current US domestic trade invoices from the named seller |
| recursive_input_rule | Treat the acquired legal claim and the invoiced goods as transaction context. Trace an outside service through the contracted activity once, with supplier coverage recorded. |
| upstream_dataset_requirement | Evidence-matched upstream electricity, actual hosting, equipment, water, office materials and postal supply as applicable, and downstream management of each disposed stream. |
| disclosure | Declare the intake window, work and evidence cutoffs, eligibility and closure tiers, observed work and sites, driver coverage and missing activity or exchange records. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_review` | Include attributable FCC intake, credit checks, invoice and delivery verification, decisions, exception review and account configuration. Apply the specific written terms and amount, including the agreement’s ten-day invoice-to-assignment limit and the customer-level approval balance calculation after credits. Keep failed or withdrawn submissions in the eligible route's work where the route was actually attempted. Exclude the seller's commercial sale, fulfillment and internal invoicing and the debtor's own accounting. | fcc-guru-agreement-2004 |
| `boundary_purchase` | Include FCC acceptance and purchase booking, title-transfer and applicable remittance instructions, purchase statement, and reserve and purchase-payment administration. Exclude separately identifiable originating and servicing of standalone loans or advance facilities. A discretionary advance against a purchased account is recorded separately from earned consideration and does not establish a purchase. Count the factoring work of matching that advance to purchase settlement once. | fcc-guru-agreement-2004; true-religion-2004 |
| `boundary_close` | Include FCC posting and reconciling debtor payments, tracing short payments, resolving credit-risk and dispute exceptions, reconciling linked reserve use or release, and issuing or reconciling the final seller entry. End at verified administrative closure, including applicable documented credit-risk settlement or commercial chargeback. Follow material reserves that remain linked to an invoice until disposition. Where a general reserve persists, document the reconciliation that clears the invoice-specific exposure. Exclude standalone recovery after transfer to a distinct recovery service. | fcc-guru-agreement-2004 |
| `boundary_financial` | Keep invoice face and net amounts, commission, purchase proceeds, advances, interest, reserves, customer cash, recoveries, and chargebacks as financial descriptors. Include operating work to process them. Omit the debtor's financed or underlying activities and the factor's investment, capital deployment or loan principal from this operating inventory. | fcc-guru-agreement-2004; true-religion-2004 |
| `boundary_resources` | Screen attended and remote office work, owned IT equipment and its energy, hosting and networks, water, heating and cooling, refrigerants, office materials, mail, necessary travel and handling of generated waste. Add each material exchange with its own physical identity, source, unit and protocol. Retain covered upstream services and waste treatment and avoid repeating their included resources. | ghgp-product |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| review | Review credit and submitted trade case | required | Include successful and unsuccessful work attributable to the defined purchase route | foreground_production | per reference flow |
| purchase | Accept and book the discounted purchase | required | Match actual written approval, ownership transfer and discounted price | foreground_production | per reference flow |
| close | Service and reconcile purchased account | required | Include actual collection and closure work and applicable dispute and credit-risk work | foreground_production | per reference flow |
| support | Supply and manage attributable operating resources | required | Match each actual exchange to the route's work and site or supplier | foreground_production | per reference flow |

### Process: Review credit and submitted trade case (`review`)

Join signed terms, commercial evidence, credit decision and intake case under cp_casework. Attribute casework for both successful and unsuccessful decisions. An approval alone produces no reference output.

### Process: Accept and book the discounted purchase (`purchase`)

Use cp_invoice to join the accepted assignment and purchase ledger to the original invoice. Use cp_settlement to reconcile purchase consideration separately from new cash advances and other deductions.

### Process: Service and reconcile purchased account (`close`)

#### Outputs

##### Product flows

###### Completed discounted domestic factoring service (`purchased_invoice`)

Include the invoice once when the authorized records show an eligible effective purchase and verified closure. Document ordinary payment, credit-loss settlement or permitted commercial recourse as distinct outcomes.

- Selected flow: Completed discounted domestic wholesale invoice purchase service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_invoice`
- Sources: `fcc-guru-agreement-2004`; `true-religion-2004`

### Process: Supply and manage attributable operating resources (`support`)

The cards identify exchanges to check. For other material exchanges, such as fuel combusted at an observed factor site or manufacture of owned desktop computers, add one card per specific exchange with its own documented amount, compatibility and allocation. Trace fuel-related direct emissions individually when present and keep manufacture and end of life distinct. Check observed resource pathways for overlap with hosted or other purchased services.

#### Inputs

##### Product flows

###### Purchased workplace electricity (`office_electricity`)

Use measured imported kWh at the delivery point for the applicable sites and intervals. Include owned equipment loads only once.

- Selected flow: Grid electricity delivered to factor offices
- Flow property / unit: Energy / kWh
- Amount rule: Attributable observed kWh per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_electricity`
- Sources: `ghgp-product`

###### Delivered workplace tap water (`office_water`)

Use the delivered volume where site records show attributable consumption.

- Selected flow: Tap water delivered to factor offices
- Flow property / unit: Volume / m3
- Amount rule: Attributable observed m3 per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_water`
- Sources: `ghgp-product`

###### Purchased office copy paper (`copy_paper`)

Use attributable actual consumption. If measured by sheet count, use actual sheet dimensions and grammage to convert to mass.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable observed kg per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_paper`
- Sources: `ghgp-product`

###### Purchased virtual-machine compute (`hosted_compute`)

Use supplier-metered and attributed vCPU-hours when that is the verified billing and activity basis. Carry included hardware and electricity in the purchased service boundary.

- Selected flow: Hosted virtual-machine computing service
- Flow property / unit: Computing time / vCPU-hour
- Amount rule: Attributable observed vCPU-hour per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_compute`
- Sources: `ghgp-product`

###### Domestic letter dispatch (`postal_letter`)

Use verified dispatched letters of the evidenced class for the factor route. Extra statements or notices add workload without creating another reference item.

- Selected flow: Domestic postal letter delivery service
- Flow property / unit: Number of items / item
- Amount rule: Attributable observed item per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_post`
- Sources: `ghgp-product`

#### Outputs

##### Waste flows

###### Separately collected office paper waste (`waste_paper`)

Use mass handed to the documented downstream handler. Count its collection and treatment once.

- Selected flow: Waste office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable observed kg per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_waste_paper`
- Sources: `ghgp-product`

###### Retired desktop computer waste (`retired_desktop`)

Use documented waste mass and cohort share over the equipment service life. Match recorded reuse separately and count disposal only upon an actual waste handoff.

- Selected flow: Discarded desktop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable observed kg per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_desktop`
- Sources: `ghgp-product`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `assign_direct` | Assign resources directly through case, site and supplier records before allocating shared pools. Keep one attributable burden for accepted, failed, pending and reopened work assigned to the intake cohort through its cutoff. Payments, reserves and raised capital are not co-products. | fcc-guru-agreement-2004; ghgp-product |
| `allocate_shared` | Split pools by site, function and interval. Use observed processing minutes for staffed work, site occupancy evidence for building support, metered usage for digital services and physical use or handoff for materials and waste. Each share uses the cohort driver divided by the same driver for all activities drawing from that pool, including other contracts and separate lending. Verify that the shares reconcile to the pool. Do not use face value, sale proceeds or fee revenue as workload proxies. | ghgp-product |
| `reconcile_suppliers` | Obtain the actual supplier boundary and include material outside activities once. Deduplicate building and hosting energy, owned and hosted equipment, and treatment bundled into the contractor's inventory. Use sensitivity on justified alternative pool drivers when shares materially affect results. | ghgp-product |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_invoice | close | purchased_invoice | linked invoice, purchase register and final statement | pseudonymous seller-debtor-invoice key, submission case key, shipment evidence, domestic status, invoice and due dates, approved amount and terms, undisputed and current flags, transfer and closure status, cutoff and revisions | Verify the approved original invoice, accepted assignment, effective ownership entry and cleared seller and factor record. Join pre-invoice cases and preserve original keys across splits and corrections. | item | per case and cutoff | bounded intake cohort through verified closure cutoff | FCC and Guru Denim records | per reference flow | matched authorized records with evidence versions |
| cp_casework | review | intake and servicing workload | credit, intake, decision, account and exception task logs | case key, decision and work dates, outcome, issue type, queue, site, effort minutes or measured usage, allocated resources | Reconcile every attempted route case for the intake window through cutoff and link tasks from review, purchase and settlement, including rejection, withdrawal, reopening and unresolved cases. Match unrelated cases to their own route and document any unmatched shared work. | task minute | per task and cutoff | intake window with follow-up through cutoff | factor staff and contracted work sites | per reference flow | authorized queue reconciliation and activity logs |
| cp_settlement | purchase | price and closure evidence | invoice subledger, debtor remittance, reserve journal and seller statement | original invoice key, currency, gross and net face, realized commission and consideration, title date, cash receipts, advances and offset, reserve hold and disposition, adjustment cause and date, reconciliation and clearance | Match FCC and seller entries and verify booked or paid consideration and closure. Separate withholding from final deductions and identify who bears each nonpayment. Preserve later commercial recourse and ledger adjustments. | recorded currency | per event and statement | intake through closure and declared evidence cutoff | authorized factor and seller records | per reference flow | original price and settlement reconciliation |
| cp_electricity | support | office_electricity | electricity meter and utility or landlord statement | site, meter, interval, imported energy, load boundary, allocation driver | Match meter to attributable work intervals and distinguish electricity already in a purchased service. | kWh | metering or billing interval | full cohort work window | actual metered sites | per reference flow | invoice or meter and usage attribution |
| cp_water | support | office_water | site meter or water statement | site, supplied volume, interval, served activities, allocation driver | Match actual deliveries to the site and interval and use measured use or a justified shared driver. | m3 | metering or billing interval | full cohort work window | actual supplied offices | per reference flow | site consumption and driver record |
| cp_paper | support | copy_paper | stock and usage records | site, dates, mass or sheet count, sheet area and grammage, assigned work | Reconcile consumption to issues and stocks and document any count-to-mass conversion. | kg | issue and stock interval | full cohort work window | actual paper use sites | per reference flow | usage records and conversion evidence |
| cp_compute | support | hosted_compute | hosting contract and usage log | supplier, region, workload and interval, vCPU-hours, meter and coverage | Match evidenced usage and supplier boundaries to the workflow. | vCPU-hour | usage interval | full cohort work window | actual supplier and compute region | per reference flow | supplier contract and usage logs |
| cp_post | support | postal_letter | dispatch manifest and supplier record | sending site, case key, dispatch date, class, received invoice or tracking | Count actual dispatched domestic letters and match supplier and service scope. | item | per dispatch | full cohort work window | actual sending sites and postal service | per reference flow | matched dispatch and service record |
| cp_waste_paper | support | waste_paper | segregated waste handoff and supplier record | source site, category, mass, generated and collection dates, treatment route, allocation driver | Match generated office paper waste to documented handoffs and document route and timing. | kg | per collection | full cohort work window and evidenced lag | actual collection sites | per reference flow | collector and route records |
| cp_desktop | support | retired_desktop | asset and disposal history | pseudonymous asset key, type, mass, service life, use dates, reuse or handoff and destination | Link the actual disposal to the asset's use history and attribute use shares. Keep reuse and manufacture records distinct. | kg | per asset retirement | evidenced service life, work window and retirement | actual equipment sites | per reference flow | asset record and documented handoff |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `price_reconciliation` | discounted purchase eligibility | Reconcile gross face to net face using evidenced invoice terms and seller-debtor credits. Use the actual posted consideration before timing-only reserve holds, earlier-advance offsets and distinct advance interest. Reconcile it to the contemporaneous positive net invoice amount less the realized factoring commission. Use the posted factoring deduction once, including when recorded in the reserve ledger, and verify that the discount is positive. Reconcile consideration to seller cash and credits after offsets for documented reserves, advances and any authorized charges. Trace later release, application or chargeback and make each adjustment once. A smaller upfront disbursement by itself cannot establish the purchase or the discount. | cp_invoice; cp_settlement | evidenced price basis, positive discount and closure reconciliation | fcc-guru-agreement-2004; true-religion-2004 |
| `invoice_count` | purchased_invoice | Fix an intake cohort by first actionable factor review within a stated window, with common term, value band and process basis. Reconcile the full intake roster and its outcome by cutoff. D counts the unique eligible original invoices actually approved, bought at a positive discount and reconciled to verified closure. A proven valid purchase followed by an authorized commercial chargeback still contributes one item. A duplicate, an unapproved or unsold invoice, a voided initial purchase, or an unresolved or open invoice contributes zero items. Link amendments of the same invoice and allocate pre-invoice work without creating extra items. Require D greater than zero. If pending or unmatched cases can change D or materially change workload or closure mix, keep the entire result incomplete. | cp_invoice; cp_casework; cp_settlement | D eligible purchased invoice items | fcc-guru-agreement-2004; true-religion-2004 |
| `cohort_normalization` | foreground inventory | For each exchange, divide the direct cohort quantity plus the sum of shared pool quantities multiplied by their verified cohort shares by the same positive D. Use only the roster's work through the declared cutoff, accounting for attributable intake, declined, voided, pending, reopened and subsequent work after the intake window through that cutoff. Quantify work after cutoff separately and revise the affected cohort if later closures or corrections change eligibility or material workload. An unmatched pool, an unresolved material exchange or a zero D cannot support a complete result. | cp_invoice; cp_casework; cp_settlement; cp_electricity; cp_water; cp_paper; cp_compute; cp_post; cp_waste_paper; cp_desktop | observed quantity of each exchange per reference item | fcc-guru-agreement-2004; ghgp-product |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_pair | transaction and cohort | Preserve signed term version, date convention, intake and cutoff, prior approvals, original document keys and dated corrections. Match factor and seller-ledger outcomes. Report initial rejection, pending, ordinary collection, credit-risk settlement and commercial recourse separately. | authorized linked records and signed effective terms |
| dq_cutoff | workload and closure | Keep activity dates separate from postings and evidence dates. Reconcile the full intake roster and work queues through cutoff. Withhold the complete result for material pending or unmatched cases. Report duration and exception mix for actual cohorts. | versioned roster, time records and cutoff reconciliation |
| dq_inventory | exchange quantities and comparability | Record actual facility and supplier data, provenance and allocation. Document absent pathways from evidence and retain missing amounts or identities as unresolved. Public financial or facility totals cannot supply physical amounts, a reference count or a range for this cohort. | meters, service logs, waste manifests and service shares |
| dq_privacy | debtor and seller evidence | Keep debtor, banking, credit and delivery identifiers in protected study records. Release pseudonymized cohort coverage and aggregate ratios, with access controls for auditable reconciliation. | authorized records and data management procedure |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_eligibility` | Verify seller, factor and domestic trade debtor, genuine delivered goods, current and initially undisputed invoice, timely written credit approval and effective ownership transfer. Confirm documentary evidence for actual purchase at positive realized discount. Reject collateral-only or debt collection records as reference evidence. | unsd-cpc3-factoring; fcc-guru-agreement-2004 |
| `validate_price` | Match purchase consideration and title to the original invoice. Separate commission, reserves, cash settlements, advances and any commercial chargebacks. Reconcile all relevant offsets and verify whether the factor or seller bore the exception under the agreement. A schedule or statement alone is insufficient without linked transaction evidence. | fcc-guru-agreement-2004; true-religion-2004 |
| `validate_count` | Count one item per unique eligible original purchased and closed invoice. Verify the actual closing disposition and no unexplained seller/factor balances. Tie the resource numerator to the entire same intake cohort and cutoff and reconcile failed, reopened and pending work. Flag nonpositive D or material unresolved cases and exchanges as incomplete. | fcc-guru-agreement-2004; ghgp-product |
| `validate_inventory` | Check actual quantities, pool coverage and shares, supplier boundaries and physical units. Reject monetary proxies, duplicate burdens and unsubstantiated zeros. Require verified material exchange identities and compatible background datasets for linked use. | ghgp-product |
| `validate_comparison` | Confirm comparability of term, face-value band, approval and recourse conditions, operating geographies, cutoff and outcomes. Reject substitution for general credit or other factoring routes. | unsd-cpc3-factoring; ghgp-product |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Attributional operating inventory per one eligible discounted domestic trade invoice purchased and reconciled through closure |
| downstream_use | Operating service input for an explicitly matched factoring route and cohort |
| allowed_use | Modelling an independently evidenced cohort of the described service with matched term, recourse, workload and cutoff |
| excluded_use | General factoring average, financing or loss accounting, invoice value proxy, financed emissions, replacement for unsecured or secured lending, debt collection or securitization |
| required_metadata | Seller and factor, terms and effective dates, domestic and current status, invoice term and value band, realized discount basis, effective title, D, intake and follow-up cutoffs, closure mix, sites, supplier boundaries and data coverage |
| required_quality_disclosure | Evidence coverage, pending and reopened cases, price adjustment and reserve treatment, unresolved quantities and identities, allocation sensitivity and correction version |
| update_trigger | Changed agreement, receipt or casework process, cutoff, purchase eligibility, settlement allocation, facility or supplier scope, correction or verified exchange identity |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-factoring | official_guidance | [UNSD CPC 3.0 Explanatory Notes, 30 June 2025, pp. 383–384, subclasses 71154, 71155 and 71159](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=383) | Discounted invoice purchase and adjacent credit and securitization boundaries |
| fcc-guru-agreement-2004 | standard | [Executed FCC and Guru Denim Factoring and Security Agreement, March 2004 Form 8-K exhibit 7, §§2, 2.1–2.4, signatures and Schedule A definitions](https://www.sec.gov/Archives/edgar/data/1160858/000108503704000270/factsecagmt.htm) | Actual parties and acceptance, ownership transfer, purchase price and reserve, collection and credit-risk allocation |
| true-religion-sep-2004 | dataset | [True Religion Apparel Form 10-QSB for September 2004, Financial Statements Note 2, p. 11, and Part I Item 2 domestic customer discussion, pp. 19–20](https://www.sec.gov/Archives/edgar/data/1160858/000108503704001232/f10qsb093004.htm) | Evidence of factor purchases and domestic customers in the underlying business during the FCC term. The filing does not match customers to purchased invoices. |
| true-religion-2004 | dataset | [True Religion Apparel Form 10-KSB/A for 2004, Financial Statements Note 2, pp. 34–35, and MD&A Off Balance-Sheet Arrangements, pp. 17–18](https://www.sec.gov/Archives/edgar/data/1160858/000108503705000420/f10ksba123104.htm) | Actual domestic invoice purchases and distinction among outstanding factored receivables, matured funds, in-transit assignments, reserves, recourse and the replacement arrangement |
| ghgp-product | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, Chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Service inventory boundary, data collection, physical attribution and allocation |
