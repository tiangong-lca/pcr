---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.corporate-tax-consulting-and-preparation-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Outsourced electronic UK Company Tax Return preparation and filing

## 1. Scope and Applicability

Apply this PCR to an external agent's preparation and electronic filing through commercial software of one original UK Corporation Tax return (CT600) with HM Revenue & Customs (HMRC) for one established, trading UK private limited company outside a corporate group. Cover one ordinary 12-month Corporation Tax accounting period aligned with the signed company accounts. The engagement must cover both tax computation and filing. The service begins when the agent receives the signed accounts and approved supporting financial records for that company and period. It ends after the original filing is acknowledged as successful and the agent delivers the filed version and filing confirmation to the client. Sources `unsd-cpc3-corporate-tax`, `hmrc-company-return` and `multiply-corporation-tax`.

The CPC subclass also covers other corporate returns and standalone advice. The PCR represents only the described preparation-and-filing service. The company or its separate accountant prepares the accounts. The tax agent uses that approved version to reconcile the starting figures to its corporation tax computation and report the result to HMRC. This is environmental accounting for delivery of a service. Tax positions, taxable profit and liability are facts in the engagement records.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.corporate-tax-consulting-and-preparation-services |
| classification_refs | CPC 3.0 82310, Corporate tax consulting and preparation services (narrower scope) |
| covered_products | Agent preparation and electronic submission of one original CT600 package for one ordinary annual period of one established, trading UK private limited company outside a corporate group |
| excluded_products | Financial statement preparation, audit, bookkeeping, payroll and PAYE, personal and unincorporated-business returns, VAT, group work, standalone advice, payment or refund administration, legal representation, formal amendments and enquiries after the original filing |
| representative_product | Accepted outsourced original UK Company Tax Return filing |
| production_route | Receive signed financial records → reconcile accounts to the tax computation → assemble and approve the CT600 package → transmit and resolve failed attempts → record successful receipt and hand off the filed package |
| market_state | Client-approved, original electronic filing acknowledged as successful by HMRC, with evidence of filed-package delivery to the client |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Prepare the UK Corporation Tax computation and file the original CT600 with the corresponding accounts, computation and any required supplementary pages, then deliver the filed record and confirmation to the company |
| How much | One accepted original filing for one company and one declared ordinary annual Corporation Tax accounting period |
| How well | Trace the computation to the signed accounts and approved supporting records, confirm the company approved the exact return package and authorized the agent, match the successful HMRC response to that company, period and package, and evidence client delivery |
| How long or cycle | One ordinary 12-month accounting period defines the service scope. Collect processing activity from signed-record handoff through acknowledged successful filing and delivery to the client. |
| reference_flow_link | `accepted_original_return` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted outsourced original UK Company Tax Return filing |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | HMRC jurisdiction and electronic route; company category and stand-alone trading status; actual Corporation Tax period start and end; signed accounts and package version references; separate accounting and tax provider roles; computation and attachment scope; agent authorization and client approval evidence; successful receipt and handoff linkage; attempted submission outcomes; observation interval; operating sites; host regions; exclusions |

