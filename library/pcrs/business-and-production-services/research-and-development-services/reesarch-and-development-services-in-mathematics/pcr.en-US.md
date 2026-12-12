---
pcr_id: pcr.business-and-production-services.research-and-development-services.reesarch-and-development-services-in-mathematics
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Numerical projection research for Markov-chain stationary distributions

## 1. Scope and Applicability

This PCR covers a commissioned or agreed research study for a named recipient on the approximation and convergence of numerical projection methods for stationary probability distributions of finite, sparse Markov chains. An eligible study poses an original mathematical question, investigates it systematically under stated assumptions and uncertainty, and transfers a versioned report and reproducible evidence. Documented failure to converge or an inconclusive comparison can satisfy the research brief when the recipient accepts the evidence and limitations (oecd-frascati-2015).

Youcef Saad's October 1989 RIACS Technical Report 89.40, NASA-CR-188905, studies lower-dimensional projection of the stationary-vector problem, including Krylov-subspace methods and preconditioning. Its cover identifies the Research Institute for Advanced Computer Science (RIACS) at NASA Ames Research Center, and the acknowledgment names NASA and the Universities Space Research Association (USRA) under Cooperative Agreement NCC2-387. NASA's technical reports catalogue records the contractor report under accession 92N13743. The catalogue establishes agency archival custody. A counted study requires project-specific evidence of handoff and acceptance under its own agreement (nasa-saad-projection-1989; nasa-saad-accession).

Section 5 and Table 1 of the report compare solvers on a 1,771-state test matrix with 11,011 nonzero entries. They identify an Ardent Titan computer and double precision, and report method-specific times, iterations, residual norms and additional memory. Saad reports that direct elimination was faster on this example but used more storage and that a more accurate incomplete factorization did not always reduce the iteration count. The example comes from the companion RIACS Technical Report 89.39, which explains the benchmark construction and warns that a small residual can coexist with a large solution error in an ill-conditioned problem. The reports support the mathematical work and document specific benchmark runs. Use project records to establish matching study-wide computing, equipment and energy quantities and to determine whether any earlier or shared benchmarks belong to the declared inventory (nasa-saad-projection-1989; nasa-philippe-numerics-1989).

The scope is narrower than CPC 3.0 subclass 81115, which spans several fields of mathematical R&D. Classify by the research question and deliverable. An executable example may support replication of the mathematical result. Exclude research directed at software systems, architecture, or implementation throughput (such as CPC 81113), routine application of an existing solver, turnkey software design or deployment (such as CPC 83141), and own-account R&D originals produced for sale without a known buyer or agreement (CPC 81400). A queueing or computer-system model used as a numerical test case qualifies only as benchmark evidence for the mathematical study (unsd-cpc3-2025; oecd-frascati-2015).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.reesarch-and-development-services-in-mathematics |
| classification_refs | CPC 3.0 81115; narrower |
| covered_products | Agreed mathematical R&D on numerical projection for stationary distributions of finite sparse Markov chains |
| excluded_products | Software or computer-system R&D; routine solver application; turnkey software implementation and operation; own-account originals and licensing |
| representative_product | One accepted and reproducible mathematical study package |
| production_route | Define the mathematical problem and method, test and compare on traceable instances, verify results and deliver the versioned evidence |
| market_state | Complete study package at first documented acceptance by the named recipient |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Transfer the results and reproducible evidence of one agreed study of numerical projection for Markov-chain stationary distributions |
| How much | One complete accepted study package |
| How well | Stated assumptions and mathematical method, versioned problem instances and comparison procedure, traceable results and stopping criteria, conditioning and error limitations, and recipient acceptance evidence |
| How long or cycle | One study from first attributable problem formulation through first accepted handoff, including failed runs and pre-acceptance revisions |
| reference_flow_link | accepted_study |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted numerical projection research study package |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | Agreement and named recipient; research question and novelty; chain family, matrix convention and assumptions for stationarity and uniqueness; benchmark provenance and versions; method, baseline and numerical environment; tolerance, results, failure cases and limitations; study period and actual sites or suppliers; inventory attribution, gaps and acceptance criterion and record |

