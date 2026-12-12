---
pcr_id: pcr.business-and-production-services.support-services.collection-agency-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Contracted collection of overdue U.S. federal individual tax accounts

## 1. Scope and Applicability

Apply to the service that a qualified independent private collection agency (PCA) supplies to the U.S. Internal Revenue Service (IRS) for one eligible inactive individual federal tax account actually assigned under a collection contract. The IRS remains the creditor and the contracting client. The taxpayer pays the IRS or U.S. Treasury. The PCA provides collection and case administration within its delegated authority, without buying the receivable or taking beneficial ownership of the amount owed or paid. The product is delivered when the PCA's work has a verified full-payment disposition and the contractor's service handoff, IRS payment posting and documented earned provider fee reconcile through the declared cutoff. One or more installments may lead to full payment. A plan or partial payment alone does not complete this service. Sources `us-irc-6306`, `irs-pdc-program`, `irs-pdc-assigned-accounts`, `tas-pdc-roadmap`, `tas-pca-contracts-2021`.

The external evidence includes an anonymized actual account assigned to a PCA in 2018 and reported as fully paid by IRS management in TIGTA's audit, printed p. 16 n. 30. The later 2022 assignment described in the same note is a distinct assignment episode. GAO's 2019 audit identifies the 2017–2018 rollout as individual tax debt before business accounts entered the program and reports actual early individual case dispositions. TIGTA's Contract 2 scorecard analysis records Full Pay separately from installment arrangements, IRS recalls and agency returns. GAO's 2024 audit identifies the individual and business assignment population for 2017–2023, the contracting arrangements, and tracking of recall and return reasons. These public records establish actual operation and full-payment outcomes. They leave the anonymized case's specific contractor, original eligibility, provider activity, actual payment and fee details, and physical inventory to primary evidence. Do not attribute a commission or reuse a program rate for an individual case. Sources `gao-pdc-2019`, `gao-pdc-2024`, `tigta-pca-2025`.

