---
pcr_id: pcr.business-and-production-services.support-services.temporary-staffing-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# Temporary accounts payable clerk staffing at a client workplace

## 1. Scope and Applicability

This PCR covers one hour of temporary accounts payable clerical staffing actually provided at a U.S. client workplace and accepted by that client. A separate staffing agency employs and pays the assigned employee and retains responsibility for its employment duties. The client has a documented temporary vacancy or coverage need, directs the day-to-day clerical work at its workplace and approves the actual working time. The supplied service is the temporary staffing hour. [Sources: `unsd-cpc3-temporary-staffing` `pve-finance-memo-feb2024` `everett-officeteam-2017`]

CPC 3.0 subclass 85122 covers temporary agency-employed staffing under direct client supervision. This scope is narrower. Exclude individual contractor placement under 85121, long-term payrolling or leasing under 85123, staffing-to-permanent under 85124, professional employer organization or co-employment under 85125, internal hiring, permanent placement or conversion, and outsourced delivery of a finished accounting service. Exclude work outside the authorized temporary accounts payable clerical assignment, including other finance roles or unrelated work at the same facility. [Sources: `unsd-cpc3-temporary-staffing` `pve-finance-memo-feb2024`]

The February 2024 Palos Verdes Estates municipal memorandum records that Robert Half Talent Solutions had supplied an accounts payable clerk in response to a staff vacancy. It distinguishes agency payroll obligations from invoicing arrangements and separately describes a different interim management role and conversion. Its table year labels conflict with the fiscal chronology. Later municipal registers identify paid accounts payable support from the same supplier on separate entries. The entries establish separate paid support activity without identifying the same employee, contract, uninterrupted period or approved hours. A separate City of Everett OfficeTeam letter describes client verification and approval of worked time and prior agency payroll. Verify actual time and scope from the assignment studied. [Sources: `pve-finance-memo-feb2024` `pve-ap-payment-oct2024` `pve-ap-payment-jan2025` `everett-officeteam-2017`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.temporary-staffing-services |
| classification_refs | CPC 3.0 85122, narrower |
| covered_products | Onsite temporary U.S. accounts payable clerical labour supplied by the worker's staffing-agency employer under client direction |
| excluded_products | Individual contractor placement, extended payrolling and co-employment, internal or permanent hiring, outsourced accounts payable deliverables, management assignments, and unworked or unaccepted time |
| representative_product | One accepted hour of actual temporary accounts payable clerical work supplied to a client under its direct supervision |
| production_route | Confirm temporary client need and agency employment → supply onsite clerical work → reconcile actual work time and client approval |
| market_state | External staffing service performed and accepted for the defined temporary client assignment |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide client-supervised accounts payable clerical time by a temporary employee employed and paid by the agency |
| How much | One accepted employee-hour of actual eligible work at the authorized client workplace, represented as one service unit |
| How well | Verify the agency employer and payroll, temporary authorized duties and work location, direct client supervision, actual eligible elapsed time and client approval tied to the same time record. |
| How long or cycle | Exactly 3,600 seconds of qualifying worked time for one employee within the documented study period. Reconcile actual work, client approval and eligible corrections at the declared closeout, which can follow performance. |
| reference_flow_link | `accepted_staffing_hour` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | One employee-hour of client-accepted temporary onsite accounts payable clerical staffing |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | coded client and agency employer, coded temporary assignment and employee, temporary coverage need and accounts payable duties, authorized workplace and study period, actual time and exclusions, customer approval and corrections, regular or overtime status, attributable resource and supplier coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_accepted_elapsed_time` | reference product | Elapsed employee work time | s and h | Use cp_time to reconcile physical elapsed time to client acceptance. One hour equals 60 minutes or 3,600 seconds. Combine accepted fractions in the period before normalization and keep their precision. Each eligible accepted overtime or regular second contributes one second. |
| `separate_time_from_payment` | accepted_staffing_hour | Elapsed employee work time | h | Keep measured time, approved time, scheduled time, payroll amounts and invoice quantities distinct. Reject wage or service fee substitutions and payroll weightings such as premium multipliers. Track timing and reason for corrections in the same work record. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Approved temporary accounts payable coverage need with a defined client workplace and authorized agency assignment |
| starting_condition_role | foreground_start |
| product_classification_scope | Client-supervised temporary onsite clerical labour supplied by a separate agency employer to cover a limited-term accounts payable need |
| recursive_input_rule | Treat the client's existing accounts payable operation as the starting condition. Include agency work directly needed to staff the assignment and the attributable share of actual client workplace resources used by the supplied labour. Match supplier coverage once. |
| upstream_dataset_requirement | Match actual office electricity, used equipment, purchased services, consumables and treatment to measured units, supply geography, period and provider boundary. |
| disclosure | Declare party roles, temporary scope, accepted time and corrections, office mode and region, incremental agency or client work, supplier and resource coverage, and unresolved quantities. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `bound_staffing_service` | Include agency assignment setup and support, performed client-directed accounts payable clerical work, and documented time verification and corrections. Include applicable resources under the provider and client scopes that actually support the supplied time. Exclude client-only operations, payments to suppliers, underlying procurements, unrelated recruiter activity and post-conversion employment. | `unsd-cpc3-temporary-staffing` `pve-finance-memo-feb2024` `everett-officeteam-2017` `ghgp-product-standard` |
| `reconcile_worked_time` | Match actual duties, worker and assignment through coded time records and the client's accepted version. Exclude canceled, unworked, idle standby, leave, breaks without work and unrelated duties from output even when financially compensated. Keep rejected or unverified intervals pending or excluded and count corrections only once. | `pve-finance-memo-feb2024` `everett-officeteam-2017` `bipm-si-time` |
| `retain_related_resource_use` | Record material resources for preparation, unaccepted work and canceled assignments separately. Include only work that served the counted assignment for a single-assignment study. For a representative closed cohort include comparable unsuccessful work once in the applicable resource pool. | `ghgp-product-standard` |

## 6. Process Inventory Structure

Record the actual provider and client work by assignment and resource. Include measured workplace and support electricity, used equipment, any purchased timekeeping or related service, and actual consumable use and treatment. Add separate atomic exchanges if other actual facilities, devices, support, transport or waste matter. Ordinary commuting stays outside the declared work service. Separate money flows, including wages, overtime premiums, fees, conversion charges, reimbursements and accounts payable transaction amounts. Publish coded identifiers and coarse location for work, resource and supplier traceability.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| temporary_ap_staffing | Supply and reconcile temporary accounts payable staffing time | required | Agency-employed worker under direct client supervision with actual accepted onsite hours | foreground_production | per reference flow |

### Process: Supply and reconcile temporary accounts payable staffing time (`temporary_ap_staffing`)

#### Inputs

##### Product flows

###### Attributable workplace electricity (`work_electricity`)

Include dedicated metered work electricity and the attributable portion of actual shared loads. Reconcile agency, client and covered supplier electricity.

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

###### Desktop computer production share (`workstation_production`)

Include when an actual desktop computer is used and material. Record other actual devices separately and keep operation in electricity or matched supplier coverage.

- Selected flow: Desktop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed desktop production fraction per reference flow from cp_assets.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Source ids: `ghgp-product-standard`

###### Hosted timekeeping service (`hosted_timesheet`)

Include actual material external timekeeping service in service-hours when the supplier defines and supports that unit for the measured workload. Track included infrastructure, electricity and network and separately record other purchased support.

- Selected flow: Hosted timekeeping service
- Flow property / unit: Time / h
- Amount rule: Attributed verified supplier service-hours per reference flow from cp_supplier.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Source ids: `ghgp-product-standard`

###### Office printer paper used (`office_paper`)

Include actual attributable printer paper consumed by the assignment or directly related staffing support.

- Selected flow: Office printer paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed consumed paper mass per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Accepted staffing time (`accepted_staffing_hour`)

Use actual in-scope elapsed time as reconciled with the employing agency and the client's approval. One Item(s) is a service unit defined by exactly 3,600 seconds of accepted employee work. Preserve fractional units from the sum of verified seconds. The native count property and unit group support this service-unit representation. A native exchange and direct elapsed-time property and group still require verification.

- Selected flow: One employee-hour of client-accepted temporary onsite accounts payable clerical staffing
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_time`
- Source ids: `unsd-cpc3-temporary-staffing` `pve-finance-memo-feb2024` `everett-officeteam-2017` `bipm-si-time`

##### Waste flows

###### Separately collected office paper waste (`office_paper_waste`)

Record actual paper waste attributable to the work and separately delivered for documented treatment. Treat other waste and equipment end-of-life separately where material.

- Selected flow: Separately collected waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed waste office paper mass per reference flow from cp_materials.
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
| `allocate_provider_and_client` | Subdivide agency support and the actual supplied client work before allocating. Assign dedicated energy, equipment, consumables and purchased support directly. Allocate residual shared loads using measured equipment activity, comparable occupied workspace time or a matched service workload. Include all users in each same-period denominator and reconcile residuals. | `ghgp-product-standard` |
| `deduplicate_support_and_time` | Match client, agency and supplier records so the same device operation, hosted component or resource exchange is counted once. Split concurrent work for separate tasks where supported. Exclude overlap, replacement copies and superseded hours from the accepted time denominator. | `everett-officeteam-2017` `ghgp-product-standard` |
| `separate_financial_records` | Treat payroll, overtime premiums, invoice adjustments and conversion as commercial records. Allocate physical exchanges by measured drivers and reconcile regular and overtime work using its actual duration. Neither separate financial lines nor client payment transactions form co-products of staffing. | `pve-finance-memo-feb2024` `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_time | temporary_ap_staffing | accepted_staffing_hour | Assignment, worked time and approval record | coded agency, client and worker, assignment and duties, dated actual time intervals or worked duration and original unit, nonwork periods, authorization, approval and correction lineage, overtime flags and separate payroll evidence | Match agency employment and payroll to authorized assignment, actual elapsed work and client acceptance of the same approved record. Resolve deductions, corrections, disallowed duties and overlaps before converting to seconds. | s | each work interval and approval or correction | actual temporary assignment and reconciled client approval cycle | confirmed client workplace, reported by region | per reference flow | employer and payroll confirmation, time records, client verification and matched final approval |
| cp_electricity | temporary_ap_staffing | work_electricity | Meter and work time records | supply, region and voltage, kWh, meter and interval, direct loads and shared matched driver totals | Match metered and relevant measured activity. Deduct nested meters and covered suppliers, then allocate each residual by its associated physical workload. | kWh | per meter and work period | actual attributable workplace and agency support | client and agency regions | per reference flow | actual meter records, workload, overlap and totals |
| cp_assets | temporary_ap_staffing | workstation_production | Equipment, production and use records | model or equipment type, matching life and production scope, actual use and pool totals, supplier overlap | Match the real device and supplier inventory. Allocate the equipment over evidenced usage and reconcile all other uses. | Item(s) | each equipment and period | relevant use interval and lifecycle basis | device usage and supply regions | per reference flow | asset ledger, measured use and supported life |
| cp_supplier | temporary_ap_staffing | hosted_timesheet | Provider supply scope and usage | confirmed service type and verified hour unit, actual and total workload, time, electricity, networks and equipment coverage | Match measured usage to supplier units and included resources. Record other support in its own units and check for overlaps. | h | each covered supplier period | actual staffing and time verification use | included supplier regions | per reference flow | actual verified service hours and supplier boundaries |
| cp_materials | temporary_ap_staffing | office_paper, office_paper_waste | Consumption and treatment records | grade, issue amounts, measured mass, use scope and recorded treatment route | Match use to assignment or support. Use measured or documented unit mass and reconcile separated waste and treatment. | kg | each issue and waste transfer | actual use and associated treatment | included work and receiving treatment regions | per reference flow | use, mass and treatment evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `sum_accepted_hours` | accepted_staffing_hour | Convert actual elapsed times to seconds with documented unit factors and sum accepted eligible non-overlapping seconds. Divide the total by 3,600 to obtain elapsed employee hours and the equivalent fractional service-unit quantity. Apply confirmed corrections to the original interval once. Keep rejected, canceled, disputed and unverified time outside the denominator and apply the same elapsed treatment to regular and overtime seconds. | cp_time | accepted employee hours and corresponding service units without whole-unit rounding | `everett-officeteam-2017` `bipm-si-time` |
| `attribute_workplace_resources` | work_electricity, workstation_production, hosted_timesheet, office_paper, office_paper_waste | Add verified direct quantities to each matched shared quantity multiplied by the assignment's causal driver share of the same positive total. Match payer and supplier coverages and reconcile the same resource once. | cp_electricity, cp_assets, cp_supplier, cp_materials | attributed quantities in exchange-specific units | `ghgp-product-standard` |
| `normalize_by_accepted_work_time` | all inventory rows | Divide each scope-matched attributed exchange quantity by the positive service-unit quantity calculated from accepted elapsed time. Align calculation period and coverage and preserve each exchange's numerator unit. Retain incurred resources separately when there are zero accepted hours. | cp_time, attributable exchange quantities | exchange quantity per reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_accepted_work` | accepted_staffing_hour | Verify distinct agency employment and client supervision, a temporary accounts payable role, actual performance and client-approved elapsed time. Reconcile payroll and invoice data separately. Public payments, schedules and assignment letters alone cannot establish a specific approved hour. | cp_time, agency and client assignment and time records |
| `quality_measured_inputs` | all inventory rows | Require actual resource data or a documented causal allocation. Disclose unavailable measurements, supported exclusions and scope differences. Prevent duplicate counts and test important driver sensitivities. | cp_electricity, cp_assets, cp_supplier, cp_materials and matched resource pools |
| `quality_coded_evidence` | all inventory rows | Keep reversible source links with authorized custodians. Report pseudonymous assignment and approved time totals without identities, payroll values, security details or accounts payable contents. | controlled cross-references and aggregate inventory |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_temporary_scope` | Verify that the agency employs and pays the worker and the client directly supervises temporary accounts payable clerical work at its workplace. Exclude long-term payrolling, subcontracted accounting delivery, independent contractors, co-employment, internal and permanent roles. | `unsd-cpc3-temporary-staffing` `pve-finance-memo-feb2024` |
| `validate_hours` | Verify the reference output 1 Item(s) represents exactly 3,600 accepted in-scope employee-seconds. Recompute the period service-unit quantity by dividing the eligible seconds by 3,600 without whole-unit rounding. Check overlap, correction lineage and nonworked time. Keep wage or invoice multipliers outside the output. | `everett-officeteam-2017` `bipm-si-time` |
| `validate_quantities` | Verify actual material exchanges, compatible units, positive denominator and matched resource coverage. Disclose missing material inventory, unknown supplier boundaries and unallocated pools before claiming completeness. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Agency-supplied, client-accepted temporary onsite accounts payable clerical work per actual employee-hour |
| downstream_use | Comparable temporary clerical service input for the same employer and client roles, workplace and resource scope |
| allowed_use | Actual agreed temporary accounts payable assignment hours verified against approved worked time and attributed inputs |
| excluded_use | General labour footprint, employee hiring or extended payroll management, outsourced accounting deliverables and money-based footprints |
| required_metadata | Coded employer, worker and client role, assignment and temporary need, approved hours and corrections, geography, workplace and supplier scope, and actual resource drivers |
| required_quality_disclosure | Accepted and excluded time, resource and supplier gaps, overlap checks, allocation sensitivity and work time versus financial record differences |
| update_trigger | Change in authorized role or employment model, work location, time approval or correction, equipment, electricity or support coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-temporary-staffing | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, printed pp. 446–447, subclasses 85121–85125. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=446 | Staffing provider employment and payroll, temporary assignment and client supervision, and adjacent employment service categories. |
| pve-finance-memo-feb2024 | literature | City of Palos Verdes Estates, City Council agenda item 6, 27 February 2024 staff memorandum, PDF pp. 1–3, Background and Discussion. https://pvestates.granicus.com/MetaViewer.php?clip_id=2025&meta_id=95383&view_id=1#page=2 | Actual staff augmentation by an agency-provided AP clerk and separate agency overtime pay and client billing. The different management and conversion activities, and conflicting date labels in the mixed tables, preclude inference of actual AP hours or term. |
| pve-ap-payment-oct2024 | literature | City of Palos Verdes Estates, 22 October 2024 check register, PDF p. 7, printed p. 3, Robert Half International AP support entry. https://pvestates.granicus.com/MetaViewer.php?clip_id=2147&meta_id=101232&view_id=1#page=7 | Separate paid AP support entry. No signed hours, worker identity or continuity with the February record. |
| pve-ap-payment-jan2025 | literature | City of Palos Verdes Estates, 28 January 2025 check register, PDF p. 8, Robert Half International AP support entry. https://pvestates.granicus.com/MetaViewer.php?clip_id=2181&meta_id=102721&view_id=1#page=8 | Another paid AP support entry. Provides no individual time approval or confirmed relationship to a prior assignment. |
| everett-officeteam-2017 | literature | City of Everett, OfficeTeam temporary clerical assignment letter, 4 January 2017, Time Sheet and Terms of Payment. https://lfportal.everettwa.gov/WebLink/DocView.aspx?dbid=0&id=489635&repo=Everett | Separate government-client assignment shows the agency's payroll and client verification and approval of time. Supplies no terms, provider resources or hours for the Palos Verdes Estates assignment. |
| bipm-si-time | standard | BIPM, The International System of Units (SI Brochure), 9th ed., section 4 and Table 8. https://doi.org/10.59161/AUEZ1291 | Hour symbol and exact conversion to minutes and seconds. Supplies no native exchange identity. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Functional basis, inventory boundary, actual resource data and physical allocation. No case values. |
