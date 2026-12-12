---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.residential-mortgage-loan-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Residential mortgage loan services

## 1. Scope and Applicability

This PCR covers U.S. lender-provided origination for a closed-end, first-lien purchase mortgage on an existing dwelling intended as the borrower's principal residence. The lender grants the credit and funds the loan. The borrower accepts the agreed terms and completes closing with the purchased dwelling pledged as collateral. Declare the product program, channel and jurisdiction. Apply the method to one materially comparable product and operating scope. [Sources: `unsd-cpc3-71131-2025`, `cfpb-reg-x-origination`, `cfpb-purchase-closing-2024`]

CPC 3.0 71131 also covers secured acquisition loans on other residential land or buildings and includes home equity loans. This PCR selects a narrower purchase-origination boundary. It excludes refinance, home-equity loans and lines of credit, other subordinate liens, construction or vacant-land finance, non-owner-occupied dwellings, non-residential security and non-mortgage consumer credit. Independent brokerage and stand-alone appraisal are separate services. The CPC explanatory note expressly excludes real estate appraisal from 71131. [Sources: `unsd-cpc3-71131-2025`, `cfpb-reg-x-origination`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.residential-mortgage-loan-services |
| classification_refs | CPC 3.0 71131, Residential mortgage loan services, narrower |
| covered_products | Lender origination of U.S. closed-end first-lien purchase mortgages secured by the existing dwelling purchased for owner occupancy as the borrower's principal residence |
| excluded_products | Other mortgage and lending products, independent brokerage, stand-alone real estate appraisal, ongoing servicing, loan trading and securitization |
| representative_product | Origination of one closed and funded eligible home-purchase mortgage by the lender granting the credit |
| production_route | Lender receives the application, verifies the file, makes the underwriting decision, prepares its closing work, and confirms closing and funding |
| market_state | Borrower accepted, legally closed and actually funded, as evidenced by linked lender records |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the lender's origination of an eligible residential purchase mortgage |
| How much | One distinct eligible loan for which the lender documents both closing and actual funding |
| How well | Borrower acceptance evidenced by executed closing documents, with documented purchase purpose, principal-residence occupancy intent, first-lien security and lender funding |
| How long or cycle | From receipt of a case-level loan application by the lender through both closing and funding, using the later recorded event as the completion gate |
| reference_flow_link | `funded_mortgage_output` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed origination of a funded first-lien residential purchase mortgage |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | lender role and funding responsibility; U.S. property jurisdiction and origination site or service region; purchase product program and channel; closed-end terms and first-lien evidence; existing dwelling and principal-residence occupancy intent; application and completion event definitions; closing and funding evidence; lender and vendor responsibilities; reporting period and final dispositions; stage workload and resource attribution scope |

Declare the required qualifiers in dataset metadata, process notes, the reference flow comment, or an equivalent data package field. A submitted application, approval, signed file awaiting funding, purchased loan or fee entry produces no reference output. [Sources: `cfpb-purchase-closing-2024`, `cfpb-hmda-dispositions`]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| funded_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Count each eligible loan once after both closing and actual funding, using `cp_cases`. Deduplicate copies, rework and multiple funding postings. Unfunded applications contribute workload only. |
| physical_inventory | inventory exchanges | Exchange-specific | Exchange-specific | Preserve each energy, material, waste and purchased service in its own unit. Exclude principal, interest, fees, transfer amounts, escrow balances, appraised value and loan-to-value ratios from physical exchange quantities and allocation drivers. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The lender receives an identifiable application for the declared eligible purchase program. Processing ends at lender-confirmed closing and funding for completed loans, or recorded final disposition for unsuccessful cases. |
| starting_condition_role | foreground_start |
| product_classification_scope | U.S. lender origination of first-lien closed-end mortgages for purchase of existing principal residences, within CPC 3.0 71131 |
| recursive_input_rule | Include identifiable lender-procured origination support once within the purchased service's actual scope. Link a matching supplier inventory and remove overlapping owned or purchased coverage. A loan purchased from another originator is outside this product boundary. |
| upstream_dataset_requirement | Link representative supplies for attributable electricity, consumables, equipment, waste treatment and material lender-procured services using consistent geography, period, units and supplier boundary. |
| disclosure | Declare application and completion gates, sites and channels, dispositions, supplier and lender division of work, allocation drivers, open-case adjustments, omitted scopes and unresolved data. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_lender | Include attributable lender application intake, file processing, verification, underwriting, lender-side closing preparation, funding confirmation and in-process rework. Group these as stages of one origination output. Completion needs executed closing evidence and a reconciled disbursement. | cfpb-reg-x-origination; cfpb-purchase-closing-2024 |
| boundary_unfunded | Include resources already used by the lender on eligible applications that ultimately were denied, withdrawn, approved without completion or closed as incomplete. Use the recorded application program and intended purchase, occupancy and lien for classifying unfunded cases. Disclose cases with unresolved program eligibility and assess their workload separately. Preserve each disposition and its work by stage. A pending case contributes through its eventual final disposition cohort. Exclude general inquiries before an identifiable application enters the declared program. | cfpb-hmda-dispositions; ghg-product-standard-2011 |
| boundary_provider | Exclude independent brokerage, buyer-procured services, and the appraisal or settlement engagement as a reference output. Include the lender's own review and handling of results. If the lender commissions a service consumed by its origination, link that supplier's actual attributable service once as a separate purchased input. Separate any borrower-procured service and supplier activities already covered by another input. | unsd-cpc3-71131-2025; cfpb-reg-x-origination; cfpb-purchase-closing-2024; ghg-product-standard-2011 |
| boundary_downstream | End the selected service at the closing and funding gate. Exclude ongoing statements, repayment administration, escrow management, collections, default, loan sales, securitization and other portfolio activity. Exclude dwelling acquisition as an asset exchange, property construction, maintenance, occupancy, energy use and separately reported financed emissions. | cfpb-mortgage-servicing; pcaf-financed-emissions-2025; ghg-product-standard-2011 |
| boundary_resources | Trace the attributable sites, workstations, origination systems, actual paper use, waste and purchased services up to the gate. Screen other material supplies, equipment, facility burdens, direct releases and supplier activities. Add each applicable exchange separately with its own unit and source. Apply the study's disclosed significance criteria and document omissions and missing data. | ghg-product-standard-2011 |

## 6. Process Inventory Structure

Use one lender process with physical resource tracing by application intake, file verification and underwriting, and closing and funding. Keep stage workloads for funded and unsuccessful cases. Work records support attribution and are not flows. Instantiate conditional rows when their documented exchanges apply. Screen other material flows under `boundary_resources`.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| mortgage_origination | Lender origination of an eligible residential purchase mortgage | required | Declared eligible purchase program and recorded closing and funding | foreground_production | per reference flow |

### Process: Lender origination of an eligible residential purchase mortgage (`mortgage_origination`)

#### Inputs

##### Product flows

###### Office electricity (`office_electricity`)

Collect purchased grid electricity at the lender's relevant sites. Use dedicated metering where available. Split electricity by supply geography and account for eligible work done at other sites with separately documented coverage.

- Selected flow: Grid electricity supplied to lender offices
- Flow property / unit: Energy / kWh
- Amount rule: Attributable electricity delivered per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Sources: `ghg-product-standard-2011`

###### Cloud virtual machine computing (`vm_compute`)

Conditional on lender-purchased virtual machine computing for the origination application. Require recorded workload by resource type and a supplier inventory matching service region, compute unit and workload. Screen storage, network and other distinct services separately when material and outside the compute inventory. Exclude supplier-site consumption from the lender-office electricity subtotal.

- Selected flow: Cloud virtual machine computing service
- Flow property / unit: Allocated virtual processor time / vCPU-h
- Amount rule: Attributable virtual processor use per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_compute`
- Sources: `ghg-product-standard-2011`

###### Office printing paper (`office_paper`)

Conditional on uncoated office printing paper consumed by lender origination. Track the actual grade and purchase or issue records. Record other paper grades separately if used. For sheet counts, use documented sheet area and grammage or a measured mass per sheet.

- Selected flow: Uncoated office printing paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable paper consumed per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_paper`
- Sources: `ghg-product-standard-2011`

###### Lender-purchased appraisal (`purchased_appraisal`)

Conditional on a real estate appraisal ordered and consumed by the lender in its origination. Record actual assessment type, supplier and accepted deliverable. The purchased appraisal remains a separately identified input. Lender review of the appraisal remains internal work. Model other commissioned services separately if attributable.

- Selected flow: Independent residential real estate appraisal service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable completed contracted appraisals per reference flow.
- Value mode: `calculated_value`
- Specificity: `route_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_appraisal`
- Sources: `unsd-cpc3-71131-2025`; `ghg-product-standard-2011`

#### Outputs

##### Product flows

###### Completed lender origination (`funded_mortgage_output`)

Identify the unique eligible loan in the case records. Require closing and funding confirmation before counting the service.

- Selected flow: Completed origination of a funded first-lien residential purchase mortgage
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `product_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_cases`
- Sources: `cfpb-purchase-closing-2024`; `cfpb-hmda-dispositions`

##### Waste flows

###### Waste office paper (`waste_paper`)

Conditional on discarded office paper from the lender process. Measure paper sent to the actual waste handler. Account for paper still held on file or transferred to a recipient separately from generated waste. Record the actual treatment route.

- Selected flow: Waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable waste paper sent to treatment per reference flow.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_waste_paper`
- Sources: `ghg-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_direct_first | Subdivide sites, systems and stages where records permit and assign dedicated resource quantities directly to the attributable work. Keep unsuccessful case work as part of delivering the program's funded output. Application dispositions and administrative records establish no co-product credit. | ghg-product-standard-2011; cfpb-hmda-dispositions |
| allocation_shared_work | For each shared resource pool and measurement interval use a causal activity measure of compatible scope and unit across every function drawing on the pool. Prefer resource metering or tagged system consumption. Use logged workstation or on-site process time for a residual office pool only if its measured load varies with that activity or the chosen occupancy measure represents its standing demand. Document the driver, coverage, pool location, reconciled shares and sensitivity when a proxy matters. Segregate functions such as servicing and other lending from the numerator and retain them in the measured pool's driver total when they draw on it. | ghg-product-standard-2011 |
| allocation_period | Form one cohort of eligible cases with a final disposition in the declared period. Assign attributable resource use over the processing stages of those cases, including supported prior-period work on cases finalized in the period. Carry work on unresolved cases to the period in which those cases are finalized. Use shared-pool quantities and driver records from the same site, resource and measurement interval, and reconcile carry-in and carry-out quantities. If case linkage or period reconciliation is insufficient for a material resource, treat the result as incomplete. | ghg-product-standard-2011; cfpb-hmda-dispositions |
| allocation_capital | When material, allocate office and IT equipment through documented lifetime delivered workload and the eligible use share. Retain the assets and their linked lifecycle inventories only once when a supplier service already includes the applicable equipment. | ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_cases | mortgage_origination | funded output and cohort | Loan origination system and closing/funding registers | pseudonymized case and loan IDs; program; purchase and occupancy intent; property state and lien evidence; channel; receipt, decision, executed closing and funding timestamps; final disposition; reversals | Join case, executed closing and verified lender disbursement records. Assign funded completion at the later of valid closing and funding. Resolve duplicates, reversals and conflicting records before count. Assign non-funded cases by their final recorded disposition date. | Item(s) | Per event; reconcile at period close | Reporting period with prior work, carry-in and carry-out accounted for | Declared lender, product and operating scope | per reference flow | Redacted matching and exception logs, authorized reconciliation and aggregate disposition totals |
| cp_work | mortgage_origination | resource attribution | Stage and resource workload logs | pseudonymized case ID; date and site; stage; activity or measured driver; resource or provider; program and final status; pool users | Trace own and supplier work to cases. Stratify by resource, site and interval. Reconcile eligible cohort, open cases and other pool users before allocation. | Resource-specific driver unit | At work event with per-interval reconciliation | Active service intervals for final dispositions in the reporting period, including linked earlier work | All supplying sites and providers used by the declared cases | per reference flow | Driver measurements, case links, coverage and pool reconciliation |
| cp_electricity | mortgage_origination | grid electricity | Meters and power billing | supply site and region; meter ID; interval; kWh; dedicated or shared scope; covered users and driver | Trace dedicated meter use. Partition only the shared quantity using same-scope workload or occupancy records from `cp_work`. | kWh | Each meter or billing interval | Active service intervals corresponding to `cp_work` | Declared origination offices with identifiable electricity supply | per reference flow | Meter records, supply region and coverage match |
| cp_compute | mortgage_origination | cloud compute | Supplier metering and tagged workload exports | tenant and workload IDs; region; resource configuration; active vCPU-h; interval; supplier inventory boundary | Extract tagged origination computing by configuration and region. Reconcile shared service with workload records and supplier scope. | vCPU-h | Each usage window and billing interval | Active service intervals corresponding to `cp_work` | Lender-contracted cloud sites for declared cases | per reference flow | Metered usage, workload tags and matching supplier geography and boundary |
| cp_paper | mortgage_origination | printing paper | Stock issues and print records | site and interval; paper grade; issued or consumed mass; sheet count, sheet area and grammage if converted; stage ID | Prefer measured consumed mass. Reconcile stock changes and material usage using issue or print records. | kg | Each stock issue or printing interval | Active service intervals corresponding to `cp_work` | Declared lender sites | per reference flow | Stock reconciliation, paper specification or weighing records |
| cp_appraisal | mortgage_origination | purchased appraisal | Service orders and accepted reports | pseudonymized case ID; vendor; appraisal type; commissioned and completed dates; acceptance and supplier boundary | Join specifically ordered and used lender appraisals to cohort cases. Count deliveries and reconcile cancellations and duplicates. | Item(s) | Per accepted report | Active service intervals corresponding to `cp_work` | Lender-commissioned providers only | per reference flow | Service-order trace, report acceptance and supplier inventory scope |
| cp_waste_paper | mortgage_origination | office paper waste | Waste transfer and weighing records | site and interval; material and collected mass; handling scope; receiver and treatment; associated work | Match documented paper waste to the lender's origination activities. Reconcile shared collection with paper-specific evidence and identify carryover of stored paper if material. | kg | Each collection or transfer | Active service intervals with treatment timing and inventory carryover disclosed | Declared sites and actual receivers | per reference flow | Waste mass records, coverage and treatment evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_funded | funded_mortgage_output | Count distinct eligible loans in the declared cohort with valid closing and confirmed funding. The later valid event determines reporting-period inclusion, after reconciliation of voided or duplicate entries. Use a positive count N for normalization. For a period with zero funded loans, retain its work records and report no per-loan result. A documented contiguous period may include these cases when the product and operating scope are comparable. | cp_cases | N, count of funded eligible loans | cfpb-purchase-closing-2024; cfpb-hmda-dispositions |
| attributable_resource | all inventory rows except the reference output | For each exchange X, sum directly traced quantities from cohort cases and the shared resource amounts attributable to them. For each matched site, resource and interval, multiply the shared quantity by the cohort workload driver divided by the workload driver of all users of that same pool. Sum those allocated quantities without adding directly traced amounts again. Verify a positive pool driver and conserved shares. Divide the sum for X by N to obtain the quantity per reference flow. | cp_work; cp_electricity; cp_compute; cp_paper; cp_appraisal; cp_waste_paper; N; applicable supplier or asset records | Attributable quantity of each exchange in its native unit per completed origination | ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_case_cohort | output and work records | Reconcile program eligibility, lender role, final dispositions, deduplication and period cut-off. Track case-stage work including unsuccessful and carried cases, with aggregated reporting that keeps borrower identifiers private. | cp_cases; cp_work |
| quality_allocation | shared pools | Verify the scope match, causal driver, positive denominator and reconciliation for each material pool. Retain actual quantified records and assess sensitivity to material proxy choices. | cp_work; meter, supplier and workload evidence |
| quality_inventory | physical and service exchanges | Distinguish documented absence from missing data. Confirm supplier and waste receiver coverage, resolution of each used flow identity, geographic and temporal match and native measurement units. No default consumption, emission factor or financed-emissions multiplier is supplied. | Resource-specific protocols, accepted upstream dataset and disclosed gaps |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validate_completion | Require one reference product output, 1 Item(s), representing an eligible first-lien closed-end existing principal-residence purchase loan. Verify the lender made and funded the loan, both closing and funding evidence, a unique counted loan, and a positive funded count for the declared period. | cfpb-reg-x-origination; cfpb-purchase-closing-2024; cfpb-hmda-dispositions |
| validate_dispositions | Reconcile funded and non-funded dispositions to their dated case and work records. Include attributable work on denied, withdrawn, approved without completion and incomplete closed cases. Confirm the accounting of prior work and still-open cases across periods. | cfpb-hmda-dispositions; ghg-product-standard-2011 |
| validate_attribution | Check cohort alignment, direct/shared separation, driver and resource period match, conserved allocation, defined supplier scope and native units. A missing material resource or unresolvable attribution is an incomplete inventory. | ghg-product-standard-2011 |
| validate_exclusions | Check the separation of brokerage, stand-alone appraisal, post-funding servicing, loan trading and securitization. Verify lender-procured attributable supplier inputs are counted once. Confirm that currency, property use and portfolio financed emissions stay outside the physical origination inventory. | unsd-cpc3-71131-2025; cfpb-reg-x-origination; cfpb-mortgage-servicing; pcaf-financed-emissions-2025 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | lender_residential_purchase_mortgage_origination |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | One compatible lender origination component with matched purchase program, applicable channel, cohort, operating geography and verified scope |
| excluded_use | Universal mortgage benchmark, lender portfolio footprint, credit decision or lending-compliance claim, property footprint, mortgage servicing or securities lifecycle |
| required_metadata | Reference-flow qualifiers, period and sites, dispositions and funded count, supplier responsibilities, resource coverage and allocation |
| required_quality_disclosure | Eligibility and funding evidence, open-case reconciliation, scope and quality of supplier inventories, material gaps and drivers, and the exclusions |
| update_trigger | Changed credit product, lender or vendor responsibilities, origination channel, site or service region, completion evidence, data coverage, or shared-resource driver |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71131-2025 | official_guidance | UNSD Central Product Classification Ver. 3.0 explanatory notes, 30 June 2025, p. 382, class 7113 and subclass 71131. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Residential secured acquisition loans and home equity under 71131; stand-alone appraisal expressly excluded and classified separately. |
| cfpb-reg-x-origination | official_guidance | CFPB Regulation X, § 1024.2 Definitions, accessed 2026-12-02. https://www.consumerfinance.gov/rules-policy/regulations/1024/2/ | Application, loan processing, underwriting and funding as origination activities; lender and intermediary roles. Used as U.S. workflow evidence. |
| cfpb-purchase-closing-2024 | official_guidance | CFPB, real estate purchase mortgage closing process, updated 2024-05-22, accessed 2026-12-02. https://www.consumerfinance.gov/ask-cfpb/im-about-to-close-on-a-real-estate-purchase-transaction-with-a-mortgage-what-can-expect-in-the-mortgage-closing-process-en-1905/ | Executed note and security instrument, settlement-agent interface and lender funding at purchase closing. |
| cfpb-hmda-dispositions | official_guidance | CFPB Official Interpretations, Regulation C § 1003.4, paragraphs 4(a) and 4(a)(8)(i), accessed 2026-12-02. https://www.consumerfinance.gov/rules-policy/regulations/1003/interp-4/ | Distinct origination, purchase and unsuccessful application dispositions. The resource cohort and funding gate are PCR modelling rules. |
| cfpb-mortgage-servicing | official_guidance | CFPB, What's the difference between a mortgage lender and a mortgage servicer?, accessed 2026-12-02. https://www.consumerfinance.gov/ask-cfpb/whats-the-difference-between-a-mortgage-lender-and-a-mortgage-servicer-en-198/ | Provider and lifecycle roles for repayment administration, escrow handling and ongoing servicing. |
| ghg-product-standard-2011 | standard | WRI and WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9, accessed 2026-12-02. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Attributable process boundaries, representative data, subdivision and allocation by causal relationships. The loan-specific period method and drivers require foreground evidence. |
| pcaf-financed-emissions-2025 | standard | PCAF, Global GHG Accounting and Reporting Standard Part A: Financed Emissions, third edition, 2025, section 5.5, accessed 2026-12-02. https://carbonaccountingfinancials.com/files/standard-launch-2025/PCAF-PartA-2025-V3.pdf | Separate portfolio-level accounting for emissions of financed residential property. |