Here, an `item` is one completed filing service. The files, forms, submission attempts, work hours and tax amounts are records or service characteristics. They carry no reference quantity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_original | reference product | Number of items | item | Count the company-period key once after the matched success and client handoff in cp_case. Use per reference flow as the inventory basis. |
| electricity_conversion | agent_electricity; filing_host_electricity | Net calorific value | MJ | Preserve original meter kWh, region, voltage and interval. Convert 1 kWh to 3.6 MJ. Use activity telemetry only to attribute an interval measurement. |
| device_mass | laptop_manufacture | Mass | kg | Allocate measured configured net laptop mass by an evidenced share of the manufactured asset. Record the assumed or observed useful life and test its sensitivity if material. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Signed accounts and approved supporting financial records handed to the agent for one company and the same declared annual Corporation Tax accounting period |
| starting_condition_role | The records are the information starting condition. Include the agent's intake and record checks. Separate the creation and assurance of the records from the declared foreground. |
| product_classification_scope | Standalone original annual CT600 preparation and electronic filing by an external agent, a subset of CPC 3.0 subclass 82310 |
| recursive_input_rule | If a subcontractor performs a defined part of the CT600 work, link its scope-matched service once or expand its attributable resources in its place. Reconcile overlaps against the agent's ledger and the original filing key. |
| upstream_dataset_requirement | Match electricity to actual supply geography, time and voltage, hardware to device class and configuration, and hosting, transmission and treatment datasets to actual included service and responsibility. Disclose gaps or residual layers. |
| disclosure | Declare the signed-record input gate, filed deliverables and receipt status, client handoff, accounting period and resource window, agent and supplier responsibilities, correction handling and excluded activities. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_corporate_records | Intake and computation | Include checking the signed records against the company and period, tracing the accounts-to-tax computation, obtaining explanations within the contracted scope, preparation of required attachments, case review, and agent work to render the approved accounts and computations in iXBRL filing format for the declared route. Exclude preparing or auditing the underlying accounts, bookkeeping, payroll, personal or unincorporated-business returns, VAT and group work. | unsd-cpc3-corporate-tax; hmrc-company-return; multiply-corporation-tax |
| b_filing_gate | Original electronic filing | Include checks of the agent's authority and the client's evidenced approval of a copy of the submission version, transmission, outcome polling/verification, failed or rejected submissions, corrections and resubmission attempts until success, receipt matching and delivery of the filed package and confirmation. Reconfirm approval when the corrected package changes the approved content. Exclude tax payment, standalone consultancy, legal representation, post-filing enquiries and formal amendments to the accepted return. | hmrc-company-return; hmrc-filing-issues; multiply-corporation-tax |
| b_resource_scope | Agent and suppliers | Include attributable provider workstations, agent premises electricity, and real compute, storage, backup and data transfer resources through handoff. Include allocated hardware and hosted infrastructure where applicable. Screen actual printing, paper waste, additional fuel, direct releases and waste treatment and add separate atomic exchanges when applicable. Document omitted layers and post-handoff archiving. Client operations and HMRC's subsequent administration are outside the service boundary. | ghg-product-standard; gsf-sci |
| b_failed_cases | Case selection and completion | Retain superseded drafts and each rejection, timeout, repeat transmission or cancellation as case-linked activity evidence. Resolve uncertain transmission status against authoritative success evidence before counting the case. No successful acknowledgement and evidenced handoff means zero eligible output. Preserve matching failed or canceled case burdens in a defined provider average. | hmrc-company-return; hmrc-filing-issues; ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| intake | Receive signed corporate financial records | required | Confirm the engagement, company, period and document versions | Controlled information handoff | per reference flow |
| compute | Prepare accounts-to-tax computation and return | required | Trace inputs and reconciliations, supporting attachments, approvals and associated case revisions | Core preparation activity | per reference flow |
| file | Transmit original CT600 and verify delivery | required | Retain all attempts and link successful receipt and client handoff to the filed version | Filing activity and reference output | per reference flow |
| support | Provide attributable workstations and electronic infrastructure | required | Quantify resource pools and supplier layers actually used by the case | Supporting activity assigned to the original filing | per reference flow |

Intake, computation and filing retain the activity trail. Signed accounts, schedules, computation, iXBRL exports, status responses and client approvals are information records. Include the resources consumed to handle them and book each resource exchange once in `support` with case and activity linkage.

### Process: Receive signed corporate financial records (`intake`)

Use `cp_case` to retain the engagement scope, signed accounts, approved supporting-record versions and checks of period and company identity by controlled reference.

### Process: Prepare accounts-to-tax computation and return (`compute`)

Record preparation and review of the reconciliation from signed accounts to corporation tax computation, changes to supporting schedules, mapping of the approved computation to the submitted CT600, and the approved attachment set. Track the work and computing activity by case, including changes before successful submission.

### Process: Transmit original CT600 and verify delivery (`file`)

