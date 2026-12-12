---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-financial-market-administration-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# New US municipal bond maturity identifier assignment

## 1. Scope and Applicability

This PCR covers an independent designated operator assigning one new CUSIP identifier to one maturity of a newly issued US municipal bond series, with receipt by the issuer or authorized delegate and adoption in the issuer's authorized issuance record. The issuer's adoption and evidence of actual issuance qualify the assignment output. The output is the one-time identifier assignment service. CPC 3.0 subclass 71559 covers residual financial market administration and explicitly excludes securities custody, stock price quotations distributed through an information server and financial news supply. The subclass does not enumerate securities identifiers. This PCR applies the residual subclass to the narrower administrative function of assigning an identifier to an individual maturity outside exchange operation, market or participant oversight, or securities handling. [Sources: `unsd-cpc-market-administration-2025`, `msrb-g34`]

The State of Wisconsin's final Official Statement for Transportation Revenue Refunding Bonds, 2025 Series 1 identifies CUSIP Global Services as the assigner and states that the State obtained the identifier for each maturity. The authorized schedule uses the assigned identifiers by maturity. The State's issued-obligation record lists the same series as sold on March 11, 2025 and delivered on April 3, 2025. The statement explains that identifiers can change after issuance and disclaims guarantee of their correctness by the State or underwriters. The example establishes actual assignment, issuer use and actual bond delivery at the public record level. The public evidence does not disclose a private confirmation trail, assignment time, service charge, separate supplier scope or measured resource quantities. [Sources: `wisconsin-2025-series1-final`, `wisconsin-2025-issue-log`]

MSRB Rule G-34 and its supplementary material identify the designated assignment operator separately from applicants and the rulemaker. CUSIP Global Services describes issuing confirmations to requestors. S&P Global's filed disposition identifies issuance and data licensing as two business activities of the operation it transferred to FactSet in 2022. These records support distinguishing assignment, authorized receipt and ongoing data distribution. They cannot establish the Wisconsin case's individual requestor, software arrangement, economic terms or exact timestamp. [Sources: `msrb-g34`, `cgs-new-identifier`, `spglobal-2022-8k`]

Exclude pooled unused reservations, later amendments, replacements and renewals, existing identifier retrieval, data licensing and redistribution, or work on offerings that never issue from the eligible output. Exclude bond structuring or underwriting, trading, exchange operation, clearing and settlement, custody, trustee or registrar activity, ratings, quotation services and market surveillance or enforcement. Retain permitted opaque issuance, maturity and assignment keys, evidence versions and office or supplier resource records. Omit actual securities codes, transaction and fee values, individual contact data and internal operating configurations.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-financial-market-administration-services |
| classification_refs | CPC 3.0 71559, narrower than the full subclass |
| covered_products | One independent, designated CUSIP assignment for an identified maturity of an actually issued new US municipal bond series |
| excluded_products | Reserved or reused identifiers, data licences and queries, securities custody, registration, ratings, market operation and oversight, underwriting, trading, settlement and news |
| representative_product | One final new maturity-specific identifier allocated by the designated operator, received by the authorized party and adopted in the issuer's issuance record |
| production_route | Intake and verify maturity-specific evidence → assign and verify the new identifier → deliver the confirmation and reconcile authorized adoption and actual issue status |
| market_state | Assigned and matched to final issuer adoption for an actually issued maturity |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Independent assignment and delivery of a new CUSIP for one maturity of a newly issued US municipal bond series |
| How much | One delivered and adopted new maturity identifier with actual issuance established |
| How well | The operator's final assignment, receipt and issuer adoption refer to the same issue and maturity. Verify that the identifier was allocated for that maturity and close unresolved discrepancies before counting. |
| How long or cycle | Follow actual operator intake through delivery and correction of the initial assignment. Confirm the original adoption and actual issuance through a declared observation cutoff. Later separately supplied activity falls outside the initial assignment. |
| reference_flow_link | `adopted_identifier` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | New municipal bond maturity identifier assignment service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | US municipal bond new issue and matched maturity class; authorized issuer or delegate receiving role; independent designated assigning operator; opaque scoped keys for issue and maturity and assignment; final assignment version and recipient evidence; actual issue and adoption status and reconciliation cutoff; resource period and aggregate geography; workload and supplier coverage |

