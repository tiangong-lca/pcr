---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-non-life-reinsurance-services-n-e-c
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Quota-share reinsurance of UK direct legal-expense cover

## 1. Scope and Applicability

This PCR covers one evidenced reporting period in which a separate reinsurer assumes a documented proportional share of a defined block of UK legal-expense coverage originally underwritten by a direct insurance carrier. The cedent retains its direct obligations to policyholders. Identify standalone legal-expense coverage at the original insurance and treaty levels. Where an original cover is marketed with another product, include it only when a separately underwritten legal-expense contract and its cession can be isolated from the companion risks. An affiliated reinsurer may qualify when it is a distinct legal entity and its actual assumption is evidenced. [Sources: `unsd-cpc3-legal-expense-reinsurance` `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024`]

CPC 3.0 group 714 concerns assumption of risk originally underwritten by another insurer. Original legal-expense insurance falls within 71339. Its proportional cession in this scope is narrower than residual non-life reinsurance under 71439. Exclude inward-accepted business subsequently retroceded, life, accident or health, vehicle loss or motor liability, transport, property and general liability (71435) exposures, and assistance or miscellaneous lines outside the legal-expense block. Exclude standalone legal advice, claims administration without actual risk assumption, original insurance operations, litigation activity and investing. [Sources: `unsd-cpc3-legal-expense-reinsurance` `arag-uk-cedent-fy2024` `arag-uk-company-profile`]