This route is narrower than CPC 3.0 subclass 85912, Collection agency services, which includes third-party collection and remittance to clients, as well as ordinary accounts and outright debt purchases followed by recovery. This route is third-party recovery with verified payment directly to the creditor rather than agency custody and onward remittance. Exclude regular-bill and other commercial collection, business and non-federal tax debt, receivable sale or purchase, original lender lending or own-account collections, credit reporting, standalone telephone support, legal representation, financial payment processing, and public tax assessment, policy, enforcement or IRS-only collections. Evaluate only past service and resource records. This methodology supplies no taxpayer-facing collection procedure. Sources `unsd-cpc3-collection-2025`, `us-irc-6306`, `tas-pdc-roadmap`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.collection-agency-services |
| classification_refs | CPC 3.0 85912 (narrower scope) |
| covered_products | Independent PCA service for one eligible assigned overdue federal individual tax account, verified as fully paid to the IRS and closed with reconciled contractor records |
| excluded_products | In-house creditor recovery, debt purchases, other account classes, standalone telephone support, credit reporting, banking and payment settlement, public tax administration and enforcement |
| representative_product | One completed contracted collection service for an assigned U.S. federal individual tax account |
| production_route | Contracted assignment and acceptance → recorded provider case work → IRS payment confirmation, provider disposition and fee reconciliation |
| market_state | Fully paid assigned account with traceable PCA work, handoff and earned fee reconciled through the cutoff |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | One completed contracted service for an eligible individual tax account actually assigned to and worked by a qualified private collection agency. |
| How much | One eligible assigned account counted once across all included tax periods, contacts, payments and fee entries. |
| How well | Match the effective contract, valid assignment, delivered PCA activity, documented agency disposition, IRS receipt and posting for the assigned account, handoff, and contract fee reconciliation through the cutoff. |
| How long or cycle | From the contractor's processing of the actual assignment through the documented full-payment handoff, provider closeout and attributable fee or correction follow-up through the declared cutoff. |
| reference_flow_link | `completed_collection` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed contracted collection service for one U.S. federal individual tax account |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Assigning creditor and independent provider role, effective contract and fee class; eligibility at assignment and restricted evidence link for assigned individual account, covered periods and assignment interval; provider activity and disposition evidence, IRS payment reconciliation, handoff and documented fee outcome; study cutoff, cohort, resource sites, vendor boundaries and allocation drivers |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| completed_account_count | reference product | Number of items | Item(s) | Count one distinct qualifying account once using cp_close. Normalize modeled exchanges per reference flow. |
| reconcile_native_units | physical foreground records | Exchange-specific quantity | Declared source and model units | Retain original meter, asset and supplier units. For site_electricity only, convert measured electricity at 1 kWh = 3.6 MJ. Keep elapsed case time, work minutes and delivered service units distinct. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An eligible inactive U.S. federal individual tax account enters the PCA's responsibility under an actual IRS assignment and effective contract. |
| starting_condition_role | Start with the resources consumed by the contractor in receiving and processing that assignment. The receivable and assignment record establish scope. Neither is a physical input. |
| product_classification_scope | Contracted agency recovery of one eligible inactive individual federal tax account, with verified payment to the creditor and reconciled provider closeout. |
| recursive_input_rule | Include actual contractor and subcontracted resources for the foreground work. If procured work is inside this same service boundary, disaggregate it or use a scoped supplier dataset once for the part delivered. |
| upstream_dataset_requirement | Match actual supply region, technology, time, delivery unit and coverage for operational supplies, assets, telecommunications, mailing, digital infrastructure and material residual treatment. |
| disclosure | Declare the case or cohort, dates, cutoff and status classes, provider and supply locations, paid and failed work coverage, data limits, exclusions and allocation consistency. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_assigned | assignment and PCA work | Include contractor receipt, assignment verification and case preparation, actual office and communication work, records administration and quality checks under the applicable contract. Include attributable rework and actual third-party provision used by the PCA. The IRS assignment and IRS notice are client events fixing the boundary. Exclude their upstream public administration and the taxpayer's separate resources. | us-irc-6306; irs-pdc-program; gao-pdc-2024; tigta-pca-2025 |
| b_close | confirmed recovery and provider closeout | Include PCA effort for matching the recorded result to IRS confirmation, verifying the handoff and reconciling contract fees and material corrections. Separate full pay from an open plan, partial payment, return without full pay, recall, transfer, balance write-off or an IRS-only result. Offers in compromise, hardship and enforcement decisions remain IRS functions. Do not treat the collector's administrative disposition alone as final tax-account closure. | gao-pdc-2019; gao-pdc-2024; tas-pdc-roadmap; tas-pca-contracts-2021; tigta-pca-2025 |
| b_resources | physical inventory and funds | Model resources the provider consumes to deliver the service. Screen material site utilities, telecommunications, mailing, computing, data retention, hardware provision, maintenance, end of life, waste treatment and direct releases. Include material additional atomic exchanges where evidenced. Balances, payments, penalties, interest, adjustments, governmental revenue and PCA fees are reconciliation metadata. The independent banking transaction and government posting are evidence interfaces outside the contractor inventory. | irs-pdc-assigned-accounts; tas-pca-contracts-2021; ghg-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| intake | Assignment intake and provider correspondence | required | Evidence of actual assignment to a contracted PCA. Record correspondence resources where used. | Establish the case and trace its assignment and provider correspondence. | One completed eligible account |
| case_work | Contractor case work | required | Actual PCA work attributable to the assigned account or cohort. | Track provider work, exceptions and work status. | One completed eligible account |
| service_support | Workplace and systems provision | required | Direct and shared provider and supplier resources attributable to in-scope work. | Represent support and residual treatment with non-overlapping coverage. | One completed eligible account |
| closeout | Verified payment outcome and provider closeout | required | Match the full-payment evidence, provider handoff and fee records through cutoff. | Reconcile disposition and issue the completed service. | One completed eligible account |

### Process: Assignment intake and provider correspondence (`intake`)

#### Inputs

##### Product flows

###### Correspondence paper (`letter_paper`)

Include paper used for attributable provider correspondence when the site or a separately modeled mail supplier consumes it.

- Selected flow: Uncoated printing paper for provider correspondence
- Flow property / unit: Mass / kg
- Amount rule: Use measured mass or actual sheet counts and verified paper mass per sheet. Reconcile spoilage using material usage records.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mail`
- Sources: `irs-pdc-program`

###### Mailing envelope (`letter_envelope`)

Include actual envelope material when attributable and outside another modeled supplier inventory.

- Selected flow: Paper mailing envelope
- Flow property / unit: Mass / kg
- Amount rule: Use verified used envelope count and measured mass per actual envelope specification or measure total mass.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mail`
- Sources: `irs-pdc-program`

