---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-psychology-and-cognitive-sciences
language: en-US
sync_with: pcr.zh-CN.md
status: candidate
content_maturity: authored_methodology
---

# Nonclinical online visual search research

## 1. Scope and Applicability

Apply this PCR to original, funded nonclinical cognitive research in which a research team delivers one documented package on human visual search and memory. The package combines newly recorded adult browser-task behavior, original analysis and a released findings report with version-linked research materials. Computational reanalysis of earlier evidence can be part of the same package. The research institution performs the work for the funder's research purpose and makes the findings available to its scholarly recipients. The CPC 3.0 subclass 81216 includes cognitive and computational psychology alongside other psychology specialties. This methodology covers the narrower original online research route. Sources `unsd-cpc3-81216` and `ukri-esrc-visual-search`.

The worked example is Lee and Shanks (2023), *Conscious and unconscious memory and eye movements in context-guided visual search: A computational and experimental reassessment of Ramey, Yonelinas, and Henderson (2019)*, *Cognition* 240, article 105539. UKRI identifies University College London (UCL) as the lead organization on closed ESRC research grant ES/S014616/1 and lists the article. The published edition acknowledges that award and reports a new computational analysis and two completed, preregistered online experiments with adult volunteers. The team recruited through Prolific, implemented the browser tasks through Pavlovia and analyzed the new behavioral records. It used earlier published eye-tracking data as an input to the reanalysis. The two new experiments had no eye tracking. The article version and its two linked OSF projects form one example package. The award record and OSF releases establish funded research and public delivery. Obtain separate evidence if contractual sign-off is claimed. Sources `ukri-esrc-visual-search`, `ucl-learning-decision-lab`, `lee-shanks-visual-search-2023`, `osf-visual-search-one` and `osf-visual-search-two`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-psychology-and-cognitive-sciences |
| classification_refs | CPC 3.0 81216, Research and development services psychology and cognitive sciences. The funded original nonclinical online visual-search route is narrower than the subclass. |
| covered_products | A completed funded research package with original adult browser-based behavioral observation and analysis about visual search and memory, a released findings report and linked research materials |
| excluded_products | Routine teaching, learner feedback or proficiency scoring, health or mental-health diagnosis, assessment or treatment, delivery of a psychological intervention, consumer persuasion or marketing optimization, generic market research, data hosting alone and licensing or reuse of a previously released research original |
| representative_product | One completed nonclinical online visual-search research package |
| production_route | Agree funded research scope → prepare and test the browser study → recruit and record adult behavioral activity → analyze and review → release the findings and linked research materials |
| market_state | Completed research delivery with a verifiable released edition and linked materials |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver a findings report or article containing original nonclinical online visual-search evidence and analysis, with a versioned record of its linked research materials and the funded study to which they belong. |
| How much | One completed research package |
| How well | Trace the funded research scope, new behavioral recording, completed analysis and identified release to one package. Check the report version and linked material identifiers and their documented availability or access conditions. A null or inconclusive finding may qualify on the same evidence basis. |
| How long or cycle | From the first attributable preparation of the selected funded research through documented release and handoff of the report and linked materials. Record the dates and the cut-off for provider retention and later revisions. |
| reference_flow_link | `delivered_research_package` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Completed nonclinical online visual-search research package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Funded study and research question; provider and funder roles; online adult nonclinical research mode; the report edition and linked materials; documented completion evidence and release date; time and site coverage; treatment of shared resources and supplier layers; limits on applicability and material inventory gaps |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_delivered_package | reference product | Number of items | Item(s) | Use cp_release to count one completed package for one identified research delivery. Multiple experiments, repository projects, the preprint and the version of record carry one count together when they document the same delivery. Use per reference flow for inventory amounts. |
| convert_metered_electricity | research_electricity, endpoint_electricity | Energy | MJ | Preserve the original kWh, metering boundary and period. Multiply attributable kWh by 3.6 to convert to MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identifiable funded nonclinical research question about visual search and memory, with new adult browser-based behavioral recording within the funded scope |
| starting_condition_role | The award and study remit establish the activity and responsible provider. Start inventory with the first attributable preparation for the selected research package. |
| product_classification_scope | Narrower funded nonclinical online research within CPC 3.0 subclass 81216 |
| recursive_input_rule | Model actual supplier service layers with scope-matched inventories or separate accountable components. Use measured direct resources where available and reconcile overlapping supplier and direct layers. |
| upstream_dataset_requirement | Match electricity supply, hardware configuration, platform delivery and other material services to the actual technology, unit, region, period and scope. Document incomplete supplier coverage. |
| disclosure | Report the study and release perimeter, stage and worksite coverage, shared-use drivers, supplier layers, missing quantities and the retention cut-off. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| b_research_delivery | Attributable funded work | Include study preparation and pilot work, supplier recruitment, browser-task hosting, attributable operation of endpoints, research computing and data handling, reanalysis, review and preparation of the release. Include documented failed runs and rework that supported the package even where the behavioral results were set aside. | ukri-esrc-visual-search; lee-shanks-visual-search-2023; ghg-product-standard |
| b_prior_work | Earlier evidence and subsequent use | Include the work of retrieving and reanalyzing reused evidence for this package. Keep the original earlier collection, routine teaching, health services, intervention delivery, market studies and subsequent downloads, reuse or implementation of findings outside the foreground. Include study data retention through the documented release cut-off and disclose any separately assessed later retention. | unsd-cpc3-81216; lee-shanks-visual-search-2023; ghg-product-standard |
| b_screen_resources | Material supporting flows | Screen research-site and participant-device electricity, facility operations, hardware manufacture, recruitment, task hosting, external computation, storage, network transfer and release service. Screen physical materials, transport, equipment waste, other waste and direct emissions if the actual route has them. Record each material additional exchange separately and justify evidenced exclusions. | lee-shanks-visual-search-2023; ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| visual_search_research | Deliver nonclinical online visual-search research | required | Verifiable funded study, original online behavioral recording, completed analysis and linked findings release | Foreground research. Track design and preparation, online recording, analysis and quality checks, then release and handoff as separate resource stages. | per reference flow |

