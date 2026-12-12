---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.payroll-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Outsourced electronic payroll run

## 1. Scope and Applicability

Use this method for a standalone provider that takes an employer's approved inputs for a regular pay period, computes gross-to-net pay, reconciles exceptions, and delivers electronic payslips and a reconciled payroll register for acceptance. The cohort has one employer, one payroll jurisdiction, one pay calendar and one declared pay-rule and processing profile. Declare the employee population and the actual number served. Split unlike profiles before modelling, and use actual run evidence to separate their burdens. The client retains the employment relationship.

CPC 3.0 subclass 82223 includes online processing and preparation of payroll ledgers and documents. It also covers additional functions such as deposit or cheque preparation, remittance and standalone record services that the reference run here does not represent. The proposed relationship is narrower. General bookkeeping, bundled business-process management and supply of personnel are outside the boundary. Standalone tax filing, banking and payroll disbursement, benefit administration, historical migration and one-off or multi-jurisdiction payroll runs require separate scope. Sources `unsd-cpc3-payroll-2026` and `unsd-cpc3-payroll-2025`.

A public managed-payroll specification documents import of fixed and variable data, gross-to-net and payslip review, amendments, and final approval. The PCR uses that workflow as a practical example and defines an acceptance gate for environmental accounting. UK guidance illustrates electronic payslips and applicable gross-pay, deduction and net-pay fields. The employer agreement and locally applicable requirements govern the actual output. Sources `gcloud-every-payroll-2024` and `hmrc-electronic-payslips`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.payroll-services |
| classification_refs | CPC 3.0 82223, Payroll services (narrower scope) |
| covered_products | Standalone outsourced regular electronic payroll run delivered for one defined employer cohort and pay period |
| excluded_products | Staffing or employer-of-record service, general bookkeeping, bundled management, tax filing, deposit or cheque preparation, disbursement and remittance, standalone archive/record access, and paper delivery |
| representative_product | Accepted outsourced electronic payroll run |
| production_route | Approved inputs → validation → gross-to-net processing → reconciliation and corrections → release accepted electronic outputs |
| market_state | Contracted regular payroll run closed with employer acceptance of the reconciled register and delivery evidence for the corresponding electronic payslips |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Produce and deliver the reconciled payroll register and corresponding electronic payslips for one defined cohort of the employer's employees |
| How much | One accepted run for one regular pay period and one defined cohort. Record the actual count of distinct accepted employee records and any exclusions as qualifiers. |
| How well | The employer accepts the final version against the approved cohort roster and scoped inputs. For every included employee, reconcile the final payslip to the corresponding register record, check gross-to-net arithmetic and applicable fields, resolve exceptions, and verify secure delivery. Retain acceptance evidence and the version linkage. |
| How long or cycle | From receipt of approved inputs through final accepted release, with the declared closure and correction cutoff. Count only one output even if multiple job executions occur. |
| reference_flow_link | `accepted_run` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted outsourced electronic payroll run |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Provider and employer roles; employer cohort and inclusion criteria; distinct employee record count; pay period dates and cadence; jurisdiction and pay-rule profile; regular-run scope and handoff channel; delivery and acceptance versions; correction cutoff; hosting/responsibility split; actual office site and hosting region; observation interval and exclusions |

