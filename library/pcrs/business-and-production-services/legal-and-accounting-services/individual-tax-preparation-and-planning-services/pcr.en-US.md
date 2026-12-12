---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.individual-tax-preparation-and-planning-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Individual tax preparation and planning services

## 1. Scope and Applicability

Model the contracted preparation, review and authorized electronic filing of one original individual wage-earner income tax return for one named tax jurisdiction and tax year. The service starts with authorized intake and ends when the provider has reconciled the receiving authority's acceptance, delivered the filing outcome and completed attributable case closeout. The United States federal Form 1040 route supplies the worked service boundary through primary documentation. Use this PCR in another jurisdiction only with evidence for the same contracted scope, authorization and authority acceptance.

CPC 3.0 subclass 82320 includes tax preparation and planning for both individuals and unincorporated businesses. The reference service covers a narrower part of that subclass: employer-reported wage-earner returns without a self-employment or unincorporated business component. Separate independent tax planning and advice, corporate and unincorporated business returns, bookkeeping, employer wage reporting, preparation-only, filing-only, self-service filing, paper-only filing, extensions, amendments, audit, appeals and representation.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.individual-tax-preparation-and-planning-services |
| classification_refs | CPC 3.0 82320, narrower coverage |
| covered_products | Contracted preparation, review and authorized electronic filing of one original wage-earner individual income tax return with receiving-authority acceptance |
| excluded_products | Corporate or unincorporated business work, standalone planning or advice, bookkeeping, employer wage reporting, preparation-only, filing-only, self-service and paper-only filing, extensions, amendments, audit, appeals, representation and remittance |
| representative_product | Completed wage-earner income tax return preparation and e-filing service |
| production_route | Authorized intake of case evidence, preparation and review, filing authorization, electronic submission, reconciliation of acknowledgments and any rework, outcome delivery and case closeout |
| market_state | One completed contracted service for a specified jurisdiction and tax year, evidenced by an accepted original electronic return |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Prepare, review and electronically file an authorized original wage-earner income tax return and deliver the accepted filing outcome |
| How much | One completed service for one return, one jurisdiction and one tax year |
| How well | Case record links the contracted scope, wage evidence category, preparation and review record, filing authorization, authority acceptance and delivery record |
| How long or cycle | From authorized intake through outcome delivery and case closeout, including attributable work on errors, rejections and retransmissions |
| reference_flow_link | completed_return_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed wage-earner income tax return preparation and e-filing service |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Tax jurisdiction and tax year; original wage-earner return and return type; contracted scope and complexity category; provider site and service channel; preparation and review evidence; filing authorization and acceptance evidence; delivery and closeout dates; submission and rework counts; supplier boundary and data period |