The UK cedent's 2024 accounts report directly written legal-expense business separately from inward reinsurance and other lines. The cedent, then DAS Legal Expenses Insurance Company Limited, reports an outward quota share with ARAG SE after the prior ERGO treaty ended and the transition was recorded. ARAG SE's own annual report accounts for inward reinsurance associated with the same treaty. In January 2025 the UK cedent was renamed ARAG Legal Expenses Insurance Company Limited. The cited accounts establish the live relationship and distinguish the parties. A study must establish the specific original legal-expense block, the attached period and share, and period reconciliation independently of the public accounts. [Sources: `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024` `arag-uk-company-profile`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-non-life-reinsurance-services-n-e-c |
| classification_refs | CPC 3.0 71439, narrower |
| covered_products | Actual proportional treaty assumption of one distinct block of UK standalone direct legal-expense coverage for a documented reconciled reporting period |
| excluded_products | Original insurance, retrocession, other risk lines including assistance and general liability, legal and litigation services, standalone administration, portfolio transfer or commutation alone, and investment activity |
| representative_product | One completed reporting period of quota-share cover for an attached original legal-expense block between the matched cedent and reinsurer |
| production_route | Verify original eligibility and live treaty → reconcile attached risks and effective share → evidence risk carried over the selected interval → close and reconcile the period between parties |
| market_state | Contracted assumption actually supplied by a separate reinsurer under a live treaty, evidenced for the defined block and reconciled period |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply quota-share risk assumption on one defined block of directly underwritten UK legal-expense coverage |
| How much | One reconciled treaty reporting period for the identified cedent, reinsurer, legal-expense block and attached proportional share |
| How well | Verify executed terms, attachment of eligible original coverage, actual positive coverage duration and share, and reconciled period records on both sides. A qualifying period can have zero claims and no cash movement. |
| How long or cycle | One exact treaty reporting interval with stated opening and close boundaries, changes in attachment or share, and period reconciliation. Link attributable later handling and show maturity separately. |
| reference_flow_link | `covered_period` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Reconciled quota-share reporting period for one block of UK direct legal-expense cover |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | coded cedent and reinsurer and affiliation, treaty and amendment keys, original coverage and block definition, geography and accounting interval, documented ceded share and attachment basis, active policy count and policy-time, reconciled period and transfer or run-off flags, supplier and resource coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_period_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Use cp_period to count 1 Item(s) for each unique completed reported period for one evidenced block and treaty relationship. A covered original policy, transaction or claim cannot create a separate output. |
| `measure_exposure_context` | covered_period | Time and proportional share | policy-day and dimensionless share | Record active covered policy-days by summing each eligible policy's verified time in the reporting interval. Separate effective share segments and overlapping or transferred exposure. Treat coverage exposure and the contract share as qualifiers, separate from the reference output count and from physical allocation. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Executed treaty covering already originally underwritten UK legal-expense contracts, with verified attached eligible business and effective share |
| starting_condition_role | foreground_start |
| product_classification_scope | Proportional assumption of named originally underwritten UK standalone legal-expense risk by a distinct treaty reinsurer over one reconciled reporting period |
| recursive_input_rule | Treat original insurance as the declared starting condition. Include only measured resources from the reinsurer and the cedent's incremental interface with the same treaty. Reconcile supplier coverage and book each physical exchange once. |
| upstream_dataset_requirement | Match purchased electricity, equipment, hosted or other support, consumables and waste treatment to evidenced activity, period, geography, unit and supplier boundary. |
| disclosure | Report treaty and block, period and coverage maturity, assumptions and amendments, resources by role, service chronology, overlap checks, separately recorded later work and physical data gaps. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `bound_assumed_risk` | Include the reinsurer's actual period-specific contract administration, exposure recording, monitoring and close, including any in-scope incremental reporting and review by the cedent. Recognize the service from actual attached coverage. Keep original insurance, pricing advice, underlying claims or legal services, investment, acquisition and other lines outside the boundary. | `unsd-cpc3-legal-expense-reinsurance` `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024` |
| `reconcile_reporting_period` | Match the treaty and amendments, underlying eligible attached risks and active days, effective share and both parties' period records. Resolve overlapping agreements, gaps and changes before counting. Exclude commutation or acquisition events as output and separate any replacement treaty. Record claims and recovery status when incurred without requiring a claim or a cash settlement for coverage to qualify. | `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024` |
| `trace_later_treaty_work` | Link subsequent administrative and recovery work attributable to the same ceded exposures to the original period through trace references. Record resource timing separately and account for those exchanges once. Keep prior-treaty run-off and separate services apart. Disclose incomplete development or unavailable treatment data. | `arag-uk-cedent-fy2024` `ghgp-product-standard` |

## 6. Process Inventory Structure

Track distinct reinsurer operations and incremental cedent treaty work, with any contracted support identified by activity. Record measured office and electronic work, workplace energy, equipment production, purchased computing and other support, consumables and applicable waste or equipment treatment. Add distinct atomic rows for any other material actual exchange, including attributable business travel where evidenced. Record direct releases only when the actual foreground release and receiving compartment are known. Log premiums, commissions, reserves, collateral, recoveries and payments as separate financial evidence. Physical inventory retains measured energy, material, transport or service amounts and their units.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| legal_expense_quota_share | Supply and reconcile the period of assumed legal-expense risk | required | Match the distinct parties, live proportional assumption, attached original policies and closed period | foreground_production | per reference flow |

### Process: Supply and reconcile the period of assumed legal-expense risk (`legal_expense_quota_share`)

#### Inputs

##### Product flows

###### Purchased electricity for treaty work (`office_electricity`)

Include dedicated measured electricity or attributable office and remote work electricity. Reconcile meter and supplier boundaries.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed measured electricity per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Source ids: `ghgp-product-standard`

###### Laptop production share (`laptop_production`)

Attribute actual equipment production over supported use where material. Keep device operation within electricity or supplier scope.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable laptop production fraction per reference flow from cp_devices.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_devices`
- Source ids: `ghgp-product-standard`

###### Hosted computing service (`hosted_computing`)

Include actual material hosted computing with a verified supplier service-hour matching the used resource. Document infrastructure, energy and network coverage and record other purchased support separately.

- Selected flow: Hosted computing service
- Flow property / unit: Time / h
- Amount rule: Verified attributed service-hours per reference flow from cp_supplier.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Source ids: `ghgp-product-standard`

###### Office paper consumed (`office_paper`)

Include paper actually consumed in eligible treaty service work where measured.

- Selected flow: Office printer paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed paper consumed per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Reconciled period of actual assumed cover (`covered_period`)

Count once per unique reinsurer–cedent relationship, treaty, legal-expense block and reconciled period. Retain changes in attachment and share within the same period record.

- Selected flow: Reconciled quota-share reporting period for one block of UK direct legal-expense cover
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_period`
- Source ids: `unsd-cpc3-legal-expense-reinsurance` `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024`

##### Waste flows

###### Separately collected office paper waste (`office_paper_waste`)

Include attributable paper separately transferred to documented treatment. Identify other physical streams and treatment separately.

- Selected flow: Separately collected waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed office paper waste per reference flow from cp_materials.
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
| `subdivide_party_resources` | Allocate measured direct treaty exchanges first. Distinguish original insurance, other treaty business and any administration sold independently. Subdivide shared facilities, equipment and work by party and resource pool. Use measured equipment time, floor area-time or matched work or compute usage where causal. Include all users in period-matched pool totals and disclose unallocated quantities. | `arag-uk-cedent-fy2024` `ghgp-product-standard` |
| `separate_financial_coverage` | Record contract proportions and financial amounts as risk and financial scope evidence. Determine physical shares from measured or justified causal drivers. Keep premiums, claim amounts, limits, investments and contractual shares out of physical quantities and allocation. No co-product is counted from period reports, claims or recoveries. | `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024` `ghgp-product-standard` |
| `deduplicate_support_and_tail` | Match common group resources, supplier packages and actual incremental cedent work. Count shared or supplier-covered exchanges once, allocating only the supported disjoint portions. Link attributed later work by coverage period and actual activity date and reconcile to the current period's totals. | `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_period | legal_expense_quota_share | covered_period | Treaty coverage and reconciled period records | coded parties, treaty terms and amendments, original class and contract references, actual attachment and termination, effective share segments, active counts and days, reporting and run-off references, mutual reconciliation | Match executed treaty, underlying eligible coverage, cedent cession record and reinsurer assumption record. Reconcile period differences and identify transfers, claim status and settlement or accrual separately. | Item(s) | each period and coverage change | selected reporting period plus separately dated attributable later work | UK-origin block and evidenced treaty parties | per reference flow | executed terms, verified policy linkage and matched period ledgers |
| cp_electricity | legal_expense_quota_share | office_electricity | Meter and facility use records | supply region and voltage, intervals, kWh, meter hierarchy, dedicated share and pool driver | Reconcile dedicated loads, nested meters and supplier coverage. Allocate residual electricity using matching measured activity. | kWh | each meter period | actual period work and separately dated later activity | included office and remote work regions | per reference flow | readings, matched activities and meter balance |
| cp_devices | legal_expense_quota_share | laptop_production | Asset and device use records | device type, use and matching total, production boundary and useful life, existing allocated and supplier coverage | Verify the asset and the matching production inventory. Allocate over documented use and check lifetime and supplier overlap. | Item(s) | each device and allocation period | attributable period and supported device life | included device use and supply regions | per reference flow | asset and use ledger, supported life and allocation balance |
| cp_supplier | legal_expense_quota_share | hosted_computing | Supplier service use and coverage | attributable and total service hours, supplier regions and verified unit, hardware, power and network scope | Match the actual service and workload to supplier evidence. Record other purchased support in its own units. Check overlap with measured onsite and other supplier exchanges. | h | each supplier reporting period | actual included service periods | relevant supplier and user regions | per reference flow | definition and coverage of the matched service unit, workload and overlap checks |
| cp_materials | legal_expense_quota_share | office_paper, office_paper_waste | Consumable and waste records | actual paper grade, issue, measured mass and documented waste transfer and route | Match issue and transfer to attributed work. Use measured mass or documented unit mass and reconcile the waste route and prior coverage. | kg | each issue or waste transfer | actual resource consumption and treatment periods | included work regions and treatment geography | per reference flow | tracked use, weights and receiving treatment records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_unique_periods` | covered_period | Count one per unique matched treaty, parties, legal-expense block and completed reporting period with positive actual attached risk duration. Keep share and days context as separate exposure fields. Subdivide changing terms within that period and resolve duplicate attachment or origin. | cp_period | delivered and reconciled periods in Item(s) | `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024` |
| `attribute_disjoint_work` | office_electricity, laptop_production, hosted_computing, office_paper, office_paper_waste | Add direct amounts and the residual resource amount multiplied by the attributable measured driver divided by its matched positive pool total. Reconcile provider, cedent and supplier overlap, and track the same measurement or later work once. | cp_electricity, cp_devices, cp_supplier, cp_materials | attributable exchange quantity in its own unit | `ghgp-product-standard` |
| `normalize_inventory` | all inventory rows | Divide attributable exchange quantities by the positive count of matched reporting periods within the same block, duration, exposure and resource boundary. Use actual totals for one period. Report any comparable multi-period aggregation with defined strata, separately tracked later work and summed count. | cp_period, attributed exchange quantities | exchange quantity per reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_attached_cover` | covered_period | Verify eligible original cover, both party roles, actual attachment, effective share, closure and mutually reconciled performance. Record financial-only evidence, absence of claims, and any prior or replacement coverage separately. | cp_period, terms, original coverage and reconciled period records |
| `quality_physical_scope` | all inventory rows | Verify real attributable quantities, coverage, allocation and treatment. Distinguish documented absence from unavailable measurements or suppliers. Disclose significant data gaps and test allocation sensitivities. | cp_electricity, cp_devices, cp_supplier, cp_materials and disjoint pool evidence |
| `quality_temporal_trace` | all inventory rows | Align coverage and resource intervals and separate subsequent work by actual activity period. Document development status and any incomplete later handling. Preserve trace identifiers without policyholder or litigation contents. | cp_period and dated, reconciled resource records |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_assumption` | Verify documented original legal-expense coverage, separate legal parties, executed proportional treaty, positive eligible attachment and retention of the cedent's direct role. Reject original insurance, retrocession, other lines and services without assumption. | `unsd-cpc3-legal-expense-reinsurance` `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024` |
| `validate_reference` | Verify 1 Item(s) represents one completed matched reporting period and block. Confirm duration, actual attachment, share and both parties' reconciliation. Exclude duplicate records and separate commutations, replacement and prior run-off. Confirm that claim counts and monetary values do not enter the reference count. | `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024` |
| `validate_inventory` | Require a positive matching denominator, evidence of material physical and purchased service exchanges, transparent party and supplier allocations and reconciled pool totals. Keep exact period scope, data gaps and maturity visible before claiming completeness. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Purchased proportional treaty service for one reconciled period of original UK legal-expense cover |
| downstream_use | Background service input for a comparable legal-expense block, duration, risk attachment, resources and party roles |
| allowed_use | Actual evidenced and reconciled quota-share legal-expense cover for one period or a comparable declared set of periods |
| excluded_use | General reinsurance footprint, original cover, other coverage lines, standalone legal services, investment and financial-amount proxies |
| required_metadata | Coded counterparties and affiliation, treaty, original coverage and geography, interval, effective share, exposure and reconciliation, reporting maturity, suppliers and allocation |
| required_quality_disclosure | Scope, actual proof and data gaps, coverage and runoff timing, disjoint resource treatment, overlaps, driver sensitivity and exclusions |
| update_trigger | Changes in block eligibility, attachment or share, treaty parties or periods, work mode, geography, suppliers or material resource coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-legal-expense-reinsurance | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, printed pp. 387–388, subclasses 71339, 71435 and 71439 and group 714. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=387 | Direct legal-expense insurance, reinsurance as assumption of another insurer's original risk, and residual non-life classification. |
| arag-uk-cedent-fy2024 | literature | ARAG Legal Expenses Insurance Company Limited, FY2024 filed audited accounts, PDF p. 4 (principal activity), pp. 43–44 (Notes 2–3), p. 52 (Note 20) and pp. 56–57, 70 (Note 31). https://find-and-update.company-information.service.gov.uk/company/00103274/filing-history/MzQ4MDUyMTQ1NWFkaXF6a2N4/document#page=44 | Actual direct legal-expense business distinct from inward and other lines, named active ARAG SE quota share from the 2024 transition, retained direct obligations and affiliation. Exact sub-block attachment and share, period settlement and resource data need study evidence. |
| arag-se-assuming-fy2024 | literature | ARAG SE, 2024 Annual Report filed at UK Companies House, management report, PDF pp. 12–13 (printed pp. 9–10), inward reinsurance. https://find-and-update.company-information.service.gov.uk/company/FC039732/filing-history/MzQ3NjIwNzY0M2FkaXF6a2N4/document#page=12 | Assuming party corroborates inward treaty business from the same UK cedent. No sub-block attachment, cession share, receipt or physical inventory defaults. |
| arag-uk-company-profile | literature | ARAG Group, UK company profile, Growth and development and ARAG in the UK today. https://www.arag.com/en/company/locations/uk/ | Acquisition and distinct insurance and legal service roles. General group context without matched treaty or physical data. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional unit, system boundary, measured resources and physical allocation. No treaty-specific amounts. |
