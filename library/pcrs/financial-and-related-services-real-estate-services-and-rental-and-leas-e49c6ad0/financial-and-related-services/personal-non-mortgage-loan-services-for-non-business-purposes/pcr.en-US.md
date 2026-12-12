---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.personal-non-mortgage-loan-services-for-non-business-purposes
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Origination of a UK unsecured personal debt consolidation loan

## 1. Scope and Applicability

This PCR covers one UK lender's origination and reconciled funding of a written fixed-term unsecured personal loan for consolidating existing consumer debt. The originating lender directly pays at least one existing consumer creditor. A distinctly identified earlier consumer account with the same lender qualifies as a creditor payment if the lender's records show that the proceeds were applied to that account. A documented portion disbursed to the borrower under the same agreement is part of the same origination. Count the funded and reconciled service once under the original loan agreement. [Sources: `unsd-cpc3-personal-nonmortgage` `fos-natwest-consolidation` `fos-halifax-consolidation`]

CPC 3.0 subclass 71133 includes secured and unsecured personal non-mortgage loans with fixed or flexible terms and lines of credit. This PCR covers a narrower route. Exclude secured facilities including mortgages, business or unverified uses, revolving or overdraft products, credit card lending and merchant sales finance. Also exclude loans paid exclusively to the borrower, referrals and brokerage, renewals or transfers of an existing loan, and investment or portfolio operation. Scheduled repayment, account servicing after funding closeout and later complaint handling are separate activities. [Sources: `unsd-cpc3-personal-nonmortgage` `fos-halifax-consolidation`]