A jointly filed original return, when in scope, is one return. Count neither the number of taxpayers, wage statements, schedules, signed forms, transmitted copies, retries, nor staff hours as the service output. Declare qualifiers in dataset metadata or equivalent fields with de-identified evidence references.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| completed_service_count | reference product | Number of items | item | Record 1 item for the completed original return service, using cp_case to reconcile a single jurisdiction and tax year with an accepted acknowledgment and outcome delivery. |
| matched_denominator | all inventory rows | Exchange-specific numerator | item | Normalize each inventoried exchange per declared reference flow. Keep the raw numerator units and match each cohort's resource records to its completed cases. |
| electricity_basis | office_grid_power | Energy | kWh | Use delivered electricity in kWh for the matching meter boundary and interval. Convert metered energy to kWh when required and retain the conversion and original unit. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted provider engagement and availability of existing client-supplied wage and identity evidence for an original individual return, with the actual provider and transmission arrangements identified |
| starting_condition_role | Foreground collection starts at authorized intake and includes upstream inventories attributable to the provider's service inputs and waste treatment |
| product_classification_scope | CPC 3.0 82320 limited to a contracted wage-earner return preparation and authorized electronic filing service |
| recursive_input_rule | Expand subcontracted preparation or filing using provider records, or link one scope-matched supplier inventory. Reconcile overlapping provider and supplier work once. |
| upstream_dataset_requirement | Match electricity to the actual supply, place and period, equipment to its configuration and use life, hosting and transmission to measured supplier scope, and waste to actual treatment |
| disclosure | Report jurisdiction, tax year, preparation and filing channel, authorization and acceptance evidence type, corrections, shared-load allocation, supplier and treatment scope, and known gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| original_return_scope | engagement | Include provider intake and document handling, preparation, review, authorization handling, transmission, acknowledgment reconciliation, outcome delivery and attributable closeout, including provider-contracted case storage when attributable. Treat existing wage and identity evidence as starting information. Exclude separate bookkeeping, employer payroll, taxpayer activities outside the engagement and government processing beyond the observed acknowledgment. | unsd-cpc30-82320-2025; irs-form1040-2025; irs-pub1345-2026; ghgp-product-standard-2011 |
| acceptance_and_rework | original return thread | Link failed transmission, rejection, correction, renewed review or authorization where applicable, and resubmission to the same case until completion. Match versions and attempts with the receiving authority's final acceptance. A preparer or gateway receipt, pending status or rejection does not qualify. Track pending, abandoned and paper-fallback engagements apart from completed electronic returns. | irs-pub1345-2026; irs-form8879; intuit-efiling-status; ustc-fowler-2020 |
| resource_boundary | provider sites, equipment and suppliers | Include attributable workstation electricity, facility support, equipment production and end-of-life, employed hosting and filing-provider service, and case-related supplies and treatment. Screen each observed material exchange, including separate utilities, equipment types and case-specific travel. Include only the inventory layers attributable to the service and reconcile overlapping supplier layers. | ghgp-product-standard-2011 |
| excluded_transactions | filing and closeout | Exclude tax liability, withholding, refunds, payments and remittance execution, along with post-filing audit, representation and amendments. Include provider handling of data only as part of preparing and filing the original return. Treat authority acceptance as a service completion record. | irs-form1040-2025; irs-pub1345-2026; ghgp-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| return_service | Intake, prepare, review, authorize, transmit, reconcile and deliver | required | All eligible services; capture time and usage by stage, site and attempt | Integrated contracted foreground service including rework and case closeout | per declared reference flow |

Use one integrated foreground operation. Distinguish the stages in collection so preparation and review stay visible when transmission or hosting is outsourced. Add separate atomic exchanges wherever observed material resources or treatment routes are outside the cards below. Report gaps separately from evidenced absence.

### Process: Intake, prepare, review, authorize, transmit, reconcile and deliver (`return_service`)

#### Inputs

##### Product flows

###### Provider electricity (`office_grid_power`)

Use delivered grid electricity at the provider site when it is used for the case, covering direct operation and its separately attributable share of common loads. Separate independently supplied sites or interfaces in the foreground dataset.

- Selected flow: Grid alternating-current electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attribute recorded electricity over the matched interval using meter readings and observed load and activity records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: `ghgp-product-standard-2011`

###### Provider laptop (`work_laptop`)

Include the attributable share of the actual provider laptop's embodied inventory and end-of-life when used. Record other equipment models separately. Use the electricity card for separately recorded operating electricity.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / item
- Amount rule: Attribute the observed share of usable lifetime to the case on a consistent activity basis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ghgp-product-standard-2011`

###### Separately supplied virtual processor hosting (`hosted_compute`)

Use this row when the service actually consumes a separately traceable hosted virtual processor. Record the instance class and region and handle separately observed storage or networking exchanges where material. Reconcile hosting already included in a purchased filing service.

- Selected flow: Hosted virtual CPU processing service
- Flow property / unit: Virtual CPU time / vCPU-h
- Amount rule: Sum attributable metered virtual CPU time for the actual instances, including all relevant attempts and shared-load attribution.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `ghgp-product-standard-2011`

###### Purchased filing transmission (`outbound_filing_transaction`)

Use one product input for the contracted gateway transmission activity when an external supplier performs it. Use a supplier scope and activity records matching the actual return and actual attempts.

- Selected flow: Electronic tax return gateway transmission service
- Flow property / unit: Number of items / item
- Amount rule: Count actual supplier transmission transactions attributable to the case before normalizing, including attributable repeated attempts. Where service records give a different activity basis, obtain a scope-matched supplier inventory and document the basis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_gateway`
- Sources: `irs-pub1345-2026`, `intuit-efiling-status`, `ghgp-product-standard-2011`