The count unit `item` denotes one complete accepted run. Employee count, job executions and payslip count characterize the run and are never substitute denominators. Report separately the coverage of the single-cohort unit and the coverage of the underlying payroll platform or supplier.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference product | Number of items | item | Use the unique accepted employer/cohort/pay-period key in cp_run. Count one run only after both required deliverables pass acceptance. Use the same per reference flow basis in each inventory row. |
| electricity_unit | office_electricity; hosted_site_electricity | Net calorific value | MJ | Collect kWh at the applicable meter boundary and convert 1 kWh to 3.6 MJ. Keep supply region and voltage. Resource usage records support attribution, never a stand-alone kWh reading. |
| hardware_mass | laptop_share; server_share | Mass | kg | Multiply the actual net device mass by its evidenced manufactured equipment share. Document installed configuration, allocation interval, resource share, and upstream manufacture linkage. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Employer-approved changes and pay inputs for the declared cohort, pay calendar and jurisdiction, with existing payroll rules and opening balances handed to the provider |
| starting_condition_role | The provider's receipt and validation start the foreground; prior timekeeping and HR data production remain outside the regular-run foreground |
| product_classification_scope | Standalone electronic calculation and record delivery for existing employees, a subset of CPC 3.0 82223 |
| recursive_input_rule | When a separately contracted subprocessor supplies scoped payroll processing or final handoff, enter the verified upstream service once, or expand its attributable activities in place of that input. Reconcile the responsibility split and never add a second copy of the whole run. |
| upstream_dataset_requirement | Match technology, region, time and included operations for electricity, provisioned hardware, purchased hosting and actual waste treatment. Include attributable supporting infrastructure or disclose missing layers explicitly. |
| disclosure | Declare the opening state, correction cutoff, output acceptance, operational and supplier boundaries, relevant retention, residual shared burden, and any excluded stages or data gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_payroll_work | payroll foreground | Include input validation, calculation, comparison of register and payslips, exception resolution, failed attempts tied to the service, reruns, and electronic handoff. Include job logging, storage, backups and data transfer attributable through the declared closure window. Preserve corrections to an original run as work on that run through the cutoff. Track material corrections identified later separately and revisit the affected dataset claim. | gcloud-every-payroll-2024; gsf-sci-1-1-0 |
| b_funds_and_services | output boundary | Include computation of wages, withholdings and deductions as provider activity. Treat the amounts as financial records. Exclude executing payment instructions or remittances, tax filing, separate general-ledger posting, routine employer-side HR/timekeeping, the employees' productive work, and their subsequent use of payslips. | unsd-cpc3-payroll-2026; hmrc-electronic-payslips; irs-payroll-provider-roles |
| b_infrastructure | owned and purchased support | Include workstations, provisioned compute and attributable storage, backup, network, facility and equipment burdens. Partition electricity by actual supply and meter. For a separately purchased hosting service, reconcile embedded electricity, cooling, equipment and network layers against owned totals. Declare post-cutoff archiving separately. | gsf-sci-1-1-0; ghg-product-standard-2011 |
| b_additional_exchanges | site and supplier inventory | Screen any actual separately billed network operation, premises heating, cooling water, backup fuel, refrigerant loss, hardware retirement and waste transfers. Add each applicable exchange as a separate atomic row with matched unit and evidence, or disclose the unmeasured layer. Do not infer an elementary release from a purchased utility or assume a direct release from electronic delivery. | gsf-sci-1-1-0; ghg-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| intake | Receive and validate employer inputs | required | For each scoped payroll run; corrections to input versions are tracked | payroll-specific foreground activity | per reference flow |
| calculate | Calculate gross-to-net and resolve exceptions | required | Record the original calculation and each attempted correction or rerun | payroll-specific foreground activity | per reference flow |
| close | Reconcile and securely release accepted payroll | required | Both the register and corresponding payslips are required | payroll-specific foreground and reference output | per reference flow |
| support | Operate and supply payroll infrastructure | required | Record actual staff/device, facility and compute resources, including shared and supplier layers | shared or dedicated support allocated to the foreground | per reference flow |

The first three processes record the payroll-specific activity and acceptance trail. Book the supporting exchanges once in `support` against the corresponding work identifiers. If a dedicated submeter is associated with one activity, use that measurement in the support ledger and keep the activity tag. The activity trail carries input versions, intermediate results and job states.

### Process: Receive and validate employer inputs (`intake`)

#### Inputs

##### Product flows

The approved roster, opening balances, pay inputs and change file are the information starting state. Record checks of period, required fields, duplicate records and authorized changes in `cp_run`.

### Process: Calculate gross-to-net and resolve exceptions (`calculate`)

#### Outputs

##### Product flows

Retain a versioned calculation result and exception log as internal records. Attribute computation and operator effort to the same run key even if a calculation fails or a superseded version is discarded.

### Process: Reconcile and securely release accepted payroll (`close`)

#### Outputs

##### Product flows

###### Accepted outsourced electronic payroll run (`accepted_run`)

The accepted register and electronic payslips together evidence this service. Compare the expected cohort, accepted register and delivery manifest using controlled employee keys. An incomplete delivery, provisional register or rejected version does not qualify.

- Selected flow: Accepted outsourced electronic payroll run
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_run`
- Sources: `unsd-cpc3-payroll-2026`; `gcloud-every-payroll-2024`; `hmrc-electronic-payslips`

### Process: Operate and supply payroll infrastructure (`support`)

#### Inputs

##### Product flows

###### Payroll office electricity (`office_electricity`)

The verified identity here applies to measured grid-average alternating current below 1 kV delivered to the user in China. Use a separately verified exchange for each different location, voltage or supply route. Allocate office electricity to operator workstation use and its evidenced share of common office load without duplicating facility-meter quantities.

- Selected flow: Alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable metered office electricity converted from kWh to MJ per reference flow. See cp_office.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_office`
- Sources: `ghg-product-standard-2011`