Declare these qualifiers in the foreground data package. Count the report, reproducibility materials and supporting acceptance as one delivery. Files, numerical runs, matrices, iterations, publications, and research funding do not create additional reference outputs.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | accepted_study | Number of items | Item(s) | Use cp_acceptance to count one accepted package. Versions and repeats contributing to the same acceptance share that reference. |
| reference_basis | all inventory rows | Declared service package count | Item(s) | Report exchange quantities per reference flow. Preserve the numerator unit for each physical or service exchange. |
| electricity_conversion | formulation_power; trials_power; handoff_power | Energy | MJ | Preserve meter records in kWh and convert once at the same electricity interface using 1 kWh = 3.6 MJ. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Agreed original mathematical question and named recipient with existing theory and any pre-existing model or benchmark inputs identified |
| starting_condition_role | First attributable problem formulation for the agreed mathematical research with existing knowledge and background inputs |
| product_classification_scope | Numerical and computational mathematics within CPC 3.0 subclass 81115 |
| recursive_input_rule | Link an audited supplier inventory to a purchased research or hosting service at its declared interface. If the supplier's activities are expanded into equivalent rows, remove the overlapping purchased-service inventory. |
| upstream_dataset_requirement | Match actual supply location, time and electricity interface, equipment use and any supplier workload, cooling, storage or transfer coverage. Match any additional material exchanges and treatment routes to supporting records. |
| disclosure | Record agreement and acceptance scope, study period and sites, benchmark provenance, independently observed resource boundaries, allocations, exclusions and unmeasured intervals. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| research_stages | first formulation through accepted handoff | Include attributable mathematical formulation, benchmark selection or preparation, research code used for the study, trials and independent checks required by the brief, and review, revisions and first accepted handoff. Include failed attempts and repeated runs used to investigate limitations. Prior independent research and benchmark generation precede this starting condition. Include actual project-specific retrieval, preparation or recomputation. Exclude subsequent application, deployment, operation and post-acceptance maintenance. | nasa-saad-projection-1989; nasa-philippe-numerics-1989; eu-pef-2021 |
| separate_model_and_inventory | numerical experiments and physical exchanges | Keep transition probabilities, states, simulated queueing delays, simulated devices and results as mathematical evidence. Table timings, operations, iterations and memory characterize the reported run conditions. Link actual research runs to study resource records before using a measured runtime as a driver for a corresponding equipment or metered-energy share. Simulated device counts, assumed historic power and benchmark runtimes alone cannot establish physical use, electricity, hardware output or emissions. | nasa-saad-projection-1989; nasa-philippe-numerics-1989; eu-pef-2021 |
| follow_real_interfaces | local and externally operated research resources | Capture project-attributable office and compute electricity, material equipment use, provider jobs and any material working storage, transfer and cooling through the actual production interfaces. Record separately evidenced utility, water, travel, material and waste exchanges individually when applicable. For supplier operations use the matched provider inventory or an equivalent expanded inventory once. Treat previous benchmark work as prior or shared only after verifying its project, interval and role. | nasa-philippe-numerics-1989; eu-pef-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| formulation | Mathematical formulation and test design | required | Accepted brief calls for original research on a specified stationary-distribution problem | foreground research | per reference flow |
| trials | Numerical trials and verification | required | Produce and check numerical evidence under the declared method and test conditions | foreground research | per reference flow |
| handoff | Review and first accepted handoff | required | Assemble reproducible evidence, resolve review comments and deliver to the named recipient | foreground research | per reference flow |

### Process: Mathematical formulation and test design (`formulation`)

#### Inputs

##### Product flows

###### Research-office alternating-current electricity (`formulation_power`)

Include attributable work on the mathematical question, test design and preparation at the actual supply interface, using the formulation share of metered electricity.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use cp_formulation_power and convert the attributable kWh once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_formulation_power`
- Sources: eu-pef-2021

### Process: Numerical trials and verification (`trials`)

#### Inputs

##### Product flows

###### Trial-site alternating-current electricity (`trials_power`)

Include electricity for attributable local jobs, including setup, failures, repetitions and independent reruns within the brief. Record coverage of ancillary load at the same interface.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use cp_trials_power to reconcile measured or allocated kWh with cp_jobs, and convert once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_trials_power`
- Sources: eu-pef-2021

###### Research workstation capital use (`workstation_use`)

Record the use of a specific workstation where it is a material, separately represented capital input. Match the operating hours and equipment inventory to the actual device and remove scope overlap with separately modelled electricity or a supplier inventory.

