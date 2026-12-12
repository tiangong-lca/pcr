---
pcr_id: pcr.business-and-production-services.support-services.combined-office-administrative-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Quarterly outsourced routine office administration bundle

## 1. Scope and Applicability

Apply to a full calendar quarter of recurring U.S. business-to-business office administration supplied under one package by a legally distinct external provider. The supplier is accountable for delivering the package. The client receives and accepts work from at least two distinct routine functions covered by the same package, and the parties reconcile the applicable fee and adjustments. Eligible functions include routine clerical or reception work, ordinary invoice handling or bookkeeping, records administration and ordinary personnel or payroll administration. Two tasks within a single function, two invoices, or two staff assignments do not establish a combination. Verify actual delivery of each included function against the contract effective during the quarter.

Anworth Mortgage Asset Corporation and Pacific Income Advisers (PIA) signed agreements on July 25 and December 29, 2008. The December text identifies the parties as separate corporations in Maryland and Delaware, lists administrative and secretarial work, bookkeeping, HR and reception among the scheduled services, and specifies quarterly calculation and payment in arrears. The April 2009 proxy confirms the chronology and reports a related-party relationship. Use the signed agreement for the operative settlement terms. Anworth's quarterly filings for March and June 2009 report administrative and related services from PIA and fees paid during those quarters. Its audited FY2009 statements report paid administrative-agreement fees separately from PIA office sublease charges. The parties are legally distinct and related. The disclosed package includes services and equipment besides the routine functions selected here. These records establish an operating recurring arrangement and its payment cadence. Foreground records must verify which functions were actually delivered and accepted for a quarter, and which period each payment settled.

CPC 3.0 subclass 85931 covers contract or fee-based combinations of day-to-day office administration. This PCR targets its defined quarterly outsourced bundle. Exclude stand-alone copying, mailing, document preparation, audit, professional accounting or advice, personnel supply, investment management, portfolio accounting and trades, separate real estate, and stand-alone IT support or equipment supply. A supplier's ordinary use of attributable premises, equipment or purchased digital services can contribute to the office service inventory when their resource use is evidenced and separated from distinct outputs.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.combined-office-administrative-services |
| classification_refs | CPC 3.0 85931 Combined office administrative services, narrower scope |
| covered_products | One accepted and reconciled full quarter of multiple routine administrative functions delivered under one package to a U.S. business by a legally distinct provider |
| excluded_products | Single-function office work, staffing, independent audit or advisory work, investment or portfolio operations, separate leasing, equipment or stand-alone IT services |
| representative_product | A single-quarter package of routine clerical work and payroll administration received under one external office support contract |
| production_route | Establish contracted functions and effective service period → deliver and document the recurring work → reconcile delivery and acceptance for each included function → close the period and applicable fee |
| market_state | Full period delivered, each included function documented and accepted, agreed charges and adjustments reconciled |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply multiple routine office administration functions as one contracted package to one client by a legally distinct external provider |
| How much | 1 accepted and reconciled full-quarter office administration bundle |
| How well | Document at least two distinct delivered functions and their client acceptance with the applicable approved charge and correction records |
| How long or cycle | One full calendar quarter of service and its attributable onboarding and closeout through the declared evidence cutoff |
| reference_flow_link | accepted_office_bundle |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted and reconciled full-quarter outsourced routine office administration bundle |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Masked supplier and client keys with separate legal entities and any related-party overlaps; Contract and effective amendment or scope version; Full quarter dates with reporting cohort and evidence cutoff; Delivered function mix and service level or workload; Function-level delivery and client acceptance evidence with masked record links; Applicable fee and settlement reconciliation with correction state; Sites and delivery mode with task-resource coverage; Separated services and allocation method with gaps |