In DRN-4676292 the Financial Ombudsman Service records a fixed-term NatWest personal debt consolidation loan and verified lender records showing direct disbursements to several previous creditors. In the separate DRN-5698257 case, it records a Bank of Scotland fixed-sum consolidation loan through Halifax, the lender's direct settlement of its own earlier consumer card balance and the deposit of the remainder to the borrower. The borrower's later payment to another creditor is a separate event. The two lenders describe unsecured consolidation products in current public guidance. Use the study's signed agreement and matched funding and reconciliation records to establish unsecured and fixed-term status and reconcile completion. The public cases do not supply that full historical record or physical inventory quantities. [Sources: `fos-natwest-consolidation` `fos-halifax-consolidation` `natwest-unsecured-product` `halifax-unsecured-product`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.personal-non-mortgage-loan-services-for-non-business-purposes |
| classification_refs | CPC 3.0 71133, narrower |
| covered_products | Original, reconciled UK fixed-term unsecured personal consolidation loan with actual lender-direct payment of at least one existing consumer debt |
| excluded_products | Mortgages and other secured credit, business and ambiguous use, revolving credit, card lending, merchant credit, borrower-only disbursement, referral, existing facility renewal or transfer, separate servicing and investment |
| representative_product | One completed and reconciled origination with a lender-direct creditor payment under a unique original unsecured personal agreement |
| production_route | Accept application into origination record → establish issued agreement → execute and confirm disbursements → reconcile closeout and record handover |
| market_state | New lender-originated advance actually disbursed and reconciled for personal debt consolidation |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Originate and complete funding and origination reconciliation of one UK fixed-term unsecured personal debt consolidation loan with lender-direct payment to an earlier consumer creditor |
| How much | One completed origination under one unique executed loan agreement |
| How well | Match the original signed fixed-term agreement, unsecured and consumer purpose terms, executed disbursements and recipient posting or equivalent confirmed receipt, and reconciled closeout. |
| How long or cycle | From recorded application intake to reconciled funding closeout and handover. Include eligible corrections tied to origination and segregate distinct servicing. |
| reference_flow_link | `completed_origination` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Reconciled origination of one UK fixed-term unsecured personal debt consolidation loan with lender-direct settlement |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | coded originator and agreement, originating lender and consumer roles, fixed term and no security, existing consumer debt purpose, lender-direct recipient and applied payment evidence, any accompanying borrower payment, reconciled closeout and correction state, study period and covered operating region, activity and supplier coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_origination` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count 1 Item(s) per unique eligible executed agreement with confirmed disbursements and reconciled closeout using cp_origination. Instructions, tranches, recipients, reversals and reissues do not add outputs. |
| `measure_resources` | foreground resources | Property supported by each actual exchange | Matched native unit | Collect original resource units and documented conversions. Keep supplier service-hours distinct from staff time and electricity. Financial amounts serve reconciliation only and never measure the reference flow or a physical exchange. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Lender intake record for an intended UK fixed-term unsecured personal consolidation loan and at least one identified earlier consumer debt to be paid directly by the lender |
| starting_condition_role | foreground_start |
| product_classification_scope | Actual originating lender's fixed-term unsecured UK personal debt consolidation loan issued with direct settlement of at least one existing consumer debt, through reconciled origination closeout |
| recursive_input_rule | Treat existing debts and facilities as starting conditions. Follow actual origination, disbursement and reconciliation resources, including integral purchased support where measured. |
| upstream_dataset_requirement | Match actual energy, device production or end of life, hosted workloads, purchased payment support, materials and treatment by physical unit, geography, period and coverage. |
| disclosure | State origination start and closeout, coded roles, recipient route, actual correction and reconciliation status, observation window, equipment and supplier coverage, and the split from subsequent servicing. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `include_originator_activity` | Include the originating lender's actual intake and agreement work, issue, execution of in-scope payments, confirmation, reconciled funding closeout and closely associated handover. Include actual work of contractors for these stages where attributable. External creditor receipt establishes completion. Include only evidenced settlement-support activity obtained by the originator, with explicit supplier coverage. | `fos-natwest-consolidation` `fos-halifax-consolidation` `ghgp-product-standard` |
| `separate_receipt_and_servicing` | Recognize creditor receipt using matched applied-payment or equivalent records. Track properly evidenced same-agreement payments to the borrower without adding outputs. Keep borrower-initiated payments, operation of old credit accounts, subsequent scheduled repayments and loan servicing, complaint handling, portfolio transfers, principal and interest outside the physical boundary. | `fos-natwest-consolidation` `fos-halifax-consolidation` `ghgp-product-standard` |
| `trace_closeout_and_retry` | Link retries, reissues and origination-related returns or corrections to the original instrument. Count completed cases only after final material funding differences are resolved through the declared closeout cutoff. Fully reversed, canceled, unfunded and materially unresolved cases have zero qualifying outputs. Retain actual comparable unsuccessful work in the relevant closed cohort resource pool once. When a material correction becomes known after the cutoff, link it to the earlier agreement and disclose any impact on a revised reconciliation and count. | `fos-natwest-consolidation` `fos-halifax-consolidation` `ghgp-product-standard` |

## 6. Process Inventory Structure

Split the lender's actual origination work into application and agreement, funding and confirmation, and reconciliation and handover when those stages can be measured. Use atomic exchanges for measured utilities, device production and disposal, externally procured transaction or computational support, consumables, and waste. Include material work-related travel or external services only with scope and compatible physical activity factors. Retain de-identified records with coded case and operating-region links. Keep the funds advanced, payment value, loan and old account balances, fees, assets and routine borrower or creditor account operation outside the physical inventory. Include foreground elementary flows only where observed and accompanied by an evidenced exchange and compartment.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| personal_consolidation_origination | Originate, fund and reconcile an unsecured personal consolidation loan | required | Matched original fixed-term agreement, executed and confirmed lender-direct settlement of existing consumer debt, and reconciled closeout | foreground_production | per reference flow |

### Process: Originate, fund and reconcile an unsecured personal consolidation loan (`personal_consolidation_origination`)

#### Inputs

##### Product flows

###### Attributable grid electricity (`office_electricity`)

Include actual measured workplace and endpoint electricity attributable to the origination stages and reconcile overlapping meters and supplier coverage.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed metered electricity per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Source ids: `ghgp-product-standard`

###### Attributed laptop production (`laptop_production`)

Include a production share of actual lender equipment used for this scope. Trace equipment treatment separately where evidenced.

- Selected flow: Laptop computer production
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed production-equivalent laptop quantity per reference flow from cp_devices.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_devices`
- Source ids: `ghgp-product-standard`

###### Purchased hosted computing workload (`hosted_computing`)

Include an actual attributable hosted workload where the supplier documents a compatible service-hour and the energy, equipment and network coverage.

- Selected flow: Hosted computing service
- Flow property / unit: Time / h
- Amount rule: Attributed measured supplier service-hours per reference flow from cp_supplier, using the supplier's verified workload unit.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Source ids: `ghgp-product-standard`

###### Attributed office paper (`office_paper`)

Include the actual mass of paper consumed in originating and reconciling qualifying work. Distinguish use from general procurement.

- Selected flow: Office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed paper mass per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Reconciled personal consolidation loan origination (`completed_origination`)

Count the unique eligible executed agreement with confirmed qualifying creditor payment and completed funding reconciliation. Trace all related payment and correction records to that agreement.

