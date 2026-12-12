---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.pension-fund-management-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# External discretionary management of UK defined-benefit pension assets

## 1. Scope and Applicability

This PCR covers one completed reporting period of actual discretionary management of a UK defined-benefit pension scheme's invested assets. The scheme trustee delegates day-to-day investment allocation decisions under an identified mandate to an external fiduciary manager. The manager exercises that remit during the period and supplies the matched management report or closeout record. Count the service when the trustee confirms receipt and reconciles the covered service and period. A documented decision to continue the allocation following actual review and monitoring can qualify without any trades. [Sources: `unsd-cpc3-pension-management` `ds-smith-trustee-2023` `ds-smith-trustee-2024` `adm-uk-trustee-2025`]

CPC 3.0 subclass 71640 includes decisions on the allocation of pension investments among asset classes regardless of decision technology. This PCR covers a narrower route for a distinct manager and trustee relationship and a defined-benefit mandate. Exclude defined-contribution assets, additional voluntary contribution accounts, general pension administration and benefit statements, actuarial or investment advice as separately supplied work, the trustee's retained policy and oversight, independent custody, external market brokerage and passive holding vehicle operations. Employer contributions, beneficiary entitlements and holdings are outside the service inventory. [Sources: `unsd-cpc3-pension-management` `ds-smith-trustee-2024` `tpr-fiduciary-roles`]