The native Item(s) conversion factor is 1. Count one package for the same client, contract and full quarter regardless of its invoice count, number of employees, number of work records or fee. State the qualifiers in foreground dataset metadata or traceable protected records referenced by the dataset.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_quarter_bundle | accepted_office_bundle | Number of items | Item(s) | Use cp_acceptance to count each qualifying reconciled original bundle period once. Use the eligible count N as the common inventory denominator. |
| keep_exchange_units | Inventory rows | Exchange-specific property | Exchange-specific unit | Divide the quantity of each attributable resource by N, retaining its measured or supplier-reported numerator unit. Task hours and charges alone establish neither an exchange quantity nor the reference count. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Legally distinct supplier, effective routine office package and applicable client service period |
| starting_condition_role | Start of attributable foreground service setup and recurring delivery, including an evidenced share of reusable setup |
| product_classification_scope | CPC 3.0 85931 contract office administration narrowed to a delivered and accepted full-quarter routine package |
| recursive_input_rule | Include established attributable energy, equipment, consumables, contracted inputs and waste treatment upstream without overlapping exchange boundaries |
| upstream_dataset_requirement | Match actual quantity unit, service or product scope, technology, region and period, and check supplier coverage for integrated equipment, energy and treatment |
| disclosure | Declare supplier and client roles, related-party or shared staff and sites, service mix and dates, accepted work and adjustments, exclusions, unmatched exchanges and allocation limits |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| scope_delivery | Supplier activity | Include attributable preparation, routine service delivery, handoff and client acceptance support. Verify responsibility with contracts and workload evidence when people and facilities serve both the supplier and client. | anworth-pia-dec-2008, anworth-2009-audited, ghg-product-standard |
| split_deliverables | Supplier-to-client boundary | Separate specialist audit and advice, investment and separately supplied staffing, property, equipment, telecom and IT outputs. Count actual resources used for the eligible routine bundle when attributable and disjoint from resources assigned to the separate outputs. Where the material shares cannot be isolated, hold quantitative use. | unsd-cpc-3, anworth-pia-dec-2008, anworth-2009-audited, ghg-product-standard |
| cover_upstream | Facilities, equipment and purchased services | Check where activities actually occur and who accounts for energy and equipment. Screen heating, cooling, water, materials and toner, owned and supplier hardware production and end of life, digital hosting or telecom, postal transport, material travel, waste and direct emissions. Add each material exchange separately with appropriate evidence and document exclusions. | anworth-pia-dec-2008, ghg-product-standard |
| period_close | Period cutoffs | Tie relevant early setup, later rework and authorized adjustments to their original package periods. Settlement after quarter end does not shift the service period. Keep the same cutoff for eligibility and resource reconciliation and identify late corrections for subsequent revision. | anworth-pia-dec-2008, anworth-2009-quarter-reports, ghg-product-standard |

## 6. Process Inventory Structure

Verify which illustrative foreground exchange definitions apply to actual operations and purchase records. Record additional material exchanges individually. Keep work and acceptance records for each routine function, even when they share the process and resource pools. Identify the resources used for paperless and remote work. Use actual records to justify exclusions and quantify any material substitute, including attributable remote workplace or hosting loads.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| perform_admin | Carry out contracted routine administration | required | Effective package and at least two qualifying delivered functions | Deliver the documented functions | Resources per accepted bundle |
| handle_records | Handle records and routine correspondence | conditional | Stand-alone purchase or physical handling attributable to functions in the eligible bundle | Store or transmit supporting office records | Resources per accepted bundle |
| close_package | Confirm and reconcile the service quarter | required | Client acceptance and fee reconciliation can be joined to actual service work | Evidence of accepted delivery and financial closure | 1 reconciled full-quarter bundle |

### Process: Carry out contracted routine administration (`perform_admin`)

#### Inputs

##### Product flows

###### Office electricity (`office_electricity`)

Use facility or device submeter consumption. Where shared, reconcile the attributed device and relevant shared facility loads to facility totals.

- Selected flow: Purchased grid electricity at the office supply point
- Flow property / unit: Energy / kWh
- Amount rule: Attributable office electricity in kWh divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard`

###### Copy paper (`copy_paper`)

Include consumed stock matched to the actual paper specification where this kind of paper is used. Quantify separately evidenced different stocks as separate exchanges.

- Selected flow: Uncoated white office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable mass of copy paper in kg divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper`
- Sources: `ghg-product-standard`

#### Outputs

##### Waste flows

###### Separated waste office copy paper (`waste_office_paper`)

Include physically segregated paper sent for recorded waste treatment where applicable. Preserve the waste handoff and exclude waste already covered by a verified purchased service.