Count once for the matched final identifier as of the original issuance. A single request can cover multiple maturities and requires separate final evidence for each counted assignment. Count resubmissions, multiple copies and corrected versions of the same assignment once. A submitted application, existence in a data feed, reservation or proposed maturity count does not evidence the completed output. Issued bond units and the denomination of the debt play no role in the reference quantity. [Sources: `wisconsin-2025-series1-final`, `wisconsin-2025-issue-log`, `cgs-new-identifier`]

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `one_adopted_maturity` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_delivery to verify one new maturity-specific assignment and receipt with reconciled final adoption and actual issuance. |
| `measure_operator_power` | intake_power, assignment_power, handoff_power | Energy | kWh | Reconcile measured electricity with actual operator tasks, period, resource geography and shared-load partitions. |
| `specify_compute_hours` | assignment_hosting | Time | h | Record the measured duration for the specified computing capacity and match a compatible supplier inventory on the same basis. |
| `match_device_lifetime` | assignment_workstation | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Attribute the actual workstation's manufacture using relevant operating use and the same device's supported total lifetime use in equivalent units. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The designated operator actually receives a request record or maturity-specific assignment evidence for the scoped new municipal bond issue |
| starting_condition_role | foreground_start |
| product_classification_scope | Independent assignment, verification and recipient handoff of one new municipal bond maturity identifier with verified issuer adoption |
| recursive_input_rule | Follow actual request intake, assigned-maturity work and confirmation and initial corrections. Include attributable facility, device, hosting and other purchased resources once. |
| upstream_dataset_requirement | Match real electricity source and period, equipment, supplier region and included infrastructure and operations. Record whether processing, network and storage are bundled. |
| disclosure | Role and issue scope, linked maturity evidence, version, observation cutoff, unsuccessful work, real resource period, allocation, supplier overlap and unknowns |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `boundary_assigner_only` | Include the operator's actual review of incoming records, assignment and matching to the declared maturity, authorized delivery and correction. Issuer or delegate evidence verifies receipt and adoption. Include separately procured work attributable to these operator tasks when its activity and coverage are evidenced. | msrb-g34, cgs-new-identifier, wisconsin-2025-series1-final |
| `boundary_distinct_market_roles` | Exclude exchange operation under 71551, regulation or monitoring under 71552, custody under 71542, trust or registrar administration under 71541 and clearing and settlement under 71523. Exclude issuance or underwriting of the bond, investment decisions, price quoting and financial news. Separate licensing and redistribution of already assigned identifiers. | unsd-cpc-market-administration-2025, msrb-g34, spglobal-2022-8k |
| `boundary_issuer_adoption` | Use an issuer-authorized original issuance version and evidence of actual issue status as endpoint qualification. Independent production of the offering document, delivery of securities, and subsequent issuer reporting or identifier changes are separate work. | wisconsin-2025-series1-final, wisconsin-2025-issue-log |
| `boundary_safe_status` | Collect authorized and minimized state and version facts. Use non-revealing keys unrelated to the printed security code. Record no transaction terms, prices, fees, contacts, access routes or market-sensitive information. |  |

## 6. Process Inventory Structure

Screen actual on-site and remote office electricity, any separately supplied heating or cooling, equipment manufacture, hosted computing, storage, hosting overlap, communications, material use, waste and site releases. Add individual atomic exchanges for significant actual resources found in the screening. Use verified units and upstream matches. Distinguish evidenced absence from an unmeasured resource or independently excluded work.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| intake | Receive and verify issue and maturity evidence | required | Actual operator work on the declared assignment queue is documented | foreground_production | per reference flow |
| assign | Assign and verify a new maturity identifier | required | Actual independent assignment and its final record are matched | foreground_production | per reference flow |
| handoff | Deliver assignment and reconcile evidence of adoption | required | The operator's delivered version matches issuer use and the declared issue outcome | foreground_production | per reference flow |