###### Operator-owned hosting site electricity (`hosted_site_electricity`)

Apply to an operated server site when its supply matches grid-average alternating current below 1 kV delivered to the user in China. Verify any other interface independently. Reconcile metered ICT use and site overhead. Where the recorded supply/interface is the same as an office meter, partition a common total once into the corresponding non-overlapping shares.

- Selected flow: Alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable metered hosting site electricity converted from kWh to MJ per reference flow. See cp_host.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_host`
- Sources: `gsf-sci-1-1-0`

###### Purchased managed payroll application hosting service (`purchased_hosting`)

Use when a third party supplies hosting for the payroll application as a service. Record the actual supplier-delivered service unit and the documented share of that unit assigned to the same cohort and period. A supplier service package embedding electricity or equipment replaces those overlapping exchanges. If the provider sells a different unit, establish its exact identity and declared conversion or use an independently disaggregated activity inventory.

- Selected flow: Managed payroll application hosting service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- Amount rule: Attributable supplier service units per reference flow. See cp_supplier.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `gsf-sci-1-1-0`; `ghg-product-standard-2011`

###### Payroll operator laptop manufacture share (`laptop_share`)

Use when a provider-owned laptop supports payroll work. Attribute the production burden of the actual configured laptop only. Different devices or peripheral equipment require their own identities. For supplier-owned equipment already included in a purchased service, keep the amount with that service.

- Selected flow: Portable laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable net device mass per reference flow. See cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `gsf-sci-1-1-0`

###### Owned payroll rack server manufacture share (`server_share`)

Use when a provider-owned rack server supports payroll. The allocated burden covers the configured server, excluding separately inventoried storage arrays, cooling equipment and network switches. Model supply and retirement separately where evidenced.

- Selected flow: Rack-mounted server computer
- Flow property / unit: Mass / kg
- Amount rule: Attributable net device mass per reference flow. See cp_assets.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `gsf-sci-1-1-0`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct_then_shared | common resources | Subdivide by job and submeter or directly assign recorded quantities first. For each remaining pool select a driver linked to physical consumption, such as power-weighted operator/device time for desks, core-hours adjusted for hardware/load for compute, or storage capacity-time for storage. State why the driver matches that pool, use the same resource interval in numerator and denominator, include other beneficiaries, and reconcile unassigned/idle load explicitly. A residual with no defensible driver remains a data gap. | ghg-product-standard-2011; gsf-sci-1-1-0 |
| a_attempts | failed or revised work | Attach attributable work to the original run through its closure/correction cutoff. In a multi-run sample, allocate canceled attempts without a completed run to the same service stratum only when documented as serving that stratum, retaining their burden with zero output count. Reconcile work that cannot be assigned and disclose its effect. | gcloud-every-payroll-2024; ghg-product-standard-2011 |
| a_deliverables | output and linked services | Count the final register and corresponding payslips together as one delivered service. Partition separately contracted tax, payment or HR outputs before attribution. Keep monetary amounts and charges out of physical allocation and quantity estimation. Document unresolved shares when the records cannot substantiate a split. | unsd-cpc3-payroll-2026; ghg-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_run | close | accepted_run | acceptance ledger and execution log | pseudonymous employer/cohort key; pay dates and profile; expected and accepted distinct employee counts; input/register/release versions; attempt and correction IDs; times; cutoff; acceptance and delivery status | Reconcile the same employee/period keys across roster, register and delivery records under controlled access. Record missing and duplicate deliveries and exceptions. Verify approver, closure and final release. | item | each run and attempt | receipt through declared closure/correction cutoff | provider, included subcontractors and employer acceptance interface | Exactly one accepted unit per unique key; report per reference flow | approved input and release confirmation, redacted reconciliation, correction lineage |
| cp_office | support | office_electricity | meter readings and task log | site/voltage; meter interval and kWh; direct submeter kWh; devices and workload; occupied time and other beneficiaries | Use calibrated submeter or attributable share of a bounded calibrated site meter. Reconcile directly attributed loads and the common remainder once and record load/drivers with actual task logs. | kWh | each meter interval and activity block | meter periods spanning attributable intake, processing, rework and closure | actual offices used for payroll | per reference flow | meter boundary and calibration, driver evidence and total reconciliation |
| cp_host | support | hosted_site_electricity | meter readings and infrastructure logs | region/voltage; metered site and ICT kWh; job/core-hours; processing hardware; bytes stored and duration; reserved resources, logging/backups, network scope; overhead status | Reconcile disjoint computing, storage and network pools against facility totals. For measured ICT-only kWh, use verified same-site, same-period power usage effectiveness (PUE) only if reconciled overhead is otherwise unavailable. Include provisioned and reserved load. | kWh | each meter interval and job | execution, retries and attributable provisioning/storage through cutoff | actual operated server sites and regions | per reference flow | metering and overhead evidence, period/resource reconciliation and uncertainty |
| cp_supplier | support | purchased_hosting | service and supplier activity ledger | supplier and service unit; delivered units; region and period; allocated usage; included energy, cooling, equipment, storage, backup and network; exclusions; source data | Verify actual contracted units and consumed shares using usage records. Obtain a matched supplier inventory and separate any excluded or duplicate layer. A fee, a CO2e-only summary or CPU usage alone does not establish a foreground inventory. | item | each reporting period and contracted delivery | same service usage interval including attributable reruns and closure | contracted platform and named regions | per reference flow | supplier delivery and usage record, system boundaries and upstream evidence |
| cp_assets | support | laptop_share; server_share | equipment mass and usage ledger | asset and configuration; unboxed net kg; usage/resource shares; supported service life or projection; all beneficiaries and cumulative shares | Weigh the configured device or use a configuration-specific traceable mass record. Derive resource-time fractions from actual workloads and a justified installed service life. Reconcile manufacturing shares and their uncertainty over that life. | kg | each change of device/configuration and allocation interval | installed or justified projected service life with observed run usage | actual operator-owned hardware only | per reference flow | asset record, device mass and utilisation, service life evidence, share ledger |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| interval_share | shared pools | Partition by site and interval. For a pool, multiply the unassigned measured total after direct assignments by the run's evidenced driver divided by the total comparable driver for all beneficiaries. Sum with the run's direct quantity. Keep each pool, region, supply and numerator unit distinct. | cp_run; cp_office; cp_host; cp_supplier; cp_assets | Attributable inventory quantities by exchange per reference flow | ghg-product-standard-2011; gsf-sci-1-1-0 |
| office_energy | office_electricity | Apply interval_share to the office meter and multiply attributable kWh by 3.6 MJ/kWh. | cp_run; cp_office | MJ per reference flow | ghg-product-standard-2011 |
| host_energy | hosted_site_electricity | Apply interval_share to the site electricity. When only IT electricity is metered and same-site, same-period PUE is substantiated, multiply the matched attributable IT kWh once by the dimensionless site PUE. If facility energy already includes the overhead, skip PUE. Multiply resulting kWh by 3.6 MJ/kWh. | cp_run; cp_host | MJ per reference flow | gsf-sci-1-1-0 |
| hosting_units | purchased_hosting | Multiply actual delivered units by the evidenced payroll-run share of the same delivered interval/resource, reconciling all beneficiaries. Add no embedded quantities already covered by a linked supplier inventory. | cp_run; cp_supplier | item per reference flow | gsf-sci-1-1-0; ghg-product-standard-2011 |
| device_share | laptop_share; server_share | Multiply configured net mass by the payroll run's evidenced resource-time fraction of the device's lifetime allocation pool. Sum fractions across all beneficiaries and periods and ensure their total does not exceed one. Quantify sensitivity where lifetime is projected and reconcile subsequent updates. | cp_run; cp_assets | attributable kg of each device per reference flow | gsf-sci-1-1-0 |
| matching_runs | aggregated dataset | For repeated matching runs, select scheduled pay periods by their scheduled pay dates in the declared observation window and follow every included run through its cutoff, including when collection extends beyond the sampling window. Sum comparable attributable exchange quantities for these runs and the relevant canceled attempts, including attributable failures and rework, then divide by the positive count of unique accepted run keys from the same selection. Preserve the separate values for individual runs and retain cohort size and rule-profile ranges. | cp_run; cp_office; cp_host; cp_supplier; cp_assets | each exchange in its native unit per reference flow | ghg-product-standard-2011; gsf-sci-1-1-0 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_acceptance | accepted_run | Verify one complete set of accepted outcomes including the employer's signoff and delivery evidence. Retain audit linkage under authorized access; downstream inventory contains aggregate counts, coverage, timestamps or reviewable references, without employee identifiers, wages, deductions, credentials or payslips. | cp_run |
| dq_pool_trace | shared resources | Reconcile assigned, other-beneficiary and unassigned quantities against the actual meter or supplier pool, recording driver choice and residual. Test sensitivity to a plausible alternative when a shared share is material. Separate measured and estimated layers and report uncertainty. | cp_office; cp_host; cp_supplier; cp_assets |
| dq_scope_match | repeated runs or comparisons | Establish comparable cohort size, regular cadence, jurisdiction, payroll and exception complexity, included service and technical boundaries. Retain actual profile distribution and exclusions. Workload does not scale linearly with employee count unless documented with suitable primary evidence. | cp_run; cp_host; cp_supplier |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_acceptance | accepted_run | Check one employer, defined cohort, one regular period, declared pay-rule profile and one final acceptance for a unique key. Check cohort reconciliation and final register-to-payslip linkage, and completion of delivery. Reject counting duplicate, cancelled, provisional or rejected runs as output. | gcloud-every-payroll-2024; hmrc-electronic-payslips |
| v_attempts | cp_run; matching_runs | Verify every included attempt or correction is attributed to its original run or evidenced matching stratum and has no separate output unless a genuinely distinct qualifying run was accepted. Reconcile numerator and positive accepted count to the same sampling selection and cutoff records before averaging. | gcloud-every-payroll-2024; gsf-sci-1-1-0 |
| v_supply | support | Check non-overlapping meter and supplier scopes, kWh-to-MJ conversion, evidence for any PUE, device shares and grid matches. Require same-period numerator/denominator for shares. Flag applicable input identities, missing readings, unresolved residuals and missing upstream layers as incomplete. | gsf-sci-1-1-0; ghg-product-standard-2011 |
| v_service_scope | applicability and reporting | Check records for standalone processing and the contracted exclusions. Separate the employment relationship, money movements and general-ledger activities from foreground output and burden. A valid reference and verified operating inventory do not establish legal compliance, environmental equivalence or complete life-cycle coverage. | unsd-cpc3-payroll-2026; irs-payroll-provider-roles; ghg-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground inventory for one accepted regular electronic payroll run with explicit upstream links and quality disclosure |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Payroll service input for a matching cohort, cadence, pay-rule profile, service and delivery boundary |
| excluded_use | Economy-wide or staffing proxy, payroll tax or disbursement model, employee work inventory, comparison across mismatched cohorts or service scope, or full life-cycle use with omitted layers |
| required_metadata | Reference qualifiers, acceptance evidence by controlled reference, counts of accepted runs and recorded attempts, activity/meter/supplier boundaries, actual workplace and grid regions, allocation drivers, correction cutoff and upstream links |
| required_quality_disclosure | Data period, primary and estimated portions, scope and representativeness, residual and uncertainty, omitted emissions/resources, unresolved identities and supplier gaps |
| update_trigger | Change in cohort/pay rules or cadence, provider responsibility, closure or delivery scope, computing architecture, assigned drivers, sites or supply, and materially corrected workload or acceptance data |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-payroll-2026 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, October 2026, CPC3 rows 3657–3658, 3676 and 3866; https://unsdsna.azure-api.net/files/pages/cpc/CPC_Ver3_Exp_Notes_2026-10-23_for_Website.xlsx | Standalone payroll processing and documents, broader functions, and separation from bookkeeping, bundled management and long-term staffing |
| unsd-cpc3-payroll-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, p. 412; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=412 | Corroborates the inclusion and exclusions of 82223; earlier release of the same classification |
| gcloud-every-payroll-2024 | handbook | Every, Payroll Service Definition, April 2024, section 4 and section 5; https://assets.applytosupply.digitalmarketplace.service.gov.uk/g-cloud-14/documents/720505/886175233948090-service-definition-document-2024-05-02-0837.pdf | Primary service example of input handoff, calculation, record review, fixes, signed-off outputs and contract responsibility split, without sector activity estimates |
| hmrc-electronic-payslips | official_guidance | UK HM Revenue & Customs, Running payroll: Payslips; https://www.gov.uk/running-payroll/payslips | Electronic payslip delivery and example of gross pay, deductions and net pay fields for the UK |
| irs-payroll-provider-roles | official_guidance | US Internal Revenue Service, Third party payer arrangements – Payroll service providers and reporting agents; https://www.irs.gov/government-entities/third-party-payer-arrangements-payroll-service-providers-and-reporting-agents | Illustrates an outsourcing arrangement with retained employer responsibility and distinct payment/tax duties in the US |
| gsf-sci-1-1-0 | standard | Green Software Foundation, Software Carbon Intensity Specification v1.1.0, energy, embodied emissions, boundary and quantification; https://sci.greensoftware.foundation/ | Measuring/allocating computing energy and hardware and accounting for facility overhead; no default PUE, emissions or hardware quantities |
| ghg-product-standard-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 7–9; https://ghgprotocol.org/product-standard | Boundary completeness, collection and allocation by subdivision and physical drivers. The present PCR specifies its own service reference and does not claim conformity. |