#### Outputs

##### Product flows

###### Accepted outsourced original UK Company Tax Return filing (`accepted_original_return`)

Link the company-period case to the approved original package, successful HMRC acknowledgement and client handoff. A transport acknowledgement, pending, rejected or duplicate attempt does not represent another output. Success records completion of the filing service and establishes no decision on the return figures.

- Selected flow: Accepted outsourced original UK Company Tax Return filing
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_case`
- Sources: `unsd-cpc3-corporate-tax`; `hmrc-company-return`; `multiply-corporation-tax`

### Process: Provide attributable workstations and electronic infrastructure (`support`)

#### Inputs

##### Product flows

###### Agent premises electricity (`agent_electricity`)

Use the actual office or remote workstation electricity supply measured at the provider boundary. For each distinct supply, match its geographic region and voltage and separate any separately measured computing site.

- Selected flow: Low-voltage alternating-current electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributable metered electricity converted to MJ using cp_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard`; `gsf-sci`

###### Filing compute-site electricity (`filing_host_electricity`)

Use a separate matched supply row for measured electricity at a compute site operating the filing application when its energy is inventoried directly. Match actual supply voltage and geography on dataset production. Keep any energy already embedded in the purchased service outside this row.

- Selected flow: Alternating-current electricity
- Flow property / unit: Net calorific value / MJ
- Amount rule: Attributable metered filing-host electricity converted to MJ using cp_power.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard`; `gsf-sci`

###### Purchased tax application hosting (`purchased_tax_hosting`)

Use when a contracted service covers a defined hosted CT600 application and has a scope-matched upstream inventory with an evidenced delivered service unit. Confirm its unit and covered operations before linking the exchange. If no evidence supports the actual service unit or inventory, report the gap.

- Selected flow: Hosted CT600 application service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable count of supplier-defined, evidenced hosting service units using cp_hosting.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_hosting`
- Sources: `ghg-product-standard`; `gsf-sci`

###### Agent laptop manufacture share (`laptop_manufacture`)

Record when the agent uses a laptop. Link the attributable manufactured equipment to a matched upstream device, separate from operating electricity. Add separate equipment rows for other devices where applicable.