- Selected flow: Research workstation capital use
- Flow property / unit: Time / h
- Amount rule: Derive attributable use hours from actual device occupancy and job records in cp_workstation, including repeats. Apply documented equipment service-life coverage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_workstation`
- Sources: eu-pef-2021

###### Hosted numerical computation service (`hosted_compute`)

Include this exchange when benchmark jobs run through an external provider and its delivered compute service is used as the inventory interface.

- Selected flow: Hosted numerical computation service
- Flow property / unit: Time / h
- Amount rule: Use recorded provider node-hours under cp_hosted. Preserve the node class and count basis. Require a compatible provider inventory resolved to the same workload and interface.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hosted`
- Sources: eu-pef-2021

### Process: Review and first accepted handoff (`handoff`)

#### Inputs

##### Product flows

###### Review and delivery alternating-current electricity (`handoff_power`)

Include attributable verification, package assembly and first delivery before acceptance. Assign each metered interval once across concurrent research and delivery stages.

- Selected flow: Alternating-current electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use cp_handoff_power and convert the attributable kWh once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_handoff_power`
- Sources: eu-pef-2021

#### Outputs

##### Product flows

###### Accepted numerical projection research study package (`accepted_study`)

Deliver one report and reproducibility package for the agreed mathematical question, with independent evidence of receipt and acceptance from the named recipient or its authorized representative.

- Selected flow: Accepted numerical projection research study package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_acceptance`
- Sources: oecd-frascati-2015; nasa-saad-projection-1989; nasa-saad-accession

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| direct_work | local, shared and prior research activity | Subdivide by project, site, equipment and interval using meter and work logs. Assign dedicated work directly. For shared measured intervals use an evidenced workload share on comparable nodes or an observed power-weighted duration for different loads. Account for facility loads separately where materially different and causally attributable. Reconcile attributed and unassigned quantities to each measured total. | eu-pef-2021 |
| avoid_overlap | external compute, hardware and supporting infrastructure | Distinguish provider node-hours, local hours and facility electricity. Check the operator inventory for included electricity, cooling, storage and equipment manufacture. Assign additional rows only for uncovered attributable activities. Use workload at the matching interface and observed equipment use over a supported service life for material capital attribution. | eu-pef-2021 |
| distinct_deliverables | commissioned packages and public research outputs | Treat the report, benchmark artifacts, companion copies and revisions serving the same acceptance as one package. Separate independently commissioned scopes and substantiate any shared tests using actual project and workload records. Award amounts, publication counts and mathematical solver metrics by themselves cannot allocate overhead. If material attribution between projects remains unresolved, disclose it as incomplete. | oecd-frascati-2015; nasa-saad-projection-1989; nasa-philippe-numerics-1989; eu-pef-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_formulation_power | formulation | metered research-office electricity | meter_record | project and site; meter, supply, times and kWh; associated activities and device use; shared drivers and coverage | Reconcile actual readings or supplier measurements to attributable formulation work. Identify excluded or unmeasured load and record meter allocation. | kWh | Each interval | First attributable formulation through study completion | Actual research office | per reference flow | Meter readings, project records and load reconciliation |
| cp_jobs | trials | mathematical experiments and execution evidence | job_record | question and chain family; instance or generator version, assumptions, matrix size and sparsity; method and baseline; parameters, starting vector, seed when used, stopping rule, precision and software environment; job, device and site IDs, timestamp and actual duration; residual norm, solution checks and failures | Reconcile trial log with executed jobs and versioned results. Replicate representative cases with documented inputs and cross-check against an independent reference or conditioning-aware error check. Keep measured workload separate from simulated quantities. | h | Each actual job including failed and repeated jobs | Preparation through last scoped verification | Actual device and provider sites | per reference flow | Problem specification, environment and run logs, benchmark index and cross-validation record |
| cp_trials_power | trials | metered trial electricity | meter_record | site and supply; meter, interval and kWh; job and equipment IDs; base and ancillary load coverage; coverage gaps and causal drivers | Read site or device meters for matched activity intervals or attribute measured common supply with time-matched records. Reconcile exclusive and shared resources, including separately sourced coverage. | kWh | Each measured or allocated interval | All in-scope preparation, trials and checks | Actual local trial site | per reference flow | Meter coverage, calibration, job crosswalk and balance |
| cp_workstation | trials | workstation service-life share | equipment_use_record | asset and configuration; occupancy period and allocation; hours; documented usable service life and supplied capital inventory boundaries | Reconcile device logs to attributable use hours. Assess manufacture and end-of-life coverage and remove operating energy or hardware already counted elsewhere. | h | Each use interval | In-scope workstation use | Actual local equipment site | per reference flow | Asset record, equipment logs and compatible lifecycle profile |
| cp_hosted | trials | hosted workload | provider_usage_record | provider and site; service specification and node class; actual job interval and active node count; unit and billed boundary; metering, cooling, storage and hardware coverage | Reconcile provider job accounting and invoice to actual scoped jobs. Separate physical workload from price and require a compatible inventory or expanded provider records. | h | Each hosted job | All in-scope hosted runs and checks | Actual provider processing site | per reference flow | Provider job log, service definition and evidenced inventory boundary |
| cp_handoff_power | handoff | metered review and handoff electricity | meter_record | review and delivery activity IDs; site, meter and supply; interval and kWh; storage or transfer coverage; shared drivers and provider scope | Reconcile metered observations to review, preparation and delivery. Disclose uncovered material storage, transfer or other utilities and request supporting supplier records. | kWh | Each interval | Scoped review through first accepted handoff | Actual review, transfer and delivery sites | per reference flow | Meter and work records, delivery log and provider coverage |
| cp_acceptance | handoff | accepted study output | acceptance_record | agreement and named recipient; accepted scope, criteria and version; executable or otherwise reproducible method, benchmark and results index; reviewer comments; independent recipient acknowledgment and date | Match the delivered artifacts to the agreed question and evidence criteria. Verify first acceptance through the recipient's sign-off or an equivalent traceable record that identifies the version and confirms acceptance under that agreement. | Item(s) | At first acceptance | Through first accepted handoff | Actual project and authorized recipient | per reference flow | Matched agreement, versioned handoff and recipient acceptance record |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| check_stationarity | mathematical trial evidence | For a row-stochastic transition matrix P and a row-vector approximation, test unit sum and non-negativity under the specified tolerance, and report the norm of the residual of pi P = pi. Document the operator convention, assumptions about existence and uniqueness and, where claimed, convergence. Evaluate solution accuracy using a suitable reference solution or a justified condition-sensitive error assessment. Retain reached iteration limits and negative results. | cp_jobs; cp_acceptance | Reproducible stationary-vector and convergence evidence | nasa-saad-projection-1989; nasa-philippe-numerics-1989 |
| attribute_electricity | formulation_power; trials_power; handoff_power | Sum directly attributable kWh and causal shares of distinct shared meter intervals. Convert that total to MJ using 3.6 MJ per kWh. Reconcile the assigned and unassigned amounts with supply totals and already included provider coverage. | cp_formulation_power; cp_trials_power; cp_handoff_power; cp_jobs; cp_hosted | MJ per reference flow | eu-pef-2021 |
| reconcile_activity | workstation_use; hosted_compute | Sum eligible device-use hours and matching provider node-hours separately. Calculate node-hours as observed elapsed hours times active node count for each homogeneous configuration and reconcile with provider records. Scale equipment burdens by attributable use against supported lifetime use when equipment is independently modelled. | cp_jobs; cp_workstation; cp_hosted | Resource use per reference flow | eu-pef-2021 |
| normalize_inventory | all inventory rows | Reconcile project, meter and supplier scope. Use one accepted package as the denominator and retain exchange-specific units. Record material quantities, identities or shares without matching evidence as gaps. | cp_acceptance; cp_formulation_power; cp_trials_power; cp_handoff_power; cp_jobs; cp_workstation; cp_hosted | per reference flow | eu-pef-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| reproducible_scope | mathematical research evidence | Preserve novelty, chain and operator assumptions, benchmark provenance, method and environment versions, precision, starting vector, baselines, stopping rules and reasons for exclusions. Report convergence limitations and substantiate probability accuracy independently of residual size. | cp_jobs; cp_acceptance |
| traceable_resources | physical and purchased exchanges | Identify meters, hardware, timestamps, site and provider boundaries, attribution drivers and unexplained residuals. Distinguish direct measurements, attributed measurements, supported estimates, verified absence and missing quantities. | cp_formulation_power; cp_trials_power; cp_handoff_power; cp_jobs; cp_workstation; cp_hosted |
| authorized_delivery | reference output | Bind the exact delivery version and evidence scope to an original study and an independent record from the authorized recipient. Public accession, report dates and funding notices alone are insufficient. | cp_acceptance |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| verify_study | accepted_study | Verify that the governing scope and accepted artifacts concern the original mathematical question with a reproducible validation record. Check exact scope, version and evidence of first recipient acceptance and enforce one package per agreed study. | nasa-saad-projection-1989; nasa-saad-accession; oecd-frascati-2015 |
| verify_numerical_evidence | numerical trials | Check benchmark provenance and declared operator, baseline and configuration, convergence and stopping criteria, normalization, non-negativity and accuracy evidence. Retain failed runs and verify limits of any cross-validation. | nasa-saad-projection-1989; nasa-philippe-numerics-1989 |
| verify_inventory | all inventory rows | Reconcile actual jobs, metered supply, capital and provider scopes, unit conversions and allocation per reference flow. Look for omitted material utilities, equipment, storage, transport and waste when evidenced. Keep unresolved applicable exchanges or attribution incomplete. Reject quantities inferred from simulated systems, generic power ratings or mismatched historic benchmark times. | nasa-saad-projection-1989; nasa-philippe-numerics-1989; eu-pef-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | Inventory for the evidenced mathematical study service when scope, benchmark design, study boundary and resources are comparable |
| excluded_use | Generic mathematics R&D proxy, production software or infrastructure inventory, simulated system inventory, or inference of historical study-wide energy from benchmark timings |
| required_metadata | Agreement and accepted version, recipient, question, formulation and benchmark versions, accuracy and failure evidence, periods, sites, equipment, provider interfaces and attribution |
| required_quality_disclosure | Resource coverage, unresolved identities or quantities, missing recipient evidence, shared workload allocation, supplier boundaries and mathematical limitations |
| update_trigger | Changed question, benchmark set, verification method, resource or supplier scope, allocation, or accepted delivery boundary |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, printed pp. 404–405 (81113, 81115), 410 (81400) and 417 (83141). https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=405 | Numerical and computational mathematics within mathematics R&D and adjacent software, IT services and own-account originals |
| nasa-saad-projection-1989 | literature | Youcef Saad, RIACS Technical Report 89.40 / NASA-CR-188905, October 1989. Cover and abstract acknowledgment (PDF p. 5); §§ 1–4 on the stationary-vector problem and projections; § 5 and Table 1, printed pp. 12–14 (PDF pp. 16–18). https://ntrs.nasa.gov/api/citations/19920004525/downloads/19920004525.pdf#page=5 | Actual NCC2-387 research, named agreement parties, mathematical scope and reported benchmark runtime, hardware and convergence evidence for particular tests |
| nasa-saad-accession | official_guidance | NASA NTRS, document 19920004525, accession 92N13743, Contractor Report NASA-CR-188905. https://ntrs.nasa.gov/citations/19920004525 | Agency archive custody and identifiers for the supported report |
| nasa-philippe-numerics-1989 | literature | Bernard Philippe, Youcef Saad and William J. Stewart, RIACS Technical Report 89.39 / NASA-CR-188908, October 1989. Acknowledgments (PDF p. 3); § 6 and § 6.1 (PDF pp. 22–24); table notation and Table 1 (PDF pp. 33–34). https://ntrs.nasa.gov/api/citations/19920002526/downloads/19920002526.pdf#page=22 | Origin and traceability of the 1,771-state benchmark, validation of solution accuracy in addition to residuals, and scope of recorded tests |
| oecd-frascati-2015 | handbook | OECD, Frascati Manual 2015, chapter 2, §§ 2.5–2.8. https://doi.org/10.1787/9789264239012-en | Original, uncertain, systematic and transferable R&D criteria |
| eu-pef-2021 | official_guidance | Commission Recommendation (EU) 2021/2279, Annex I, §§ 3.2, 4.4.2, 4.5 and 4.6. https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=consolidation%3A2021H2279%2F20211230_0000010 | System boundary, electricity supply, allocation and process-specific primary data principles |