### Process: Receive and verify issue and maturity evidence (`intake`)

#### Inputs

##### Product flows

###### Maturity record intake alternating-current electricity (`intake_power`)

Record the assigning operator's observed site or device power used to receive and review records for the declared issue and maturity classes. Include only its attributable share of shared queue readiness.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured intake electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_intake_power`

### Process: Assign and verify a new maturity identifier (`assign`)

#### Inputs

##### Product flows

###### Designation and verification alternating-current electricity (`assignment_power`)

Record electricity for operating the scoped assignment and checking the association with the authorized maturity record. Reconcile workloads shared with lookups, other identifiers or distribution and exclude power included in a purchased inventory.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured assignment and verification electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assignment_power`

###### Purchased assignment application compute hosting (`assignment_hosting`)

Use when the actual provider separately supplies material computing for the assignment workload. Bind the recorded hours to one specified compute capacity and the compatible supplier inventory. Allocate shared capacity on a comparable basis and record included electricity and hardware.

- Selected flow: Identifier assignment application compute hosting service
- Flow property / unit: Time / h
- Amount rule: Attributable measured hours of specified compute capacity per reference flow.
- Value mode: `foreground_record`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_hosting`

###### Operator desktop workstation manufacture (`assignment_workstation`)

If material, use the attributable share of manufacture for actual desktop workstations used on the matched service across all its stages. Preserve the measured or supported operating-use and lifetime-use basis for each device. Screen different device types separately where material.

- Selected flow: Desktop workstation
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: Attributable desktop workstation manufacture share per reference flow.
- Value mode: `calculated_value`
- Specificity: `technology_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_workstation`

### Process: Deliver assignment and reconcile evidence of adoption (`handoff`)

#### Inputs

##### Product flows

###### Assignment handoff and correction alternating-current electricity (`handoff_power`)