- Selected flow: Reconciled origination of one UK fixed-term unsecured personal debt consolidation loan with lender-direct settlement
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_origination`
- Source ids: `unsd-cpc3-personal-nonmortgage` `fos-natwest-consolidation` `fos-halifax-consolidation`

##### Waste flows

###### Separately collected office paper waste (`office_paper_waste`)

Include attributable separately collected paper waste with actual transfer and treatment evidence. Identify any other actual waste and its route separately.

- Selected flow: Separately collected office paper waste
- Flow property / unit: Mass / kg
- Amount rule: Attributed paper waste mass per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `subdivide_originator_work` | First assign measured direct activity to the matching origination stage. Subdivide separate acquisition, servicing or portfolio functions and unrelated products. For unavoidable shared pools use measured workload, device time, work time or area-time linked causally to the specific exchange. Reconcile the disjoint assigned shares to the measured total and disclose the residual. | `ghgp-product-standard` |
| `deduplicate_counterparty_activity` | Reconcile office electricity, device use and external supplier coverage. Treat confirmed creditor legs, borrower deposits and closeout documents as features of one output. Attribute only verified integral external work obtained by the originating lender and exclude ordinary operation of creditor accounts. Do not allocate physical exchanges by principal, fees, balance, interest or payment value. | `fos-natwest-consolidation` `fos-halifax-consolidation` `ghgp-product-standard` |
| `align_pool_and_outputs` | Use the same origination route and resource coverage for the pool and its completed agreements. Retain comparable closed unsuccessful work and origination corrections in that pool once. Where activities or stages cross reporting periods, link them by agreement and reconcile any lag before aggregating. | `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_origination | personal_consolidation_origination | completed_origination | Origination file, executed agreement and linked funding and closeout records | Coded lender and instrument, consumer purpose and security terms, fixed term and issue state, matched executed payment instructions and references, recipient and party roles, recipient status, borrower deposit if any, returns, corrections, reconciliation state and cutoff | Match the executed terms and payment instructions to the lender's actual disbursement, creditor application or equivalent confirmed receipt. Verify all required disbursement legs and final status. Keep identities and monetary amounts outside the model. Deduplicate by originating lender and agreement. | Item(s) | Each origination and closeout change | Application intake through origination closeout and declared correction cutoff | UK lending scope and evidenced originator operating regions | per reference flow | Executed agreement, linked payment instructions and execution and receipt or posting records, reconciled closeout and archived correction evidence |
| cp_electricity | personal_consolidation_origination | office_electricity | Metered electricity and work records | Grid region and voltage, reading interval, observed kWh, dedicated loads, disjoint pooled workloads, supplier coverage | Link meter readings to recorded origination activities. Subtract already measured subloads as required before allocating the remaining pool by a verified resource driver. | kWh | Each meter or activity period | Actual attributable origination activity dates | Included operating and remote-work regions | per reference flow | Meter readings, coverage map, work log and balanced allocation |
| cp_devices | personal_consolidation_origination | laptop_production | Device inventory and usage record | Device category, actual eligible use and total matched use, production coverage, evidenced life and treatment coverage | Match device production data and allocate a documented share over eligible service-life use. Reconcile recorded asset shares and separately documented treatment with supplier assets. | Item(s) | Each asset and allocation period | Eligible origination work and evidenced device life | Actual device use and supply regions | per reference flow | Asset and use records, service-life evidence and balanced equipment allocation |
| cp_supplier | personal_consolidation_origination | hosted_computing | Supplier workload and coverage record | Actual attributable and pool service-hours, supplier region, workload definition, electricity, hardware and network boundaries | Match the reported workload to the supplier unit and period. For other material purchased support, collect its own compatible physical activity units. Check the service boundary and overlap with on-site resources. | h | Each supplier reporting period | Actual contracted activity for origination | Included supplier and workload operating regions | per reference flow | Supplier activity data with a documented workload unit, boundary and overlap check |
| cp_materials | personal_consolidation_origination | office_paper, office_paper_waste | Materials issue and waste transfer record | Paper grade, issue and applied quantity, measured mass, collection and treatment route | Link actual consumption and separately tracked waste to eligible work. Use measured mass or verified unit mass and reconcile treatment coverage. | kg | Each materials issue and waste transfer | Actual consumption and waste transfer periods | Included sites and treatment regions | per reference flow | Issue records, mass evidence, waste transfer and treatment records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_reconciled_originations` | completed_origination | Count one per unique originating lender and executed agreement when unsecured fixed-term personal use, at least one received lender-direct payment and complete qualifying closeout are verified. Retain reversals, returns and retry lineage. Count zero for a fully reversed or materially unresolved advance. | cp_origination | Eligible origination count in Item(s) | `fos-natwest-consolidation` `fos-halifax-consolidation` |
| `attribute_physical_activity` | office_electricity, laptop_production, hosted_computing, office_paper, office_paper_waste | Add directly traced quantities and the assigned remaining pool quantity. Compute the pool share using the eligible measured driver divided by the positive matched total driver. For device production use eligible utilization over evidenced lifetime utilization, and verify the total attributed fraction stays within the documented asset coverage. | cp_electricity, cp_devices, cp_supplier, cp_materials | Attributable physical exchanges in their own units | `ghgp-product-standard` |
| `normalize_per_origination` | all inventory flows | Divide eligible attributable quantities by the positive count of completed originations of the same period, route and resource pool. For a single completed origination and directly traced work apply the observed physical totals. Reconcile and disclose actual unsuccessful work where included and report the separate material data gaps. | cp_origination, attributable physical exchanges | Inventory exchange quantities per reference flow in their own units | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_executed_origination` | completed_origination | Verify independently identifiable actual originator, signed terms, scope and executed payment with right recipient, origination closeout and correction status. Distinguish same-originator settlement, unrelated creditor receipt and later borrower payment. Hold cases with unclear terms or incomplete material funding reconciliation. | cp_origination, signed terms, matched ledger and creditor receipt or posting, reconciled settlement state |
| `quality_physical_dataset` | all inventory flows | Use matched time, geography, coverage, physical measurements and supplier definitions. Distinguish documented absence from unmeasured or inaccessible data. Disclose material gaps and sensitivity to shared-pool drivers. | cp_electricity, cp_devices, cp_supplier, cp_materials and shared resource reconciliation |
| `quality_temporal_privacy` | all inventory flows | Retain traceability through coded IDs and linked closeout and correction dates. Use actual activity periods and coarse geographic coverage. Preserve restricted record lineage without publishing borrower details, account identifiers or financial values. | cp_origination and dated activity-pool and allocation records |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_scope` | Verify the original UK fixed-term unsecured agreement, existing consumer debt purpose, lender origination role and confirmed lender-direct payment. Exclude business use, revolving or secured credit, referrals, cases with borrower-only payment and repayment or transfer of an already originated facility. | `unsd-cpc3-personal-nonmortgage` `fos-natwest-consolidation` `fos-halifax-consolidation` |
| `validate_reference` | Verify that 1 Item(s) represents one eligible unique completed origination. Reconcile creditor and accompanying borrower payments and corrections with final settlement records, and reject duplicated, canceled, fully reversed, unfunded or materially unresolved cases. | `fos-natwest-consolidation` `fos-halifax-consolidation` |
| `validate_inventory` | Require a positive matched denominator, evidenced attributable activities and no double counting across origination, suppliers and separate servicing. Require compatible physical units, defensible allocation and explicit material gap and zero-use evidence. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Background service for one completed reconciled UK fixed-term unsecured consumer debt consolidation origination with lender-direct settlement |
| downstream_use | Apply when lender role, instrument and payment route, origination period and operating and supplier coverage are comparable. |
| allowed_use | Actually supplied eligible origination with confirmed creditor application, signed terms and documented funding closeout |
| excluded_use | Mortgage or wider finance footprint, brokerage, borrower-only settlement, servicing through maturity, transfer and investment, monetary inventory proxy |
| required_metadata | Coded lender and agreement, consumer purpose and fixed-term unsecured scope, actual payment routes, stage and geography coverage, closeout cutoff and correction state, supplier boundary and allocation |
| required_quality_disclosure | Evidence and gap status, route and denominator reconciliation, corrections and pool membership, original and supplier unit definitions, overlap and sensitivity, any physical exclusions |
| update_trigger | Changes to lender role or contract and payment route, origination closeout rules, geography, collection or supplier system coverage or material exchange drivers |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-personal-nonmortgage | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 382–383, subclasses 71132, 71133, 71134, 71139 and 71151. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=382 | Defines the broader non-mortgage personal class and adjacent excluded lending services. |
| fos-natwest-consolidation | literature | UK Financial Ombudsman Service, DRN-4676292, p. 1, “What happened”. https://www.financial-ombudsman.org.uk/decision/DRN-4676292.pdf#page=1 | Records actual fixed-term personal origination and NatWest's direct payments to several earlier lenders. No full executed security terms, reconciled study file or physical resource quantities supplied. |
| fos-halifax-consolidation | literature | UK Financial Ombudsman Service, DRN-5698257, pp. 1–2, “What happened” and the payment recount on p. 2. https://www.financial-ombudsman.org.uk/decision/DRN-5698257.pdf#page=1 | Records a separate Bank of Scotland fixed-sum origination through Halifax, lender-direct settlement of its own older consumer balance, deposit to borrower and separate later borrower payment. No complete original terms or physical study records supplied. |
| natwest-unsecured-product | literature | NatWest, Debt Consolidation, official product description, unsecured personal consolidation description. https://www.natwest.com/loans/debt-consolidation.html | Corroborates the unsecured personal mechanism as currently offered independently of the historical case terms. |
| halifax-unsecured-product | literature | Halifax, Debt Consolidation Loans, official product description and unsecured loan FAQ. https://www.halifax.co.uk/loans/what-you-can-borrow-for/debt-consolidation.html | Corroborates the current unsecured personal mechanism and lender role, independently of historical cases. |
| ghgp-product-standard | standard | World Resources Institute and World Business Council for Sustainable Development, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Unit of analysis, inventory boundary, data quality and allocation by physical relationship. Supplies no foreground case quantities. |