###### Letter delivery (`letter_delivery`)

Model the provider's purchased domestic letter delivery where used. Verify the actual service class and the carrier dataset's coverage.

- Selected flow: Domestic letter delivery service
- Flow property / unit: Delivered letter count / letters
- Amount rule: Use the actual number of handled mailpieces in the matched class and interval. Cover transport and delivery only once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_mail`
- Sources: `irs-pdc-program`; `ghg-product-standard-2011`

### Process: Contractor case work (`case_work`)

#### Inputs

##### Product flows

###### Voice telecommunications (`telephone_service`)

Use a supplier service for actual telephone connection activity when it covers the network resource separately from provider end devices.

- Selected flow: Telephone voice connection service
- Flow property / unit: Time / min
- Amount rule: Use delivered minutes for the supplier's matched records and boundary. Track attributable unsuccessful connections and associated effort with the recorded driver and without assigning unsupported connected minutes.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_work`
- Sources: `tigta-pca-2025`; `ghg-product-standard-2011`

### Process: Workplace and systems provision (`service_support`)

#### Inputs

##### Product flows

###### Workplace electricity (`site_electricity`)

Record the metered electricity crossing the actual PCA worksite supply boundary. Include in-scope end equipment and attributable common facility demand when covered by the meter.

- Selected flow: Electricity delivered to the contractor worksite
- Flow property / unit: Energy / MJ
- Amount rule: Use matched meter readings, separate directly traced amounts and allocate shared supply using recorded physical drivers for the same interval. Convert kWh to MJ. Exclude supplier energy already represented within a purchased service.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `ghg-product-standard-2011`

###### Hosted processing (`hosted_compute`)

Include the virtual compute resource if the provider purchases it as a discrete service and it is material.

- Selected flow: Hosted virtual compute instance service
- Flow property / unit: Instance operating time / instance-hours
- Amount rule: Match metered actual instance time, class, region and covered workload. Where a bundled supplier model applies, reconcile service coverage once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_systems`
- Sources: `ghg-product-standard-2011`

###### Hosted retention (`hosted_storage`)

Include material billable or recorded persistent bytes only to the extent they represent actual capacity delivered separately from hosted compute.

- Selected flow: Hosted persistent data storage service
- Flow property / unit: Storage capacity-time / GB·h
- Amount rule: Integrate measured capacity by covered time and match replication, GB convention, region and retention cutoff. Verify the supplier accounts for capacity in compatible units and at the same replication boundary.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_systems`
- Sources: `ghg-product-standard-2011`

###### Workstation provision (`workstation_use`)

Record a material share of hardware provision for the work, matching the actual equipment life and service scope.

- Selected flow: Desktop workstation provision
- Flow property / unit: Workstation use time / h
- Amount rule: Attribute verified workstation hours and select a compatible per-hour provision dataset or divide the actual asset provision inventory by evidenced lifetime usable hours. Check electricity and retirement coverage independently to avoid overlaps.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `ghg-product-standard-2011`

#### Outputs

##### Waste flows

###### Retired desktop workstation (`retired_workstation`)

Record the discarded desktop unit's attributable waste mass when material and when its treatment is outside existing supplier or asset inventory.