### Process: Deliver nonclinical online visual-search research (`visual_search_research`)

Use one research package key to reconcile the stage ledger, study scope, provider usage and release. Keep quantitative environment records and authorized aggregate activity only. Grant funding and participant compensation are financial records. Determine physical resource quantities and purchased service activity from the applicable protocols.

#### Inputs

##### Product flows

###### Research worksite electricity (`research_electricity`)

Attribute worksite electricity to preparation, analysis and release. Identify which computers, displays, cooling and local servers the meter includes.

- Selected flow: Low-voltage alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Convert attributable metered kWh to MJ. Subtract already allocated dedicated electricity from the corresponding shared pool.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_power`
- Sources: `ghg-product-standard`

###### Participant endpoint electricity (`endpoint_electricity`)

Account for the device electricity caused by study participation, including eligible partial sessions. Keep it separate from research-site and platform power.

- Selected flow: Low-voltage alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use measured attributable kWh or multiply documented active equipment kW by attributable device-class hours. Convert kWh to MJ and disclose the estimation basis.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_endpoints`
- Sources: `lee-shanks-visual-search-2023`; `ghg-product-standard`

###### Allocated manufacture of laptops in actual use (`laptop_manufacture`)

Account for the manufacture of laptops used for study work or browser tasks when material. Preserve a separate inventory for each relevant device configuration and screen desktops, displays and other equipment as distinct exchanges.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Multiply the number of matching laptops by attributable use divided by total documented or supportably estimated lifetime use on the same driver. Sum the nonoverlapping shares.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_equipment`
- Sources: `ghg-product-standard`

###### Purchased online recruitment (`online_recruitment`)

Model the procured online recruitment activity when it can be matched to an actual service event. Identify which screening, scheduling or administrator activities are already covered by the supplier.

- Selected flow: Online research recruitment service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Count evidenced in-scope supplier recruitment events matching the selected supplier activity unit. Keep participant compensation as financial evidence.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_recruitment`
- Sources: `lee-shanks-visual-search-2023`; `ghg-product-standard`

###### Study platform delivery (`browser_task_hosting`)

Record the delivery of browser study runs through the experiment platform. Separate supplier layers included with the platform from separately supplied activities.

- Selected flow: Hosted browser experiment service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Where the supplier activity unit is a run, count actual in-scope runs and record the status of testing, completed and incomplete runs. Reconcile with the supplier coverage and preserve any different documented supplier unit separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_task_host`
- Sources: `lee-shanks-visual-search-2023`; `ghg-product-standard`

###### Separately procured research computing (`hosted_analysis`)

Use for a separately metered CPU execution service that supports analysis or reanalysis. Model other actual compute types individually if material. Local computing operations stay within worksite electricity coverage.

- Selected flow: Hosted CPU computing service
- Flow property / unit: CPU time / vCPU h
- Amount rule: Sum attributable supplier-reported vCPU hours. Match the configuration and distinguish service layers included with computing.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_compute`
- Sources: `lee-shanks-visual-search-2023`; `ghg-product-standard`