- Selected flow: Separated waste office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable separated office copy paper waste in kg divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_waste`
- Sources: `ghg-product-standard`

### Process: Handle records and routine correspondence (`handle_records`)

#### Inputs

##### Product flows

###### Purchased physical records storage (`physical_archive`)

Include supplier-recorded occupied carton-days attributable to routine administration where that purchase exists. Use a matching storage service and check coverage of transport and facility energy.

- Selected flow: Physical archive carton storage service
- Flow property / unit: Storage occupancy time / carton-day
- Amount rule: Attributable archive carton-days divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_archive`
- Sources: `anworth-pia-dec-2008`, `ghg-product-standard`

###### Ordinary letter dispatch (`letter_dispatch`)

Count dispatched ordinary letters in one verified postal product and weight band. Separate postal service from any independent bulk mailing output or any already covered transport.

- Selected flow: Domestic ordinary letter postal service in the verified weight band
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable ordinary letters accepted by the postal supplier divided by N
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_post`
- Sources: `unsd-cpc-3`, `ghg-product-standard`

### Process: Confirm and reconcile the service quarter (`close_package`)

#### Outputs

##### Product flows

###### Accepted quarter of combined administration (`accepted_office_bundle`)

Record one qualifying bundle using the matched contract, delivery records for the documented combination, client acceptance and final fee and adjustment reconciliation.

- Selected flow: Accepted and reconciled full-quarter outsourced routine office administration bundle
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: `unsd-cpc-3`, `anworth-pia-dec-2008`, `anworth-2009-audited`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_before_allocation | Shared staff, equipment and sites | Subdivide direct material and supplier activity by scope, client, site and function. Allocate shared device loads from recorded duty time and measured power by operating state. Allocate shared facility loads from evidence of served area and occupancy time where they explain use. Use attributed device time, archive carton-days or handled letters only for pools for which that driver is causal and compatible. Reconcile direct, allocated and unassigned activities to measured supplier or site totals. | anworth-2009-audited, ghg-product-standard |
| isolate_other_scope | Parallel and adjacent services | Record routine function time and physical resources by the supplier and client roles actually served, including staff working for both parties. Keep separately supplied premises, staffing, equipment, independent specialist activity and other clients in distinct pools. Trace verified externally provided supporting services once. Inseparable material overlap or a missing causal basis blocks quantitative use. | unsd-cpc-3, anworth-pia-dec-2008, anworth-2009-audited, ghg-product-standard |
| reconcile_periods | Rework and service windows | Count each unique client and package for the full accepted quarter once. A partial quarter, duplicate milestone, unresolved rejection or single-function period contributes zero reference items. Attribute failed work, shared setup and agreed corrections to their originating service and time pool where causal evidence supports the link. Link later approved corrections to the original quarter without counting another item and disclose the closeout policy. | anworth-pia-dec-2008, anworth-2009-quarter-reports, ghg-product-standard |
| separate_payment | Fees and recorded activity | Use fees, credits and settlement postings to demonstrate scope and financial reconciliation. Use actual physical quantities or documented activity measures for the foreground and causal allocation. Exclude currency, client payroll disbursements and equity from exchange quantities and allocation drivers. Require N greater than zero for normalization. | anworth-pia-dec-2008, anworth-2009-audited, ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | close_package | Qualifying service output | Agreement, supplier work records, client acceptance and financial close | Masked client, supplier and package keys, agreement version, quarter dates, routine function register, delivered work and dates, client acceptance status, amount and reconciliation evidence, adjustments and disputes | Match the effective agreement with actual work records by distinct routine function, client signoff or documented equivalent, and applicable invoice or fee-ledger settlement. Map any cross-period or bundled payment to the eligible service period with reconciling records. | Item(s) | Each contract quarter and closeout changes | Full calendar quarter and declared evidence cutoff | One legally distinct supplier and client with matching agreement and service sites | per reference flow | Protected matched keys, dated records per function, reviewed acceptance and settlement |
| cp_work | perform_admin | Allocation driver and service coverage | Time and duty logs, work queue and asset records | Function, client or pool key, period, recorded time, device state, occupancy, site, duty or workload and role | Reconcile logged workload to service records and resource periods. Separate supplier work from client work and identify shared, dedicated and residual use. | h | Each task or justified sampled interval | Full quarter with attributable setup and later rework | Supplier and attributable service activity at any client site | per reference flow | Observed timing and scope, documented sampling, balanced resource pool |
| cp_power | perform_admin | Office electricity | Meter, bill, submeter and equipment logs | Meter and site, supply region and voltage, period, kWh, device draw and use, covered space, allocation key | Reconcile measured meter and allocated loads using cp_work and actual meter coverage. Resolve whether a separate lease or hosting dataset already covers the same electricity. | kWh | Meter interval and billing cycle | Quarter plus attributable setup and closeout activity | Performing office or compatible shared site | per reference flow | Verified meter and assignment boundary, equipment duty and shared load reconciliation |
| cp_paper | perform_admin | Copy paper input | Stock issue and item specification records | Office, stock code, sheet or pack count, dimensions and grammage or pack net mass, issue/return balances, client or task key | Net the service's actual paper issues and returns. Use the verified net mass or sheet count times measured sheet mass, with declared conversions. | kg | Stock issue or reconciliation period | Full quarter and attributable corrective work | Office or attributable offsite preparation | per reference flow | Matched stock movements, part type, documented net mass and balance |
| cp_waste | perform_admin | Separated office paper waste | Weighing, pickup and treatment records | Waste stream, weight, site and date, customer/activity share, collector and facility, treatment class | Reconcile segregated waste mass to weigh records and actual handoff. Apply a documented partition when several activities use one stream. | kg | Each attributable waste collection | Generation and linked collection or closeout intervals | Performing office and identified collection or treatment scope | per reference flow | Weigh records, custody and treatment boundary, no duplicated contracted treatment |
| cp_archive | handle_records | Purchased physical records storage | Supplier activity record and storage register | Supplier service scope, archive account, masked record group, carton-day basis, dates, transfer and service coverage | Match actual occupied carton-days to eligible administrative records and reconcile shared use against supplier totals. Keep transportation coverage explicit. | carton-day | Each supplier activity period | Matched service quarter and attributable closeout use | Actual contracted archive service and storage site | per reference flow | Actual storage ledger, supplier basis and reconciled occupancy |
| cp_post | handle_records | Ordinary letter dispatch | Dispatch and postal supplier acceptance records | Postal product, dispatch date, piece count by confirmed weight band, task or client key, embedded transfer scope | Count post-office-accepted ordinary pieces by verified product and weight band. Reconcile duplicates and any separate fulfillment or delivery service coverage. | Item(s) | Each recorded dispatch | Full quarter and attributable later dispatch | Actual contracted postal product and applicable service area | per reference flow | Dispatch and supplier receipt counts, matched band and verified coverage |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- |
| count_bundles | accepted_office_bundle | Count distinct accepted packages for a complete quarter and confirm at least two delivered eligible functions, fee reconciliation and complete closeout under cp_acceptance. | cp_acceptance | Eligible count N | anworth-pia-dec-2008, anworth-2009-quarter-reports |
| calc_power | office_electricity | Sum direct and physically allocated attributable kWh and divide by N. | cp_power, cp_work, N | kWh per accepted bundle | ghg-product-standard |
| calc_paper | copy_paper | Sum net attributable paper mass in kg and divide by N. | cp_paper, cp_work, N | kg copy paper per accepted bundle | ghg-product-standard |
| calc_waste | waste_office_paper | Sum traced or physically allocated segregated office copy paper waste in kg and divide by N. | cp_waste, cp_work, N | kg segregated waste copy paper per accepted bundle | ghg-product-standard |
| calc_archive | physical_archive | Sum attributable supplier-recorded occupied carton-days and divide by N. | cp_archive, N | carton-day per accepted bundle | ghg-product-standard |
| calc_post | letter_dispatch | Sum the attributable postal pieces for the verified product and weight band and divide by N. | cp_post, N | Posted pieces per accepted bundle | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_delivery | Eligible functions and acceptance | Confirm multiple actual distinct functions were part of one paid package and each was delivered and accepted under the applicable terms. Keep names of staff, raw identifiers and confidential records in protected source systems. | Linked and masked agreement, task, acceptance and settlement records |
| quality_inventory | Resource limits and sources | Check geography, period, service composition, data reliability, equipment and supplier coverage, and defensible resource attribution for each material exchange. Flag missing amounts or uncertain exchange identity rather than presuming zero. | Meter and supplier records, stock balances, workload samples, matching background datasets and allocation reconciliation |
| quality_cutoff | Corrections and comparability | Tie invoice timing and replacements to the same service quarter and retain a revision record. Record workload and service level per function so users can restrict comparisons to equivalent function combinations and intensity. | Closeout and change log, approved service evidence and actual delivery indicators |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_bundle | Service and parties | Require two distinct delivered and accepted routine functions under one package, a legally distinct outside supplier and a full covered quarter with reconciled charges. Document related-party and personnel overlap. Reject new output when supporting records cover only a single service, an invoice, or contractual availability. | unsd-cpc-3, anworth-pia-dec-2008, anworth-2009-audited |
| validate_close | Counting and cutoff | Reconcile unique client, agreement and period keys. Link accepted delivery and fee adjustments while retaining the original service period. Exclude duplicate, partial, unaccepted or unreconciled periods from N. | anworth-pia-dec-2008, anworth-2009-quarter-reports |
| validate_inventory | Foreground and upstream | Require one positive N and preserve each numerator unit. Verify supplier and client boundary ownership and resource reconciliation. Check for independent service outputs, duplicated supplier coverage and missing material activity or unit identity before quantitative use. | ghg-product-standard, anworth-2009-audited |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | After scientific review and foreground verification, use per accepted office bundle in a matching quarterly outsourced scope and geography, with comparable function mix, workload and delivery modes. |
| excluded_use | In-house office operations, individually supplied office tasks, property rent or staff placement, professional audit or advisory service, and cost-derived environmental quantities |
| required_metadata | Masked party and package identifiers, agreements and dates, function and service-level mix, acceptance and settlement state, site and supplier coverage and allocation method |
| required_quality_disclosure | Scope and closure evidence, third-party coverage, allocation residuals and uncertainty, documented exclusions and open exchange or activity gaps |
| update_trigger | Change in contract scope, service period, function mix, performing supplier, delivery model, material equipment, facility or subcontracting coverage, or reconciliation and allocation records |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 458–459, subclasses 85931, 85932, 85934 and 85939](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=458) | Contracted routine office administration combinations and separation from stand-alone office services |
| anworth-pia-july-2008 | standard | [Anworth and Pacific Income Advisers administrative services agreement, signed July 25, 2008, Exhibit 10.16, pp. 1–2 and Schedules A-1 and A-2](https://www.sec.gov/Archives/edgar/data/1047884/000119312508229622/dex1016.htm) | Original signed parties, scheduled functions, equipment and older billing language |
| anworth-pia-dec-2008 | standard | [Anworth and Pacific Income Advisers administrative services agreement, effective December 29, 2008, Exhibit 10.31, recital, §§1, 3, 6, 9.12 and Schedules A-1 and A-2](https://www.sec.gov/Archives/edgar/data/1047884/000119312509052332/dex1031.htm) | Operative legal entities, services and equipment, records responsibilities and quarterly fee reconciliation |
| anworth-2009-proxy | literature | [Anworth 2009 definitive proxy statement, p. 32, Agreements with Pacific Income Advisers, Inc.](https://www.sec.gov/Archives/edgar/data/1047884/000119312509083280/ddef14a.htm) | Agreement chronology, relationship, separate rent and reported activities. The signed December text supplies the payment terms for the selected historical route. |
| anworth-2009-quarter-reports | literature | Anworth [Form 10-Q for March 31, 2009 p. 21](https://www.sec.gov/Archives/edgar/data/1047884/000119312509097925/d10q.htm) and [Form 10-Q for June 30, 2009 pp. 22–23](https://www.sec.gov/Archives/edgar/data/1047884/000119312509165557/d10q.htm), Note 9, Agreements with Pacific Income Advisers, Inc. | Recipient's quarterly administrative service and paid-fee disclosures, separately from rent |
| anworth-2009-audited | literature | [Anworth FY2009 Form 10-K, audited financial statements, Note 9, Agreements with Pacific Income Advisers, Inc., p. F-28](https://www.sec.gov/Archives/edgar/data/1047884/000119312510041686/d10k.htm) | Actual recurring purchased administration and equipment, affiliated roles, annual aggregate payment and separately reported sublease charges |
| ghg-product-standard | standard | [WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Attributable boundary, evidence collection, subdivision and causal allocation |