The DS Smith Group Pension Scheme Trustee's FY2023 and FY2024 statements report that the scheme's defined-benefit assets were invested under Mercer Limited's discretionary arrangement and describe actual manager implementation and Trustee review. They identify Mercer's advisory role and Barnett Waddingham's independently commissioned oversight as distinct activities and separate the defined-contribution and additional contribution assets. The ADM UK Pension Plan Trustee's FY2025 statement documents actual investing under its own delegated defined-benefit mandate and distinguishes discretionary implementation from advice. For a study, obtain the executed mandate, matched evidence of active work, receipt and trustee reconciliation of the selected period, and physical resource records. The public statements supply no complete private mandate, exact report acceptance record or foreground inventory. [Sources: `ds-smith-trustee-2023` `ds-smith-trustee-2024` `adm-uk-trustee-2025`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.pension-fund-management-services |
| classification_refs | CPC 3.0 71640, narrower |
| covered_products | One external fiduciary manager's actually performed discretionary management of invested UK defined-benefit pension assets under one mandate and trustee-reconciled period |
| excluded_products | In-house trustee activity, defined-contribution assets and additional contribution accounts, consultancy, actuarial services, member administration, independent custody and brokerage, holding without management, investment and benefit payments |
| representative_product | One trustee-reconciled period of delegated discretionary defined-benefit pension asset management with evidenced allocation or monitored continuation |
| production_route | Verify effective mandate and period → perform delegated allocation decisions or documented monitored continuation → compile and deliver the matched period record → reconcile receipt, service and closeout with the trustee |
| market_state | External discretionary defined-benefit mandate demonstrably fulfilled over a closed reporting period |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply actual discretionary management of invested UK defined-benefit pension assets to the commissioning pension scheme trustee |
| How much | One completed and trustee-reconciled reporting period for one distinct manager, trustee, effective mandate and defined-benefit asset scope |
| How well | Verify live delegated decision authority, actual allocation management or supervised continuation, matched service record delivery, and trustee reconciliation of covered work and period. |
| How long or cycle | Use the declared, non-overlapping contract reporting interval and reconcile its completion. Link required closeout work and corrections by their actual activity dates. |
| reference_flow_link | `accepted_management_period` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Trustee-reconciled period of external discretionary management of UK defined-benefit pension assets |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | coded trustee and external manager, executed remit and authority in force, defined-benefit asset scope, declared reporting interval and actual active duration, actual management or monitored decision to continue, matched service report and trustee acceptance, scope changes and corrections, coarse operating geography, supplier and physical resource coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_management_period` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Apply cp_management_period to count 1 Item(s) for one unique, delivered and trustee-reconciled interval of an effective and actually performed mandate. Internal reports, traded instruments, sub-managers and corrections add no outputs. |
| `measure_effective_duration` | accepted_management_period | Time | d | Sum actual eligible calendar days by disjoint effective segment. Record the declared interval and any gaps, suspensions and transition dates. Duration characterizes the reference output and comparability. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Effective trustee delegation to an external manager with funded defined-benefit assets in scope at the start of the service interval or established entry during the interval |
| starting_condition_role | foreground_start |
| product_classification_scope | Actually performed discretionary management of a UK defined-benefit asset scope for one trustee-reconciled external mandate reporting period |
| recursive_input_rule | Treat the pension fund and invested assets as starting conditions. Trace the manager's actual delegated decisions, monitoring, implementation coordination, reporting and closeout and the physical resources of verified integral purchased services. |
| upstream_dataset_requirement | Match actual office and device resources, digital workloads, delegated operating support, materials and treatment in physical units by scope, geography and activity date. |
| disclosure | Declare manager and trustee roles, active duration and closeout, actual resource locations at coarse resolution, service and supplier coverage and separation from custody, trustee governance and invested assets. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `include_performed_management` | Include attributable manager work on discretionary allocation review and decision, supervision of an evidenced continuation, implementation coordination within the mandate, and preparation, delivery and reconciliation of the management report. Keep the trustee's own operations, separate independent oversight and consultancy outside. | `ds-smith-trustee-2023` `ds-smith-trustee-2024` `adm-uk-trustee-2025` `tpr-fiduciary-roles` |
| `split_underlying_services` | Treat deposited holdings and pooled positions as context. Include subcontracted activity only where the manager procures an integral task for the identified mandate and its physical activity is separable. Background operations of pooled assets, unrelated fund management, independent custody, market brokerage and trustee-procured work stay outside this scope. Use custody records only when relevant as independent confirmation of fulfilled work. | `ds-smith-trustee-2024` `adm-uk-trustee-2025` `tpr-fiduciary-roles` `ghgp-product-standard` |
| `reconcile_effective_period` | Link active segments, decisions or documented monitored continuity, delivered reports, trustee reconciliation, and corrections to the same mandate and period. A dormant or suspended mandate, receipt of advice only or an unresolved closeout yields no eligible output. Separate actual shorter accepted periods from full periods and reconcile overlaps when a manager or remit changes. Use one declared reporting cadence for the same mandate and scope so a nested interim report does not repeat part of another counted period. | `ds-smith-trustee-2023` `ds-smith-trustee-2024` `ghgp-product-standard` |

## 6. Process Inventory Structure

Track resources by mandate, reporting interval and manager activity. Distinguish work on decisions and monitoring from implementation coordination and delivery where measured. Include actual material travel, equipment treatment or purchased support in separate atomic exchanges when activity and coverage can be verified. Counts of staff hours can support allocation but are separate from device use and supplier work. Money, portfolio valuation and positions, contributions, benefit disbursements and financed emissions describe a separate financial or portfolio boundary and never enter this physical inventory. Report only measured or independently evidenced foreground elementary flows with their compartments. For unobserved activity, state the data gap and defer quantity estimates.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| db_discretionary_management | Perform and reconcile delegated management of defined-benefit pension assets | required | Effective invested DB mandate, evidenced active discretionary management and matched trustee-reconciled closeout | foreground_production | per reference flow |

### Process: Perform and reconcile delegated management of defined-benefit pension assets (`db_discretionary_management`)

#### Inputs

##### Product flows

###### Attributable manager electricity (`manager_electricity`)

Include actual metered electricity for mandate work at included offices or on managed endpoints. Reconcile overlapping site meters and device or supplier coverage.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered electricity per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Source ids: `ghgp-product-standard`

###### Attributable office workstation production (`workstation_production`)

Include the production share of actual workstations used for the management remit. Attribute evidenced device treatment separately.

- Selected flow: Office workstation production
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributable production-equivalent office workstation quantity per reference flow from cp_devices.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_devices`
- Source ids: `ghgp-product-standard`

###### Hosted computing for the mandate (`mandate_compute`)

Include actual purchased computing for decision work or reporting where the supplier verifies the workload unit and equipment, energy and network coverage.

- Selected flow: Hosted computing service
- Flow property / unit: Time / h
- Amount rule: Attributable measured hosted service-hours per reference flow from cp_compute, using the documented supplier workload unit.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_compute`
- Source ids: `ghgp-product-standard`

###### Purchased mandate-specific operating support (`delegated_operations`)

Include separately evidenced operations procured by the manager that directly implement or reconcile this mandate. Use worked service-hours only when compatible process data and disjoint supplier coverage are verified. Keep independent custody, brokerage and general pooled-fund operations outside this row.

- Selected flow: Delegated mandate operating service
- Flow property / unit: Time / h
- Amount rule: Attributable verified supplier operating service-hours per reference flow from cp_delegation.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_delegation`
- Source ids: `ghgp-product-standard`

###### Consumed office paper (`office_paper`)

Include paper actually consumed for mandate records or delivery. Keep unused general purchases outside the attributable quantity.

- Selected flow: Office paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable used paper mass per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Accepted defined-benefit management period (`accepted_management_period`)

Count one unique eligible period for the executed remit, actual management and matched trustee closeout. Link report versions and exceptions to that period.

- Selected flow: Trustee-reconciled period of external discretionary management of UK defined-benefit pension assets
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_management_period`
- Source ids: `unsd-cpc3-pension-management` `ds-smith-trustee-2023` `ds-smith-trustee-2024` `adm-uk-trustee-2025`

##### Waste flows

###### Separately collected office paper waste (`office_paper_waste`)

Include separately transferred paper waste with verified treatment coverage. Record any other actual waste stream and route on its own.

- Selected flow: Separately collected office paper waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable office paper waste mass per reference flow from cp_materials.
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
| `subdivide_mandate_work` | Assign directly measured work and exchanges to this mandate first. Subdivide other mandates, consulting, defined-contribution management, trustee operations and separately procured services. Allocate a remaining common pool using a documented causal driver such as actual work or device time, metered workload or area-use time. Reconcile direct and assigned shares and disclose any residual. | `ds-smith-trustee-2024` `tpr-fiduciary-roles` `ghgp-product-standard` |
| `deduplicate_supplier_coverage` | Trace which manager, affiliate or other supplier carried out each integral task and which equipment, power, computing and worker activity their inventories already cover. Do not add the same task as both a directly measured exchange and a purchased support exchange. Report delivery, monitoring and reconciliation as parts of one service, and identify any separately supplied outputs before allocation. | `ds-smith-trustee-2024` `adm-uk-trustee-2025` `ghgp-product-standard` |
| `match_cohort_and_driver` | Match resource and output cohorts by reporting cadence, actual service duration, effective scope and supplier coverage. Retain attributable closeout and correction resources once by the originating period and actual activity date. Keep work for incomplete periods traceable and segregated until closure. Assets under management, investment flows, performance, fees, contributions and investment-related emissions provide no physical allocation basis. | `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_management_period | db_discretionary_management | accepted_management_period | Executed mandate, management activity and trustee closeout records | Coded trustee and manager, approved DB remit, actual start and end, authority and invested status, active or suspended date segments, actual decision or monitored continuation indicators, issued report version, receipt, trustee reconciliation and corrections | Match effective delegation and invested DB scope to actual documented management and the delivered management record. Obtain trustee confirmation of service reconciliation and document separate active or omitted time. Keep authority details, positions and member records outside the environmental dataset. | Item(s) | Each reporting close and subsequent correction | Declared reporting interval, actual effective segments, and separately dated closeout activities | UK defined-benefit scheme and evidenced service regions | per reference flow | Executed mandate, de-identified work and decision status records, delivery and matching trustee reconciliation |
| cp_electricity | db_discretionary_management | manager_electricity | Consumption and work records | Grid region and voltage, period, metered kWh, device submeter coverage, dedicated load and matched pool driver | Match meter readings and relevant work. Separate submetered loads and supplier coverage before allocating a remaining shared pool. | kWh | Each meter reading or allocation period | Actual included work dates and dated closeout | Included office and remote-work regions | per reference flow | Meter data, work activity and coverage reconciliation |
| cp_devices | db_discretionary_management | workstation_production | Device inventory and use records | Device class, eligible utilization and matching lifetime utilization, production boundary, evidenced device life and actual treatment coverage | Match actual device production and usage records. Attribute only the in-scope lifetime share. Separate treatment and avoid overlap with supplier assets. | Item(s) | Each asset and allocation period | Included device use and documented lifetime | Included device supply and operating regions | per reference flow | Asset and utilization records, life evidence, matched boundary and equipment share reconciliation |
| cp_compute | db_discretionary_management | mandate_compute | Supplier workload and boundary record | Provider region, actual reported workload and matched total, defined service-hour unit, energy and hardware and network coverage | Match actual managed workloads to provider records and a verified background unit. Do not infer service-hours from calendar availability. Compare coverage with directly measured exchanges. | h | Each supplier reporting period | Actual in-scope computation and dated closeout | Included supplier and operating regions | per reference flow | Defined supplier unit and matched usage, dates, scope and overlap evidence |
| cp_delegation | db_discretionary_management | delegated_operations | Procured mandate support coverage and activity record | Coded supplier and task remit, actual in-scope service-hours and verified shared workload if applicable, physical boundary and task completion | Match procured mandate-specific tasks and delivery records, verify disjoint supplier coverage and compatible physical units for each activity. Keep independent custody and pooled-fund routine operations outside. | h | Each completed task and supplier reporting interval | Actual delegated work and verified closeout activities | Included manager and supplier service regions | per reference flow | Matched procurement and output record, actual workload evidence and overlap reconciliation |
| cp_materials | db_discretionary_management | office_paper, office_paper_waste | Consumable issue and separate waste transfer records | Grade, actual use, documented mass, separately transferred quantity and treatment route | Match actual issue and use to the mandate, apply measured or verified unit mass, and reconcile waste handling and treatment records. | kg | Each issue or waste transfer period | Actual material use, transfer and treatment periods | Included workplaces and treatment regions | per reference flow | Materials logs, measurement or conversion basis and transfer and treatment evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_reconciled_periods` | accepted_management_period | Count each unique eligible trustee, external manager, effective mandate, DB asset scope and accepted non-overlapping interval once. Verify positive eligible duration and actual allocation management or a documented decision to continue after review. Require linked trustee reconciliation of the matched closeout. Count zero for merely scheduled, inactive, undelivered or unresolved periods. Sum actual eligible calendar days without double counting overlapping records. Keep partial intervals separate from full periods. | cp_management_period | Eligible period count in Item(s) and actual effective duration in d | `ds-smith-trustee-2023` `ds-smith-trustee-2024` `adm-uk-trustee-2025` |
| `assign_physical_exchanges` | manager_electricity, workstation_production, mandate_compute, delegated_operations, office_paper, office_paper_waste | Add the directly evidenced quantity and the assigned share of the residual pool. Multiply the residual pool by the eligible measured driver divided by the positive matched total driver. For equipment production, use eligible utilization over evidenced lifetime utilization. Reconcile pool and coverage so each task and actual quantity is included once. | cp_electricity, cp_devices, cp_compute, cp_delegation, cp_materials | Attributable activity quantities in their own units | `ghgp-product-standard` |
| `normalize_per_accepted_period` | all inventory flows | Divide in-scope attributable quantities by the positive number of accepted periods in the same resource population and declared comparable duration and remit. Use measured totals directly for one accepted period and its attributable resources. Segregate partial periods, changes and time gaps in pooled results. | cp_management_period, attributable activity quantities | Physical exchanges per reference flow in their own units | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_active_mandate` | accepted_management_period | Establish manager and trustee identities by code, actual delegated authority and eligible invested DB scope. Require active work, dated issue and trustee confirmation of the matched period. A no-trade period requires evidenced review and confirmed decision to continue. | cp_management_period, executed remit, work record, relevant independent confirmation and reconciliation |
| `quality_attributable_resources` | all inventory flows | Verify geographic, temporal and coverage matches and use the compatible original activity units. Distinguish documented non-use from unavailable measurement. Disclose material data gaps, model boundaries, overlaps, and allocation sensitivity. | cp_electricity, cp_devices, cp_compute, cp_delegation and cp_materials |
| `quality_timing_and_scope` | all inventory flows | Retain coded period, activity and supplier linkages and actual active duration. Trace scope changes, delayed closeout and corrections without disclosing member details, exact portfolio positions, investment strategy, values or facility identities. | cp_management_period and dated operating and supplier records |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_delegated_management` | Confirm an external manager performed actual discretionary allocation management of an invested UK DB scope under an effective mandate. Exclude trustee governance, advice only, member administration, holding without decision work, custody and other separately supplied services. | `unsd-cpc3-pension-management` `ds-smith-trustee-2024` `adm-uk-trustee-2025` `tpr-fiduciary-roles` |
| `validate_period_close` | Verify 1 Item(s) for each unique eligible non-overlapping reporting cycle with positive effective duration, matched records, received deliverable and trustee reconciliation. Verify any no-trade period through actual review and a recorded continuation decision. Exclude pending, duplicate, suspended and inactive time or intervals as applicable. | `ds-smith-trustee-2023` `ds-smith-trustee-2024` `adm-uk-trustee-2025` |
| `validate_operating_inventory` | Require a positive denominator tied to resource coverage and compatible physical units. Confirm disjoint allocation and supplier coverage, clarify any measurement gaps, and exclude investment capital, benefit payments, portfolio emissions and financial proxies from physical quantities. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | External discretionary management service for one reconciled period of a UK defined-benefit pension asset mandate |
| downstream_use | Use as an operating service input where DB remit, external supplier role, duration and physical coverage are comparable. |
| allowed_use | Physically evidenced actually performed mandate period accepted and reconciled by the trustee |
| excluded_use | Whole pension scheme or invested portfolio footprint, consultancy, member administration, independent custody, trustee governance and monetary proxies |
| required_metadata | Coded trustee and external manager, effective delegated DB scope, reporting and active intervals, actual work or supervised continuation, report and closeout status, operating regions, supplier and physical coverage |
| required_quality_disclosure | Active duration and exclusions, no-trade evidence when relevant, reporting and correction times, boundary and allocation, supplier overlap, data gaps and sensitivity |
| update_trigger | Change in reported mandate scope, active period, provider or participating supplier, work delivery model, allocation driver or significant measured activity |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-pension-management | official_guidance | United Nations Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 393–394, subclasses 71640, 71690 and 71702. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=393 | Pension investment allocation management and distinction from administration, consulting and pooling without management. |
| ds-smith-trustee-2023 | literature | DS Smith Group Pension Scheme Trustee, Annual Implementation Statement for the year ended 30 April 2023, §1, pp. 1–2 and §6, pp. 8–9. https://www.dssmith.com/contentassets/a08edd37be584cfa8d9675fb20cbc3ac/ds-smith_implementation-statement-30-april-2023-vff.pdf#page=1 | Actual invested DB assets, management by the named fiduciary provider, trustee review, and distinct advisory and DC roles. No matched private mandate or physical quantities. |
| ds-smith-trustee-2024 | literature | DS Smith Group Pension Scheme Trustee, Annual Implementation Statement for the year ended 30 April 2024, §1, pp. 1–2 and §6, pp. 9–10. https://www.dssmith.com/contentassets/a08edd37be584cfa8d9675fb20cbc3ac/ds-smith---implementation-statement.pdf#page=1 | Evidence over a separate year of delegated DB management and trustee report review, with distinct advisory, independent oversight and underlying management roles. Does not provide the selected service closeout or physical quantities. |
| adm-uk-trustee-2025 | literature | ADM UK Pension Plan Trustees, Engagement Policy Implementation Statement for the year ended 31 March 2025, sections 1 and 3, PDF pp. 1 and 4. https://be.v3.aptiaoneview.co.uk/resources/files/ADM%20UK%20Pension%20Plan%20Implementation%20Statement%202025.pdf#page=4 | A separate UK DB mandate with actually invested assets and fulfilled discretionary management while the provider also gave distinct advice. No matched terms, acceptance or physical inventory for a study. |
| tpr-fiduciary-roles | official_guidance | The Pensions Regulator, Tender for fiduciary management services, sections Investment services provided under fiduciary management mandates, Oversight and Delegation. https://www.thepensionsregulator.gov.uk/en/document-library/scheme-management-detailed-guidance/funding-and-investment-detailed-guidance/tender-and-set-objectives-for-investment-service-providers/tender-for-fiduciary-management-services | General distinction between delegated decisions, advice and retained trustee oversight. Individual scope, fulfillment and resource records require study evidence. |
| ghgp-product-standard | standard | World Resources Institute and World Business Council for Sustainable Development, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Unit of analysis, system boundary, data quality and physical attribution. No case-specific physical quantities. |