Record the actual operator's power for delivering a confirmation, verifying the link through the cutoff and resolving assignment discrepancies. Segregate later maintenance and any issuer activities outside the supplier's service.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured handoff and correction electricity per reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_handoff_power`

#### Outputs

##### Product flows

###### New municipal-bond maturity identifier assigned and adopted (`adopted_identifier`)

Count the final new identifier once when matched evidence shows the designated operator assigned it for the same maturity, the issuer or authorized delegate received it, the issuer adopted it in the issuance record and the bonds were actually issued by the declared cutoff.

- Selected flow: New municipal bond maturity identifier assignment service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_delivery`
- Sources: `wisconsin-2025-series1-final`, `wisconsin-2025-issue-log`, `cgs-new-identifier`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `allocate_maturity_work` | Subdivide issue-wide work, maturity-specific work and unrelated data distribution or ongoing support where possible. For common resources use an observed causal driver such as attributable handling minutes or comparable capacity hours over the same measured resource window. Treat issue-level batch work only once. Avoid assuming equal effort across maturity rows when the actual driver differs. | ghg-product-standard-2011, wisconsin-2025-series1-final, spglobal-2022-8k |
| `retain_unsuccessful_work` | Keep actual abandoned, duplicate, unmatched or corrected work and failed handoff loads when causally attributable to the common assignment cohort. Identify independent extra activities separately. Only completed eligible assignments enter the denominator. Keep actual resource use of a cohort with zero verified outputs without normalization. | ghg-product-standard-2011 |
| `reconcile_resource_coverage` | Keep on-site, supplier and device life-cycle coverage disjoint. Attribute actual incurred work rather than debt amount, number of individual bonds, fees, processing capacity advertised, or number of documents delivered. | ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_intake_power` | intake | intake_power | Meter or bill and intake workload record | Actual energy, resource period, queue scope, direct and shared driver totals | Match measured power to actual review and work period and assign a disjoint share of readiness | kWh | Each measured reporting period | Intake and review for declared batch or cohort | Operator workspace or equipment geography | per reference flow | Meter or bill plus workload reconciled to covered site and period |
| `cp_assignment_power` | assign | assignment_power | Meter or bill and assignment workload record | Energy, period, measured resource coverage, appropriate task share and all shared drivers | Match power to verified assignment activity and remove overlaps with actual resource use in other services or suppliers | kWh | Each measured period | Actual assignment and verification work | Covered operator equipment or site | per reference flow | Measured electricity and matched assignment workload and coverage |
| `cp_hosting` | assign | assignment_hosting | Supplier usage and inventory scope | Observed capacity class and hours, period, workload role, included power and hardware | Match actual capacity hours to the same supplier basis and proportionate observed assignment workload | h | Each supplier usage period | Attributable usage during scoped work and corrections | Verified aggregate hosting region | per reference flow | Supplier resource records and scope and unit match |
| `cp_workstation` | assign | assignment_workstation | Workstation register and attributable usage record | Equipment type, documented lifecycle, measured attributable device use and supported lifetime use | Reconcile attributable equipment use across stages once and match to actual manufacture inventory | Item(s) | Each applicable device in the period | All attributable stages for each covered workstation | Device asset scope and covered operator usage | per reference flow | Device evidence, comparable use units and documented life assumptions |
| `cp_handoff_power` | handoff | handoff_power | Meter or bill and confirmation workload record | Energy, period, allocated confirmation and correction use, supplier overlap | Reconcile actual confirmation, rework and closing activity to energy and subtract assigned resource shares | kWh | Each measured period | Initial handoff and correction to the cutoff | Operator or attributable actual service operation | per reference flow | Physical energy records and separated task coverage |
| `cp_delivery` | handoff | adopted_identifier | Matched operator assignment, recipient receipt and official issuance record | Independent designation, opaque issue and maturity keys, assigned and received version, issuer adoption version, issue confirmation, cutoff and exception status | Match operator designation and actual final assignment to the authorized recipient's receipt or documented adoption of the same version. Verify original issuer use and independent evidence of actual issuance. Resolve quantity and version discrepancies before counting. | Item(s) | One per eligible distinct maturity identifier | Intake to declared cutoff for original assignment and issuance | Designated operator and issuer or authorized delegate | per reference flow | Linked final assignment and authorized use, matched issuer issuance record and duplicate checks |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_accepted_assignments` | adopted_identifier | Count one for each unique final assignment with linked maturity, operator confirmation, authorized receipt and issuer adoption and actual issuance through the cutoff. Group replacements before issuance and duplicate confirmations with the original assessment case. Track unresolved or abandoned cases separately. | cp_delivery | Accepted assignment count in Item(s) | wisconsin-2025-series1-final, wisconsin-2025-issue-log, cgs-new-identifier |
| `normalize_shared_resources` | intake_power, assignment_power, assignment_hosting, assignment_workstation, handoff_power | Sum actual directly assigned loads and shared parts computed as measured common amount times the attributable share of the corresponding observed driver. Allocate manufacture for each actual workstation as its attributable use divided by its supported total lifetime use. Divide each compatible per-cohort amount by the verified accepted count when positive. | cp_intake_power, cp_assignment_power, cp_hosting, cp_workstation, cp_handoff_power, cp_delivery | Quantity in the applicable numerator unit per reference flow | ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_version_chain` | adopted_identifier | Confirm one authorized maturity and matched final version across actual assignment, receipt, original issuer adoption and issue status. Disclose interrupted, changed, disputed or missing links. | Non-identifying linked designation, operator and authorized recipient or issuer evidence and final issuer issuance record |
| `quality_work_and_overlap` | all inventory rows | Match resource periods and equipment and workload boundaries. Reconcile major unknown quantities or upstream overlap with actual records and distinguish exclusions and unsuccessful cases. | Meter, supplier, equipment and allocation records or declared evidence limits |
| `quality_minimum_disclosure` | all inventory rows | Keep necessary role and status evidence and measured aggregate resources. Remove real codes, contact identifiers, financial values and access or internal configuration details. | Data scope and disclosure audit |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_initial_designation` | Verify the designated independent operator, eligible new US municipal issue and one original final new identifier specific to the stated maturity. Exclude data lookup and reservation, unissued securities and later maintenance. | unsd-cpc-market-administration-2025, msrb-g34, cgs-new-identifier |
| `validate_receipt_and_actual_issue` | Require matched evidence of delivery and adoption in the issuer's original authorized disclosure or equivalent original issuance record and actual issue status by the cutoff. Do not infer undisclosed work, fee or confirmation time from the public adoption or sale record. | wisconsin-2025-series1-final, wisconsin-2025-issue-log |
| `validate_quantity_boundary` | Verify that resource numerators and assignment denominator remain distinct, shared and failed work is reconciled and no independently supplied downstream process is counted again. | ghg-product-standard-2011 |
| `validate_missing_evidence` | Disclose unavailable material amounts and exchanges, unsupported source boundaries and any unavailable use or adoption proof. Verify that disclosure avoids actual code and financial or private operational values. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit process or linked foreground inventory for one adopted new US municipal bond maturity identifier assignment |
| downstream_use | Environmental modelling of comparable initial independent identifier assignments |
| allowed_use | Comparable new municipal issue and maturity scope, independent designated roles, verified receipt and original adoption, physical evidence and allocation |
| excluded_use | Securities sales or transaction execution, ongoing code distribution, financial advice, regulatory evaluation, price information, custody and settlement |
| required_metadata | Scope and designation basis, original assignment and adoption evidence versions, issue status, observation cutoff, cohort count and resource scope and region |
| required_quality_disclosure | Unsuccessful and corrected work, supplier coverage, actual usage and uncertainty, unavailable evidence and geographic or period limits |
| update_trigger | Actual assignment, recipient or designation role, maturity scope, assignment or evidence cycle, or resource boundary changes |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-market-administration-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=391), pp. 390–391, 71541–71559 | Residual administration subclass and operational, supervisory and custody exclusions |
| wisconsin-2025-series1-final | official_guidance | [State of Wisconsin, Transportation Revenue Refunding Bonds, 2025 Series 1, final Official Statement](https://doa.wi.gov/DEBFCapitalFinance/2025/TRB_2025_1_FOS.pdf#page=18), PDF pp. 2–3 and 18 (printed p. 13) | Named actual assigner, State receipt and use by maturity and authority of original version, without a correctness guarantee |
| wisconsin-2025-issue-log | official_guidance | [Wisconsin Department of Administration, Offering Documents for Recently Issued Obligations](https://doa.wi.gov/Pages/StateFinances/OfferingDocumentsForRecentlyIssuedObligations.aspx), Transportation Revenue Bonds, 2025 Series 1 entry | Actual sale and delivery dates and matching final statement |
| msrb-g34 | official_guidance | [MSRB Rule G-34](https://www.msrb.org/Rules-and-Interpretations/MSRB-Rules/General/Rule-G-34), paragraph (a)(i) and Supplementary Material .01 | Independent designated assigning role and separation from applicant and oversight |
| cgs-new-identifier | official_guidance | [CUSIP Global Services, Apply for a New Identifier](https://www.us-east-1.cusip.com/apply/index.html), New Identifier overview and confirmation FAQ | New identifier assignment and notification of completion to the requestor, without proving an individual historic confirmation |
| spglobal-2022-8k | literature | [S&P Global Inc., Form 8-K, March 1, 2022](https://www.sec.gov/Archives/edgar/data/64040/000119312522061429/d276979d8k.htm), Item 2.01 | Historical disposition and distinct identifier issuance and data licensing activities |
| ghg-product-standard-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65), Ch. 9, tables 9.1–9.2 | Subdivision and causal resource attribution |