###### Separately supplied research storage (`research_storage`)

Include material attributable separate hosting of study data and materials through the release cut-off. Distinguish stored data, backups and operating time covered by an existing supplier inventory.

- Selected flow: Hosted research data storage service
- Flow property / unit: Data storage over time / GB h
- Amount rule: For each in-scope interval multiply attributable stored GB by elapsed hours and sum over intervals. Record supplier coverage for replication and backups.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_storage`
- Sources: `lee-shanks-visual-search-2023`; `ghg-product-standard`

###### Separately attributable data transfer (`network_transfer`)

Model material transfer attributable to study delivery, including releases within the cut-off, where its network service layer is separable and evidenced.

- Selected flow: Network data transfer service
- Flow property / unit: Data volume / GB
- Amount rule: Sum attributable transferred GB using matched coverage and transfer direction. Remove overlapping transfer already covered by the platform, host or release supplier.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_network`
- Sources: `ghg-product-standard`

#### Outputs

##### Product flows

###### Completed nonclinical online visual-search research package (`delivered_research_package`)

The provider's documented research delivery consists of the released findings and linked research materials. Count one package across all linked releases that fulfill the same research delivery.

- Selected flow: Completed nonclinical online visual-search research package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_release`
- Sources: `ukri-esrc-visual-search`; `lee-shanks-visual-search-2023`; `osf-visual-search-one`; `osf-visual-search-two`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_direct | Package-specific work and resources | Directly assign resources documented against the package, including relevant pilots, rework and partly completed sessions. The report, research code and study materials are components of one delivery. Where an unrelated study or an independently delivered research service shares resources, identify its portion separately. | lee-shanks-visual-search-2023; ghg-product-standard |
| a_shared | Shared materials, equipment and supplier activity | Subdivide by package, task, supplier and metering boundary before allocating the residual pool. Use a measured driver related to consumption, such as device operating hours, comparable CPU hours or attributed storage over time. Keep geography, period, unit and included loads consistent between the numerator and denominator. Reconcile allocations to the source pool, including unresolved activity. | ghg-product-standard |
| a_pending | Abandoned, unreleased or separate work | Keep resources for genuinely unrelated or unpublished packages in their respective project records. Include failed attempts that supported the selected package. Keep work still in progress uncounted until it qualifies. When independent activity and shared usage cannot be resolved, record the material gap and withhold a complete value. | ghg-product-standard; ukri-esrc-visual-search |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_release | visual_search_research | Completed research package | Award, study and release register | Package key, provider and funder, scope, study records, report version and release date, linked material identifiers and version or dated snapshot, access conditions and designated recipient or public channel | Match the funded remit, record confirming original behavioral research and analysis, findings report and linked materials to one documented handoff. Preserve public identifiers or an authorized release receipt. | Item(s) | Each package and related release | From first attributable work through documented release | Provider, funder and release channel | per reference flow | Award record, activity and analysis sign-off, release notice or publication and linked archive records |
| cp_activity | visual_search_research | Stage attribution | Work and supplier activity ledger | Package, stage, dates, worksite region, supplier, measured driver value and unit, completion status, tests, reruns, relevant failures, direct and shared activity | Map recorded study and delivery work to phases and responsible parties. Match periods and separate overlapping scope before allocating common records. Preserve useful resource work where corresponding observations were excluded. | h | Each task or billing period | Preparation through documented release, including in-scope rework | Study work sites and supplier service regions | per reference flow | Work logs, supplier activity, meter coverage and reconciled project ledger |
| cp_power | visual_search_research | Research premises electricity | Meter and device-use records | Meter scope, region, voltage, period, kWh, load coverage, direct consumption and residual driver | Match worksite readings with project use. Use dedicated measurements first and document shared loads and their measurable drivers. | kWh | Each metering period | Preparation through documented release | Actual research work sites | per reference flow | Source readings, covered loads and reconciliation of attributed and residual consumption |
| cp_endpoints | visual_search_research | Participant endpoint electricity | Authorized aggregate session and device energy records | Device class, region, period, task-related device-hours, power in kW or kWh, aggregate status and coverage | Aggregate attributable device use from authorized session activity, including partial runs with evidenced use. Use direct measurement or supported active-power evidence matched by device class. Keep public records free of person-level readings or identifiers. | kWh | Each covered session period or device sample | Pilot and study recording and relevant reruns | Regions of actual study endpoint use | per reference flow | Aggregate usage, measurement or device power source, coverage and documented uncertainty |
| cp_equipment | visual_search_research | Laptop manufacture share | Hardware and use ledger | Device configuration, unit count, attributable use, total lifetime use on the same driver, supplier coverage | Match actually used device types and their manufacturing inventories. Derive shares from supported lifetime use and keep electricity separate. | Item(s) | Each configuration and use interval | Package activity and documented full device-use life | Research work sites and adult endpoint sites at aggregate regional level | per reference flow | Asset counts or representative aggregate records, documented use and lifetime assumptions |
| cp_recruitment | visual_search_research | Online recruitment supplier | Supplier events or order records | Study key, provider, actual event and activity unit, region, period, status and reconciliation across duplicate or failed events | Reconcile site records and supplier event totals under the contracted scope. Identify overlapping activities and retain compensation separately. | Item(s) | Each event or supplier interval | In-scope pilot and live recruitment | Actual recruiting service regions | per reference flow | Supplier statement or usage export and a documented activity-unit definition |
| cp_task_host | visual_search_research | Browser task host | Aggregate platform usage | Study key, provider, region, unit, covered run count by status, period, included computing, storage and transfer | Reconcile platform usage and aggregate study records. Count runs only where that is a supported host activity unit. Confirm covered platform components and scope each separate purchased layer. | Item(s) | Each supplier metering or billing interval | In-scope test and study runs through final hosted task use | Actual host service regions | per reference flow | Supplier usage, included-layer evidence and package-scope reconciliation |
| cp_compute | visual_search_research | Hosted CPU analysis | Supplier computing meter | Classified job, work stage, service region and configuration, supplier unit, attributable vCPU hours and covered layers | Aggregate actual metered analysis use, including documented project-specific retries. Verify provider boundary against any directly inventoried energy, hardware, storage and transport of data. | vCPU h | Each run or metering interval | In-scope preparation, analysis and release work | Actual computing regions | per reference flow | Usage export, compute configuration and supplier scope |
| cp_storage | visual_search_research | Separate hosted storage | Storage use statement | Package, attributable GB, elapsed hours, storage region, redundancy and supplier coverage | Sum duration-weighted volumes for attributable storage intervals through the release cut-off. Identify replication and backup within the selected service before adding separate inventories. | GB h | Each measured interval | Attributable storage through documented release | Actual storage regions | per reference flow | Storage meter or supplier statement and documented service perimeter |
| cp_network | visual_search_research | Separate network transfer | Metered transfer activity | Origin and destination regions, direction, activity and unit, bytes, supplier coverage and relevant interval | Match metered supplier transfer to the package. Reconcile included transfer at the study platform, host and release channels before adding separate data transfer. | GB | Each metered interval | Preparation through documented release | Actual network regions | per reference flow | Supplier or project usage and an overlap reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_deliveries | delivered_research_package | Count one for an eligible package with documented completion and an identified release. Assign the same package key to the report, linked materials and other artifacts of that same delivery. | cp_release | Eligible package count in Item(s) | ukri-esrc-visual-search; lee-shanks-visual-search-2023 |
| calc_shared | research_electricity, endpoint_electricity, laptop_manufacture, online_recruitment, browser_task_hosting, hosted_analysis, research_storage, network_transfer | Sum directly attributed quantities and the shared residual quantity times the share of measured driver attributable to the package. Subtract dedicated quantities and their drivers from the common totals before calculating the residual share. Use a positive reconciled driver total and report unresolved balances. | cp_activity; cp_power; cp_endpoints; cp_equipment; cp_recruitment; cp_task_host; cp_compute; cp_storage; cp_network | Attributable quantities on the appropriate exchange units | ghg-product-standard |
| calc_electricity | research_electricity, endpoint_electricity | Sum attributable electricity in kWh expressed on matched site and period boundaries. Where endpoint electricity is estimated from device power and study time, derive kWh as documented kW times attributable hours per measured class. Multiply attributable kWh by 3.6 to express MJ. | cp_power; cp_endpoints | Attributable electricity in MJ | ghg-product-standard |
| calc_package_basis | all inventory rows | Aggregate each exchange for one identified delivered package on a consistent unit and boundary. Where a provider builds a representative average, use documented comparable completed packages, take the total attributable quantity for each exchange and divide by the count of distinct completed packages. A zero count, unresolved material carry-over or incomparable scope blocks the average. | cp_release; cp_activity; attributable exchange quantities | Quantity per reference flow | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_release | Eligibility and release | Reconcile funded scope, actual new adult nonclinical behavioral research, analysis and the exact released edition and materials. Treat public release and contractual sign-off as separate assertions. | Award and project records, published report or handoff receipt and linked material identifiers |
| dq_coverage | Inventory coverage | Identify material sites, endpoints, supplier layers, project stage, period and unit. Distinguish measured zero, supported nonapplicability, supported estimate and unknown quantities. | Scope matrix, supplier coverage, metering or documented estimate and list of open gaps |
| dq_allocation | Shared and repeated work | Substantiate attribution, drivers, residuals, revisions, relevant failed tests and double-counting checks. Keep prior research collection and later use distinct. | Study and stage ledger, project resource pool and allocation reconciliation |
| dq_privacy | Public inventory evidence | Preserve public identifiers and authorized aggregate LCA records only in the foreground package. Use controlled source records to verify provenance and remove person-level task, health, address and identity details. | Data access conditions, aggregate extracts and documented disclosure check |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | Service and evidence | Verify original funded visual-search research using new adult nonclinical browser behavior. Keep the research remit distinct from routine scoring or teaching, healthcare or mental-health assessments, marketing, interventions and generic survey services. Confirm that reused data and prior collection are handled according to the boundary. | unsd-cpc3-81216; ukri-esrc-visual-search; lee-shanks-visual-search-2023 |
| v_count | Reference flow | Verify one count for one documented released package with linked materials. A grant, a planned study, a recruitment event, a task run, a repository deposit alone or grant closure is insufficient to establish output. | ukri-esrc-visual-search; lee-shanks-visual-search-2023; osf-visual-search-one; osf-visual-search-two |
| v_quantities | Inventory and publication | Verify an accountable period, region, supply layer, physical unit and collection record for each material exchange. Require a defensible driver and reconcile bundles, device and premises energy, and transfer layers. Do not use award value, compensation, participant count or response speed as substitutes for resource activity. A person-level record is ineligible for release with the LCA evidence. | lee-shanks-visual-search-2023; ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground service unit process per one delivered nonclinical online visual-search research package |
| downstream_use | Link as an attributable research service input where a study requires that delivered research and the scope and output basis match |
| allowed_use | Environmental inventory of comparable funded adult online behavioral research with independently documented quantities, supplier scope and release |
| excluded_use | Participant-level reporting, clinical decisions, psychological intervention design or deployment, consumer targeting, evidence of research effectiveness, aggregate grant-footprint claims or downstream use of the findings |
| required_metadata | Package and released edition, linked materials, funder and provider roles, activity stages and period, worksite and supplier scope, excluded prior and downstream activities and retention cut-off |
| required_quality_disclosure | Completeness, collection evidence and uncertainties for all material flows, unsupported quantities, supplier scope gaps, basis and allocation reconciliation and geographic or temporal representativeness |
| update_trigger | Change to research route, digital service or infrastructure, output or materials, study footprint boundary, allocation evidence or material coverage |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81216 | official_guidance | [UNSD CPC Version 3.0 explanatory notes, 30 June 2025, printed p. 409, 81216](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=409) | Authoritative parent subclass and cognitive/computational psychology scope |
| ukri-esrc-visual-search | official_guidance | [UKRI Gateway to Research, ES/S014616/1](https://gtr.ukri.org/project/A95256F9-C24A-40B9-B127-04A299E244E1), grant status, lead organization, research topics and Lee (2023) in Publications | Actual funding relationship, award closure and reported output |
| ucl-learning-decision-lab | official_guidance | [UCL Learning & Decision Making Lab](https://www.ucl.ac.uk/brain-sciences/pals/research/experimental-psychology/research/research-labs/learning-decision-making-lab), research description and people | First-party context for behavioral and computational research by the team's lab |
| lee-shanks-visual-search-2023 | literature | [Lee and Shanks (2023), Cognition 240, 105539, DOI 10.1016/j.cognition.2023.105539, published edition](https://discovery.ucl.ac.uk/id/eprint/10175416/1/1-s2.0-S0010027723001737-main.pdf), §§2, 7–8 and Data availability and Acknowledgments (p. 15) | New online recording, recruitment, study hosting, prior data reanalysis, actual outputs and explicit reference to the award. No project environmental quantities. |
| osf-visual-search-one | dataset | [OSF 8nfqj, Context-guided visual search](https://osf.io/8nfqj/), public project metadata and top-level folders | Linked experiment-one materials and simulation script release. Retain public identifiers and metadata only for LCA evidence. |
| osf-visual-search-two | dataset | [OSF eyrhd, Context-guided visual search – 2 single-item recognition tests – smaller targets](https://osf.io/eyrhd/), public project metadata and top-level folder | Linked experiment-two materials release. Retain public identifiers and metadata only for LCA evidence. |
| ghg-product-standard | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf), chapters 7–9 | Boundary, collection and data quality, and physical allocation principles |
