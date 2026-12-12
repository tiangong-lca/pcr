---
pcr_id: pcr.business-and-production-services.support-services.investigation-services
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
---

# External workplace misconduct fact-finding report

## 1. Scope and Applicability

This PCR covers one standalone internal workplace misconduct investigation that a UK employer commissions from an external provider to produce a written fact-finding report. The employer submits the matter and authorizes a defined mandate. The provider carries out the agreed work independently of the employer's later disciplinary decision and delivers the report. Count one completed service when the employer confirms acceptance of the final version for the same mandate. [Sources: `unsd-cpc3-investigation` `uk-et-external-investigation-2026` `ibex-gale-investigations-2025`]

CPC 3.0 subclass 85210 includes investigations of client-submitted cases and internal investigations. This scope covers a narrower workplace service. Exclude police or public-authority enforcement, private detective or security work outside this remit, legal advice or representation, routine HR and training, disciplinary and appeal hearings or decisions, general audits and claims adjustment. An organization acting as employer may procure the service. Mixed contracts qualify when the investigation, accepted report and attributable resources can be isolated from the other work. [Sources: `unsd-cpc3-investigation` `ibex-gale-investigations-2025` `ons-external-investigators-2025`]

In a UK Employment Tribunal record, an employer commissioned Ibex Gale under fact-finding terms, received an investigation report, requested derivative versions and relied on the work in its later process. The employer's disciplinary panel reached separate conclusions. The tribunal subsequently reviewed the employer's response and the process. The PCR uses that record for evidence of the delivered external service and the split of responsibilities. The public record leaves formal client acceptance of a specific final version and physical resource quantities to study evidence. The same provider's published service description distinguishes investigation reports from its hearing, case management and training offerings. Separately, ONS disclosed purchasing external HR investigation work for a combined grievance. Use that disclosure to corroborate fee-bearing procurement and keep it separate from the tribunal engagement. [Sources: `uk-et-external-investigation-2026` `ibex-gale-investigations-2025` `ons-external-investigators-2025`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.investigation-services |
| classification_refs | CPC 3.0 85210, narrower |
| covered_products | Standalone external fact-finding into internal workplace misconduct under a UK employer's authorized mandate, completed by acceptance of the delivered written report |
| excluded_products | Public enforcement, unrelated detective or security work, legal advice and representation, routine HR and training, disciplinary or appeal hearings and decisions, general audit and claims adjustment |
| representative_product | One accepted external workplace fact-finding investigation embodied in the final report for one employer-authorized mandate |
| production_route | Accept authorized mandate → undertake the commissioned work → prepare and deliver the report → reconcile final version and client acceptance |
| market_state | External fact-finding service fulfilled and accepted by the commissioning employer for the same mandate |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Supply a completed standalone workplace misconduct fact-finding investigation in a written report to the commissioning UK employer |
| How much | One employer-accepted completed investigation for one verified mandate and its final report version |
| How well | Verify the stand-alone provider role, agreed scope and evidence of actual work, versioned delivery and client acceptance for the same mandate. Acceptance concerns completion of the commissioned service. |
| How long or cycle | From the authorized start of the external mandate through delivery and client acceptance of the final version, including in-scope rework and required closeout |
| reference_flow_link | `accepted_report` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | One completed external workplace misconduct fact-finding investigation with an accepted final report |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | pseudonymous mandate and party keys, independent provider role, remit and authorized changes, activity period and work mode, aggregate workload and geography, final version and delivery, client acceptance and closure status, resource and supplier coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_completed_investigation` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Record 1 Item(s) for one verified mandate reaching client acceptance of the delivered final report using cp_completion. Multiple matters within the agreed remit, meetings, pages, copies, drafts or read-outs add no independent outputs. |
| `measure_passenger_distance` | car_travel, rail_travel | Passenger distance | pkm | Sum actual completed distances for in-scope travelers by mode. Match vehicle distance and documented occupancy when switching to a vehicle-distance inventory. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Authorized external investigation mandate and documented terms of reference defining the internal workplace fact-finding scope |
| starting_condition_role | foreground_start |
| product_classification_scope | Standalone commercially supplied external investigation for a UK employer's internal workplace misconduct matter, measured by the accepted final report for one mandate |
| recursive_input_rule | Treat prior internal work products as starting information. Include the external team's attributable current handling and any integral current client contributions. Map subcontractor work to the same remit and count its resources once through a matched service inventory or measured components. |
| upstream_dataset_requirement | Match material travel, purchased energy, devices and other goods, hosted and supplier services, and applicable treatment to their measured purpose, unit, geography, technology and period. |
| disclosure | Declare authorized scope and version trace, actual work phases and work mode, closure evidence, scope changes and failed work, provider and client contribution, material purchases and supplier boundaries, omissions and allocations. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `include_commissioned_work` | Include attributable mandate intake, coordination, commissioned on-site or remote work, review and report production, agreed correction and delivery closeout. Include actual travel and other physical resources linked to work for the mandate, plus dedicated client and vendor contributions integral to the commissioned scope. Keep prior events, ordinary HR, subsequent proceedings and unrelated client work outside the boundary. | `uk-et-external-investigation-2026` `ibex-gale-investigations-2025` `ghgp-product-standard` |
| `verify_report_boundary` | Verify one external mandate, actual fact-finding work and the employer's acceptance of the final delivered version. Keep redacted copies, split versions, reopened work and agreed amendments linked to the same mandate. Attribute included work once. Count a follow-on only if independently authorized, independently delivered and accepted as a distinct eligible investigation. | `uk-et-external-investigation-2026` `ibex-gale-investigations-2025` |
| `account_for_noncompletion` | Keep open, withdrawn, rejected and abandoned work separately identifiable with no eligible output until a mandate meets the completion rule. Retain in-scope rework for the accepted report. For a representative service cohort include comparable closed unsuccessful mandates and their attributable resource use once, with matched accounting periods. | `ghgp-product-standard` |

## 6. Process Inventory Structure

Track approved intake, performed on-site or remote work, analysis and report production, delivery and included closeout by phase. Record all material actual physical or purchased service exchanges once. Record additional devices, onsite utilities, integral vendor work, supplies, delivery transport, equipment treatment or other wastes in separate atomic flows as applicable. Use the measured resource or service unit and matched upstream scope for each added exchange. Record payments, wages, deposits and reimbursements as commercial evidence. Retain only aggregate workload and pseudonymous trace references in the inventory. Record an elementary release only when an actual foreground exchange and receiving compartment are evidenced.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| external_fact_finding | Deliver one commissioned fact-finding investigation | required | External UK workplace fact-finding mandate with one accepted completed report | foreground_production | per reference flow |

### Process: Deliver one commissioned fact-finding investigation (`external_fact_finding`)

#### Inputs

##### Product flows

###### Purchased electricity for attributable work (`work_electricity`)

Include measured or attributable provider and integral client end-use loads and site electricity. Deduct separately covered loads and shared meter overlaps before allocating.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed electricity per reference flow from cp_electricity.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_electricity`
- Source ids: `ghgp-product-standard`