- Selected flow: Laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Measured configured net device mass multiplied by the case's attributable asset share using cp_asset.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_asset`
- Sources: `ghg-product-standard`; `gsf-sci`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_case_separation | Bundled engagements and shared infrastructure | Subdivide by case-marked preparer and reviewer sessions, file-processing jobs and supplier records. Assign directly observed electricity or equipment use first. Separate activities producing financial statements, payroll, other returns or standalone advice even when the invoice covers them together. | multiply-corporation-tax; ghg-product-standard |
| a_shared_resources | Residual measured pools | Use same-interval occupied workstation/device time for evidenced workplace electricity attribution, or a resource driver demonstrably related to host electricity such as measured processing time at comparable load. Include other beneficiaries and reconcile the total, the filing shares and any unexplained residual. Test a plausible alternative for a material shared layer. Tax payable, company turnover, billable fees, form count and transmitted bytes alone are insufficient allocation evidence. | ghg-product-standard; gsf-sci |
| a_one_output | Filed case | Treat the computation, tagged accounts, supplement and receipt as parts or records of one service. Assign original-case review and retries to that case. Exclude later formal amendments and other contracted services, and separately trace their resource shares. No tax liability, payment or savings is a co-product or avoided environmental burden. | hmrc-company-return; multiply-corporation-tax; ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_case | file | Accepted original filing | Engagement and filing audit trail | Pseudonymous company-period key; signed record version and handoff; authorized agent role; computation input/output versions; client package approval; submission version and attempt timestamp/outcome; success receipt linkage; client handoff; cancellation or amendment status | Correlate signed financial records and approved figures to the versioned tax computation and CT600 package, and match to the final success acknowledgement and handoff log; record each earlier attempt against the same case | item | Every case, package version and attempt | Signed-record receipt through handoff or recorded unsuccessful closure | Agent and in-scope subcontractors | per reference flow | Signed/version-linked records, authorization evidence, outcome log and matching receipt and delivery |
| cp_power | support | Agent and filing compute electricity | Meter, activity and supplier records | Meter/site/supply boundary; region and voltage; interval kWh; case activity and duration; measured total driver; residual; office/IT/facility distinction and any measured overhead | Reconcile dedicated meter or recorded interval readings to case activity and all beneficiaries. Label overlapping metering and separately purchased layers. Use measured matching facility/IT data if estimating an otherwise unobserved facility layer. | kWh; MJ | Each relevant meter interval | Include intake, computation, retries and handoff intervals | Actual agent work sites and applicable host sites | per reference flow | Meter coverage, matched time and site, measured share drivers, residual and overlap reconciliation |
| cp_hosting | support | Purchased application hosting | Contract, service logs and supplier inventory | Contracted function; service unit and interval; delivered quantity; region; case usage and provider denominator; included energy, equipment, network and storage | Pair actual scoped deliveries with provider activity and a matching upstream inventory. Check the physical scope against direct electricity, device, and network rows. | item of clearly specified supplier service | Each charged or metered interval | Cover each interval in which the case uses the service through handoff | Actual provider and subcontractor regions | per reference flow | Service ledger, functional-unit map, time-matched numerator/denominator and documented layer split |
| cp_asset | support | Laptop manufacture share | Asset and workload register | Model and configured net mass; deployment interval; usage/reserved-resource denominator; case usage; expected or observed useful life; upstream inventory configuration | Measure configured net mass; match the supported equipment and record case-tagged use, other beneficiaries and lifetime allocation basis | kg | Asset acquisition, configuration change and each relevant use interval | Case use within asset life | Actual workstations | per reference flow | Device evidence, mass record, lifetime and pool evidence, device dataset match and sensitivity |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| electricity_from_meters | agent_electricity; filing_host_electricity | Sum direct attributable kWh and shared allocations across matched measured intervals. Remove all directly assigned electricity and its beneficiaries' directly assigned activities from any overlapping pool before allocating the residual. For each residual pool, multiply kWh by the case driver divided by the total remaining beneficiary driver for that same interval. Reconcile any facility overhead before adding energy. Multiply attributable kWh by 3.6 MJ/kWh. | cp_case; cp_power | MJ per reference flow | ghg-product-standard; gsf-sci |
| supplier_share | purchased_tax_hosting | Multiply verified supplier units delivered in an interval by the case resource share of the same covered service and interval. Keep directly inventoried quantities outside embedded supplier layers. | cp_case; cp_hosting | supplier items per reference flow | ghg-product-standard; gsf-sci |
| laptop_share | laptop_manufacture | Multiply measured configured net laptop mass by the case share of lifetime use or provisioned capacity using a consistent driver and all beneficiaries. Reconcile fractions to the same asset lifetime and provide sensitivity if that lifetime is estimated. | cp_case; cp_asset | kg per reference flow | gsf-sci |
| matching_case_average | aggregated inventory | Select all opened cases in a declared observation window with the same company eligibility, annual-period, filing-route and complexity profile. Follow each case to handoff or recorded unsuccessful closure. Sum like-for-like attributable exchange quantities including matching unsuccessful cases and original-filing rework. Divide each sum by the positive count of unique accepted original company-period filings from that same selection. Disclose unresolved open cases and withhold a complete average until their status and burden are resolved. | cp_case; cp_power; cp_hosting; cp_asset | native exchange units per reference flow | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_version | accepted_original_return | Reconcile signed accounts, computation, approval, accepted electronic package, receipt and client handoff by version and date. Keep financial records, tax identifiers and credentials in restricted custody. Publish authorized references and de-identified attributes. | cp_case |
| dq_resource | agent and purchased support | Record measured and separately estimated quantities, each supply and supplier layer, allocation bases, uncertainty and unassigned residual. A missing quantity remains a gap. Record zero only with evidence of absence. | cp_power; cp_hosting; cp_asset |
| dq_comparison | repeated cases | Demonstrate comparability of annual period, filing environment, attachments, degree of work/review, responsibility split and observed rework. Capture profile and dispersion of measured activity without using monetary amounts as physical proxies. | cp_case; cp_power; cp_hosting; cp_asset |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | Applicability | Verify one separately identifiable external preparation-and-filing engagement, one established private trading UK company outside a group and one matching annual period of signed accounts and tax return. Exclude individual and unincorporated-business filing, payroll, accounts preparation/audit and payment execution. Flag combined burdens with no supported split. | unsd-cpc3-corporate-tax; hmrc-company-return; multiply-corporation-tax |
| v_success | accepted_original_return | Verify that the authorized agent used the approved version and that the original CT600, matching accounts, computation and required attachments are linked to a successful HMRC response and client handoff. Flag unmatched company, period or package, outstanding or rejected submission, duplicate success, or formal amendment counted as an original. | hmrc-company-return; hmrc-filing-issues; multiply-corporation-tax |
| v_attempts | cp_case; matching_case_average | Reconcile failed, superseded and corrected attempts to each original case and trace aborted cases in the matching collection selection. Check the same-scope numerator and unique positive denominator. Flag a missing or incomplete activity ledger, unresolved cases in a claimed complete average, or unseparated post-filing activity. | hmrc-filing-issues; ghg-product-standard |
| v_environment | support | Check time, site and supply compatibility, energy units, evidence of actual consumption, physical share drivers, device manufacture and cross-provider double counting. Flag missing or unresolved inventory quantities, identities and supplier layers. Report scope and completeness without interpreting any tax position. | ghg-product-standard; gsf-sci |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Provider foreground inventory per accepted original electronic CT600 filing, with explicitly matched upstream inputs |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Corporate filing service input for the same company type, accounting period profile, filing route and responsibility boundary, subject to disclosed inventory representativeness and gaps |
| excluded_use | Other corporate taxes, individual or unincorporated returns, group filing, financial audit, HMRC operations, tax payments, tax position assessment or a general proxy for corporate tax services |
| required_metadata | Reference qualifiers, case and acceptance evidence links, accounting-period and resource observation dates, scopes of suppliers and direct resources, attempted outputs and outcomes, site and grid details, and upstream matches |
| required_quality_disclosure | Primary coverage, calculation and allocation bases, unresolved identities, missing layers, residual and uncertainty, and comparability limits for corrections and attachment workload |
| update_trigger | Changes to filing route, deliverables, agent responsibilities, receipt or version linkage, case selection, workload profile, sites, electricity supply or supplier infrastructure |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-corporate-tax | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 413; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=413 | Corporate advice and preparation/filing scope and distinction from individual and unincorporated-business returns |
| hmrc-company-return | official_guidance | HM Revenue & Customs, Company Tax Return obligations, updated 1 June 2026; https://www.gov.uk/guidance/company-tax-return-obligations | Components and online filing, agent declaration and client confirmation, acknowledgement limits, amendment and payment distinctions |
| hmrc-filing-issues | official_guidance | HM Revenue & Customs, Corporation Tax: service availability and issues; https://www.gov.uk/government/publications/corporation-tax-service-availability-and-issues | Real delayed and pending final submission responses, with case status distinct from a transmission attempt |
| multiply-corporation-tax | handbook | Multiply Accountancy, Schedule of Services, corporate tax services for limited companies; https://multiplyaccountancy.co.uk/schedule-of-services/ | Actual provider role, accounts-based computation and schedules, evidenced approval before submission and scope distinctions, without activity quantities |
| ghg-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–9; https://ghgprotocol.org/product-standard | Environmental system boundaries, data collection, subdivision and allocation using physical relationships |
| gsf-sci | standard | Green Software Foundation, Software Carbon Intensity Specification v1.1.0; https://sci.greensoftware.foundation/ | Attributable measured ICT electricity and allocation of provisioned hardware and embodied impacts, without default quantities |