###### Office copy paper (`copy_paper`)

Use this row when the provider consumes uncoated copy paper for case handling or delivery. Include spoiled sheets and reprints attributable to the case.

- Selected flow: Uncoated office copy paper
- Flow property / unit: Mass / kg
- Amount rule: Use actual consumed paper mass or convert observed sheet counts with verified mass per sheet for the same paper.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_input`
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Completed original return service (`completed_return_service`)

Count the completed provider service after acceptance reconciliation, delivery and closeout. Repeated drafts and submissions belong to the original service record.

- Selected flow: Completed wage-earner income tax return preparation and e-filing service
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_case`
- Sources: `irs-pub1345-2026`, `intuit-efiling-status`

##### Waste flows

###### Shredded copy paper (`shredded_paper`)

Use this waste row for case-attributable uncoated office copy paper sent for documented treatment as shredded paper. Record other actual disposition routes separately.

- Selected flow: Shredded uncoated office copy paper waste
- Flow property / unit: Mass / kg
- Amount rule: Attribute measured or reconciled mass of discarded copy paper and link the actual treatment route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_paper_waste`
- Sources: `ghgp-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_case_work | case tasks and contracted bundles | Assign logged case work and dedicated resources directly. Subdivide simultaneous jurisdictions, independent advice or bookkeeping using actual task and supplier records. Charge the time and resource use of unsuccessful attempts for a completed return to that return. Keep dedicated burdens for unfinished, abandoned and alternative-route cases accounted for separately. | ghgp-product-standard-2011; ustc-fowler-2020 |
| shared_physical_drivers | residual common loads and equipment | For a common pool use attributable measured energy or a demonstrated physical driver, such as load-weighted activity time for variable office loads or metered processing usage for hosting. Include other beneficiaries and idle-load handling in the shared-pool reconciliation and disclose uncertainty. Attribute reusable equipment production and end-of-life by observed use divided by supported total usable lifetime on the same basis. | ghgp-product-standard-2011 |
| one_service_output | return, copy, confirmation and financial items | Count the prepared return, copies and filing outcome together as one service. Separate work sold independently. Exclude tax amounts, refunds, wages and hypothetical tax savings from co-product outputs and allocation keys. | ghgp-product-standard-2011; irs-form1040-2025 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | return_service | Completed service and attempt chain | Engagement and acceptance logs | pseudonymous case key; jurisdiction; tax year; return type; wage evidence category; complexity; preparation and review events; authorization and version linkage; attempt timestamps and outcomes; acceptance, delivery and closeout evidence references | Cross-check the authorized original and each provider or transmitter event against the authority acknowledgment and delivery record. Keep identifiers and tax documents in protected source records. | item | each case and each attempt | intake through closeout | provider and contracted transmitter | per declared reference flow | de-identified reconciliation showing one qualifying completion |
| cp_electricity | return_service | Delivered grid electricity | Meter and activity records | site; supply interface; interval kWh; boundaries; case tasks and attempt duration; measured load; shared-pool membership | Meter directly where possible and reconcile task records to provider meters or bills for common load. Remove overlaps, including supplier electricity already covered in a contracted service. | kWh | each interval and activity | matched case and shared pool periods | provider sites | per declared reference flow | meter coverage, load attribution and allocated-pool reconciliation |
| cp_assets | return_service | Laptop embodied use share | Asset use and lifetime records | model and asset key; operating use by case; expected or observed lifetime use; embodied and end-of-life dataset scope | Match observed use to asset logs with a supported lifetime on the same basis and check whether the linked inventory includes operation or disposal. | item | each use and asset update | matched case periods and asset lifetime | provider asset pool | per declared reference flow | asset and lifetime evidence plus supplier or background scope |
| cp_hosting | return_service | Hosted virtual CPU time | Supplier meters and scoped usage exports | region; instance class; vCPU-h; interval; case or pool shares; service and infrastructure scope | Link used resources and retries to attributable metered virtual CPU time from scoped logs or billing exports. Match the supplier inventory to the same unit and region. | vCPU-h | each metered workload interval | matched case and supplier periods | supplier regions actually used | per declared reference flow | vendor usage and upstream scope reconciliation |
| cp_gateway | return_service | Gateway transactions | Supplier and case event logs | pseudonymous case linkage; service line; transaction count; attempt timestamps and outcomes; supplier inventory coverage | Reconcile actual transmission events to case and supplier records. Verify layers covered by supplier data to avoid overlapping hosting or provider tasks. | item | each attempt | matched case and supplier periods | contracted transmitter | per declared reference flow | supplier scope, event linkage and activity units |
| cp_paper_input | return_service | Copy paper consumption | Stock, print or weighing records | actual case sheets; verified sheet mass or directly measured paper mass; grade; spoiled sheets | Reconcile direct mass or observed sheet counts with verified mass per sheet and capture attributable reprints. | kg | each case or matched batch | intake through closeout | provider sites | per declared reference flow | stock or print records and mass basis |
| cp_paper_waste | return_service | Shredded paper disposition | Weighing and treatment records | route; mass; case or batch share; treatment destination | Weigh or reconcile the case-attributable fraction of separately recorded shred batches with treatment-provider records. | kg | each disposal batch | closeout and attributable disposition | provider sites and treatment supplier | per declared reference flow | waste reconciliation and actual treatment evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_completed | all service inputs and wastes | N is the count of distinct eligible completed cases. For one case use N = 1. For a disclosed matched cohort use a finite positive N. Divide each summed exchange attributable to those cases by N after matching case and provider periods. Include rework attributable to those completed cases and reconcile dedicated work for other cases separately. | cp_case and matched resource protocols; shared-pool allocation | observed exchange quantity per declared reference flow | ghgp-product-standard-2011; irs-pub1345-2026 |
| allocate_common | residual shared resource pools | Multiply the measured common-pool amount by the case driver divided by the total matching driver. Test complete reconciliation of shares across beneficiaries and any residual idle share. Where idle remains unassigned, disclose and test its influence. | pool record; case and total drivers; accounted idle and other users | attributable shared exchange in the pool numerator unit | ghgp-product-standard-2011 |
| allocate_equipment | work_laptop | Divide observed attributed use by finite positive usable lifetime on the same basis and multiply the equipment inventory by that fraction. Use configuration-matched production and disposal records. | cp_assets; use and useful lifetime on the same basis | attributable equipment fraction | ghgp-product-standard-2011 |
| paper_to_mass | copy_paper | Multiply measured sheet count by verified mass per sheet of the same paper when directly measured mass is unavailable. | cp_paper_input | consumed paper mass in kg | ghgp-product-standard-2011 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| case_join | completed cases | Trace preparation, review, authorization, acknowledgment and delivery to one original return and year with unique attempt identities. Use pseudonymous identifiers in the inventory. | redacted engagement, review, confirmation and delivery crosswalk |
| closure_scope | output and resources | Reconcile eligible cases to completed, open, abandoned or alternative-route cases. Report these counts and the treatment of their resources when using a cohort. Flag unmatched activity as a completeness gap. | case roster and activity reconciliation |
| credible_resources | energy, assets, hosting, supplies and waste | Document numerator units, allocation drivers, grid and supplier boundaries and disposal route. Treat material unmeasured or unsupported exchanges as gaps. Use evidenced absence for a zero or inapplicable exchange. | meter and stock records, assets and supplier usage, waste route and coverage statement |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| verify_eligible_return | reference product | Verify original wage-earner return, one declared jurisdiction and one tax year, contracted preparation with review and valid authorization for the accepted version. Reject advisory-only, corporate, business, filing-only, amendment and paper-fallback engagements as reference outputs. | unsd-cpc30-82320-2025; irs-form1040-2025; irs-form8879 |
| verify_completion | service amount and attempts | Verify linked authority acceptance and delivery plus case closeout. Count the qualifying completed case once and link each error correction, rejection and resubmission. Flag pending, received-only or mismatched acknowledgment evidence. | irs-pub1345-2026; intuit-efiling-status; ustc-fowler-2020 |
| verify_inventory_closure | foreground inventory | Require positive finite case count, matching sites and periods, attributable measured or supplier-backed resource quantities, consistent units, traceable and reconciled common-pool and equipment shares and known treatment routes. Flag double counted supplier and provider layers and unknown material inputs. | ghgp-product-standard-2011 |
| verify_exclusions_and_privacy | exchange records and reported qualifiers | Exclude tax and refund amounts, remittance and later representation or amendments. Check that service metadata and evidence references contain no direct personal tax identifiers or return payloads. | irs-form1040-2025; irs-pub1345-2026 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory for provision of one completed original wage-earner return preparation and e-filing service |
| downstream_use | Service procurement inventories and environmental hotspot analysis for comparable original-return services |
| allowed_use | Model services with comparable jurisdiction, return scope, complexity and provider channel, using case-specific or correctly matched cohort data |
| excluded_use | Tax advice, eligibility or liability determination, legal conclusions about filing, extrapolation to income or financial values, and comparison with unlike return types or filing routes |
| required_metadata | Reference qualifiers, original-return outcome evidence, attributed stages and rework, data period, provider sites and supplier scopes |
| required_quality_disclosure | Completion and exclusion counts, unavailable records, allocation and shared-load coverage, omitted or unknown material exchanges and treatment or supplier inventory limitations |
| update_trigger | Declared service scope, authority acceptance evidence, delivery channel, supplier or host configuration, reporting geography or material allocation basis changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-82320-2025 | official_guidance | United Nations Statistics Division, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, printed p. 413, https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Subclass 82320 includes individuals and unincorporated businesses and sits beside corporate subclass 82310. |
| irs-form1040-2025 | official_guidance | Internal Revenue Service, 2025 Form 1040, pp. 1–2, https://www.irs.gov/pub/irs-prior/f1040--2025.pdf | Illustrates an individual wage-return route and distinguishes wage evidence and financial fields from service quantities. |
| irs-form8879 | official_guidance | Internal Revenue Service, About Form 8879, https://www.irs.gov/forms-pubs/about-form-8879 | Provider-side filing authorization evidence for an applicable IRS electronic return originator route. |
| irs-pub1345-2026 | handbook | Internal Revenue Service, Publication 1345, rev. October 2026, ch. 3, printed pp. 9–22, https://www.irs.gov/pub/irs-pdf/p1345.pdf | Origination, authorization, delivery, acknowledgments and resubmission boundaries for the documented IRS route. |
| intuit-efiling-status | handbook | Intuit, Understanding E-file status descriptions, https://accountants.intuit.com/support/en-us/help-article/electronic-filing/e-file-status-descriptions-proconnect/L7kP5XGRA_US_en_US | First-party gateway workflow distinguishes provider and agency receipt from acceptance, rejection and failed transmission. |
| ustc-fowler-2020 | official_guidance | United States Tax Court, Fowler v. Commissioner, 155 T.C. 106 (2020), No. 12810-18, slip op. pp. 3–6, https://brieflytaxing.com/wp-content/uploads/2021/05/155-T.C.-No.-7-Fowler-v.-Commissioner.pdf | Court-recorded sequence of an individual return rejected after provider transmission and later accepted after resubmission. Supports tracking attempts only. |
| ghgp-product-standard-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chs. 7–9, https://ghgprotocol.org/product-standard | Life cycle boundary, data quality and subdivision/physical allocation principles. |