- Selected flow: Discarded desktop workstation
- Flow property / unit: Mass / kg
- Amount rule: Use measured mass at the evidenced treatment handoff. Attribute retirement consistently with asset lifetime use and check that the downstream route covers the same waste once.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_site`
- Sources: `ghg-product-standard-2011`

### Process: Verified payment outcome and provider closeout (`closeout`)

#### Outputs

##### Product flows

###### Completed contracted collection (`completed_collection`)

Record the matched and reconciled service delivered by the independent PCA to the IRS.
Count the verified completed eligible account once and normalize the attributable cohort resources to that output.

- Selected flow: Completed contracted collection service for one U.S. federal individual tax account
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_close`
- Sources: `tas-pdc-roadmap`; `tigta-pca-2025`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_physical | direct and shared provider effort | Subdivide and assign metered, logged or supplier-measured resources directly when possible. Allocate a remaining shared resource using physically relevant, time-matched drivers across all users, such as workstation active minutes for comparable workstations, device energy telemetry for non-comparable loads, or measured capacity-time for retained data. Account for other provider services and contract cohorts in each shared pool. Test an alternative defensible physical driver if a material share remains uncertain. | ghg-product-standard-2011 |
| a_failed | unsuccessful and open work | Retain all in-scope work in an explicitly defined eligible assignment cohort including unsuccessful attempts, incomplete cases, returns, recalls, transferred account work up to handoff and rework. Classify by actual status and prevent duplicate charging to a successor episode. The completed-service denominator includes only verified full-payment closeouts. Failed, disputed or open work contributes no output or co-product credit. Identifiable tasks for out-of-scope accounts or independently supplied products stay outside this cohort's burden. | gao-pdc-2019; gao-pdc-2024; tigta-pca-2025; ghg-product-standard-2011 |
| a_funds | financial and environmental accounts | Reconcile funds as commercial evidence. Use physical resource drivers, never tax balance, recovered dollars, fee, payment count or abstract program revenue as an allocation driver or output credit. For a case-specific foreground study disclose directly attributed effort plus the documented share of support and unsuccessful work serving the same production cohort. A case without a justified associated burden gives a partial result. | us-irc-6306; tas-pca-contracts-2021; ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_mail | intake | paper, envelope and letter delivery | Document production and supplier dispatch records | Material specification, consumed counts or masses, measured unit mass, spoilage, service class, shipment count, reporting interval and provider or supplier boundary | Match verified document runs and carrier records to the same cohort and identify any bundled material or transport. Track products separately and attribute to the cohort once. | kg, sheets, envelopes, letters | Per attributable run or dispatch batch | Intake and in-scope correspondence through cutoff | Provider or actual mail supplier | per reference flow | Corroborated procurement, usage and carrier reconciliation |
| cp_work | case_work | provider and vendor activity | Restricted status and effort logs, telephony usage records | Opaque account and episode linkage, event time, activity class, work minutes, attributable attempt status, delivered minutes, assigned site or supplier, cohort | Obtain aggregate or controlled extracts of actual work. Match deliverable connection activity to supplier meters and retain distinct work effort. Assign direct activity and account for shared resource usage over the same period. | min, activity counts | Per activity or matched telemetry interval | From intake through provider closeout or cutoff | Actual worksite and network supplier | per reference flow | Work log integrity and time/scope reconciliation |
| cp_site | service_support | local energy, hardware provision and retired workstation | Meter, asset and waste-treatment records | Supplier geography and voltage, meter and interval, kWh, measured allocations, actual asset type, active and lifetime use hours, retirement mass and treatment destination | Match readings, active-use and equipment logs and treatment handoff evidence. Reconcile coverage with suppliers and material site-specific conditions. Sum direct and allocated physical quantities by exchange and interval. | kWh, MJ, h, kg | Per meter interval, equipment change and treatment handoff | Full provider workload windows and relevant asset lifetime | Actual contractor or subcontractor site and waste receiver | per reference flow | Meter calibration, asset provenance and evidence of treatment route |
| cp_systems | service_support | hosted compute and data retention | Provider and hosting telemetry | Usage interval, supplier and region, delivered instance class and hours, capacity and replication, GB convention, retention period and supplier inventory coverage | Match scoped service units to actual use and confirm bundled infrastructure and energy coverage. Reconcile unique workloads and shared pool for the interval. | instance-hours, GB·h | Each metered service interval | All included processing and attributable retention | Actual vendor region or operator location | per reference flow | Meter scope and vendor inventory coverage |
| cp_close | closeout | completed service and fee trace | Linked IRS and contractor assignment, work, payment, disposition and fee records | Restricted account and episode linkage, contract reference, scope and eligibility attestation, posting and adjustment status, assignment and handoff dates, full-payment disposition, fee class and reconciliation status, cutoff | Authorized data holders match actual assignment and provider activity, IRS received and posted full payment, closeout and effective fee records. Export only permitted aggregate evidence and derived study fields. Deduplicate by account over its covered components and count qualifying outcomes once. Keep other dispositions and distinct work episodes traceable. | Item(s), dates, status, restricted currency fields for reconciliation | Each candidate case and adjustment, finalize at declared cutoff | Initial assignment through final service reconciliation | Contracting client and responsible PCA | per reference flow | Matched client and contractor attestations, payment and fee reconciliation, cutoff control |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_completed_account | completed_collection | Match the actual approved qualifying assignment, covered account and provider activity. Check IRS payment posting for full settlement of the assigned liability, verified agency full-payment disposition and handoff, and documented earned fee under the contract. Count the qualifying account once. Exclude unverified posting, unresolved material reversals or transfers, open plans and IRS-only recovery. | cp_work; cp_close | Unique eligible completed count | gao-pdc-2019; tas-pdc-roadmap; tigta-pca-2025 |
| calc_fee_reconcile | commercial reconciliation metadata | Join the reconciled case outcome to the effective contract's covered activity, payee, fee basis, posted payment status and adjustments. Match the fee due and recorded or confirmed amount for commissionable work. A fully paid but noncommissionable case without a documented earned provider charge remains a separate cohort status and contributes no counted service under this fee-bearing scope. A missing fee record is unverified. Resolve bulk invoices to their actual scope without imputing a case tariff. | cp_close | Verified contract and fee status | us-irc-6306; tas-pca-contracts-2021; tigta-pca-2025 |
| calc_resource_share | material physical exchanges | Assign direct measurements first. For each shared pool multiply the remaining measured total by the cohort's physical driver divided by the sum for all beneficiaries for the same resource and interval. Reconcile direct, shared and unassigned balances to the measured total and disclose unsupported residuals. | cp_mail; cp_work; cp_site; cp_systems | Resource quantity attributable to the cohort by exchange and interval | ghg-product-standard-2011 |
| calc_normalization | all modeled exchanges | Set the cohort by actual PCA, effective contract, individual account type and initial assignment window before screening outcomes. Follow eligible cases through their actual dispositions or the declared cutoff. For each exchange divide total evidenced cohort quantity, including eligible unsuccessful and repeat work, by the positive verified count of completed eligible accounts in that cohort. Retain matched workload, cutoff and geography. Document unresolved tail work or material missing quantities as incomplete. Zero completed accounts do not support a per-service result. | cp_mail; cp_work; cp_site; cp_systems; cp_close | Physical quantities per reference flow | gao-pdc-2019; ghg-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_private_trace | service eligibility and closure | Verify contract, eligibility at assignment, full payment, agency work, handoff, fee status and adjustment cutoff with authorized evidence. Restrict linkage to data holders. The modeling package contains no taxpayer names, identifiers, account records or raw histories. | cp_work; cp_close |
| dq_resource_coverage | physical and supplier inventory | Verify primary records, delivery interfaces, units, periods, regional compatibility, shared resource denominators, material omissions, overlap and uncertainty. A missing material value remains unknown. | cp_mail; cp_work; cp_site; cp_systems |
| dq_failed_work | workload reconciliation | Reconcile assigned accounts and all dispositions over the matched cohort, with distinct open work, full pay, partial returns, other returns and recalls. Disclose treatment of carry-in, carry-out, fee adjustments, unsuccessful work and evidence gaps. Public scorecards supply neither a cohort denominator nor case quantities for a foreground dataset. | cp_work; cp_close |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_service | contracted service scope | Verify an eligible and actual individual tax account assignment, the independent qualified provider and IRS creditor roles, actual PCA work, and the effective contract. Screen for prior or later episodes, in-house recovery, receivable purchase, business accounts and separate bank, reporting or public-authority outputs. | unsd-cpc3-collection-2025; us-irc-6306; irs-pdc-program; gao-pdc-2024 |
| v_closeout | reference count and contract fee | Require the matched full-payment disposition, payment posting, handoff and an earned provider fee reconciled under the applicable contract. Administrative case return, recalled assignment, partial payment, open installment plan, a public full-pay total and unsettled corrections cannot satisfy the completed-service count. Check for duplicated accounts, payment events and fee entries. | gao-pdc-2019; tas-pdc-roadmap; tas-pca-contracts-2021; tigta-pca-2025 |
| v_inventory | foreground resources | Verify attribution and physical reconciliation of all material exchanges and resource coverage across failed, open and successful eligible work. Check supplier coverage, original units and conversions, unresolved identities, omitted stages, data limits and duplication of asset, operator and purchased service burdens. Keep tax and fee values outside exchange amounts. | ghg-product-standard-2011; irs-pdc-assigned-accounts |
| v_record_scope | evidentiary claims | Require controlled record attestations for private claims, account modules covered and actual case scope. Distinguish public evidence of the program and its historical outcomes from the full primary evidence required for the selected study. A lack of verified material evidence prevents a complete result. | gao-pdc-2024; tigta-pca-2025 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | One completed independently contracted full-payment collection case or a documented cohort average for equivalent eligible U.S. federal individual tax accounts. |
| allowed_use | As a provider-side service input in a larger study when actual case eligibility, closeout, period, resources and contractor scope are compatible. |
| excluded_use | Per-dollar recovery, borrower or taxpayer behavior, estimates of collection success, tax policy or enforcement, banking operations, sovereign accounting, other debt types or instructions for casework. |
| required_metadata | Account and cohort scope without identifiers, contract and provider role, assignment and cutoff dates, confirmation of posting and disposition, documented fee class, actual resource sites and supplier scope, and normalization basis. |
| required_quality_disclosure | Verification and data gaps, source and time coverage, material flows and uncertainty, cohort closure and work outstanding, and treatment of shared pools, returns and unsuccessful work. |
| update_trigger | Changed delegation, contract or fee basis, material changes to provider or supplier workflow, technology, extent of data coverage, or corrections to dispositions or inventories. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-collection-2025 | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, p. 458, subclasses 85912 and 85921. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=458 | Classification and narrower provider service boundary. |
| us-irc-6306 | standard | 26 U.S.C. § 6306, subsections (a)–(e) and (j), and effective date notes. https://uscode.house.gov/us/usc/t26/s6306/ | Qualified contract scope, who may be assigned, fee retention and statutory reporting. Apply the provisions effective at the case date. |
| irs-pdc-program | official_guidance | IRS, Private debt collection, Private collection agencies and How it works. https://www.irs.gov/businesses/small-businesses-self-employed/private-debt-collection | Assignment and independent provider roles and separation of IRS and provider correspondence. |
| irs-pdc-assigned-accounts | official_guidance | IRS, Private debt collection – Accounts assigned to private collection agencies, payment paragraph. https://www.irs.gov/businesses/small-businesses-self-employed/private-debt-collection-accounts-assigned-to-private-collection-agencies | IRS or Treasury as payee and the agency's separate role. |
| tas-pdc-roadmap | official_guidance | Taxpayer Advocate Service, Private Debt Collection roadmap, Overview and full-payment disposition. https://www.taxpayeradvocate.irs.gov/notices/private-debt-collection/ | IRS receipt, return of a fully paid account as closed, and distinct return or recall outcomes. |
| tas-pca-contracts-2021 | official_guidance | Taxpayer Advocate Service, The IRS and Private Collection Agencies, 14 October 2021, Background and account returns on contract expiry. https://www.taxpayeradvocate.irs.gov/news/nta-blog/nta-blog-the-irs-and-private-collection-agencies/2021/10/ | Contractor limits, contract succession, fees and distinct recovery and recall status. |
| gao-pdc-2019 | official_guidance | GAO-19-193, Tax Debt Collection Contracts, March 2019, printed pp. 6–8 and p. 15 n. 25. https://www.gao.gov/assets/gao-19-193.pdf#page=19 | Initial individual-account phase, reported positive dispositions and low or no recovery cases, and distinction between provider disposition and IRS closure. |
| gao-pdc-2024 | official_guidance | GAO-24-106140, Private Debt Collection Program, February 2024, printed pp. 1–2, 5–7, and 17–18. https://www.gao.gov/assets/gao-24-106140.pdf#page=11 | IRS data on actual 2017–2023 assignments, first and second contracts, and tracked recall and return reasons. |
| tigta-pca-2025 | official_guidance | TIGTA, Fiscal Year 2025 Biannual Independent Assessment of Private Collection Agency Performance, report 2025-300-004, 20 December 2024, printed pp. 2–5, Figures 1–3 and p. 16 n. 30. https://www.tigta.gov/sites/default/files/reports/2024-12/2025300004fr.pdf#page=20 | Actual full-payment outcome for an anonymized original 2018 case, cohort disposition counts, and aggregate commissions. No individual fee or resource data. |
| ghg-product-standard-2011 | standard | WRI and WBCSD, GHG Protocol Product Life Cycle Accounting and Reporting Standard, 2011, chapters 7–9. https://ghgprotocol.org/product-standard | General section on boundaries, primary data and allocation by physical relationship. |