###### Laptop production share (`laptop_production`)

When material, include the actual device's attributed production share and keep operation in the electricity or supplier coverage. Track overlapping device or service inputs once.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed device production fraction per reference flow from cp_assets.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Source ids: `ghgp-product-standard`

###### Hosted video meeting service (`hosted_video_meeting`)

Include when remote work used the actual hosted video meeting service, it is material and the supplier inventory can be matched to its verified service-hour basis. Record a separately measured unit for other purchased support.

- Selected flow: Hosted video meeting service
- Flow property / unit: Time / h
- Amount rule: Documented supplier service-hours attributed per reference flow from cp_supplier when its unit and system boundary match.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Source ids: `ghgp-product-standard`

###### Office printer paper consumed (`printer_paper`)

Use measured mass for actual paper issued to included report work. Record electronic delivery separately as a work mode with any actual attributable resources.

- Selected flow: Office printer paper
- Flow property / unit: Mass / kg
- Amount rule: Attributed paper mass per reference flow from cp_materials.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_materials`
- Source ids: `ghgp-product-standard`

###### Passenger car transport (`car_travel`)

Include completed car journeys directly attributable to the commissioned investigation when material, with the relevant vehicle and occupancy evidence.

- Selected flow: Passenger car transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributed car passenger-kilometres per reference flow from cp_travel.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Source ids: `ghgp-product-standard`

###### Passenger rail transport (`rail_travel`)

Include completed rail journeys directly attributable to the commissioned investigation when material with the relevant service and traction evidence.

- Selected flow: Passenger rail transport service
- Flow property / unit: Passenger distance / pkm
- Amount rule: Attributed rail passenger-kilometres per reference flow from cp_travel.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_travel`
- Source ids: `ghgp-product-standard`

#### Outputs

##### Product flows

###### Completed and accepted investigation (`accepted_report`)

Link the employer's acceptance to the final report version and its unique authorized mandate. Record delivery, amendments and client closure through trace references.

- Selected flow: One completed external workplace misconduct fact-finding investigation with an accepted final report
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_completion`
- Source ids: `unsd-cpc3-investigation` `uk-et-external-investigation-2026` `ibex-gale-investigations-2025`

##### Waste flows

###### Separately collected office paper waste (`waste_office_paper`)

Use when the attributable separately collected office paper crosses to documented treatment. Account for other waste and equipment treatment separately where material.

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
| `subdivide_by_mandate` | Directly assign observed trips, work, purchases and supplies to the mandate and activity. Split combined provider engagements into in-scope investigation and other service lines before normalized reporting. Allocate residual shared resources by a documented causal driver, such as measured equipment use, occupied workspace time or supplier workload. Match the numerator and total to the same period and all users of each pool. | `ibex-gale-investigations-2025` `ghgp-product-standard` |
| `separate_versions_and_outputs` | Treat multiple issues and sessions covered by the same mandate, corrections and derivative versions as work within the commissioned investigation. Keep acceptance and mandate lineage explicit. No separate co-product is counted from those versions or from a later employment decision. | `uk-et-external-investigation-2026` `ons-external-investigators-2025` |
| `reconcile_participants_and_suppliers` | Reconcile provider, client and supplier work without counting a shared resource or trip twice. Split multi-purpose travel using documented activity and journey boundaries. Retain commercial charges and reimbursements separately. Determine physical allocations from matched activity logs, meters and supplier units. | `ghgp-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completion | external_fact_finding | accepted_report | Mandate, delivery and acceptance record | pseudonymous mandate, employer and provider keys, verified scope and changes, work-phase totals and mode, report version, delivery and acceptance dates and closure status | Match the executed terms, actual work, external delivery and employer confirmation of final acceptance. Reconcile any successor or derivative versions by mandate. | Item(s) | per mandate and version change | agreement through accepted closeout, with open and abandoned cases tagged | included work locations at study-appropriate geographic level | per reference flow | mandate record, activity summary, versioned delivery and traceable employer confirmation |
| cp_electricity | external_fact_finding | work_electricity | Electricity records and work usage | supply region and voltage, measured kWh, intervals, meter hierarchy, equipment or zone, time and pool drivers and covered loads | Assign dedicated meter values. Use relevant measured end-use or facility drivers for shared loads. Reconcile nested meters and provider and client or supplier overlap. | kWh | each meter and work interval | actual included activity and aligned meter periods | included provider, client and remote work locations | per reference flow | readings, end-use measurements, driver records and reconciliation |
| cp_assets | external_fact_finding | laptop_production | Device register and work-use log | device type, equivalent production scope, attributable usage and matched lifecycle or period total, useful life basis and earlier allocated shares | Match actual device inventory and count the production share from documented use. Reconcile supplier-provided equipment and subsequent treatment if material. | Item(s) | per device and interval | attributable use matched to lifecycle or period | included work sites and device supply | per reference flow | asset register, supported lifetime or period basis and pool balance |
| cp_supplier | external_fact_finding | hosted_video_meeting | Vendor scope and measured service record | purchased service boundary, supplier unit and geography, matching service time and total, hardware, power and network coverage, separate vendor work and allocation | Match actual use to supplier units and coverage by mandate. Require matching service-hour definition for this row. Record separately scoped vendor inputs for other measured support. | h | each supplier period | actual contracted work within the mandate | included supplier regions and endpoints | per reference flow | supplier coverage, measured activity, contractual scope and evidence of overlap checks |
| cp_materials | external_fact_finding | printer_paper, waste_office_paper | Materials use and waste transfer | paper grade, mass, issue and waste quantities, scope, batch or activity key and treatment route | Reconcile issue or stock movement to performed work, weigh materials or use documented unit mass and match separated paper waste to the treatment receipt. | kg | per issue and waste transfer | included actual use and applicable treatment | in-scope sites and treatment region | per reference flow | purchase and issue records, documented weight and treatment evidence |
| cp_travel | external_fact_finding | car_travel, rail_travel | Mode-specific journey record | pseudonymous leg and role, completed status, work phase, geography, mode, distance, vehicle occupancy where relevant and supplier or reimbursement reference | Verify journeys by mode and purpose from documented actual legs. Remove repeats across tickets, supplier logs and reimbursement records. Separate commuting and unrelated trips. | pkm | each completed leg | attributable work journeys | geographic region and matched transport inventory | per reference flow | traceable journey, mode, distance and applicable occupancy evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_accepted_mandates` | accepted_report | Use one output for a unique eligible mandate with completed work, versioned delivery and recorded employer acceptance. Reconcile document lineage and authorized scope changes. Keep incomplete or unsettled mandates outside the eligible count. | cp_completion | Number of accepted investigations in Item(s) | `uk-et-external-investigation-2026` `ghgp-product-standard` |
| `attribute_resource_pools` | work_electricity, laptop_production, hosted_video_meeting, printer_paper, waste_office_paper | Add direct quantities to each residual pool's quantity multiplied by the scope's driver share of that same pool. Reconcile meter, supplier and device scope for the same interval. Allocate eligible production shares over evidenced device life. Match material issues and each waste route separately. | cp_electricity, cp_assets, cp_supplier, cp_materials | Attributed exchange quantities in their own numerator units | `ghgp-product-standard` |
| `attribute_travel` | car_travel, rail_travel | Sum the verified leg distance for each included passenger and mode after separating other purposes and deduplicating payment and trip records. Divide by evidenced occupancy only when converting passenger distance to a matched vehicle-distance inventory. | cp_travel | Attributed passenger-kilometres by mode | `ghgp-product-standard` |
| `normalize_resources` | all inventory rows | Divide attributable exchange quantities in the study scope by its positive count of unique accepted investigations. Use the actual case total for a single completed mandate. For a representative cohort, aggregate comparable closed work, including separately tracked eligible unsuccessful work, once before dividing. | cp_completion, attributed exchange quantities | Exchange quantity per reference flow | `ghgp-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_acceptance` | accepted_report | Match the documented mandate, performed work, final delivered version and employer acceptance. Keep report receipt distinct from version acceptance and any later use or decision. Preserve the version and correspondence reference without report or case contents. | cp_completion and controlled cross-reference for client acknowledgment |
| `quality_inventory` | all inventory rows | Record coverage by role, phase, period, work mode and geography. Reconcile material travel, IT, supply and treatment data and all shared pools. Distinguish evidenced absence from unmet measurement or supplier evidence. Disclose assumptions, sensitivity and remaining data gaps. | cp_electricity, cp_assets, cp_supplier, cp_materials, cp_travel and pool balances |
| `quality_privacy` | all inventory rows | Use pseudonymous scope references, aggregate workload and study-appropriate geography in the inventory. Retain source facts with authorized custodians and omit personal details, report contents and specific premises details from analytical records. | Pseudonymous ledger, aggregate phase summaries and controlled evidence index |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_scope` | Verify the UK employer's authorized internal workplace fact-finding mandate, the separate external provider and attributable activities. Confirm the standalone report scope and separate subsequent hearings, decisions, legal services, enforcement and ordinary HR. | `unsd-cpc3-investigation` `uk-et-external-investigation-2026` `ibex-gale-investigations-2025` |
| `validate_output` | Verify one Item(s) in accepted_report per mandate with client acceptance tied to the actual final version. Keep drafts, copies, bundled issues, meetings and derivative versions out of the output count. Pending or abandoned assignments supply no accepted output. | `uk-et-external-investigation-2026` `ons-external-investigators-2025` `ghgp-product-standard` |
| `validate_resource_reconciliation` | Confirm matched numerator units and positive denominators, separated scopes for related services, resource and work evidence for the same mandate, and no overlap across parties, invoices and meters. Require a traceable basis for each included exchange and disclose every unavailable material input or treatment path. | `ghgp-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | One purchased external UK workplace misconduct fact-finding investigation completed with a client-accepted report |
| downstream_use | Service input for a comparable employer mandate, workload and work-mode mix, geography, period and supplier coverage |
| allowed_use | An eligible standalone commercial report with matched completed mandate and acceptance, or a representative cohort of comparable closed work |
| excluded_use | General CPC 85210 averages, public enforcement, routine HR or legal services, disciplinary outcomes and price-derived inventories |
| required_metadata | Pseudonymous scope, vendor and role references, work phase and mode totals, dates or aggregated intervals, accepted report version, closure scope, resource units, supplier coverage and allocation |
| required_quality_disclosure | Case or cohort scope, version lineage, scope and completion evidence, physical gaps, modeled work, allocation drivers, overlap checks and sensitivities |
| update_trigger | Changes to the investigation mandate, report acceptance rule, work mode or workload, geography, suppliers, or material resource and treatment coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-investigation | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, subclass 85210, printed p. 447. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=447 | Classification includes client-submitted cases and internal investigation. |
| uk-et-external-investigation-2026 | literature | UK Employment Tribunal, combined cases 2306528/2023 and 2303830/2024, written reasons, par. 64, pars. 80–81, 194–196, 210, 212 and 227, pp. 13, 18, 37–38, 41 and 44. https://assets.publishing.service.gov.uk/media/6a5797f5822fbe6b8245c9fb/Mr_Mason_v_FD_Copeland___Sons_Ltd_2306528-2023___2303830-2024_Written_Reasons.pdf#page=18 | Employer commissioned external provider Ibex Gale under fact-finding terms, received the investigation report, requested derivative versions and used the work in a later process. The employer panel reached its own conclusions. The tribunal reviewed the employer's response retrospectively. Formal acceptance of a specific final version and case-level physical data require matched study evidence. |
| ibex-gale-investigations-2025 | literature | Ibex Gale, Investigations and Employee Relations brochure, 2025, pp. 2–3, Our Services and Workplace Investigations. https://www.ibexgale.com/wp-content/uploads/Ibex-Gale-2025-Investigations-Employee-Relations-Brochure.pdf#page=3 | Provider describes scope agreement and report delivery, distinct from case management, hearings and training. General service description with no case resource quantities. |
| ons-external-investigators-2025 | official_guidance | ONS, FOI-2025-3028, 2 September 2025, response for financial year 2024–25. https://www.ons.gov.uk/aboutus/transparencyandgovernance/freedomofinformationfoi/useofexternalorindependentinvestigatorsforinternalworkplacematters | Separate fee-bearing procurement of external HR investigation work covering multiple complaints in one grievance. The disclosure leaves the accepted report scope, exact hours and physical inventory unavailable. |
| ghgp-product-standard | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 6–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | Function, inventory boundary, physical collection, data quality and allocation. No case-specific physical quantities. |
